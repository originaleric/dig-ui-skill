globalThis.DigUIStylePrompts = ({ slug, copy, hasEdits }) => {
  const directions = {
    "archive-dotmatrix": {
      zh: "把内容编成可检索的档案索引，按统一基线对齐编号、日期和摘要。选中条目后，正文旁显示批注和出处。用细印刷线分组，必要时加一幅小型点阵关系图。",
      en: "Build a searchable archive index with document numbers, dates and summaries on a shared baseline. Open a selected passage with notes and a source in the margin. Group entries with fine printed rules and add a small dot-matrix map when it clarifies relationships.",
    },
    "brick-builder": {
      zh: "把任务拆成相互连接的积木模块，沿一条搭建路径展示已完成、正在进行和下一步解锁的内容。用短硬阴影表现拼块厚度，突出当前操作，协作时把负责人标在对应模块上。",
      en: "Connect tasks like building blocks along one path. Show what is complete, what is in progress and what unlocks next. Give each piece depth with a short offset shadow. Highlight the current action and label each shared module with its owner.",
    },
    "business-editorial": {
      zh: "用一条有依据的判断作头条，紧邻标出来源和时间范围。用带批注的趋势图解释关键变化，在侧栏按统一格式排列可比较的事实。用栏线和字号区分主次，给出与判断相关的下一步操作。",
      en: "Lead with an evidence-based headline and place the source and time period beside it. Explain the key change with an annotated trend chart. Align comparable facts in a sidebar, use column rules and type scale to guide reading, and offer a relevant next action.",
    },
    "cel-sci-fi": {
      zh: "用限色和硬边阴影画出一台模块化装置，让输入经过处理、变成结果的过程沿空间动线展开。用短标签标清各阶段，把主操作放在最容易开始体验的位置。",
      en: "Illustrate a modular device with a limited palette and hard-edged shadows. Trace a clear path through the scene from input to processing to output. Label each stage briefly and put the primary action where the user can start the experience.",
    },
    "concept-minimal": {
      zh: "首屏只讲清一个产品主张。让一句有分量的标题与一个抽象物件或一道线条共同表达它，用大块留白引向唯一的主操作。需要比较时，沿同一轴线并列呈现前后变化。",
      en: "Give the opening view one clear product proposition. Pair a bold headline with a single abstract object or line that conveys the idea. Use generous negative space to lead to one primary action. Align any before-and-after comparison along a common axis.",
    },
    "cyberpunk-neon": {
      zh: "让雨痕、城市剪影和稀疏的霓虹反光围绕一个焦点展开，给正文留出干净的实底。区分主要操作和次要信号，像素边缘与微弱色偏仅用于装饰图形。",
      en: "Frame one focal subject with rain streaks, city silhouettes and sparse neon reflections. Keep text on a solid field. Distinguish primary actions from secondary signals and reserve pixel edges and subtle RGB shifts for decoration.",
    },
    "hologram-moire": {
      zh: "以核心对象为画布中心，让珠光色带与局部干涉网点沿空白区域流动。使用清晰的实底承托文字，保持工具与协作状态的位置稳定。",
      en: "Center the main object on the canvas. Let pearlescent ribbons and patches of moiré dots flow through open space. Keep text on solid surfaces and give tools and collaboration status stable positions.",
    },
    "liquid-glass": {
      zh: "参考风格目录中的交互样张，让正文在实底上连续滚动。仅在底部导航和浮动工具栏使用磨砂玻璃，两层独立摆放，为末尾内容预留空间。减少透明度时切换到实底，保持选中项和键盘焦点清晰。",
      en: "Follow the interactive demo in the style catalog. Keep scrolling content on a solid surface. Limit frosted glass to the bottom navigation and floating toolbar, place them on separate layers and leave room for the last item. With reduced transparency, use opaque surfaces and preserve selection and focus cues.",
    },
    "midcentury-noir": {
      zh: "把产品或人物简化成辨识度高的几何剪影，与大块高对比背景和醒目标题构成海报式画面。每段聚焦一个主体，后续用少量连续画面展开故事。",
      en: "Reduce the subject to a recognizable geometric silhouette. Frame it like a poster with broad contrasting fields and emphatic type. Use one focal point per section and continue the story in a short sequence.",
    },
    "monochrome": {
      zh: "靠明度、字重和线型组织工作区。让关键指标共享一组分隔线，对齐数字、单位和变化幅度。用一致的行呈现内容，以图标和明确的状态文字区分进度与结果。",
      en: "Organize the workspace by luminance, weight and line style. Align metrics, units and changes with shared dividers. Use consistent rows, icons and explicit status labels for progress and outcomes.",
    },
    "research-lab": {
      zh: "把观察结果、方法记录和解释分区呈现。以一幅有意义的样本图或对比图为中心，就近标明尺度、单位和来源。让读者能从结论追溯到对应证据和限制条件。",
      en: "Separate observations, methods and interpretation. Center the reading area on one meaningful specimen view or comparison chart, with scale, units and source alongside it. Let readers trace each conclusion to its evidence and limitations.",
    },
    "semantic-translation": {
      zh: "把产品价值转成一个可操作的空间隐喻。让用户通过一个熟悉的控件改变输入，在同一视野中看到操作前后的变化。用简短说明把视觉变化与真实结果对应起来。",
      en: "Translate the product promise into one interactive spatial metaphor. Let users change an input with a familiar control and see the before and after states in the same view. Add a short explanation connecting the visual change to the actual outcome.",
    },
    "strategy-report": {
      zh: "开篇突出一条决策建议，就近列出负责人、判断依据和下次复盘时间。下方用证据矩阵对齐各项指标、变化和对应行动。若有计划安排，用时间线标出依赖和风险。",
      en: "Lead with one recommendation, its owner, rationale and next review date. Align metrics, changes and proposed actions in an evidence matrix below it. When a plan is available, show dependencies and risks along a timeline.",
    },
    "torn-editorial-collage": {
      zh: "围绕一张裁切照片或一个物件组织画面，用撕纸边缘、半调网点和少量手写批注串起故事。让标题与主图适度叠放，关键信息和操作集中在平整清晰的纸面上。",
      en: "Build the composition around one cropped photograph or object. Connect the story with torn paper edges, halftone dots and a few handwritten notes. Let the headline overlap the image slightly while keeping essential details and actions on a clean, flat paper layer.",
    },
    "quant-signal-console": {
      zh: "参考 signal-ops-console 样张，把实时状态和关键指标放在顶部。用紧凑网格并排展示当前信号、执行阶段和趋势，用等宽数字对齐可比较的数据。仅在业务需要时加入关系图或盘口。",
      en: "Follow the signal-ops-console sample. Lead with live status and key metrics. Place the current signal, execution stages and trends side by side in a compact grid. Align comparable values with monospaced numerals. Only include a graph or order book when relevant.",
    },
    "cozy-arcade": {
      zh: "参考 mobile-game-companion 样张，让陪伴角色和今日进度成为移动端首屏焦点。用一张任务卡讲清目标与奖励，突出开始按钮，完成后让角色和进度条一起反馈结果。",
      en: "Follow the mobile-game-companion sample. Lead the mobile screen with a companion character and today’s progress. Use one task card to explain the goal and reward. Give the start action priority, then show completion through both the character and the progress bar.",
    },
    "paper-infographic": {
      zh: "只参考对照样张中的「纸面图解」。在低对比方格稿纸上按阅读顺序排列步骤，把数字与单位放在一起。突出当前步骤，将批注紧贴对应图形，末尾给出状态与下一步操作。",
      en: "Use only the Paper Infographic side of the comparison. Arrange steps on subtle graph paper and pair figures with their units. Highlight the current step, put annotations beside the corresponding diagrams and end with the status and next action.",
    },
  };
  const direction = directions[slug];
  if (!direction) return;
  const root = document.documentElement;
  const lab = document.querySelector("[data-style-lab]");
  const name = document.querySelector(".brand-title-h1").dataset;
  const t = (zh, en) => root.lang.startsWith("zh") ? zh : en;

  function promptText(design, custom) {
    const mode = root.dataset.styleTheme === "dark" ? "dark" : "light";
    const theme = mode === "dark" ? t("深色", "dark") : t("浅色", "light");
    const task = design ? t(
      `请用 $dig-ui 借鉴「${name.zh}」样张设计并实现页面。按我的任务选择 Layout 和 Blocks，保留自己的品牌与实际业务流程。`,
      `Use $dig-ui to design and implement a page inspired by the ${name.en} sample. Choose a Layout and Blocks for my task. Preserve my brand and actual workflow.`,
    ) : t(
      "请用 $dig-ui 改造我现有页面的视觉风格。保留信息架构、布局、文案、交互和业务逻辑，只调整配色、字体、间距、材质、组件外观和视觉状态。",
      "Use $dig-ui to restyle my existing page. Preserve the information architecture, layout, copy, interactions and business logic. Adjust only colors, typography, spacing, materials, component appearance and visual states.",
    );
    const source = custom ? t(
      `以随附 Style Lab ZIP 中基于 ${slug} 的自定义风格为唯一基础，先预览${theme}主题。非颜色规则读取 Style Contract。`,
      `Use the custom style based on ${slug} in the attached Style Lab ZIP as the sole base. Preview in ${theme} mode first. Read the Style Contract for non-color rules.`,
    ) : t(
      `以 ${slug}「${name.zh}」为唯一基础风格，按其 Style Contract 实现，优先以${theme}主题预览。`,
      `Use ${slug} (${name.en}) as the sole base style. Follow its Style Contract and preview in ${theme} mode first.`,
    );
    const colors = custom && t(
      `除我明确指定的颜色外，颜色以 ZIP 内 JSON 的 theme_tokens.${mode} 为准，优先于原风格和样张。切换主题时读取对应的 theme_tokens。`,
      `Unless I specify a color, use theme_tokens.${mode} from the JSON in the ZIP over the original style and sample colors. Switch token sets when the theme changes.`,
    );
    return globalThis.DigUIPrompt({ t, task, source, colors, direction: design && t(direction.zh, direction.en) });
  }

  const update = globalThis.DigUICatalogPromptPicker({
    copy, hasEdits, promptText, t,
    label: () => t("使用此风格", "Use this style"),
    heading: design => design
      ? t(`参考「${name.zh}」样张设计页面`, `Design a page inspired by ${name.en}`)
      : t("保留现有布局，应用视觉风格", "Restyle the existing layout"),
    zipLabel: () => t("导出风格 ZIP", "Export style ZIP"),
    exportZip: () => lab.querySelector("[data-style-export]").click(),
  });
  root.addEventListener("dig-ui-style-theme-change", update);
  for (const event of ["input", "keyup", "change"]) {
    lab.addEventListener(event, e => {
      if (e.target.matches("[data-style-input], [data-style-color]")) update();
    });
  }
};

globalThis.DigUICatalogPromptPicker = ({ copy, hasEdits, promptText, t, label, heading, zipLabel, exportZip }) => {
  const picker = document.createElement("div");
  picker.className = "style-prompt-picker";
  picker.innerHTML = `<span>Prompt</span>
    <div role="group" aria-label="Prompt">
      <button type="button" class="btn btn-secondary" id="use-style" aria-controls="style-prompt" aria-expanded="false"></button>
      <button type="button" class="btn btn-secondary" id="use-design" aria-controls="style-prompt" aria-expanded="false"></button>
    </div>`;
  const panel = document.createElement("section");
  panel.id = "style-prompt";
  panel.className = "surface";
  panel.hidden = true;
  panel.innerHTML = `<header>
      <strong></strong>
      <span role="status"></span>
      <button type="button" class="btn btn-secondary" id="prompt-zip" hidden></button>
      <button type="button" class="btn btn-secondary" id="copy-prompt">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4">
          <rect x="5.5" y="5.5" width="9" height="9" rx="2"/><path d="M3.5 10.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2"/>
        </svg><span></span>
      </button>
    </header>
    <p id="prompt-text"></p>`;
  const hero = document.querySelector(".hero-main");
  hero.append(picker);
  hero.after(panel);
  const buttons = picker.querySelectorAll("button");
  const zip = panel.querySelector("#prompt-zip");
  const copyButton = panel.querySelector("#copy-prompt");
  const body = panel.querySelector("#prompt-text");
  const feedback = panel.querySelector('[role="status"]');
  let selected = null;
  let timer;

  function update() {
    buttons[0].textContent = label();
    buttons[1].textContent = t("使用此设计", "Use this design");
    for (const button of buttons) button.setAttribute("aria-expanded", String(button === selected));
    panel.hidden = !selected;
    feedback.textContent = "";
    body.textContent = "";
    if (!selected) return;
    panel.setAttribute("aria-labelledby", selected.id);
    const design = selected.id === "use-design";
    const custom = hasEdits();
    panel.querySelector("strong").textContent = heading(design);
    zip.hidden = !custom;
    zip.textContent = zipLabel();
    copyButton.querySelector("span").textContent = t("复制 Prompt", "Copy prompt");
    body.textContent = promptText(design, custom);
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      selected = selected === button ? null : button;
      update();
    });
  }
  zip.addEventListener("click", exportZip);
  copyButton.addEventListener("click", async () => {
    const text = body.textContent;
    const isRelevant = () => body.isConnected && body.textContent === text;
    const copied = await copy(text, { isRelevant });
    if (copied === null || !isRelevant()) return;
    clearTimeout(timer);
    if (copied) {
      feedback.textContent = t("已复制", "Copied");
      timer = setTimeout(() => { feedback.textContent = ""; }, 2200);
    } else {
      window.getSelection().selectAllChildren(body);
      feedback.textContent = t("请手动复制选中文本", "Copy the selected text manually");
    }
  });
  new MutationObserver(update).observe(document.documentElement, { attributeFilter: ["lang"] });
  update();
  return update;
};
