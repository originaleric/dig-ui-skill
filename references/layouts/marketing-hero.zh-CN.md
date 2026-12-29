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
    description: 主标题与主 CTA 组；副标题仅用于补充标题未表达的价值或上下文。
  hero_visual:
    required: false
    role: supporting
    description: 可选产品截图、mockup 或能力矩阵；不用时省略整个节点。
  proof_strip:
    required: false
    role: summary
    description: 有依据的客户 logo、指标或信任背书；缺少材料时省略。
  feature_grid:
    required: false
    role: supporting
    description: 3-4 个核心能力卡片，非首屏主体。
```

## Applicable Scenarios

- 产品官网首页、功能发布页首屏
- 需要明确 value prop 与主要动作的 landing；次 CTA 按需要提供
- 品牌叙事 + 产品 mock 并重的入口页

## Avoid When

- 已登录控制台首页（用 dashboard-overview）
- 单功能详解长页（用 split-feature-showcase）
- 纯文档或错误态

## Recommended Catalogs

dig — 默认产品语言；editorial — 品牌叙事页；apple — 高端产品发布

## Layout Rules

- 存在直接子级 `hero_visual` slot 时，桌面端使用约 55% 文案 / 45% 视觉的 asymmetric split；省略该 slot 时使用全宽单列，不保留空视觉列或列间占位。
- 主标题必须是首屏最大文字块，不允许装饰抢主导。
- 主 CTA 在左或上（LTR 阅读习惯）；次 CTA 仅在有用时提供并保持从属。官网保留合理导航与多入口，不强制双 CTA。
- 有真实依据时在 hero 下方放置克制的 proof strip；缺少材料时省略该可选 slot 及其占位，不做第二 hero。
- feature grid 最多 4 列，每格单一信息点，不允许卡片套卡片。
- 不允许把整个首屏做成一张大卡片。

## Responsive Rules

- Desktop：topbar → hero（有视觉时 headline + visual 双列，无视觉时 headline 全宽单列）→ 可选 proof strip → 可选 feature grid。
- Tablet：topbar → headline 全宽 → visual（仅存在时）→ 可选 proof → 可选 feature；不保留空视觉行。
- Mobile：topbar 简化；headline 全宽；CTA 全宽堆叠；visual 仅存在时缩略；可选 feature 单列。
- 移动端主 CTA 最小高度 44px，不隐藏核心操作。

## Content Guidance

营销内容判断读取 [Marketing](../workflows/marketing.md)，单目标获客任务再按需读取 [Landing Page](../workflows/marketing/landing-page.md)；仅应用当前任务范围。

此 recipe 负责首屏，不等同于整张落地页；组合其他区块时保持单 H1 与共享 shell，副标题和证明按需出现。

下方骨架仅演示结构；其中的名称、客户 logo、数字、价格、承诺和占位链接均非已核实的产品事实或真实接入。交付时替换为有依据内容与有效目标，或省略可选示例。

下方骨架展示有视觉情形。无视觉时省略整个直接子节点 `[data-slot="hero_visual"]`（包括空 aside），保留 `.dig-hero-grid` 与 `.dig-hero-copy`；不要只清空或视觉隐藏占位节点。slot 是否存在是布局分支的依据，无需额外 variant 标记；增删节点时同一 recipe 自动切换。两种情形均沿用窄容器堆叠规则。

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

现有 `.layout-marketing-hero` 根节点负责声明 `layout-viewport` inline-size 容器，无需外部查询 wrapper。900px / 600px 断点测量该根节点的内容区（不含 padding 与 border）；即使放在宽页面或同名外层容器内，也按当前实例的可用宽度响应。声明保留在根节点，使其成为被查询 grid 与 CTA 的祖先。宿主按正常布局分配横向空间（块级填满、已分配的 grid 轨道或 flex 空间），不依赖容器内文案撑出 shrink-to-fit 宽度。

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

- 在根节点内容区大于 900px 时分别检查原骨架和删除整个 `hero_visual` 节点后的骨架：前者保持图文双列，后者只有一条轨道且文案铺满可用 grid 宽度，右侧无空列。
- 在同一实例中移除再插回视觉节点，不修改 class：布局应随 slot 存在性切换，CTA 顺序不变。
- 在根节点内容区 900px 及以下检查两种情形：均为单列，仅存在的视觉排在文案后；根节点内容区 600px 及以下保持 CTA 堆叠并检查横向溢出。
- 两种 slot 情形均检查 dark/light 与长短本地化文案；可选 proof/feature 的有无不应改变 hero 列数判断。
- 直接使用 recipe 的 HTML/CSS，不加外部查询容器，在 375px / 600px 视口验证；再放入窄普通 wrapper、grid/flex 区域和更宽的同名外层容器，均由根节点自身测量。在同一实例中跨越内容区 900px / 600px 断点，并检查有/无视觉两种情形。
