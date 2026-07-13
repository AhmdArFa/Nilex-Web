"use client";

import { useMemo, useState } from "react";
import { farmers } from "@/lib/mock-data";

const statusStyles: Record<string, string> = {
  active: "bg-growth/10 text-growth",
  pending: "bg-citrus/10 text-citrus-deep",
  flagged: "bg-red-100 text-red-700",
};

const gradeStyles: Record<string, string> = {
  A: "bg-growth/10 text-growth",
  B: "bg-citrus/10 text-citrus-deep",
  C: "bg-sand-line-soft text-ink-soft",
};

export default function FarmersPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return farmers;
    return farmers.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.governorate.toLowerCase().includes(q) ||
        f.crop.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl font-medium text-ink">Farmers</h1>
      <p className="mt-1 text-sm text-ink-soft">{farmers.length} registered farms across 5 governorates.</p>

      <input
        type="text"
        placeholder="Search by name, governorate, or crop…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mt-6 w-full max-w-sm rounded-lg border border-sand-line bg-papyrus px-3 py-2 text-sm outline-none focus:border-citrus md:w-80"
      />

      <div className="mt-4 overflow-x-auto rounded-2xl border border-sand-line bg-papyrus">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-sand-line font-data text-[11px] tracking-wide text-ink-soft">
              <th className="px-5 py-3 font-medium">ID</th>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Governorate</th>
              <th className="px-5 py-3 font-medium">Crop</th>
              <th className="px-5 py-3 font-medium text-right">Area (ha)</th>
              <th className="px-5 py-3 font-medium text-right">Yield (kg/ha)</th>
              <th className="px-5 py-3 font-medium">Grade</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand-line">
            {filtered.map((f) => (
              <tr key={f.id} className="hover:bg-papyrus-soft">
                <td className="px-5 py-3 font-data text-xs text-ink-soft">{f.id}</td>
                <td className="px-5 py-3 font-medium text-ink">{f.name}</td>
                <td className="px-5 py-3 text-ink-soft">{f.governorate}</td>
                <td className="px-5 py-3 text-ink-soft">{f.crop}</td>
                <td className="px-5 py-3 text-right text-ink-soft">{f.areaHa.toFixed(1)}</td>
                <td className="px-5 py-3 text-right text-ink-soft">{f.yieldKgPerHa.toLocaleString()}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${gradeStyles[f.exportGrade]}`}>
                    Grade {f.exportGrade}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[f.status]}`}>
                    {f.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-sm text-ink-soft">
                  No farmers match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
