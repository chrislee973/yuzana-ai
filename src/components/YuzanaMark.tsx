// "Out of step": four bars in a steady rhythm, one dropped out of line and
// running past the rest. Geometry is fixed by the brand handoff — bar width 7,
// pitch 12, four bars from x=10.5; the brass bar is offset down 12 units.
// Never change bar width relative to pitch.
//
// The viewBox is cropped to the ink bounds (10.5 8 43 48) rather than the full
// 64x64 artboard so the mark can be optically aligned against text without
// fighting the artboard's built-in padding.
//
// Fills are the brand's own graphite and brass, hardcoded rather than wired to
// the site's colour tokens: the mark has to match the supplied artwork exactly,
// independent of whatever the surrounding palette does.
export default function YuzanaMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="10.5 8 43 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="10.5" y="8" width="7" height="36" fill="#12161C" />
      <rect x="22.5" y="8" width="7" height="36" fill="#12161C" />
      <rect x="34.5" y="20" width="7" height="36" fill="#B8873A" />
      <rect x="46.5" y="8" width="7" height="36" fill="#12161C" />
    </svg>
  );
}
