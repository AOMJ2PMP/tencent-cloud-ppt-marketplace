# Templates

This folder intentionally starts with reference assets rather than a fixed
PowerPoint master. The active workflow should create or update a single project
PPTX in the current Codex workspace using the `@presentations` plugin and the
design rules in `skills/screenshot-to-tencent-cloud-slide/references/`.

If a team later standardizes on an official `.pptx` master, place it here as:

```text
tencent-cloud-master.pptx
```

Then update the skill to use template-following mode for exact master reuse.

