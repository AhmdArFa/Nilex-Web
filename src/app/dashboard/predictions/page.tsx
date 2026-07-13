"use client";

import { CheckCircle2, AlertTriangle } from "lucide-react";
import { predictions } from "@/lib/mock-data";

export default function PredictionsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl font-medium text-ink">Predictions</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Latest computer-vision inference results from the field (YOLOv8 / ResNet-50 pipeline).
      </p>

      <div className="mt-6 space-y-3">
        {predictions.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-4 rounded-2xl border border-sand-line bg-papyrus p-4"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                p.isHealthy ? "bg-growth/10 text-growth" : "bg-citrus/10 text-citrus-deep"
              }`}
            >
              {p.isHealthy ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink">{p.label}</p>
              <p className="font-data text-[11px] text-ink-soft">
                {p.id} &middot; {p.farmerName} &middot; {p.crop}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-lg text-ink">{(p.confidence * 100).toFixed(0)}%</p>
              <p className="font-data text-[10px] text-ink-soft">
                {new Date(p.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
