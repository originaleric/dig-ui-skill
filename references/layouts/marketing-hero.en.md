---
name: Marketing Hero
name_zh: 营销首屏
slug: marketing-hero
page_type: marketing
task_type: marketing
default_catalog: dig
status: draft
recommended_catalogs: dig, mono, editorial
description_zh: 产品官网或功能发布首屏，大标题 + 主 CTA + 辅助信息列。
description_en: Product landing hero with headline, primary CTA, and supporting proof column.
---

## Slots

```yaml
slots:
  topbar:
    required: true
    role: navigation
    description: 品牌、主导航、登录/试用入口。
  hero_headline:
    required: true
    role: main
    description: Headline and primary CTA group; add a subtitle only for value or context the headline does not convey.
  hero_visual:
    required: false
    role: supporting
    description: Optional product screenshot, mockup, or capability matrix; omit the entire node when unused.
  proof_strip:
    required: false
    role: summary
    description: Sourced customer logos, metrics, or endorsements; omit when unavailable.
  feature_grid:
    required: false
    role: supporting
    description: 3-4 个核心能力卡片，非首屏主体。
```

## Applicable Scenarios

- 产品官网首页、功能发布页首屏
- Focused landing pages with a clear primary action; secondary CTA is optional
- 品牌叙事 + 产品 mock 并重的入口页

## Avoid When

- 已登录控制台首页（用 dashboard-overview）
- 单功能详解长页（用 split-feature-showcase）
- 纯文档或错误态

## Recommended Catalogs

dig — 默认产品语言；editorial — 品牌叙事页；apple — 高端产品发布

## Layout Rules

- With a direct `hero_visual` slot, use a desktop asymmetric split: approximately 55% copy and 45% visual. Without it, use one full-width content column; retain no empty visual track or column gap.
- 主标题必须是首屏最大文字块，不允许装饰抢主导。
- Keep the primary CTA first (left/top in LTR). Add a subordinate secondary CTA only when useful; homepages retain appropriate navigation and multiple entries.
- When sourced proof exists, place the restrained proof strip below the hero; otherwise omit this optional slot and its spacing.
- feature grid 最多 4 列，每格单一信息点，不允许卡片套卡片。
- 不允许把整个首屏做成一张大卡片。

## Responsive Rules

- Desktop: topbar → hero (copy + visual split when present; copy-only single column otherwise) → optional proof strip → optional feature grid.
- Tablet: topbar → full-width headline → visual only when present → optional proof → optional feature grid; never create an empty visual row.
- Mobile: simplified topbar; full-width headline; stacked full-width CTAs; compact visual only when present; optional features in one column.
- 移动端主 CTA 最小高度 44px，不隐藏核心操作。

## Content Guidance

For marketing decisions, read [Marketing](../workflows/marketing.md); focused acquisition work also uses [Landing Page](../workflows/marketing/landing-page.md). Apply only the current task scope.

This recipe owns the first screen, not the entire landing page. Compose page sections with one H1 and shared shell. Keep unnecessary subtitles/proof absent.

The skeleton below is a structural demonstration. Names, customer logos, numbers, prices, promises, and placeholder links are not verified product facts or working integrations. Replace with sourced content and real destinations, or omit optional examples before delivery.

The skeleton shows the visual-present case. For copy-only use, omit the entire direct child `[data-slot="hero_visual"]` (including any empty aside), retaining `.dig-hero-grid` and `.dig-hero-copy`. Do not merely clear or visually hide a retained placeholder: slot presence owns the layout choice. No extra variant flag is needed; adding/removing the node updates the same recipe automatically. Both cases keep existing narrow-container stacking.

## Implementation Skeleton

```html
<section class="layout-skeleton layout-marketing-hero" data-layout="marketing-hero">
  <header class="dig-topbar" data-slot="topbar">
    <div class="dig-brand-mark">Dig</div>
    <nav class="dig-control-row">
      <a class="dig-button-secondary" href="#">Docs</a>
      <button class="dig-button-primary">Start free</button>
    </nav>
  </header>

  <div class="dig-hero-grid">
    <div class="dig-hero-copy" data-slot="hero_headline">
      <p class="dig-kicker">Agent orchestration</p>
      <h1 class="dig-hero-title">把工作流变成运行中的系统</h1>
      <p class="dig-body">部署、观测、迭代 — 一套控制平面覆盖从 prototype 到 production 的全链路。</p>
      <div class="dig-control-row dig-hero-cta">
        <button class="dig-button-primary">Deploy now</button>
        <button class="dig-button-secondary">View demo</button>
      </div>
    </div>
    <aside class="dig-surface dig-hero-visual" data-slot="hero_visual">
      <p class="dig-kicker">Live preview</p>
      <div class="dig-visual-block">
        <span class="dig-tag">Running</span>
        <span class="dig-stat-value">12 agents</span>
        <span class="dig-meta">3 workflows · 98.2% success</span>
      </div>
    </aside>
  </div>

  <section class="dig-proof-strip" data-slot="proof_strip">
    <span class="dig-meta">Trusted by teams shipping weekly</span>
    <div class="dig-proof-logos">
      <span class="dig-tag">Acme</span>
      <span class="dig-tag">Northwind</span>
      <span class="dig-tag">Contoso</span>
      <span class="dig-tag">Fabrikam</span>
    </div>
  </section>

  <section class="dig-feature-grid" data-slot="feature_grid">
    <article class="dig-surface">
      <p class="dig-kicker">Observe</p>
      <h3 class="dig-panel-title">Real-time traces</h3>
      <p class="dig-body">Every run logged with structured context.</p>
    </article>
    <article class="dig-surface">
      <p class="dig-kicker">Deploy</p>
      <h3 class="dig-panel-title">One-click rollout</h3>
      <p class="dig-body">Promote from staging without drift.</p>
    </article>
    <article class="dig-surface">
      <p class="dig-kicker">Scale</p>
      <h3 class="dig-panel-title">Elastic workers</h3>
      <p class="dig-body">Burst capacity when queues spike.</p>
    </article>
  </section>
</section>
```

## Structural Notes

The existing `.layout-marketing-hero` root owns the `layout-viewport` inline-size container; no external query wrapper is required. The 900px/600px thresholds measure this root’s content box (excluding padding and borders), so a narrow instance inside a wide page or same-named outer container responds to its own available width. Keep the declaration on the root, which is an ancestor of the queried grid and CTAs. The host assigns normal inline space (block fill, an allocated grid track, or flex space); do not rely on the contained content to establish a shrink-to-fit width.

```css
.layout-marketing-hero {
  container-type: inline-size;
  container-name: layout-viewport;
  display: grid;
  gap: var(--dig-space-6);
  padding: var(--dig-space-4);
}

.dig-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--dig-grid-gutter);
  align-items: center;
}

.dig-hero-grid:has(> [data-slot="hero_visual"]) {
  grid-template-columns: minmax(0, 1.1fr) minmax(240px, 0.9fr);
}

.dig-hero-copy {
  display: flex;
  flex-direction: column;
  gap: var(--dig-space-4);
}

.dig-hero-cta {
  margin-top: var(--dig-space-2);
}

.dig-hero-visual {
  min-height: 220px;
  display: flex;
  flex-direction: column;
  gap: var(--dig-space-4);
}

.dig-visual-block {
  display: flex;
  flex-direction: column;
  gap: var(--dig-space-3);
  flex: 1;
  justify-content: center;
}

.dig-proof-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--dig-space-4);
  padding: var(--dig-space-4) 0;
  border-top: 1px solid var(--dig-border);
  border-bottom: 1px solid var(--dig-border);
}

.dig-proof-logos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--dig-space-2);
}

.dig-feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--dig-grid-gutter);
}

@container layout-viewport (max-width: 900px) {
  .dig-hero-grid,
  .dig-hero-grid:has(> [data-slot="hero_visual"]) {
    grid-template-columns: minmax(0, 1fr);
  }

  .dig-feature-grid {
    grid-template-columns: 1fr;
  }
}

@container layout-viewport (max-width: 600px) {
  .dig-hero-cta {
    flex-direction: column;
    width: 100%;
  }

  .dig-hero-cta .dig-button-primary,
  .dig-hero-cta .dig-button-secondary {
    width: 100%;
  }
}
```

## QA Notes

- 首屏 5 秒内能否读出产品价值主张。
- 主 CTA 是否足够突出但不压过标题。
- 切换 mono / editorial catalog 后层次是否仍清晰。
- 移动端是否出现横向滚动。
- feature 区是否像第二 hero（应避免）。

- At a recipe root content-box width above 900px, test both the original skeleton and removal of the entire `hero_visual` node: the former retains the copy/visual split, while the latter has one track and copy spans the available grid width without a blank right column.
- Remove and reinsert the visual node in the same instance without changing classes: the layout follows slot presence and CTA order remains stable.
- At root content-box widths of 900px and below, test both cases: one track; visual follows copy only when present. At root content-box widths of 600px and below, preserve stacked CTAs and check horizontal overflow.
- Repeat the two slot cases in dark/light and with short/long localized copy; verify optional proof/features do not influence the hero column decision.
- Use the recipe HTML and CSS directly, with no external query container, at 375px/600px viewport widths. Then place it in a narrow plain wrapper, grid/flex region, and a wider same-named outer container; the root owns measurement in every case. Resize the same instance across the 900px/600px content-box boundaries with and without its visual slot.
