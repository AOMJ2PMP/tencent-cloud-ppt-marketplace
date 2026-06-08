# Tencent Cloud PPT Marketplace

This repo is a Codex plugin marketplace for the Tencent Cloud PPT Transformer.
It lets teammates install a one-stop workflow that converts Chinese or English
screenshots into editable English PowerPoint slides using the Tencent Cloud
strategic deck design system.

## Install From GitHub

After this folder is published as a GitHub repo:

```bash
codex plugin marketplace add https://github.com/<org>/<repo> --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

For private repos, use SSH:

```bash
codex plugin marketplace add git@github.com:<org>/<repo>.git --ref main
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

Then open a new Codex thread and call:

```text
@Tencent Cloud PPT Transformer
Append this screenshot to the current project deck.
```

## Install From A Local Clone

If you clone or unzip this marketplace locally:

```bash
codex plugin marketplace add <path-to-this-repo>
codex plugin add tencent-cloud-ppt-transformer@tencent-cloud-ppt
```

## Output Location

The plugin writes relative to the active Codex workspace chosen by the user:

```text
./tencent-cloud-ppt-project/input/
./tencent-cloud-ppt-project/output/tencent-cloud-strategic-deck.pptx
./tencent-cloud-ppt-project/previews/
./tencent-cloud-ppt-project/state/project.json
```

## Packaged Design System

The plugin includes:

- Tencent Cloud design tokens from the original `colors_and_type.css`.
- Shared deck chrome rules from `slide-shared.css`.
- TencentSans W3/W7 font files.
- Tencent Cloud logo and slide background asset.
- Curated reference slides for architecture, roadmap, capability matrix,
  customer story, product screenshot, KPI proof, cover, and agenda layouts.

See [HANDOFF.md](./HANDOFF.md) for the non-technical teammate guide.

