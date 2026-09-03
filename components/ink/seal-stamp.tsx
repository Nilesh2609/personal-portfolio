export function SealStamp({ label }: { label: string }) {
  return (
    <span className="relative inline-block -rotate-[4deg] px-3.5 py-1.5 leading-none">
      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <g filter="url(#frayFine)">
          <rect x="3" y="3" width="94" height="34" rx="3" fill="var(--color-seal)" />
        </g>
      </svg>
      <span className="text-paper relative font-mono text-[10px] tracking-[.12em] uppercase">
        {label}
      </span>
    </span>
  );
}
