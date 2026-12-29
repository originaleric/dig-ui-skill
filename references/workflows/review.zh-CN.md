# Review Workflow

1. 按 Skill 的规则优先级读取适用的 global rules、local rules 与 local extensions。明确用户要求审查的页面、区域和状态。
2. 能运行时先查看实际界面，再结合相应源码或资产定位问题。无法运行时，依据可读代码或用户提供的截图审查，并说明覆盖范围与待验证项。
3. 复用已有 Dig Read，结合实际页面识别 layout、catalog 和 blocks。先检查 [Anti-Tells](../anti-tells.md)，再按本次范围运行可用的 [Preflight](../preflight.md) 检查和适用的 render validation。
4. 按严重程度报告 findings。每条写清具体位置（文件、资产或界面区域与状态）、可观察的现象、用户影响和可验证的验收条件。严重程度描述用户影响，改动范围按受影响的结构和交互判断。
5. 给出审查结论和检查范围。若仍有符合用户授权及所附条件的改动待执行，即使没有 findings，也将目标、范围及已有发现交给 [Redesign](redesign.md)。其余情况以审查结果结束。
