"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { permissionGroups as seedGroups } from "@/data/permissions";
import { features as seedFeatures } from "@/data/features";
import type { AiFeature, FeatureStatus, PermissionGroup } from "@/types";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "info" | "warning" | "danger";
}

interface AppState {
  // Demo mode
  demoMode: boolean;
  toggleDemoMode: () => void;

  // Feature status
  featureStatus: Record<string, FeatureStatus>;
  toggleFeatureStatus: (id: string) => void;
  features: AiFeature[];

  // Permissions
  permissionGroups: PermissionGroup[];
  togglePermission: (groupId: string, permissionId: string) => void;
  permissionsReviewed: boolean;
  markPermissionsReviewed: () => void;

  // Toasts
  toasts: Toast[];
  addToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [demoMode, setDemoMode] = useState(false);
  const [featureStatus, setFeatureStatus] = useState<Record<string, FeatureStatus>>(
    () =>
      Object.fromEntries(seedFeatures.map((f) => [f.id, f.status])) as Record<
        string,
        FeatureStatus
      >,
  );
  const [groups, setGroups] = useState<PermissionGroup[]>(() =>
    seedGroups.map((g) => ({ ...g, permissions: g.permissions.map((p) => ({ ...p })) })),
  );
  const [permissionsReviewed, setPermissionsReviewed] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { ...t, id }]);
      setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const toggleDemoMode = useCallback(() => {
    setDemoMode((prev) => {
      const next = !prev;
      return next;
    });
  }, []);

  const toggleFeatureStatus = useCallback(
    (id: string) => {
      const current = featureStatus[id] ?? seedFeatures.find((f) => f.id === id)?.status ?? "active";
      const next: FeatureStatus = current === "active" ? "paused" : "active";

      // Keep the updater pure — no side effects inside (Strict Mode runs it twice).
      setFeatureStatus((prev) => ({ ...prev, [id]: next }));

      const feature = seedFeatures.find((f) => f.id === id);
      addToast({
        title: next === "paused" ? `${feature?.name} paused` : `${feature?.name} resumed`,
        description:
          next === "paused"
            ? "Existing data is frozen. No new AI processing will run."
            : "AI processing has resumed for this feature.",
        variant: next === "paused" ? "warning" : "success",
      });
    },
    [featureStatus, addToast],
  );

  const togglePermission = useCallback(
    (groupId: string, permissionId: string) => {
      const perm = groups
        .find((g) => g.id === groupId)
        ?.permissions.find((p) => p.id === permissionId);
      if (!perm) return;
      const enabled = !perm.enabled;

      // Pure updater — the toast fires once, outside of it.
      setGroups((prev) =>
        prev.map((g) =>
          g.id !== groupId
            ? g
            : {
                ...g,
                permissions: g.permissions.map((p) =>
                  p.id !== permissionId ? p : { ...p, enabled },
                ),
              },
        ),
      );

      addToast({
        title: `${perm.label} ${enabled ? "turned on" : "turned off"}`,
        description: enabled
          ? perm.benefit
          : "This control is off. Related AI processing will stop.",
        variant: enabled ? "success" : "info",
      });
    },
    [groups, addToast],
  );

  const markPermissionsReviewed = useCallback(() => {
    setPermissionsReviewed(true);
  }, []);

  const features = useMemo(
    () => seedFeatures.map((f) => ({ ...f, status: featureStatus[f.id] ?? f.status })),
    [featureStatus],
  );

  const value = useMemo<AppState>(
    () => ({
      demoMode,
      toggleDemoMode,
      featureStatus,
      toggleFeatureStatus,
      features,
      permissionGroups: groups,
      togglePermission,
      permissionsReviewed,
      markPermissionsReviewed,
      toasts,
      addToast,
      dismissToast,
    }),
    [
      demoMode,
      toggleDemoMode,
      featureStatus,
      toggleFeatureStatus,
      features,
      groups,
      togglePermission,
      permissionsReviewed,
      markPermissionsReviewed,
      toasts,
      addToast,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
