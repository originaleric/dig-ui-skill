---
slug: palette03
name: Midnight Neon
name_zh: 午夜霓虹
name_en: Midnight Neon
kind: color-palette-catalog
category: palettes
token_contract: palette_v1
status: active
description_zh: 午夜靛蓝与冰沙白建立对比，霓虹钴蓝负责交互，炫彩洋红聚焦视觉细节。
description_en: Midnight indigo and icy white set the contrast, cobalt guides actions, and magenta marks visual details.
---

# Midnight Neon / 午夜霓虹

## Palette Contract

```yaml
best_for:
  - product showcase
  - feature launch
anchors:
  canvas: "#F2F4FF"
  ink: "#192142"
  primary: "#254DC3"
  support: "#D22677"
derived_roles:
  surface: "#FFFFFF"
  muted: "#494F6C"
  focus: "#254DC3"
  disabled: "#494F6C"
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
image: assets/palettes/palette03.webp
layout: midnight
wordmark: dig
title_zh: 身体的信号，AI 帮你读懂
title_en: Your health, decoded by AI.
direction_zh: 在主视觉内居中展示完整主体。若展示移动应用，可用正面 iPhone 呈现真实界面。从主体后方放射光束，两侧浮卡突出已有功能。用两行标语和斜体衬线字强调重点。
direction_en: Center the complete subject within the visual. For a mobile app, show the real interface on a front-facing iPhone. Fan light rays out behind it and use floating cards for real features. Emphasize the key phrase of a two-line slogan in italic serif type.
intro_zh: 从昨夜的睡眠到此刻的心率，一眼看懂今天的状态。
intro_en: From last night’s sleep to your pulse right now, see your day at a glance.
colors_zh: 午夜靛蓝、冰沙白、霓虹钴蓝、炫彩洋红
colors_en: Midnight indigo, icy white, neon cobalt blue, vivid magenta
alt_zh: 钴蓝光束从一台完整的正面 iPhone 后方散开，屏幕上是蓝白渐变的 dig AI 健康助手
alt_en: Cobalt rays fan out behind a centered iPhone displaying the blue and white dig AI health assistant
```

## Dig UI CSS Tokens

```css
--dig-bg: #F2F4FF;
--dig-bg-soft: #EDEFFB;
--dig-surface: #FFFFFF;
--dig-surface-strong: #E2E4F1;
--dig-surface-elevated: #FFFFFF;
--dig-text: #192142;
--dig-text-muted: #494F6C;
--dig-text-soft: #4F5671;
--dig-accent: #254DC3;
--dig-accent-strong: #19369B;
--dig-on-accent: #FFFFFF;
--dig-accent-2: #D22677;
--dig-accent-2-strong: #9E225B;
--dig-border: #BCBFD0;
--dig-border-strong: #6E738C;
--dig-grid-line: #BCBFD0;
--dig-control-bg: #FFFFFF;
--dig-control-bg-hover: #E0E2EF;
--dig-focus: #254DC3;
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
--dig-bg: #10152D;
--dig-bg-soft: #151A32;
--dig-surface: #181D34;
--dig-surface-strong: #20263D;
--dig-surface-elevated: #252A41;
--dig-text: #EEF4FF;
--dig-text-muted: #BDC3D1;
--dig-text-soft: #B6BCCA;
--dig-accent: #9EBCFF;
--dig-accent-strong: #B7CEFF;
--dig-on-accent: #151C3B;
--dig-accent-2: #FC75BF;
--dig-accent-2-strong: #FFA7D5;
--dig-border: #484D62;
--dig-border-strong: #979DAD;
--dig-grid-line: #484D62;
--dig-control-bg: #1A1F36;
--dig-control-bg-hover: #23283F;
--dig-focus: #9EBCFF;
--dig-success: #9ADBAE;
--dig-warning: #FFCF80;
--dig-danger: #FFAAAA;
--dig-info: #9DCCFF;
```

## Source

The color combination references [the Toutiao video](https://www.toutiao.com/video/7712626224417226792) at 00:09. The token values are curated for Dig UI.
