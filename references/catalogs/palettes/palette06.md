---
slug: palette06
name: Periwinkle Motion
name_zh: 蓝调疾影
name_en: Periwinkle Motion
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 长春花蓝铺底，黑曜石稳住主体，烈焰橙突出运动轨迹。
description_en: Periwinkle sets the scene, obsidian grounds the subject, and flaming orange traces the motion.
---

# Periwinkle Motion / 蓝调疾影

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#F1F1FD"
  ink: "#242041"
  primary: "#5142A4"
  support: "#EC674A"
derived_roles:
  surface: "#FFFFFF"
  muted: "#514E6A"
  focus: "#5142A4"
  disabled: "#514E6A"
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
image: assets/palettes/palette06.webp
layout: motion
wordmark: dig
title_zh: MOTION
title_en: MOTION
direction_zh: 让主体居中，像 MOTION 封面那样让大标题横跨画面，在与主体重叠处只保留细描边。用主色和点缀色向右拖出渐淡的残影。底部用三句短文案讲清产品价值，有真实数据时在左下角加一张小图表。
direction_en: Center the subject and set an oversized headline across the canvas, as on the MOTION cover. Keep only the thin letter outlines where the text overlaps the subject. Trail the primary and support colors to the right in fading afterimages. Close with three short benefit statements and add a small chart at lower left only if real data is available.
eyebrow: Performance / 06
colors_zh: 长春花蓝、黑曜石、烈焰橙
colors_en: Periwinkle blue, obsidian, flaming orange
alt_zh: 身穿黑色运动夹克的运动员望向左侧，橙色和蓝紫色残影沿脸部和肩线向右延展
alt_en: An athlete in a black track jacket looks left as orange and violet afterimages trail to the right
```

## Dig UI CSS Tokens

```css
--dig-bg: #F1F1FD;
--dig-bg-soft: #ECECF9;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E2E2EF;
--dig-surface-elevated: #FFFFFF;
--dig-text: #242041;
--dig-text-muted: #514E6A;
--dig-text-soft: #575470;
--dig-accent: #5142A4;
--dig-accent-strong: #3C3184;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #EC674A;
--dig-accent-2-strong: #962F22;
--dig-border: #BEBDCE;
--dig-border-strong: #74728A;
--dig-grid-line: #BEBDCE;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #E0DFED;
--dig-focus: #5142A4;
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
--dig-bg: #1D1B35;
--dig-bg-soft: #222039;
--dig-surface: #24223C;
--dig-surface-strong: #2D2B44;
--dig-surface-elevated: #312F48;
--dig-text: #F1EEFF;
--dig-text-muted: #C2C0D3;
--dig-text-soft: #BCB9CC;
--dig-accent: #BAB5FF;
--dig-accent-strong: #D0CDFF;
--dig-on-accent: #211A39;
--dig-accent-2: #FF9B82;
--dig-accent-2-strong: #FFBFAC;
--dig-border: #525068;
--dig-border-strong: #9E9CB0;
--dig-grid-line: #525068;
--dig-control-bg: #26243E;
--dig-control-bg-hover: #2F2D46;
--dig-focus: #BAB5FF;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:19. The token values are curated for Dig UI.
