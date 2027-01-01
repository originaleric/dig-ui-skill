// Shared wording for the two copy actions on every Catalog preview.
globalThis.DigUIPrompt = ({ t, task, source, direction, colors }) => {
  const prepare = t(
    "先核对所需资产和能力。技能不可用时提示安装或启用，目录缺失或不兼容时提示更新或同步。若缺页面、任务、素材或附件，只追问必需项。就绪后执行 Dig Read。",
    "Check the required assets and capabilities first. If the skill is unavailable, request installation or activation. For a missing or incompatible catalog, request an update or sync. Ask only for essential missing context or attachments. Once ready, run Dig Read.",
  );
  const scope = direction && t(
    "把以下设计线索映射到我的真实内容和操作，跳过不适用的例子，勿添加参考产品特有的功能或虚构数据。",
    "Map the following design cues to my actual content and actions. Skip irrelevant examples and do not invent data or add features specific to the reference product.",
  );
  const finish = t(
    "遵循 Dig UI 全局及项目 Local 规则，执行 Preflight，检查可读性、控件状态与窄屏布局，提供预览和检查结果。",
    "Follow Dig UI global and project Local rules. Run Preflight for readability, control states and narrow screens. Share the preview and check results.",
  );
  return [task, prepare, source, colors, scope, direction, finish].filter(Boolean).join("\n");
};
