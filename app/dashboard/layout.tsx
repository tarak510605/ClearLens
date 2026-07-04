import { ClearLensShell } from "@/components/layout/clearlens-shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <ClearLensShell>{children}</ClearLensShell>;
}
