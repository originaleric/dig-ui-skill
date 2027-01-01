(() => {
  const $ = id => document.getElementById(id);
  const standalone = document.body.dataset.promptPalette;
  let context;
  const t = (zh, en) => context.language === "zh" ? zh : en;

  function palettePrompt(design) {
    const { slug, name, reference, direction, catalog, attachment } = context;
    const mode = context.theme === "dark" ? "dark" : "light";
    const theme = mode === "dark" ? t("深色", "dark") : t("浅色", "light");
    let task;
    if (!design) {
      task = t(
        "请用 $dig-ui 为我的现有页面换色。只调整颜色，保留原有布局、字体、间距、素材、文案、交互和业务逻辑。",
        "Use $dig-ui to recolor my existing page. Change only colors, preserving layout, fonts, spacing, assets, copy, interactions and business logic.",
      );
    } else if (standalone) {
      task = t(
        `请用 $dig-ui 参考 ${slug}「${name}」的产品界面样张，按我的任务选择布局和组件，设计并实现页面。保留真实业务内容和操作流程。`,
        `Use $dig-ui to design and implement my page using the ${name} interface sample from ${slug}. Choose a layout and components for my task. Preserve the real content and workflows.`,
      );
    } else if (slug === "palette02") {
      task = t(
        `请用 $dig-ui 借鉴 ${slug}「${reference}」封面，为我的产品设计并实现首屏。沿用我的品牌、素材和操作入口。参考 marketing-hero 的内容层级，构图和窄屏阅读顺序以封面预览为准。`,
        `Use $dig-ui to design and implement my product hero inspired by the ${reference} cover of ${slug}. Keep my brand, assets and actions. Refer to marketing-hero for content hierarchy and follow the cover preview for composition and narrow-screen reading order.`,
      );
    } else {
      task = t(
        `请用 $dig-ui 借鉴 ${slug}「${reference}」封面，用 marketing-hero 设计并实现我的产品首屏。保留我的品牌与操作入口，替换主体和文案。构图服从布局的主操作和响应式规则。`,
        `Use $dig-ui to design and implement a marketing-hero for my product inspired by the ${reference} cover of ${slug}. Adapt the subject and copy to my brand. Keep the real actions and follow the layout rules for CTA placement and responsiveness.`,
      );
    }
    let source;
    if (standalone) {
      source = t(
        `按 ${slug}「${name}」的颜色角色映射背景、文字、主操作和辅助信息，以浅色主题预览。`,
        `Use the color roles of ${slug} (${name}) for the canvas, text, primary action and supporting information. Preview in light mode.`,
      );
    } else {
      const base = design
        ? (catalog ? t(`以 ${catalog} 为基础 Catalog`, `Use ${catalog} as the base Catalog`)
          : t("按产品选择合适的基础 Catalog", "Choose a base Catalog suited to the product"))
        : (catalog ? t(`${catalog} 仅作配色映射参考，非颜色属性以原页面为准`,
          `Use ${catalog} only to map color roles. The original page takes precedence for all non-color properties`)
          : t("沿用项目的基础 Catalog", "Keep the project's base Catalog"));
      const palette = attachment
        ? t(`基于 ${slug} 的附件 ${attachment}`, `the attached ${attachment} based on ${slug}`)
        : t(`${slug}「${name}」`, `${slug} (${name})`);
      source = t(
        `${base}。通过 Palette Composition 应用 ${palette}，以${theme}主题预览。`,
        `${base}. Apply ${palette} through Palette Composition. Preview in ${theme} mode.`,
      );
    }
    const colors = attachment && (standalone ? t(
      "除我明确指定的颜色外，优先用随附 Palette Lab ZIP 中的 custompalette 覆盖对应的颜色角色。",
      "Unless I specify a color, give the custompalette in the attached Palette Lab ZIP priority for the supplied color roles.",
    ) : t(
      `除我明确指定的颜色外，优先使用附件的 theme_tokens.${mode}，覆盖内置配色和封面示例色。切换主题时读取对应的 theme_tokens。`,
      `Unless I specify a color, use theme_tokens.${mode} from the attachment over the built-in palette and cover colors. Switch token sets when the theme changes.`,
    ));
    return globalThis.DigUIPrompt({ t, task, source, colors, direction: design && direction });
  }

  function createPromptPicker(copy) {
    const picker = document.createElement("div");
    picker.className = "prompt-picker";
    picker.innerHTML = `<span>Prompt</span>
      <div class="palette-actions" role="group" aria-label="Prompt">
        <button class="chrome-button" type="button" id="use-colors" aria-expanded="false" aria-controls="palette-prompt"></button>
        <button class="chrome-button" type="button" id="use-design" aria-expanded="false" aria-controls="palette-prompt"></button>
      </div>`;
    const panel = document.createElement("section");
    panel.id = "palette-prompt";
    panel.hidden = true;
    panel.innerHTML = `<div class="prompt-header">
        <strong></strong>
        <span id="prompt-status" role="status"></span>
        <button class="chrome-button" type="button" id="prompt-json" hidden></button>
        <button class="chrome-button" type="button" id="copy-prompt">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4">
            <rect x="5.5" y="5.5" width="9" height="9" rx="2"/><path d="M3.5 10.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2"/>
          </svg><span></span>
        </button>
      </div>
      <p id="prompt-text"></p>`;
    const controls = document.querySelector(standalone ? ".hero-main" : ".picker");
    controls.append(picker);
    if (standalone) controls.after(panel);
    else $("sample").before(panel);
    for (const button of picker.querySelectorAll("button")) {
      button.addEventListener("click", () => {
        panel.hidden = button.getAttribute("aria-expanded") === "true";
        panel.setAttribute("aria-labelledby", button.id);
        updatePrompts();
      });
    }
    $("prompt-json").addEventListener("click", () => {
      document.querySelector(standalone ? "[data-palette-export]" : "#download-json").click();
    });
    let feedbackTimer;
    $("copy-prompt").addEventListener("click", async () => {
      const body = $("prompt-text");
      const text = body.textContent;
      const status = $("prompt-status");
      const isRelevant = () => body.isConnected && body.textContent === text;
      let copied;
      if (copy) {
        // Palette01 shares the Lab clipboard but retains manual selection on failure.
        copied = await copy(text, { isRelevant, allowFallback: false });
      } else {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }
      if (copied === null || !isRelevant()) return;
      clearTimeout(feedbackTimer);
      if (copied) {
        status.textContent = t("已复制", "Copied");
        feedbackTimer = setTimeout(() => { status.textContent = ""; }, 2200);
      } else {
        window.getSelection().selectAllChildren(body);
        status.textContent = t("请手动复制选中文本", "Copy the selected text manually");
      }
    });
  }

  function updatePrompts() {
    if (!context) {
      document.querySelector(".prompt-picker")?.remove();
      $("palette-prompt")?.remove();
      return;
    }
    if (!$("palette-prompt")) createPromptPicker(context.copy);
    const panel = $("palette-prompt");
    const selected = panel.hidden ? null : panel.getAttribute("aria-labelledby");
    $("use-colors").textContent = t("使用此配色", "Use this palette");
    $("use-design").textContent = t("使用此设计", "Use this design");
    for (const button of [$("use-colors"), $("use-design")]) {
      button.setAttribute("aria-expanded", String(button.id === selected));
    }
    $("prompt-status").textContent = "";
    $("prompt-text").textContent = "";
    if (!selected) return;
    const design = selected === "use-design";
    const { reference, attachment } = context;
    panel.querySelector("strong").textContent = design
      ? standalone
        ? t(`参考${reference}设计产品界面`, `Design an interface inspired by ${reference}`)
        : t(`参考 ${reference} 设计产品首屏`, `Design a hero inspired by ${reference}`)
      : t("保留现有页面，只调整颜色", "Recolor the existing page");
    $("prompt-json").hidden = !attachment;
    $("prompt-json").textContent = standalone ? t("导出配色 ZIP", "Export palette ZIP") : t("下载配色 JSON", "Download palette JSON");
    $("copy-prompt").querySelector("span").textContent = t("复制 Prompt", "Copy prompt");
    $("prompt-text").textContent = palettePrompt(design);
  }

  globalThis.DigUIPalettePrompts = next => {
    context = next;
    updatePrompts();
  };

  // The single-theme Palette Lab applies edits directly to root tokens and exports ZIPs.
  if (standalone) {
    globalThis.DigUIStandalonePalettePrompts = copy => {
      const root = document.documentElement;
      const roles = [...document.querySelectorAll("[data-palette-token]")].map(el => el.dataset.paletteToken);
      const readColors = () => {
        const styles = getComputedStyle(root);
        return roles.map(role => styles.getPropertyValue(role).trim().toLowerCase()).join(" ");
      };
      const initial = readColors();
      function sync() {
        const language = root.lang.startsWith("zh") ? "zh" : "en";
        const name = document.querySelector(".brand-title-h1").dataset[language];
        globalThis.DigUIPalettePrompts({
          slug: standalone, name, reference: name, language, copy,
          direction: document.body.getAttribute(`data-direction-${language}`),
          attachment: initial === readColors() ? "" : "ZIP",
        });
      }
      sync();
      new MutationObserver(sync).observe(root, { attributeFilter: ["lang", "style"] });
    };
  }
})();
