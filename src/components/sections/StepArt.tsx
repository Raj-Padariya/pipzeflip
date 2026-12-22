type Props = { index: number; className?: string };

/** Small illustration for each step, drawn on a dark tile. */
export default function StepArt({ index, className = "" }: Props) {
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden="true" focusable="false" fill="none">
      {index === 0 && (
        <g className="transition-transform duration-500 group-hover:-rotate-6" style={{ transformOrigin: "36px 36px" }}>
          <path
            d="M15 25h42a3 3 0 0 1 3 3v4.5a4 4 0 0 0 0 7V44a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3v-4.5a4 4 0 0 0 0-7V28a3 3 0 0 1 3-3Z"
            className="fill-yellow"
          />
          <path d="M47 27.5v17" className="stroke-ink/50" strokeWidth="1.6" strokeDasharray="2.4 2.4" />
          <circle cx="29" cy="36" r="6.5" className="fill-ink" />
          <path d="M29 32v8M27 34.2h3.2a1.4 1.4 0 0 1 0 2.8h-2.4a1.4 1.4 0 0 0 0 2.8H31" className="stroke-yellow" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}
      {index === 1 && (
        <g strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 56h48" className="stroke-white/20" />
          <path d="M21 21v27" className="stroke-lilac-300" />
          <rect x="17" y="27" width="8" height="14" rx="1.5" className="fill-lilac-300" />
          <path d="M36 15v31" className="stroke-salmon" />
          <rect x="32" y="21" width="8" height="17" rx="1.5" className="fill-salmon" />
          <path d="M51 25v27" className="stroke-salmon" />
          <rect x="47" y="31" width="8" height="15" rx="1.5" className="fill-salmon" />
        </g>
      )}
      {index === 2 && (
        <g strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 36h52" className="stroke-yellow" strokeWidth="1.6" strokeDasharray="3 3" />
          <g className="transition-transform duration-500 group-hover:-translate-y-1">
            <path d="M36 30V13M29 20l7-7 7 7" className="stroke-lilac-300" />
          </g>
          <g className="transition-transform duration-500 group-hover:translate-y-1">
            <path d="M36 42v17M29 52l7 7 7-7" className="stroke-mint" />
          </g>
        </g>
      )}
      {index === 3 && (
        <g>
          <rect x="10" y="42" width="52" height="8" rx="4" className="fill-white/15" />
          <rect x="10" y="42" width="49.4" height="8" rx="4" className="fill-salmon" />
          <path d="M59.4 20v32" className="stroke-yellow" strokeWidth="2" strokeLinecap="round" />
          <path d="M59.4 20.5H47l3.2 4.2-3.2 4.2h12.4Z" className="fill-yellow" />
          <circle cx="24" cy="27" r="8" className="fill-mint transition-transform duration-500 group-hover:-translate-y-1" />
          <path d="M24 23.5v7" className="stroke-ink" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
