/** AGINPRO isotype redrawn as inline SVG (blue bar + green triangle). */
export function Isotype({ title }: { title?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <rect x="18" y="6" width="20" height="74" rx="10" fill="#2830a6" transform="rotate(22 28 43)" />
      <path d="M62 94 L78 56 L94 94 Z" fill="#00ef9d" stroke="#00ef9d" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}
