"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { kpis, exportTrend, diseaseDistribution, predictions } from "@/lib/mock-data";
import { KpiCard } from "@/components/kpi-card";
import { useAuth } from "@/lib/auth";

export default function DashboardOverview() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl">
      <p className="font-data text-xs tracking-wide text-citrus-deep">
        {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </p>
      <h1 className="mt-1 font-display text-3xl font-medium text-ink">
        Welcome back, {user?.name.split(" ")[0]}
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Here&rsquo;s how the platform is tracking against the 2030 export manifest.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl border border-sand-line bg-papyrus p-6">
          <h2 className="font-display text-lg font-medium text-ink">Export volume &amp; revenue</h2>
          <p className="font-data text-[11px] text-ink-soft">TONS SHIPPED VS. USD REVENUE &middot; LAST 7 MONTHS</p>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={exportTrend} margin={{ left: -10, right: 10 }}>
                <defs>
                  <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e8823d" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#e8823d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ded5ba" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#4a463c" }} axisLine={{ stroke: "#c9bfa0" }} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#4a463c" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0b3d3a",
                    border: "none",
                    borderRadius: 10,
                    color: "#efe6d0",
                    fontSize: 12,
                  }}
                  formatter={(value) => [`${Number(value).toLocaleString()} t`, "Volume"]}
                />
                <Area type="monotone" dataKey="volumeTons" stroke="#e8823d" strokeWidth={2} fill="url(#volumeGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-sand-line bg-papyrus p-6">
          <h2 className="font-display text-lg font-medium text-ink">Crop health mix</h2>
          <p className="font-data text-[11px] text-ink-soft">CURRENT SEASON &middot; ALL FARMS</p>
          <div className="mt-2 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={diseaseDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {diseaseDistribution.map((slice) => (
                    <Cell key={slice.name} fill={slice.color} />
                  ))}
                </Pie>
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  formatter={(value) => <span style={{ fontSize: 12, color: "#4a463c" }}>{value}</span>}
                />
                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-sand-line bg-papyrus p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-medium text-ink">Recent predictions</h2>
          <a href="/dashboard/predictions" className="text-sm text-growth hover:underline">
            View all
          </a>
        </div>
        <div className="mt-4 divide-y divide-sand-line">
          {predictions.slice(0, 4).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-ink">{p.label}</p>
                <p className="font-data text-[11px] text-ink-soft">
                  {p.farmerName} &middot; {p.crop}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  p.isHealthy ? "bg-growth/10 text-growth" : "bg-citrus/10 text-citrus-deep"
                }`}
              >
                {(p.confidence * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
