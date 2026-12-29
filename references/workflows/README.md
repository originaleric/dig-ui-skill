# Dig Workflows

Workflow references 定义 agent 在 Dig UI 任务中的执行顺序。

## 可用流程

- `review.md`：按 Dig 规则审查已有 UI。
- `redesign.md`：在保留产品意图的前提下改进界面。
- `execution.md`：生成或审查 execution、runtime、observability、agent run 页面。
- `image-reference.md`：使用视觉参考，但不复制无关风格系统。

- [marketing.md](marketing.md)：官网、功能、发布、公开定价及获客页面共用的营销判断；局部任务只应用相关规则。
- [marketing/landing-page.md](marketing/landing-page.md)：landing page / landing-page / 落地页 / 着陆页入口，负责访问承诺、内容深度、转化路径与专项验收；与领域通则共用一次执行。

按实际目的和范围路由，不只看 legacy `page_type`；与 review/redesign/image-reference 组合时只理解一次上下文并输出一次 Dig Read。普通操作界面不加载营销流程，普通官网不默认加载 landing-page 模块。
