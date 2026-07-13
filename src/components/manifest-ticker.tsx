import { manifestTicker } from "@/lib/mock-data";

export function ManifestTicker() {
  const items = [...manifestTicker, ...manifestTicker];
  return (
    <div className="overflow-hidden border-y border-sand-line bg-nile-teal-deep py-2.5">
      <div className="ticker-track flex w-max gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-data text-[11px] tracking-wide text-papyrus/70"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
