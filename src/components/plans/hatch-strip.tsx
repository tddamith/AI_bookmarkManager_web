/** Decorative diagonal-hatch rule under the plans header (canvas artboard "Web · Choose a plan"). */
export function HatchStrip() {
  return (
    <div aria-hidden="true" className="h-3 shrink-0 overflow-hidden border-b border-ink">
      {/* block: an inline svg would sit on the text baseline and overflow the strip */}
      <svg className="block size-full">
        <defs>
          <pattern id="tp-plans-hatch" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 0L14 14M-7 7L7 21M7 -7L21 7" className="fill-none stroke-ink" strokeWidth="1" strokeLinecap="square" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tp-plans-hatch)" />
      </svg>
    </div>
  );
}
