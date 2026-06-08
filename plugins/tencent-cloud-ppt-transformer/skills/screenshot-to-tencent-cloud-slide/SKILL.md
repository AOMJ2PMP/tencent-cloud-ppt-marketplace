---
name: screenshot-to-tencent-cloud-slide
description: Convert Chinese or English screenshots into editable English PowerPoint slides that follow the Tencent Cloud strategic deck VI. Use when the user asks to turn a screenshot, image, pasted slide, source capture, or rough page into a Tencent Cloud styled PPT/PPTX slide or to append it to the project deck.
---

# Screenshot To Tencent Cloud Slide

Use this skill to transform a screenshot into one or more editable Tencent Cloud
PowerPoint slides. The screenshot is the content source, not the visual style
source.

## Required Partner Skill

Use the `Presentations` plugin/skill for PPTX generation, preview rendering,
visual QA, and export. This skill provides the Tencent Cloud VI, conversion
rules, and project workflow; Presentations provides the durable PPTX build.

If Presentations is unavailable, stop after creating the slide brief and tell
the user to enable `@presentations`.

## Input Contract

- Screenshots may be Chinese or English.
- Final slide output must be English.
- Preserve source wording as closely as possible after translation.
- Do not copy the screenshot's visual style unless it already matches Tencent
  Cloud VI.
- The screenshot's content hierarchy, grouping, and approximate spatial logic
  should be preserved unless it causes readability or brand violations.
- It is allowed to embed meaningful screenshot/image fragments, product UI,
  customer logos, or architecture screenshots as images.
- Rebuild titles, text, cards, labels, chips, arrows, diagrams, tables, and
  captions as editable PowerPoint elements whenever feasible.

## Project Workflow

Default to a project deck in the current workspace:

```text
./tencent-cloud-ppt-project/
  input/
  output/tencent-cloud-strategic-deck.pptx
  previews/
  state/project.json
```

When the user provides a screenshot:

1. Save or reference the screenshot under `input/` when needed.
2. Extract all visible text and information groups.
3. Translate all content to English while preserving meaning and order.
4. Classify the slide into one primary layout family from
   `references/layout-families.md`.
5. Build or append a numbered slide into the project PPTX using Presentations.
6. Use the Tencent Cloud tokens in `references/design-system.md`; consult the
   original CSS files under `../../references/original-design-system/` when
   precision matters.
7. Render a preview PNG for the new slide.
8. Run the QA checklist in `references/qa-checklist.md`.
9. Return the final PPTX path, preview path, and short notes on any image
   fragments embedded as non-editable assets.

## Brand Rules

Always follow:

- Canvas: 16:9, 1920 x 1080 source geometry.
- Main color: Tencent Cloud blue `#006EFF`.
- Secondary blues: `#0052CC`, `#2E8AFF`, `#00A4FF`, `#14C9FF`.
- Background: mostly white or very light blue-gray, with `slide-bg.png` if
  available.
- Header chrome: top-left blue rounded tab, top-right Tencent Cloud logo.
- Title grammar: left accent bar plus strong dark navy title.
- Surface grammar: white cards, 1 px light border, subtle shadow, 8-12 px
  radius.
- Text emphasis: use Tencent blue for important nouns, metrics, and product
  names; use orange only for rare critical emphasis.
- Technical graphics: blue lines, dashed connectors, numbered blue nodes, light
  blue containers.
- Avoid multicolor palettes from the screenshot unless a customer logo or
  product screenshot requires them.

Never:

- Leave final visible Chinese text in the output slide unless the user
  explicitly asks for bilingual output.
- Turn the whole screenshot into a flattened slide image.
- Use generic consulting-theme gradients, purple SaaS palettes, or decorative
  blobs.
- Invent metrics, dates, rankings, product claims, or customer results.

## Reference Files

Read these when needed:

- `references/design-system.md` for the practical Tencent Cloud PPT style guide.
- `references/layout-families.md` for choosing slide structure.
- `references/translation-rules.md` for CN/EN conversion.
- `references/qa-checklist.md` before final handoff.
- `assets/reference-slides/` for visual examples.
- `references/original-design-system/colors_and_type.css` for original tokens.
- `references/original-design-system/slide-shared.css` for original slide chrome.

## Output Naming

Use stable names in the current workspace:

- Deck: `tencent-cloud-ppt-project/output/tencent-cloud-strategic-deck.pptx`
- Preview: `tencent-cloud-ppt-project/previews/slide-NN-<short-title>.png`
- Optional extracted assets:
  `tencent-cloud-ppt-project/input/slide-NN-fragment-<name>.png`

Increment `NN` from the existing deck or state file. If there is no state file,
start at `01`.

