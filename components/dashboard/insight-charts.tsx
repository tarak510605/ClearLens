"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  featureUsage,
  permissionChanges,
  confidenceTrend,
  privacyActions,
} from "@/data/insights";

const AXIS = { fontSize: 12, fill: "#80868b" };
const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #dadce0",
  boxShadow: "0 8px 30px rgba(60,64,67,0.14)",
  fontSize: 13,
};

const PIE_COLORS = ["#1a73e8", "#f9ab00", "#ea4335", "#34a853"];

export function FeatureUsageChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={featureUsage} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#f1f3f4" />
        <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} interval={0} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(26,115,232,0.06)" }} />
        <Bar dataKey="actions" fill="#1a73e8" radius={[8, 8, 0, 0]} name="AI actions" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PermissionChangesChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={permissionChanges} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="permFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#34a853" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#34a853" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#f1f3f4" />
        <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area
          type="monotone"
          dataKey="changes"
          stroke="#34a853"
          strokeWidth={2.5}
          fill="url(#permFill)"
          name="Permission changes"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ConfidenceTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={confidenceTrend} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#f1f3f4" />
        <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} domain={[30, 100]} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />
        <Line
          type="monotone"
          dataKey="transparency"
          stroke="#1a73e8"
          strokeWidth={2.5}
          dot={false}
          name="Transparency score"
        />
        <Line
          type="monotone"
          dataKey="confidence"
          stroke="#f9ab00"
          strokeWidth={2.5}
          dot={false}
          name="User confidence"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function PrivacyActionsChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={privacyActions}
          dataKey="value"
          nameKey="label"
          innerRadius={58}
          outerRadius={92}
          paddingAngle={3}
          stroke="none"
        >
          {privacyActions.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
}
