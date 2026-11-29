import { MARK_PATHS } from "@/lib/markPaths";

export type MarkPart = "bible" | "dove" | "cross";

/** viewBoxes that crop the mark to a single part (used for icons). */
const PART_BOX: Record<MarkPart, string> = {
  bible: "4 82 145 31",
  dove: "5 -1 116 104",
  cross: "-1 106 31 20",
};

export function MarkGroup({ part }: { part: MarkPart }) {
  return (
    <>
      {MARK_PATHS[part].map((p, i) => (
        <path key={i} d={p.d} fillRule={p.evenOdd ? "evenodd" : undefined} clipRule={p.evenOdd ? "evenodd" : undefined} />
      ))}
    </>
  );
}

/** The Church of the Nazarene mark. Colour each part with --mk-bible / --mk-dove / --mk-cross. */
export function Mark({ className, only, title }: { className?: string; only?: MarkPart; title?: string }) {
  const parts: MarkPart[] = only ? [only] : ["bible", "dove", "cross"];
  return (
    <svg
      className={className}
      viewBox={only ? PART_BOX[only] : "0 0 149 126"}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {parts.map((p) => (
        <g key={p} className={`mk-${p}`} style={{ fill: `var(--mk-${p}, currentColor)` }}>
          <MarkGroup part={p} />
        </g>
      ))}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeft() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: 16, height: 16 }}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}
