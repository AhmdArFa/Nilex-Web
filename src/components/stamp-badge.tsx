export function StampBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-citrus/70 text-citrus ${className}`}
      style={{ transform: "rotate(-8deg)" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="absolute h-full w-full">
        <defs>
          <path id="stamp-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="7.6" letterSpacing="2" fontFamily="var(--font-plex-mono)" fill="currentColor">
          <textPath href="#stamp-circle" startOffset="1%">
            AI-GRADED &middot; EXPORT VERIFIED &middot; NILEX.AI &middot;
          </textPath>
        </text>
      </svg>
      <span className="font-display text-[13px] font-semibold leading-tight text-center">
        GRADE
        <br />A
      </span>
    </div>
  );
}
