import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Kpi } from "@/lib/mock-data";

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const isUp = kpi.trend === "up";
  return (
    <div className="rounded-2xl border border-sand-line bg-papyrus p-5">
      <p className="font-data text-[11px] tracking-wide text-ink-soft">{kpi.label.toUpperCase()}</p>
      <p className="mt-2 font-display text-3xl font-medium text-ink">{kpi.value}</p>
      <div
        className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
          isUp ? "bg-growth/10 text-growth" : "bg-citrus/10 text-citrus-deep"
        }`}
      >
        {isUp ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        {kpi.delta}
      </div>
    </div>
  );
}
