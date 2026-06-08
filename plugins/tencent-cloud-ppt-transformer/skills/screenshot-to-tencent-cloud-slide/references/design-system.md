# Tencent Cloud PPT Design System

This guide condenses the original Tencent Cloud strategic deck design system.
The canonical source files are preserved in:

```text
../../references/original-design-system/colors_and_type.css
../../references/original-design-system/slide-shared.css
```

## Canvas

- Design size: 1920 x 1080 px, 16:9.
- Safe margin: 80 px left/right, 72 px top/bottom.
- Default content stage begins around y=200 px after the title row.
- Keep slide density high but organized; this deck is executive technical
  strategy, not a marketing landing page.

## Colors

Primary brand:

- Tencent blue: `#006EFF`
- Blue 600: `#0052CC`
- Blue 400: `#2E8AFF`
- Blue 300: `#66ACFF`
- Blue 100: `#E6F0FF`
- Blue 50: `#F2F7FF`

Secondary:

- Cyan: `#00A4FF`
- Bright cyan: `#14C9FF`
- Navy: `#0A1B3C`
- Navy 900: `#00102E`
- Navy 800: `#00164D`

Neutral:

- White: `#FFFFFF`
- Gray 50: `#F8F9FB`
- Gray 100: `#F5F7FA`
- Gray 200: `#E5E8EE`
- Gray 300: `#C9CED6`
- Gray 400: `#9CA4B0`
- Gray 600: `#4F5969`
- Gray 900: `#181F2D`

Accent:

- Orange: `#FF6E40`
- Amber: `#FFB300`
- Use accents sparingly for a small number of awards, warnings, or top
  differentiators.

## Typography

Use TencentSans when available:

- `TencentSans-W3.ttf`: light/regular.
- `TencentSans-W7.ttf`: medium/bold.

Fallbacks:

- CJK/body: PingFang SC, Microsoft YaHei, Noto Sans SC, Helvetica Neue.
- Mono: JetBrains Mono, SF Mono, Menlo, Consolas.

Slide scale:

- Large section title: 64 px.
- Regular slide title: 40-48 px.
- Subtitle/lede: 20-24 px.
- Card title: 20-28 px.
- Body: 15-19 px.
- Caption/footer: 12-14 px.
- Avoid negative tracking in generated PPT; keep letter spacing normal.

## Shared Slide Chrome

Use this for most content slides:

- Top-left blue tab: 48 px high, rounded bottom-right corner, white text.
- Top-right Tencent Cloud logo, about 180-220 px wide.
- Title row: y=120 px, x=80 px, 5 px blue accent bar, dark navy title.
- Page/footer: light gray, bottom-right or subtle centered footer.
- Background: `slide-bg.png` or white with subtle blue edge wash.

## Card Grammar

- Surface: white.
- Border: 1 px `#E5E8EE` or light blue for technical containers.
- Radius: 8-12 px.
- Shadow: subtle, like `0 4px 16px rgba(10,27,60,0.06-0.08)`.
- Headers: blue bars, blue pills, or small uppercase blue eyebrows.
- Lists: blue bullets or short blue rule marks.

## Diagram Grammar

- Technical boxes use white fills with blue borders.
- Solid blue blocks represent active product/service nodes.
- Dashed blue connectors represent planned, async, or indirect flows.
- Use light blue bands for capability layers or grouped phases.
- Use numbered blue circles for step sequences.
- Prefer one clear proof object per slide: architecture, matrix, roadmap,
  table, flow, screenshot, or customer story structure.

## Reference Slide Examples

Curated PNG examples are stored in `assets/reference-slides/`:

- `cover.png`
- `agenda.png`
- `architecture.png`
- `roadmap.png`
- `capability-matrix.png`
- `customer-story.png`
- `product-screenshot.png`
- `kpi-proof.png`

