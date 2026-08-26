const BAR_STYLE = `
[data-taylorurl-bar] {
  --tu-accent: currentColor;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 40px;
  padding: 0 1rem;
  border-top: 1px solid color-mix(in srgb, currentColor 13%, transparent);
  background: transparent;
  font-size: 11px;
  letter-spacing: 0.04em;
  line-height: 1;
}
[data-taylorurl-bar] a {
  color: inherit;
  text-decoration: none;
  opacity: 0.62;
  transition:
    opacity var(--df-duration-base) var(--df-ease-out),
    color var(--df-duration-base) var(--df-ease-out);
}
[data-taylorurl-bar] a:hover,
[data-taylorurl-bar] a:focus-visible {
  opacity: 1;
  color: var(--tu-accent);
}
[data-taylorurl-bar] [data-tu-right] {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  opacity: 0.62;
  font-variant-numeric: tabular-nums;
}
`

/**
 * The TaylorURL attribution rail: who built the site on the left, where its
 * status is published and which build is serving on the right.
 *
 * Every tone is mixed from the host page's own `currentColor`, and the rail
 * paints no ground of its own, so it reads correctly on the dark funnel, the
 * light panels, and the portal without being told which it is sitting on.
 * `--tu-accent` is the single retargetable colour, for a palette whose hover
 * would otherwise fight the page.
 */
export default function TaylorURLBar() {
  return (
    <div data-taylorurl-bar>
      <style>{BAR_STYLE}</style>
      <a href="https://www.taylorurl.com" target="_blank" rel="noopener noreferrer">
        Built by <strong>TaylorURL</strong>
      </a>
      <div data-tu-right>
        <a href="https://www.taylorurl.com/status" target="_blank" rel="noopener noreferrer">
          Status
        </a>
        <span>{__BUILD_VERSION__}</span>
        <span>{new Date().getFullYear()}</span>
      </div>
    </div>
  )
}
