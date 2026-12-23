# Design system

`packages/deluxfit-design-system` is the one source of UI for the public site, the portal and the coach dashboard. The app uses it straight from source through the `@deluxfit/ds` alias (set in `vite.config.js` and `jsconfig.json`), so a change shows up everywhere with no publish step.

## Rules

- Import UI only from `@deluxfit/ds`. ESLint blocks deep imports into the package's `src/`. Importing the package also loads the token stylesheet.
- Tokens are `--df-*` CSS variables in `packages/deluxfit-design-system/src/styles/tokens.css`:
  - Values that don't change with the color theme (radii, motion, elevation, header height, layering) sit on `:root`.
  - Colors are set per theme, so `data-theme="dark|light|gray"` on any element changes every color below it.
  - `.df-root` holds the dark colors and the base element styles.
- `TailwindPresetConfig.cjs` turns those variables into `df-*` Tailwind classes, plus a fixed `red-*` / `brand-*` crimson scale. The app's `tailwind.config.js` builds on it. Read the stylesheet and the preset for the full token list.
- To stress a word in a headline, use the accent color in the same font at the same size. Never switch to an italic serif: two fonts at two widths won't sit on one line.
- Raised surfaces show a ring first: every shadow starts with a thin line in the surface's own border color, then adds soft shadows. Buttons get a tight contact shadow, never a colored glow.
- Use the brand red for only three things: the filled button, the band across the recommended pricing tier, and the one focus card on the dashboard.
- Every heading uses one of `SplitHeading`'s five sizes: `hero`, `page`, `section`, `sub`, `card`.
- Fonts: Anton for headlines (`font-display`), Bodoni Moda only for pull quotes (`font-accent`), and Inter for everything else (`font-sans`).
- Above the fold, use the `animate-df-rise` keyframe, not `Reveal`. `Reveal` waits for a scroll observer, and an element that first paints invisible never counts as the page's largest paint. Where a component needs that behavior, use `onMount` and `fade={false}` on `Reveal`.
- The Figma file (https://www.figma.com/design/NrUxA2MvrolnUwDUxcPbpJ) mirrors the tokens as variables, each named after its CSS variable.

## Components

- **Button**: `variant` is `primary`, `secondary`, `outline`, `ghost` or `danger`. `size` is `sm`, `md` or `lg`. Also takes `block`, and `asChild` for links. The filled button gets darker on hover, not brighter.
- **Badge**: a label or status pill. Set `tone` and `variant` (`soft`, `solid` or `outline`).
- **Panel**: a surface the user works in, like a form or a calendar. `elevation` is `flat` or `raised`. Also takes `padded`, and `as` to render the panel as the form itself.
- **Card**: a surface the user reads. It has a ring and no border of its own. `interactive` darkens the ring on hover instead of lifting the card.
- **PanelHeading**: the one header for every panel: title, then `count`, then `actions`.
- **EmptyState**: shown when there's nothing yet. Dashed edge, plus a way forward when there is one.
- **PricingCard**: one pricing tier. The recommended tier is marked by its edge, not drawn bigger. A path inside the site stays in the app; a full URL opens in a new tab with `rel="noopener noreferrer"`.
- **Testimonial**: a quote, star rating, avatar (initials when there's no photo), name and result.
- **Stat / StatBlock**: a number with its unit and how it changed. The change shows as an arrow and a color. `goodDirection` says which way counts as green.
- **Meter**: a number within a range, drawn as a bar with `role="meter"`.
- **DataTable**: a sticky header, right-aligned numbers, a card list on phones, and separate loading, empty and error states.
- **Skeleton / SkeletonText**: the only loading placeholder. It doesn't animate when the user has asked for reduced motion.
- **Field, Input, Textarea, Select, NumberField, DateField, SegmentedControl, Switch, FileDrop**: the form controls. The label is always shown. An error shows as a marker and a sentence, linked to the control with `aria-describedby`.
- **SectionEyebrow / SplitHeading**: small uppercase labels above a heading, and display headings with one phrase in the accent color.
- **MicroLabel**: the smallest label, like the word above a number or a column header. Sizes `md` and `xs`.
- **Marquee**: a strip of logos or labels that scrolls in a seamless loop. It pauses on hover and stops when the user has asked for reduced motion.
- **Container**: a centered, width-capped wrapper. Sizes run from `sm` to `full`.
- **Section**: a page band with an optional heading that appears on scroll. `layout="split"` puts the heading in its own column on wide screens and keeps it in view while the content beside it scrolls.
- **Reveal**: fades content into view once, on scroll. It does nothing when the user has asked for reduced motion. `delay` staggers it.
- **useTokenColors / hexToUnitRgb**: read token colors for canvas and WebGL, which can't use `var()`.
- **cn()**: merges class names.
