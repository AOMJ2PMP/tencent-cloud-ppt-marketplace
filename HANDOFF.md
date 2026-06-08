# Tencent Cloud PPT Transformer Handoff

This marketplace repo contains a Codex plugin that converts screenshots into
editable English PowerPoint slides using the Tencent Cloud strategic deck design
system.

The plugin does not depend on the original creator's local file paths. Each
teammate chooses their own Codex workspace; generated PPT files are written
relative to that workspace.

## Recommended Distribution

Publish the marketplace folder as a GitHub repo. The repo root must contain:

```text
.agents/plugins/marketplace.json
plugins/tencent-cloud-ppt-transformer/
```

After the repo is on GitHub, teammates install it with:

```bash
codex plugin marketplace add https://github.com/<org>/<repo> --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

If the repo is private, use an SSH URL instead:

```bash
codex plugin marketplace add git@github.com:<org>/<repo>.git --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

Codex also accepts the short GitHub form:

```bash
codex plugin marketplace add <org>/<repo> --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

## Local Folder Alternative

If a teammate receives the marketplace as a folder or ZIP, they can install from
the folder they chose:

```bash
codex plugin marketplace add <path-to-cloned-or-unzipped-marketplace>
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

Use a new Codex thread after installing so Codex picks up the plugin skill.

## Daily Use

Open Codex in the workspace where the PPT project should live, then call:

```text
@Tencent Cloud PPT Transformer
Append this screenshot to the current project deck.
```

The plugin workflow writes files relative to that active workspace:

```text
./tencent-cloud-ppt-project/input/
./tencent-cloud-ppt-project/output/tencent-cloud-strategic-deck.pptx
./tencent-cloud-ppt-project/previews/
./tencent-cloud-ppt-project/state/project.json
```

## Rules The Plugin Enforces

- Input screenshots can be Chinese or English.
- Final slide copy must be English.
- Preserve screenshot wording as closely as possible after translation.
- Use the screenshot as content and layout reference, not as visual style.
- Follow Tencent Cloud VI: Tencent blue, TencentSans, top-left blue tab,
  top-right Tencent Cloud logo, title accent bar, white cards, subtle shadows,
  blue technical diagrams.
- Rebuild text and diagrams as editable PPT elements whenever feasible.
- Embed screenshot fragments only when they are meaningful assets, such as
  product UI, customer logos, or complex source diagrams.

## What Is Packaged

The plugin package includes:

```text
plugins/tencent-cloud-ppt-transformer/.codex-plugin/plugin.json
plugins/tencent-cloud-ppt-transformer/skills/screenshot-to-tencent-cloud-slide/
plugins/tencent-cloud-ppt-transformer/assets/brand/
plugins/tencent-cloud-ppt-transformer/assets/reference-slides/
plugins/tencent-cloud-ppt-transformer/references/original-design-system/
```

It preserves the original Tencent Cloud design tokens, TencentSans W3/W7 font
files, Tencent Cloud logo, slide background, shared slide chrome CSS, and
curated reference slides.

