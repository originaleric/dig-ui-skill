---
slug: palette05
name: Sage & Lemon
name_zh: 鼠尾草与柠檬
name_en: Sage & Lemon
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 鼠尾草灰和亚麻白适合长文阅读，柠檬黄点亮插图和普通提示。
description_en: Sage gray and linen white support long reading, with lemon yellow for illustration and gentle highlights.
---

# Sage & Lemon / 鼠尾草与柠檬

## Palette Contract

```yaml
best_for:
  - documentation
  - onboarding
anchors:
  canvas: "#F6F4EA"
  ink: "#242D25"
  primary: "#3E604B"
  support: "#D4C953"
derived_roles:
  surface: "#FFFFFF"
  muted: "#525950"
  focus: "#3E604B"
  disabled: "#525950"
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
image: assets/palettes/palette05.webp
layout: sage
wordmark: dig
title_zh: 让光进来，让时间慢下来。
title_en: Let the light in. Let time slow down.
direction_zh: 参考瓷器与亚麻的静物构图，保留自然光影、材质和主体周围的留白。用配色中的点缀色从两侧轻轻铺开荧光。左下角用纤细的无衬线字排两行标语，右侧用细线和短标签呼应材质细节。
direction_en: Borrow the ceramic and linen still life’s texture, natural shadows and space around the subject. Let a soft glow in the palette’s support color spill in from both sides. Set a two-line slogan in light sans-serif type at lower left and pair short labels with fine lines on the right.
intro_zh: 鼠尾草与柠檬
intro_en: Sage & Lemon
colors_zh: 鼠尾草灰、亚麻白、柠檬黄
colors_en: Sage gray, linen white, lemon yellow
alt_zh: 两只暖白瓷瓶、绿枝与一片柠檬置于鼠尾草色亚麻布上，柠檬黄光晕从两侧漫入
alt_en: Two ivory ceramic vases, a leafy sprig and a lemon wedge on sage linen, washed in a soft yellow glow
```

## Dig UI CSS Tokens

```css
--dig-bg: #F6F4EA;
--dig-bg-soft: #F1F0E6;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E6E5DB;
--dig-surface-elevated: #FFFFFF;
--dig-text: #242D25;
--dig-text-muted: #525950;
--dig-text-soft: #585F56;
--dig-accent: #3E604B;
--dig-accent-strong: #304D3A;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #D4C953;
--dig-accent-2-strong: #625911;
--dig-border: #C2C2B9;
--dig-border-strong: #767B72;
--dig-grid-line: #C2C2B9;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #E4E3D9;
--dig-focus: #3E604B;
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
--dig-bg: #1C2520;
--dig-bg-soft: #212924;
--dig-surface: #242C27;
--dig-surface-strong: #2C342F;
--dig-surface-elevated: #313933;
--dig-text: #F3F1E8;
--dig-text-muted: #C4C4BC;
--dig-text-soft: #BDBEB6;
--dig-accent: #A8C4A6;
--dig-accent-strong: #C0D8BC;
--dig-on-accent: #1C2520;
--dig-accent-2: #DAD061;
--dig-accent-2-strong: #F5ECA3;
--dig-border: #525852;
--dig-border-strong: #9FA19A;
--dig-grid-line: #525852;
--dig-control-bg: #252E29;
--dig-control-bg-hover: #2E3631;
--dig-focus: #A8C4A6;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:15. The token values are curated for Dig UI.
