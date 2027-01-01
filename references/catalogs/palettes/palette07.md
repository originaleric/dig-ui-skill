---
slug: palette07
name: Sky & Coral
name_zh: 天青落日
name_en: Sky & Coral
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 天青蓝和云絮白带来通透感，珊瑚落日橙集中在首屏视觉。
description_en: Sky blue and cloud white create an airy base, with coral sunset concentrated in the hero visual.
---

# Sky & Coral / 天青落日

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#F2F7FC"
  ink: "#14253D"
  primary: "#244FA9"
  support: "#DF654F"
derived_roles:
  surface: "#FFFFFF"
  muted: "#455367"
  focus: "#244FA9"
  disabled: "#455367"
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
image: assets/palettes/palette07.webp
layout: sky
wordmark: dig
title_zh: 让灵感化作惊艳的画面
title_en: Turn Your Ideas Into Stunning Visuals
direction_zh: 让半透明主体悬浮在渐变背景中，以点缀色突出主体。让右缘逐渐碎成疏密不一的细粒，向右飘散并淡出。左下角用高对比衬线字分行排标语，给粒子留出空间。减少动态效果时保留静态消散轮廓。
direction_en: Float a translucent form in the support color against a gradient. Let its right edge dissolve into fine particles of varying density that drift right and fade. Set the slogan in high-contrast serif type at lower left, clear of the particles. Preserve the dissolving silhouette as a still image for reduced motion.
intro_zh: 用天青蓝铺开天空，让珊瑚橙在云间散开。
intro_en: Blend sky blue, cloud white and sunset coral into a palette of your own.
colors_zh: 天青蓝、云絮白、珊瑚落日橙
colors_en: Sky blue, cloud white, coral sunset orange
alt_zh: 天青色渐变中悬浮着半透明的珊瑚色褶瓣，右缘碎成蓝紫与橙色微粒
alt_en: A translucent coral bloom floats in a blue sky, dissolving into violet and orange particles on the right
```

## Dig UI CSS Tokens

```css
--dig-bg: #F2F7FC;
--dig-bg-soft: #EDF2F8;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E2E7EE;
--dig-surface-elevated: #FFFFFF;
--dig-text: #14253D;
--dig-text-muted: #455367;
--dig-text-soft: #4C5A6D;
--dig-accent: #244FA9;
--dig-accent-strong: #193B85;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #DF654F;
--dig-accent-2-strong: #9B3A2A;
--dig-border: #BAC2CC;
--dig-border-strong: #6B7787;
--dig-grid-line: #BAC2CC;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #DFE5EC;
--dig-focus: #244FA9;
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
--dig-bg: #121D30;
--dig-bg-soft: #172235;
--dig-surface: #1A2537;
--dig-surface-strong: #222D3F;
--dig-surface-elevated: #273244;
--dig-text: #EDF4FF;
--dig-text-muted: #BDC5D1;
--dig-text-soft: #B6BECB;
--dig-accent: #A8C9FF;
--dig-accent-strong: #BED7FF;
--dig-on-accent: #14253D;
--dig-accent-2: #FF9079;
--dig-accent-2-strong: #FFC0B3;
--dig-border: #495364;
--dig-border-strong: #98A0AE;
--dig-grid-line: #495364;
--dig-control-bg: #1B2639;
--dig-control-bg-hover: #252F42;
--dig-focus: #A8C9FF;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:22. The token values are curated for Dig UI.
