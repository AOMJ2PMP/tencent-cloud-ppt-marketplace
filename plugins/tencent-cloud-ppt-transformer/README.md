# Tencent Cloud PPT Transformer

This Codex plugin is a one-stop workflow for turning screenshots into an
editable English PowerPoint deck using the Tencent Cloud strategic deck design
system.

## For teammates

1. Install the marketplace from GitHub:

```bash
codex plugin marketplace add https://github.com/<org>/<repo> --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

For a private repo, use an SSH URL:

```bash
codex plugin marketplace add git@github.com:<org>/<repo>.git --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

2. Start a new Codex thread after installing, open the workspace where the PPT
should live, and use:

```text
@Tencent Cloud PPT Transformer
Append this screenshot to the current project deck.
```

3. The workflow keeps one project PPTX relative to the active Codex workspace
and appends one new numbered slide per screenshot:

```text
./tencent-cloud-ppt-project/output/tencent-cloud-strategic-deck.pptx
```

## What Is Preserved

- Original Tencent Cloud design tokens from `colors_and_type.css`.
- Shared deck chrome from `slide-shared.css`.
- TencentSans W3/W7 font files.
- Tencent Cloud logo and slide background asset.
- Curated reference slides covering cover, agenda, architecture, roadmap,
  capability matrix, product screenshot, KPI proof, and customer story layouts.

## Output Contract

- Screenshot content can be Chinese or English.
- Final slide copy must be English.
- Preserve source wording as closely as possible after translation.
- Use screenshot imagery only when it carries meaning; rebuild text, boxes,
  arrows, chips, and diagrams as editable PPT elements whenever feasible.
- Render and visually inspect the generated slide before handing off the PPTX.
