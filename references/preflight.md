# Dig Pre-Flight Check

生成、改造或审查 UI 交付前，按当前任务与交付范围使用本文件复查。审查时将发现的不符合项写入审查结果。

## 必查项

- 页面生成或审查任务已经输出 Dig Read。
- layout 和 catalog 选择明确。
- 用户未指定 catalog 时，说明默认选择依据。
- 任务需要判断时，给出 dials。
- 同一页面或同一组组件只使用一个基础 catalog。
- layout required slots 已实现。
- 辅助文案提供了新增信息、消歧义或操作后果；无重复说明或空 slot 占位，必要 label、无障碍名称、错误提示和风险说明仍完整。
- 选择了合适 blocks，而不是临时发明结构。
- 覆盖 loading、empty、error、disabled、focus-visible、mobile 状态。
- execution 页面没有被做成 marketing 页面。
- 同一业务列表没有混用 table、feed、card。
- dark / light 通过 token 切换，不写死颜色。
- destructive action 有确认或明确恢复路径。

## Render 检查

- catalog render 通过视觉审查。
- layout recipe 按 QA Notes 完成人工结构复查。
- block contract 覆盖必需 slots、states、responsive rules 与 accessibility。
- catalog render 输出相对 Markdown 与 catalog token 是最新的。

## 已有页面改造 · 条件检查

- 改造涉及明显视觉变化且页面可运行时，留存改前改后截图。固定与改动目标无关的条件，例如视口、主题、语言、代表性数据和交互状态。局部改动可仅截取相关区域。逐项对照用户授权的改动目标和相关 findings，记录已验证项和待验证项。
- 若主题、语言或其他状态的变化本身就是验收目标，按实际用户路径记录前后呈现及预期差异。例如更改默认主题时，在相同系统偏好、均无已保存主题偏好的条件下分别首次加载页面，记录页面实际采用的主题。
- 在实际页面另行验证受影响的键盘操作、响应式布局和交互状态。无法运行页面或缺少可比的改前基线时，用可读代码或用户提供的截图核对能证实的部分，并说明具体缺项。

## Marketing / Landing Page 条件检查

营销交付使用 [Marketing](workflows/marketing.md)，落地页按需使用 [专项模块](workflows/marketing/landing-page.md)。检查限于当前交付，文案、review 或单 section 任务不要求补全整站。

- 目标、受众、内容深度、CTA 层级与证明匹配；无虚构客户、指标、比较、价格和条款。落地页兑现已知上游承诺，官网分支保留合理多入口。
- 可运行页面实际检查 CTA 目标、必要表单校验、提交中、成功、失败和恢复。演示如实说明未接入事项，不声称已保存或发送。
- 公开站点集成按范围检查元信息、分享、favicon、404/返回路径及真实条款链接；索引按用途与既有策略判断，不因广告自动 noindex，不默认 FAQ schema。
- 复用主题、语言、响应式与可访问性检查；保留 catalog 适配边界，Effects 可选。报告实际检查与缺项，不声称已发布或提高转化率。
