---
slug: palette02
name: Electric Glacier
name_zh: 电光冰川
name_en: Electric Glacier
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 深蓝打底，冰川青从折射边缘透出，熔金橙聚焦主体。
description_en: Deep blue sets the base, glacier cyan catches the reflected light, and molten orange draws the eye.
---

# Electric Glacier / 电光冰川

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#EEF7FC"
  ink: "#10243A"
  primary: "#004D87"
  support: "#D94E06"
derived_roles:
  surface: "#FFFFFF"
  muted: "#415166"
  focus: "#005D95"
  disabled: "#415166"
  overlay: "rgba(0, 0, 0, 0.42)"
site_roles:
  page_background: "{anchors.canvas}"
  headline: "{anchors.ink}"
  body_text: "{anchors.ink}"
  muted_text: "derived_roles.muted"
  cta_background: "{anchors.primary}"
  cta_text: "#FFFFFF"
  card_background: "derived_roles.surface"
  card_text: "{anchors.ink}"
  link: "{anchors.primary}"
  illustration_highlight: "{anchors.support}"
  focus_ring: "derived_roles.focus"
  disabled_text: "derived_roles.disabled"
  overlay: "derived_roles.overlay"
derivation:
  method: manual-curated-stops
```

## Palette Showcase

```yaml
image: assets/palettes/palette02.webp
layout: immersive
wordmark: dig
eyebrow: Open to new collaborations
approach: Our design approach
disciplines: Strategy | Branding | Digital Design | Motion & Light
action_intro: Let's build something luminous
action_label: Start a project
title_zh: Brands that glow beyond the screen
title_en: Brands that glow beyond the screen
direction_zh: 桌面预览中，左侧主体与玻璃光环交叠，折射光勾勒轮廓。右侧留白承托无衬线大标题和短介绍，主操作位于右下方。窄屏先展示主视觉，再接文案和主操作。让图文共用一张画布，按实际素材调整裁切、换行与间距。
direction_en: In the desktop preview, the subject overlaps a glass halo on the left, with refracted light tracing its silhouette. Open space on the right holds a large sans-serif headline and a short introduction, with the primary action at the lower right. On narrow screens, the visual comes first, followed by the copy and primary action. Keep everything on one canvas, adapting the crop, line breaks and spacing to the actual content.
intro_en: dig gives AI coding agents layouts, component patterns, and palettes to build consistent interfaces.
colors_zh: 电光蓝、冰川青、熔金橙
colors_en: Electric blue, glacier cyan, molten gold orange
alt_zh: 钴蓝色玻璃环折射出橙光，映亮人物的侧脸和抬起的手
alt_en: A cobalt glass halo refracts orange light across a face in profile and a raised hand
```

## Dig UI CSS Tokens

```css
--dig-bg: #EEF7FC;
--dig-bg-soft: #E8F3F9;
--dig-surface: #FFFFFF;
--dig-surface-strong: #DAE9F4;
--dig-surface-elevated: #FFFFFF;
--dig-text: #10243A;
--dig-text-muted: #415166;
--dig-text-soft: #48576C;
--dig-accent: #004D87;
--dig-accent-strong: #003865;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #D94E06;
--dig-accent-2-strong: #993A0B;
--dig-border: #B4C7D5;
--dig-border-strong: #677587;
--dig-grid-line: #B4C7D5;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #DBEAF4;
--dig-focus: #005D95;
--dig-success: #23613D;
--dig-warning: #744507;
--dig-danger: #9C2940;
--dig-info: #284F8A;
--dig-font-sans: Inter, ui-sans-serif, system-ui, sans-serif;
--dig-text-5xl: 56px;
--dig-radius-md: 12px;
--dig-radius-pill: 999px;
```

## Dig UI Dark Tokens

```css
--dig-bg: #101C30;
--dig-bg-soft: #152135;
--dig-surface: #182437;
--dig-surface-strong: #202C3F;
--dig-surface-elevated: #253144;
--dig-text: #EDF6FF;
--dig-text-muted: #BCC6D1;
--dig-text-soft: #B6C0CB;
--dig-accent: #83CBF3;
--dig-accent-strong: #ADE2FF;
--dig-on-accent: #122445;
--dig-accent-2: #FF985E;
--dig-accent-2-strong: #FFC19C;
--dig-border: #475264;
--dig-border-strong: #97A1AE;
--dig-grid-line: #475264;
--dig-control-bg: #1A2539;
--dig-control-bg-hover: #232F42;
--dig-focus: #83CBF3;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:04. The blue and orange color roles were refined against [the selected glass-reflection reference](https://www.pinterest.com/pin/445504588153910473/).
