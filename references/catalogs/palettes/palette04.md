---
slug: palette04
name: Charcoal & Fireworks
name_zh: 炭墨焰火
name_en: Charcoal & Fireworks
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 炭墨黑与燕麦白形成鲜明对比，焰火橙勾勒球员的挥拍轨迹。
description_en: Charcoal and oatmeal frame the player in motion, with a trail of fireworks orange.
---

# Charcoal & Fireworks / 炭墨焰火

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#F7F1E7"
  ink: "#2C221D"
  primary: "#973A13"
  support: "#F48655"
derived_roles:
  surface: "#FFFFFF"
  muted: "#595049"
  focus: "#973A13"
  disabled: "#595049"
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
image: assets/palettes/palette04.webp
layout: court
wordmark: dig
title_zh: ELEGANCE IN MOTION
title_en: ELEGANCE IN MOTION
direction_zh: 让主体向右运动，用高对比拖影勾勒轨迹。左侧用窄体粗字分行排出短标语，英文用大写。下方放主操作，有真实的性能指标时在右下角突出一项。
direction_en: Capture the subject moving right with a contrasting streak tracing its path. Stack a short slogan in bold condensed type on the left, using capitals for English. Place the main action below it and feature one verified performance metric at lower right if available.
eyebrow: SS / 26 — Players Collection
intro_zh: 从清晨的第一记发球，到夜灯下的最后一拍。
intro_en: A tennis club for early risers, late hitters and everyone in between.
colors_zh: 炭墨黑、燕麦白、焰火橙
colors_en: Charcoal black, oatmeal white, fireworks orange
alt_zh: 网球运动员向右跨步迎球，焰火橙拖影掠过深色球场
alt_en: A tennis player lunges to the right for a forehand, trailing orange light across a dark court
```

## Dig UI CSS Tokens

```css
--dig-bg: #F7F1E7;
--dig-bg-soft: #F3ECE3;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E8E2D8;
--dig-surface-elevated: #FFFFFF;
--dig-text: #2C221D;
--dig-text-muted: #595049;
--dig-text-soft: #5F5650;
--dig-accent: #973A13;
--dig-accent-strong: #782A0B;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #F48655;
--dig-accent-2-strong: #904722;
--dig-border: #C4BDB4;
--dig-border-strong: #7B736C;
--dig-grid-line: #C4BDB4;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #E6DFD6;
--dig-focus: #973A13;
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
--dig-bg: #201815;
--dig-bg-soft: #251D19;
--dig-surface: #281F1C;
--dig-surface-strong: #302824;
--dig-surface-elevated: #352D29;
--dig-text: #F8EEE1;
--dig-text-muted: #C8BFB4;
--dig-text-soft: #C2B8AE;
--dig-accent: #FFAC7B;
--dig-accent-strong: #FFC098;
--dig-on-accent: #2A160E;
--dig-accent-2: #F99061;
--dig-accent-2-strong: #FFBB95;
--dig-border: #564E48;
--dig-border-strong: #A49B91;
--dig-grid-line: #564E48;
--dig-control-bg: #29211E;
--dig-control-bg-hover: #322A26;
--dig-focus: #FFAC7B;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:12. The token values are curated for Dig UI.
