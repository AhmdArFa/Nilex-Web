import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { ManifestTicker } from "@/components/manifest-ticker";
import { StampBadge } from "@/components/stamp-badge";

const platformItems = [
  {
    cargo: "Computer Vision",
    field: "YOLOv8 \u00b7 ResNet-50",
    status: "In production",
    desc: "Farmers photograph a leaf or fruit; the model grades quality and flags disease before the crop ever leaves the farm.",
  },
  {
    cargo: "Export Intelligence",
    field: "LSTM \u00b7 Transformer",
    status: "In production",
    desc: "Demand and price forecasts match supply to verified international buyers before harvest, not after.",
  },
  {
    cargo: "FinTech & Credit",
    field: "XGBoost ensemble",
    status: "Pilot \u2014 Beheira",
    desc: "Alternative-data credit scoring brings formal financing to farmers the traditional banking system has never reached.",
  },
  {
    cargo: "Agentic AI",
    field: "Export \u00b7 Finance \u00b7 Sustainability",
    status: "Design complete",
    desc: "Three autonomous agents negotiate export timing, loan disbursement, and carbon reporting without manual handoffs.",
  },
];

const roadmap = [
  { phase: "01", year: "2026", place: "Beheira Governorate", crop: "Oranges", farmers: "2,000" },
  { phase: "02", year: "2027", place: "Nile Delta", crop: "Potatoes, Strawberries", farmers: "15,000" },
  { phase: "03", year: "2028", place: "Upper Egypt", crop: "Tomatoes, Onions", farmers: "50,000" },
  { phase: "04", year: "2029", place: "National Coverage", crop: "8+ crops", farmers: "100,000" },
  { phase: "05", year: "2030", place: "MENA Region", crop: "All major export crops", farmers: "150,000+" },
];

export default function Home() {
  return (
    <>
      <SiteNav />

      {/* ---------------- HERO ---------------- */}
      <section className="bg-nile-teal text-papyrus">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pb-20 md:pt-24">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-data text-xs tracking-[0.2em] text-citrus">
                MANIFEST NO. EG-2026 &middot; ALEXANDRIA PORT
              </p>
              <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl">
                Every crate that leaves Egypt should carry proof it was
                <em className="text-citrus not-italic"> graded, fair, and green.</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-papyrus/80">
                NILEX.AI is the smart green ecosystem turning Egypt&rsquo;s smallholder
                harvests into export-ready, financeable, carbon-accounted cargo &mdash;
                one photograph at a time.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/login"
                  className="rounded-full bg-citrus px-6 py-3 text-sm font-semibold text-nile-teal-deep transition hover:bg-citrus-deep hover:text-papyrus"
                >
                  View the live dashboard
                </Link>
                <Link
                  href="/#platform"
                  className="rounded-full border border-papyrus/30 px-6 py-3 text-sm font-semibold text-papyrus transition hover:border-papyrus"
                >
                  How the platform works
                </Link>
              </div>
            </div>
            <StampBadge className="hidden md:flex" />
          </div>
        </div>
        <ManifestTicker />
      </section>

      {/* ---------------- PLATFORM ---------------- */}
      <section id="platform" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="font-data text-xs tracking-[0.2em] text-citrus-deep">THE PLATFORM</p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
            Four systems, one manifest.
          </h2>
          <p className="mt-4 text-ink-soft">
            Each module below is documented the way a shipment is &mdash; cargo, method,
            and status &mdash; because at NILEX.AI, an AI decision and an export
            decision are the same paper trail.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-sand-line bg-sand-line md:grid-cols-2">
          {platformItems.map((item) => (
            <div key={item.cargo} className="bg-papyrus-soft p-8">
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-data text-[11px] tracking-wide text-ink-soft">
                <dt className="text-citrus-deep">CARGO:</dt>
                <dd className="font-semibold text-ink">{item.cargo}</dd>
                <dt className="text-citrus-deep">METHOD:</dt>
                <dd>{item.field}</dd>
                <dt className="text-citrus-deep">STATUS:</dt>
                <dd className="text-growth">{item.status}</dd>
              </dl>
              <p className="mt-4 font-display text-lg leading-snug text-ink">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- IMPACT ---------------- */}
      <section id="impact" className="bg-nile-teal-deep text-papyrus">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-data text-xs tracking-[0.2em] text-citrus">TARGETS &middot; BY 2030</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight md:text-4xl">
            The numbers this platform is built to hit.
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "150,000+", label: "smallholder farmers onboarded" },
              { value: "40%", label: "increase in average farmer income" },
              { value: "< 10%", label: "post-harvest loss, down from 45%" },
              { value: "500,000t", label: "CO\u2082 saved through optimized logistics" },
            ].map((stat) => (
              <div key={stat.label} className="border-t border-papyrus/20 pt-5">
                <p className="font-display text-4xl font-medium text-citrus">{stat.value}</p>
                <p className="mt-2 text-sm text-papyrus/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ROADMAP ---------------- */}
      <section id="roadmap" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-data text-xs tracking-[0.2em] text-citrus-deep">EXPANSION MANIFEST</p>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
          Beheira first. Then the Delta, then the region.
        </h2>

        <div className="mt-10 overflow-hidden rounded-2xl border border-sand-line">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-sand-line bg-papyrus-soft font-data text-[11px] tracking-wide text-ink-soft">
                <th className="px-5 py-3 font-medium">PHASE</th>
                <th className="px-5 py-3 font-medium">YEAR</th>
                <th className="px-5 py-3 font-medium">GEOGRAPHY</th>
                <th className="px-5 py-3 font-medium">CROPS</th>
                <th className="px-5 py-3 font-medium text-right">FARMERS</th>
              </tr>
            </thead>
            <tbody>
              {roadmap.map((row, i) => (
                <tr key={row.phase} className={i % 2 ? "bg-papyrus-soft/40" : ""}>
                  <td className="px-5 py-4 font-data text-sm text-citrus-deep">{row.phase}</td>
                  <td className="px-5 py-4 font-display text-lg text-ink">{row.year}</td>
                  <td className="px-5 py-4 text-ink-soft">{row.place}</td>
                  <td className="px-5 py-4 text-ink-soft">{row.crop}</td>
                  <td className="px-5 py-4 text-right font-data text-sm text-growth">{row.farmers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="mt-auto bg-nile-teal-deep px-6 py-10 text-papyrus/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <span className="font-display text-lg text-papyrus">NILEX.AI</span>
          <p className="font-data text-xs tracking-wide">
            GRADUATION PROJECT &middot; EGYPT VISION 2030 &middot; AHEAD OF COP31
          </p>
        </div>
      </footer>
    </>
  );
}
