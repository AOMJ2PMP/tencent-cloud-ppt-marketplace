# Source Project Notes

This plugin preserves the important materials from the original Tencent Cloud
strategic deck workflow.

Original repo:

```text
https://github.com/AOMJ2PMP/tencent-cloud-strategic-deck
```

This plugin packages the necessary design-system materials directly, so users
do not need the original creator's local clone or export folder.

Important source files:

```text
design_extract/ppt-test/project/Hybrid Multicloud.html
design_extract/ppt-test/project/colors_and_type.css
design_extract/ppt-test/project/slide-shared.css
design_extract/ppt-test/project/assets/slide-bg.png
design_extract/ppt-test/project/assets/tencent-cloud-logo.png
design_extract/ppt-test/project/fonts/TencentSans-W3.ttf
design_extract/ppt-test/project/fonts/TencentSans-W7.ttf
```

Important workflow behavior from the original project:

- The screenshot's content and layout are used as input.
- The screenshot's visual style is not copied.
- Output copy is translated to English.
- Color is pulled back into the Tencent Cloud blue design system.
- The original HTML deck rendered at 1920 x 1080 and exported PNG previews
  through Playwright.
