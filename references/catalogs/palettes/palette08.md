---
slug: palette08
name: Charcoal Ember
name_zh: 炭墨余焰
name_en: Charcoal Ember
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 炭墨黑、燕麦白和焰火橙提供主骨架，青蓝环境光衬托产品特写。
description_en: Charcoal, oatmeal, and fireworks orange define the structure, with deep teal light supporting product photography.
---

# Charcoal Ember / 炭墨余焰

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#F5F1E8"
  ink: "#232522"
  primary: "#963812"
  support: "#3D7E91"
derived_roles:
  surface: "#FFFFFF"
  muted: "#51524E"
  focus: "#963812"
  disabled: "#51524E"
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
image: assets/palettes/palette08.webp
layout: ember
wordmark: dig
eyebrow_zh: 无线耳机充电盒
eyebrow_en: Wireless charging case
title_zh: 用一束光刻出产品轮廓
title_en: Reveal the product with a single light
direction_zh: 保持产品的真实比例，用轮廓光和反光刻出结构。中央方形取景框内清晰，框外渐进虚化。用细引线标注真实细节，把短标语排在同一画布的左下角，右下角可放已有的产品编号。
direction_en: Preserve the product’s real proportions and define its shape with rim light and reflections. Keep the center square in focus and gradually blur the area outside it. Use fine leader lines for real details. Set a short slogan at lower left on the same canvas and include an existing product number at lower right if useful.
colors_zh: 炭墨黑、燕麦白、焰火橙、珊瑚青
colors_en: Charcoal black, oatmeal white, fireworks orange, deep teal
alt_zh: 平盖炭黑耳机盒映出橙色轮廓光与深青蓝反光
alt_en: A flat-lidded charcoal earbud case rim-lit in hot orange and reflected deep teal
```

## Dig UI CSS Tokens

```css
--dig-bg: #F5F1E8;
--dig-bg-soft: #F0EDE4;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E5E2D9;
--dig-surface-elevated: #FFFFFF;
--dig-text: #232522;
--dig-text-muted: #51524E;
--dig-text-soft: #585854;
--dig-accent: #963812;
--dig-accent-strong: #772A0E;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #3D7E91;
--dig-accent-2-strong: #245567;
--dig-border: #C0BEB6;
--dig-border-strong: #75756F;
--dig-grid-line: #C0BEB6;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #E3E0D7;
--dig-focus: #963812;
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
--dig-bg: #1A2224;
--dig-bg-soft: #1F2728;
--dig-surface: #22292B;
--dig-surface-strong: #2A3132;
--dig-surface-elevated: #2F3636;
--dig-text: #F4EFE4;
--dig-text-muted: #C4C2BA;
--dig-text-soft: #BEBCB4;
--dig-accent: #FFAA77;
--dig-accent-strong: #FFC098;
--dig-on-accent: #2A160E;
--dig-accent-2: #5999AE;
--dig-accent-2-strong: #A1D1DE;
--dig-border: #505554;
--dig-border-strong: #9F9F99;
--dig-grid-line: #505554;
--dig-control-bg: #232B2C;
--dig-control-bg-hover: #2D3334;
--dig-focus: #FFAA77;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:27. The token values are curated for Dig UI.
