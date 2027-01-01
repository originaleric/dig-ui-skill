(() => {
  const library = globalThis.DigUIPaletteLibrary;
  const composition = globalThis.DigUIPaletteComposition;
  const $ = id => document.getElementById(id);
  const { languageSwitch, syncSelects } = globalThis.DigRenderControls;
  const sample = $("sample");
  const catalogSelect = $("catalog");
  const paletteSelect = $("palette");
  const modeButtons = [...document.querySelectorAll("[data-theme]")];
  const params = new URLSearchParams(location.search);
  const defaultPalette = document.body.dataset.defaultPalette;
  const defaultCatalog = document.body.dataset.defaultCatalog;
  const has = (map, key) => Object.hasOwn(map, key);
  const defaultLanguage = navigator.language.startsWith("zh") ? "zh" : "en";
  let savedLanguage;
  try { savedLanguage = localStorage.getItem("dig-ui-lang"); } catch { /* Storage is optional. */ }
  let language = savedLanguage === "zh" || savedLanguage === "en" ? savedLanguage : defaultLanguage;
  let requestedMode = params.get("theme") === "dark" ? "dark" : "light";
  let previousCatalogTokens = [];
  let activeOverride = null;
  let activePalette = null;

  const swatches = [
    ["bg", "背景", "Canvas"], ["surface", "面板", "Surface"], ["text", "正文", "Text"],
    ["accent", "主操作", "Primary"], ["accent-2", "视觉点色", "Support"], ["focus", "键盘焦点", "Focus"],
  ];
  const t = (zh, en) => language === "zh" ? zh : en;

  if (!library || !composition) {
    $("preview-error").textContent = t("配色库未加载，请重新打开页面。", "The palette library could not load. Reopen this page.");
    $("preview-error").hidden = false;
    sample.hidden = true;
    return;
  }
  const { palettes: builtIns, catalogs, aliases = {} } = library;
  const palettes = Object.assign(Object.create(null), builtIns);
  palettes.draft = {
    name: { zh: "自定义配色", en: "Custom colors" },
    description: {
      zh: "从 Dig 的浅色和深色主题开始，调整文字、背景与控件颜色。",
      en: "Start with Dig’s light and dark themes and tune the colors of text, backgrounds and controls.",
    },
    theme_tokens: composition.createPaletteDraft(catalogs.dig),
  };
  const colorRoles = new Set(composition.roles);
  const personalPalettes = new Map();
  const paletteDrafts = new Map();
  const appliedPalettes = new Map();
  const editorFields = new Map();
  const lab = $("palette-lab");
  const personalStore = "palettes";
  const isReservedPaletteId = id => id === "draft" || has(builtIns, id) || has(aliases, id);

  const roleLabels = new Map([
    ...swatches.map(([role, zh, en]) => [role, [zh, en]]),
    ["bg-soft", ["柔和背景", "Soft canvas"]], ["surface-strong", ["强调面板", "Strong surface"]],
    ["surface-elevated", ["浮层", "Elevated surface"]], ["text-muted", ["次要正文", "Muted text"]],
    ["text-soft", ["辅助正文", "Soft text"]], ["accent-strong", ["主操作悬停", "Primary hover"]],
    ["on-accent", ["主操作文字", "On primary"]], ["accent-2-strong", ["强调点色", "Strong support"]],
    ["border", ["边框", "Border"]], ["border-strong", ["强调边框", "Strong border"]],
    ["grid-line", ["网格线", "Grid line"]], ["control-bg", ["控件背景", "Control background"]],
    ["control-bg-hover", ["控件悬停", "Control hover"]], ["success", ["成功", "Success"]],
    ["warning", ["警告", "Warning"]], ["danger", ["失败", "Error"]], ["info", ["信息", "Info"]],
  ]);

  function setStatus(id, message, error = false) {
    const status = $(id);
    status.textContent = message;
    status.hidden = !message;
    status.toggleAttribute("data-error", error);
  }

  function localCopy(value, fallback) {
    if (typeof value === "string" && value.trim()) return { zh: value, en: value };
    const localized = lang => typeof value?.[lang] === "string" && value[lang].trim() ? value[lang] : "";
    const zh = localized("zh");
    const en = localized("en");
    return { zh: zh || en || fallback, en: en || zh || fallback };
  }

  function readPersonalPalette(data) {
    const payload = composition.validatePalettePayload(data);
    if (!payload.theme_tokens) throw new Error("Palette JSON requires both light and dark themes.");
    return payload;
  }

  function addPersonalPalette(id, payload) {
    const sourceSlug = has(aliases, payload.slug) ? aliases[payload.slug] : payload.slug;
    const source = has(builtIns, sourceSlug) ? builtIns[sourceSlug] : null;
    personalPalettes.set(id, payload);
    palettes[id] = {
      name: localCopy(payload.name, id),
      description: localCopy(payload.description, ""),
      theme_tokens: payload.theme_tokens,
      showcase: source?.showcase,
      sourceSlug: composition.isPaletteId(sourceSlug) ? sourceSlug : id,
    };
  }

  // Normalization groups possible duplicates. It never replaces a stored ID.
  const paletteFamily = id => composition.personalPaletteBaseId({ export_id: id }, () => false).toLowerCase();

  function resolvePersonalId(requested, recovered) {
    const ids = new Set([...personalPalettes.keys(), ...recovered.keys()]);
    const matches = composition.matchingPaletteIds(ids, requested);
    const candidates = new Set(matches.map(id => recovered.get(id)?.versions[0] ?? id));
    // Only fall back to a normalized name when no stored ID matched.
    if (!matches.length) {
      const family = paletteFamily(requested);
      for (const entry of recovered.values()) {
        if (entry.family === family) candidates.add(entry.versions[0]);
      }
    }
    if (candidates.size === 1) return [...candidates][0];
  }

  function matchingRecoveredVersion(requested, recovered, payload) {
    const family = paletteFamily(requested);
    for (const entry of recovered.values()) {
      for (const id of entry.versions) {
        const stored = personalPalettes.get(id);
        if (!composition.samePaletteVersion(stored, payload)) continue;
        if (entry.family === family) return id;
        const exported = composition.personalPaletteExportId(id, stored, isReservedPaletteId);
        if (exported.toLowerCase() === family) return id;
      }
    }
  }

  function availablePersonalId(base, payload, records = new Map()) {
    const known = new Map([...personalPalettes, ...records]);
    for (let number = 1; ; number += 1) {
      const id = number === 1 ? base : composition.paletteIdWithSuffix(base, `-${number}`);
      const matches = composition.matchingPaletteIds(known.keys(), id);
      if (matches.length === 1 && composition.samePaletteVersion(known.get(matches[0]), payload)) return matches[0];
      if (!matches.length && !isReservedPaletteId(id.toLowerCase())) return id;
    }
  }

  function openPersonalDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("dig-ui-personal-palettes", 1);
      request.onupgradeneeded = () => request.result.createObjectStore(personalStore, { keyPath: "export_id" });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  const personalDatabase = openPersonalDatabase().catch(() => null);

  async function restorePersonalPalettes() {
    // Keep the old browser library readable without rewriting its shared snapshot.
    let legacy = {};
    try { legacy = JSON.parse(localStorage.getItem("dig-ui-personal-palettes.v1") || "{}") ?? {}; }
    catch { /* Skip unreadable legacy storage. */ }

    const collisions = [];
    const recovered = new Map();
    function restore(id, data, fromDatabase = false) {
      if (!composition.isPaletteId(id)) return;
      // Preserve legacy case variants of the URL sentinels.
      const key = id.toLowerCase();
      if (["none", "draft"].includes(fromDatabase ? key : id)) return;
      try {
        const payload = readPersonalPalette(data);
        const family = paletteFamily(id);
        if (has(builtIns, family) || has(aliases, family)) collisions.push({ id, family, payload, fromDatabase });
        else addPersonalPalette(id, payload);
      } catch { /* Skip invalid saved entries. */ }
    }
    for (const [id, data] of Object.entries(legacy)) restore(id, data);

    const database = await personalDatabase;
    if (database) {
      try {
        const records = await new Promise((resolve, reject) => {
          const request = database.transaction(personalStore).objectStore(personalStore).getAll();
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
        for (const data of records) restore(data?.export_id, data, true);
      } catch { /* Imports can still be previewed when storage is unavailable. */ }
    }

    // IndexedDB takes precedence only for the very same stored key. Keep a
    // route for every original ID, even when two records share one visible option.
    for (const { id, family, payload, fromDatabase } of collisions.reverse()) {
      const entry = recovered.get(id) ?? { family, versions: [] };
      let alias = matchingRecoveredVersion(id, recovered, payload);
      if (!alias) {
        const keepId = !fromDatabase && id.toLowerCase() === family && !isReservedPaletteId(id) && !entry.versions.length;
        const base = composition.personalPaletteExportId(id, payload, isReservedPaletteId);
        alias = keepId ? id : availablePersonalId(base, payload);
        if (!personalPalettes.has(alias)) addPersonalPalette(alias, payload);
      }
      if (!entry.versions.includes(alias)) entry.versions.push(alias);
      recovered.set(id, entry);
    }

    for (const [id, data] of Object.entries(legacy)) {
      if (id !== "none") continue;
      try {
        const payload = readPersonalPalette(data);
        const recoveredId = availablePersonalId("none.custompalette", payload);
        if (!personalPalettes.has(recoveredId)) addPersonalPalette(recoveredId, payload);
      }
      catch { /* Skip invalid saved entries. */ }
    }
    return recovered;
  }

  async function savePersonalPalette(base, payload) {
    const database = await personalDatabase;
    if (!database) throw new Error("Personal palette storage is unavailable");
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(personalStore, "readwrite");
      const store = transaction.objectStore(personalStore);
      let record;
      const request = store.getAll();
      request.onsuccess = () => {
        const records = new Map(request.result.map(entry => [entry.export_id, entry]));
        const id = availablePersonalId(base, payload, records);
        const existing = records.get(id);
        record = existing ?? { ...payload, export_id: id };
        if (!existing) store.add(record);
      };
      transaction.oncomplete = () => resolve(record);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  function buildEditorFields() {
    for (const role of composition.roles) {
      const name = role.slice(6);
      const [zh, en] = roleLabels.get(name);
      const row = document.createElement("div");
      row.className = "palette-field";
      const label = document.createElement("label");
      label.htmlFor = `palette-edit-${name}`;
      label.dataset.zh = zh;
      label.dataset.en = en;
      const inputs = document.createElement("div");
      inputs.className = "palette-field-inputs";
      const picker = document.createElement("input");
      picker.type = "color";
      picker.dataset.token = role;
      picker.dataset.labelZh = `选择${zh}颜色`;
      picker.dataset.labelEn = `Choose ${en.toLowerCase()} color`;
      const hex = document.createElement("input");
      hex.id = label.htmlFor;
      hex.type = "text";
      hex.dataset.token = role;
      hex.autocomplete = "off";
      hex.spellcheck = false;
      hex.maxLength = 7;
      inputs.append(picker, hex);
      row.append(label, inputs);
      $("palette-lab-fields").append(row);
      editorFields.set(role, { picker, hex });
    }
  }

  function editorThemes(id) {
    return paletteDrafts.get(id) ?? appliedPalettes.get(id)?.themes ?? palettes[id]?.theme_tokens;
  }

  function updateEditor(id, mode) {
    const themes = editorThemes(id);
    lab.hidden = !themes;
    $("open-palette-lab").disabled = !themes;
    if (!themes) return;
    $("palette-lab-theme").value = mode;
    for (const [role, { picker, hex }] of editorFields) {
      hex.value = themes[mode][role];
      const color = composition.normalizeHexColor(hex.value);
      if (color) picker.value = color;
    }
  }

  function formatEditError(error) {
    if (language === "en") return error.message;
    const match = /^(light|dark) palette (\S+) on (\S+) has contrast ([\d.]+):1, requires ([\d.]+):1$/.exec(error.message);
    if (!match) return "请检查颜色值。请输入 #RRGGBB 或 #RGB 格式。";
    const [, mode, foreground, background, current, minimum] = match;
    const name = role => roleLabels.get(role)?.[0] ?? role;
    return `${mode === "light" ? "浅色" : "深色"}主题中，「${name(foreground)}」在「${name(background)}」上的对比度为 ${current}:1，需达到 ${minimum}:1。`;
  }

  function addOptions(select, entries) {
    for (const [key, entry] of Object.entries(entries).sort(([, a], [, b]) =>
      a.name[language].localeCompare(b.name[language], language))) {
      select.append(new Option(entry.name[language], key));
    }
  }

  function updateLanguage() {
    document.documentElement.lang = t("zh-CN", "en");
    updateLanguageSwitch();
    for (const element of document.querySelectorAll("[data-zh][data-en]")) {
      element.textContent = element.dataset[language];
    }
    for (const element of document.querySelectorAll("[data-label-zh]")) {
      element.setAttribute("aria-label", t(element.dataset.labelZh, element.dataset.labelEn));
    }
    const previousCatalog = catalogSelect.value;
    catalogSelect.replaceChildren(new Option(t("Palette 默认", "Palette defaults"), ""));
    addOptions(catalogSelect, catalogs);
    catalogSelect.value = previousCatalog;
    const previousPalette = paletteSelect.value;
    paletteSelect.replaceChildren(new Option(t("Catalog 原色", "Catalog colors"), ""));
    paletteSelect.add(new Option(palettes.draft.name[language], "draft"));
    addOptions(paletteSelect, builtIns);
    if (personalPalettes.size) {
      const group = document.createElement("optgroup");
      group.label = t("个人配色", "Personal palettes");
      const entries = Object.fromEntries([...personalPalettes.keys()].map(id => [id, palettes[id]]));
      addOptions(group, entries);
      for (const option of group.children) {
        if (option.textContent !== option.value) option.textContent += ` (${option.value})`;
      }
      paletteSelect.append(group);
    }
    paletteSelect.value = previousPalette;
  }

  function updateSwatches() {
    const resolved = getComputedStyle(sample);
    $("swatches").replaceChildren(...swatches.map(([name, zh, en]) => {
      const previewValue = name === "focus" ? resolved.getPropertyValue("--preview-focus-ink").trim() : "";
      const value = previewValue || resolved.getPropertyValue(`--dig-${name}`).trim();
      const cell = document.createElement("div");
      cell.className = "swatch";
      cell.style.setProperty("--swatch", value);
      const label = document.createElement("dt");
      label.textContent = t(zh, en);
      const code = document.createElement("dd");
      code.textContent = value;
      cell.append(label, code);
      return cell;
    }));
  }

  function opaqueColor(value, backdrop = "#FFFFFF") {
    if (/^#[\da-f]{6}$/i.test(value)) return value;
    if (/^#[\da-f]{3}$/i.test(value)) return "#" + [...value.slice(1)].map(channel => channel.repeat(2)).join("");
    const rgb = value.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (!rgb) return null;
    const alpha = Number(rgb[4] ?? 1);
    return "#" + rgb.slice(1, 4).map((channel, index) => {
      const under = Number.parseInt(backdrop.slice(1 + index * 2, 3 + index * 2), 16);
      return Math.round(Number(channel) * alpha + under * (1 - alpha)).toString(16).padStart(2, "0");
    }).join("");
  }

  function readableInk(ink, background) {
    if (composition.contrastRatio(ink, background) >= 4.5) return ink;
    return composition.contrastRatio("#000000", background) >= 4.5 ? "#000000" : "#FFFFFF";
  }

  function updateShowcaseActionInk() {
    const css = getComputedStyle(sample);
    const ink = css.getPropertyValue("--dig-on-accent").trim();
    const sampler = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!sampler) return;
    for (const [bg, result] of [
      ["--showcase-action", "--preview-primary-ink"], ["--dig-accent-2-strong", "--preview-primary-hover-ink"],
    ]) {
      sampler.fillStyle = css.getPropertyValue(bg).trim();
      sampler.fillRect(0, 0, 1, 1);
      const pixels = sampler.getImageData(0, 0, 1, 1).data;
      const color = "#" + [...pixels.subarray(0, 3)].map(channel => channel.toString(16).padStart(2, "0")).join("");
      sample.style.setProperty(result, readableInk(ink, color));
    }
  }

  function updatePreviewContrast(palette) {
    const pairs = [
      ["--dig-control-bg", "--dig-text", "--preview-control-ink", "--dig-surface"],
      ["--dig-control-bg-hover", "--dig-text", "--preview-control-hover-ink", "--dig-surface"],
      ["--dig-accent", "--dig-on-accent", "--preview-primary-ink", "--dig-bg"],
      ["--dig-accent-strong", "--dig-on-accent", "--preview-primary-hover-ink", "--dig-bg"],
      ["--dig-bg", "--dig-accent-strong", "--preview-link-ink", "--dig-bg"],
      ["--dig-bg", "--dig-focus", "--preview-focus-ink", "--dig-bg", 3],
      ["--dig-surface", "--dig-focus", "--preview-surface-focus-ink", "--dig-bg", 3],
    ];
    for (const [, , inkRole] of pairs) sample.style.removeProperty(inkRole);
    if (palette) {
      if (["immersive", "court"].includes(palette.showcase?.layout)) updateShowcaseActionInk();
      return;
    }

    const computed = getComputedStyle(sample);
    const color = name => computed.getPropertyValue(name).trim();
    const canvas = opaqueColor(color("--dig-bg"));
    for (const [backgroundRole, foregroundRole, inkRole, backdropRole, minimum = 4.5] of pairs) {
      const backdrop = opaqueColor(color(backdropRole), canvas ?? undefined);
      const background = opaqueColor(color(backgroundRole), backdrop ?? canvas ?? undefined);
      if (!background) continue;
      const foreground = opaqueColor(color(foregroundRole), background);
      if (!foreground) continue;
      const contrast = ink => composition.contrastRatio(ink, background);
      if (contrast(foreground) < minimum) {
        sample.style.setProperty(inkRole, contrast("#000000") >= contrast("#FFFFFF") ? "#000000" : "#FFFFFF");
      }
    }
  }

  function syncUrl() {
    if (catalogSelect.value) params.set("catalog", catalogSelect.value);
    else params.set("catalog", "none");
    params.set("palette", paletteSelect.value || "none");
    if (defaultPalette === "draft" && has(builtIns, paletteSelect.value)) params.set("paletteSource", "builtin");
    else params.delete("paletteSource");
    params.set("theme", requestedMode);
    try { history.replaceState(null, "", `?${params}${location.hash}`); } catch { /* Disk previews still work. */ }
  }

  // The viewBox follows the original phone's glass. The camera cutout reveals the photograph.
  function midnightScreen() {
    return `<svg class="midnight-display" viewBox="0 0 356 726" aria-hidden="true">
      <defs>
        <linearGradient id="midnight-glass" x2=".16" y2="1">
          <stop stop-color="#1753ea"/><stop offset=".28" stop-color="#469bff"/>
          <stop offset=".62" stop-color="#bbddff"/><stop offset="1" stop-color="#f4f6ff"/>
        </linearGradient>
        <radialGradient id="midnight-sphere" cx=".3" cy=".18" r=".9">
          <stop stop-color="#edffff"/><stop offset=".25" stop-color="#77e5ff"/>
          <stop offset=".55" stop-color="#397aff"/><stop offset=".78" stop-color="#9964ef"/><stop offset="1" stop-color="#fb7bc6"/>
        </radialGradient>
        <linearGradient id="midnight-ribbon" x2=".88" y2=".34">
          <stop stop-color="#ffffff" stop-opacity=".15"/><stop offset=".46" stop-color="#eefdff"/><stop offset="1" stop-color="#f6b3ff"/>
        </linearGradient>
        <path id="midnight-heart" d="M0 9C-20-4-6-15 0-7C6-15 20-4 0 9Z"/>
      </defs>
      <path fill="url(#midnight-glass)" fill-rule="evenodd" d="M0 0H356V726H0Z M131 7h94a16 16 0 0 1 0 32h-94a16 16 0 0 1 0-32Z"/>
      <g fill="white" font-size="15" font-weight="600">
        <text x="48" y="30">9:41</text>
        <path d="M277 28v-4h3v4zm5 0v-7h3v7zm5 0V18h3v10zm5 0V15h3v13z"/>
        <rect x="302" y="18" width="20" height="10" rx="3" stroke="white" fill="none"/>
        <rect x="304" y="20" width="15" height="6" rx="1.5"/>
        <text x="25" y="93" font-size="29">dig</text>
        <circle cx="307" cy="83" r="22" fill-opacity=".16"/>
        <path d="M297 80h20m-15 7h15" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g font-size="18" text-anchor="middle" font-weight="600" fill="white">
        <rect x="30" y="139" width="142" height="43" rx="22" fill-opacity=".21"/>
        <rect x="184" y="139" width="142" height="43" rx="22" fill-opacity=".21"/>
        <text x="101" y="167">${t("睡眠", "Sleep")}</text>
        <text x="255" y="167">${t("活动", "Activity")}</text>
        <rect x="106" y="194" width="144" height="45" rx="23" fill="#d22677"/>
        <use href="#midnight-heart" transform="translate(135 217) scale(.85)"/>
        <text x="193" y="223">${t("心率", "Heart")}</text>
      </g>
      <g transform="translate(178 354)">
        <circle r="85" fill="#fff" opacity=".15"/>
        <circle r="74" fill="url(#midnight-sphere)" stroke="#e5fcff" stroke-width="2"/>
        <path d="M-73 0Q-56-50 0-8T73-6Q51 60-8 10T-73 0" fill="url(#midnight-ribbon)"/>
        <path d="M-69 22Q-50 47-8 1T69-22" stroke="#f9fbff" fill="none" stroke-width="2.5"/>
      </g>
      <g fill="#142654" text-anchor="middle">
        <text x="178" y="497" font-size="32" font-weight="600">${t("今天感觉如何？", "How do you feel?")}</text>
        <text x="178" y="535" font-size="19">${t("和 dig 聊聊今天的状态", "Talk to dig about your day")}</text>
      </g>
      <rect x="24" y="589" width="308" height="76" rx="38" fill="white" fill-opacity=".82"/>
      <path d="M53 622v9m9-14v18m9-24v31m9-22v14m9-10v6" stroke="#254dc3" stroke-width="5" stroke-linecap="round"/>
      <text x="111" y="634" font-size="20" fill="#405174">${t("问问 dig", "Ask dig")}</text>
      <circle cx="293" cy="627" r="29" fill="#233c98"/>
      <path d="M293 638v-22m-9 9 9-9 9 9" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>
      <rect x="116" y="706" width="124" height="5" rx="3" fill="#10152d"/>
    </svg>`;
  }

  function updateMidnightHero(enabled) {
    const download = $("download-css");
    const visual = $("hero-visual");
    let frame = visual.querySelector(".midnight-phone");
    visual.querySelector(".health-metrics")?.remove();
    if (!enabled) {
      if (frame) frame.replaceWith($("hero-image"));
      if (download.closest(".sample-links")) $("hero-action").after(download);
      return;
    }
    if (!frame) {
      frame = document.createElement("div");
      frame.className = "midnight-phone";
      frame.append($("hero-image"));
      visual.prepend(frame);
    }
    $("catalog-link").after(download);
    const title = $("hero-title");
    const [lead, ending] = title.textContent.split(t("，", ", "));
    const first = document.createElement("span");
    first.textContent = lead + t("，", ",");
    const emphasis = document.createElement("em");
    emphasis.textContent = ending;
    title.replaceChildren(first, " ", emphasis);
    $("hero-action").textContent = t("查看配色", "Color roles");
    const metrics = document.createElement("div");
    metrics.className = "health-metrics";
    metrics.setAttribute("role", "group");
    metrics.setAttribute("aria-label", t("示例健康数据", "Sample health data"));
    metrics.innerHTML = `${midnightScreen()}
      <div class="health-pair">
      <div class="health-stat pulse-stat">
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21C9 18 2 13 2 7.6 2 2 9 1 12 6c3-5 10-4 10 1.6C22 13 15 18 12 21Z"/></svg>${t("心率", "Heart rate")}</span>
        <strong>72 <small>bpm</small></strong>
        <svg class="health-chart" viewBox="0 0 160 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 18h13l4-5 5 6h7l5-16 6 25 5-10h13l4-4 4 4h10l5-14 6 23 5-9h14l4-5 5 5h9l5-16 6 26 5-10h18" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"/>
        </svg>
      </div>
      <div class="health-stat sleep-stat">
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 2a10 10 0 1 0 11 12A9 9 0 0 1 11 2Z"/></svg>${t("昨夜睡眠", "Sleep")}</span>
        <strong>7<small>${t("小时", "h")}</small> 42<small>${t("分钟", "m")}</small></strong>
        <svg class="health-chart" viewBox="0 0 160 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 23V16M14 26V8M24 22V6M34 18V4M44 24V11M54 26V17M64 25V12M74 22V6M84 20V4M94 18V5M104 24V11M114 26V14M124 22V6M134 18V4M144 21V11M154 24V17" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
        </svg>
      </div>
      </div>
      <div class="health-insight">
        <span class="midnight-spark" aria-hidden="true">✦</span>
        <div><strong>${t("每日健康简报", "Daily briefing")}</strong>
          <span>${t("睡眠与心率分析", "Sleep & heart rate")}</span></div>
        <svg viewBox="0 0 52 32" aria-hidden="true"><path d="M2 13v6m6-10v14m6-19v24m6-19v14m6-10v6m6-17v28m6-23v18m6-15v12m6-9v6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
      </div>`;
    visual.append(metrics);
  }

  function updateEmberHero(showcase) {
    const visual = $("hero-visual");
    visual.querySelector(".ember-optics")?.remove();
    visual.querySelector(".ember-focus")?.remove();
    const description = $("hero-description");
    if (showcase?.layout !== "ember") {
      if (description.closest(".hero-actions")) $("hero-title").after(description);
      return;
    }
    $("showcase-action-intro").before(description);
    const title = $("hero-title");
    const split = title.textContent.indexOf("刻出");
    if (split > 0) {
      const copy = title.textContent;
      title.replaceChildren(copy.slice(0, split), document.createElement("wbr"), copy.slice(split));
    }
    $("color-names").textContent = showcase[`eyebrow_${language}`];
    const optics = document.createElement("div");
    optics.className = "ember-optics";
    // The sharp window, frame and markers share the photograph's 1200 × 800 coordinates.
    const left = 340, top = 110, side = 520;
    const right = left + side, bottom = top + side;
    const focus = $("hero-image").cloneNode();
    focus.removeAttribute("id");
    focus.className = "ember-focus";
    focus.alt = "";
    focus.style.clipPath = `inset(${top / 8}% ${(1200 - right) / 12}% ${(800 - bottom) / 8}% ${left / 12}%)`;
    optics.innerHTML = `
      <svg viewBox="0 0 1200 800" aria-hidden="true">
        <g class="ember-guides" fill="none" stroke-width="1.2">
          <rect x="${left}" y="${top}" width="${side}" height="${side}"/>
          <path d="M45 266H190L466 436M1155 275H1010L849 327"/>
        </g>
        <g fill="currentColor">
          <circle cx="466" cy="436" r="5"/><circle cx="849" cy="327" r="5"/>
          <circle cx="190" cy="266" r="3"/><circle cx="1010" cy="275" r="3"/>
          ${[top, bottom].map(y => [left, left + side / 2, right].map(x =>
            `<rect x="${x - 4}" y="${y - 4}" width="8" height="8"/>`).join("")).join("")}
        </g>
      </svg>
      <span class="ember-led">${t("状态指示灯", "Status light")}</span>
      <span class="ember-lid">${t("盒盖接缝", "Lid seam")}</span>`;
    visual.append(focus, optics);
  }

  function updateMotionHero() {
    const title = $("hero-title");
    title.lang = "en";
    title.dataset.outline = title.textContent;
    $("hero-action").textContent = t("查看配色", "Color roles");
    $("hero-description").innerHTML = `
      <span><strong>Track.</strong>${t("记录每次训练的强度和时长。", "Log the duration and effort of every session.")}</span>
      <span><strong>Decide.</strong>${t("对照过去一周，安排下一次训练。", "Use your week in review to plan the next session.")}</span>
      <span><strong>Perform.</strong>${t("找到自己的节奏，保持稳定发挥。", "Find your pace and hold it through the final rep.")}</span>`;
    const card = $("showcase-approach");
    card.hidden = false;
    card.setAttribute("aria-label", t("示例训练数据", "Sample training data"));
    $("showcase-approach-label").textContent = t("每周训练负荷", "Training load");
    const bars = [36, 49, 42, 56, 71, 39, 51, 68, 78, 59, 70, 62, 88, 100, 83, 61, 73, 92, 74, 67, 87];
    $("showcase-disciplines").innerHTML = `
      <li class="motion-value">1,930 <small>AU</small><span>↗ 12%</span></li>
      <li class="motion-bars" aria-hidden="true">${bars.map(height => `<i style="height:${height}%"></i>`).join("")}</li>
      <li class="motion-period"><span>${t("近 7 天", "Last 7 days")}</span><span>${t("示例数据", "Sample data")}</span></li>`;
  }

  function updateSkyHero(showcase) {
    let trail = $("sky-trail");
    let toggle = $("sky-toggle");
    if (showcase?.layout !== "sky") {
      trail?.remove();
      toggle?.remove();
      return;
    }
    $("catalog-link").after($("download-css"));
    if (!trail) {
      trail = document.createElement("div");
      trail.id = "sky-trail";
      trail.setAttribute("aria-hidden", "true");
      // Coordinates are relative to the artwork, including when it scales on mobile.
      for (let index = 0; index < 72; index++) {
        const shard = document.createElement("i");
        const depth = Math.random();
        const y = Math.random();
        shard.style.left = (55 + 7 * Math.sin(y * Math.PI) + 4 * Math.random()) + "%";
        shard.style.top = (25 + 28 * y) + "%";
        shard.style.setProperty("--drift-x", (14 + 22 * depth) + "cqw");
        shard.style.setProperty("--drift-y", (18 * (y - .6) + 10 * (Math.random() - .5)) + "cqw");
        shard.style.setProperty("--size", (.14 + .68 * depth ** 3) + "cqw");
        shard.style.animationDuration = (4 + 4 * (1 - depth)) + "s";
        shard.style.animationDelay = (-8 * Math.random()) + "s";
        trail.append(shard);
      }
      $("hero-visual").append(trail);
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.id = "sky-toggle";
      toggle.setAttribute("aria-controls", trail.id);
      toggle.onclick = () => {
        trail.classList.toggle("paused");
        syncLabel();
      };
    }
    function syncLabel() {
      const paused = trail.classList.contains("paused");
      toggle.textContent = paused ? t("继续动效", "Play motion") : t("暂停动效", "Pause motion");
    }
    $("download-css").before(toggle);
    syncLabel();
  }

  function updateShowcase(palette, name, catalog) {
    const showcase = palette?.showcase;
    const immersive = showcase?.layout === "immersive";
    const copyLanguage = immersive ? "en" : language;
    for (const id of ["hero", "sample-topbar"]) {
      $(id).lang = immersive ? "en" : document.documentElement.lang;
    }
    $("showcase-wordmark").textContent = showcase?.wordmark ?? "Dig UI";
    $("color-names").textContent = showcase?.eyebrow ?? showcase?.[`colors_${copyLanguage}`] ?? "";
    $("hero-title").textContent = showcase?.[`title_${copyLanguage}`] ?? name;
    $("hero-description").textContent = showcase?.[`intro_${copyLanguage}`] ?? palette?.description[copyLanguage] ?? "";
    $("hero-description").hidden = immersive && !showcase?.[`intro_${copyLanguage}`];
    $("hero-action").textContent = showcase?.action_label ?? $("hero-action").dataset[language];
    $("showcase-action-intro").textContent = showcase?.action_intro ?? "";
    $("showcase-action-intro").hidden = !immersive;
    $("showcase-approach-label").textContent = showcase?.approach ?? "";
    $("showcase-approach").hidden = !immersive;
    $("showcase-disciplines").replaceChildren(...(showcase?.disciplines?.split("|").map(discipline => {
      const item = document.createElement("li");
      item.textContent = discipline.trim();
      return item;
    }) ?? []));
    $("showcase-nav").hidden = !immersive;
    $("download-css").hidden = immersive;
    $("hero-visual").hidden = !showcase;
    if (showcase) {
      const image = $("hero-image");
      if (image.getAttribute("src") !== showcase.image) image.src = showcase.image;
      image.alt = showcase[`alt_${copyLanguage}`];
    }
    const catalogLink = $("catalog-link");
    updateMidnightHero(showcase?.layout === "midnight");
    updateEmberHero(showcase);
    updateSkyHero(showcase);
    if (showcase?.layout === "sage") {
      catalogLink.after($("download-css"));
      $("hero-action").textContent = t("查看配色", "Color roles");
      const title = $("hero-title");
      title.textContent = title.textContent.replace(/，|\. /, end => end.trimEnd() + "\n");
      const colors = $("color-names");
      colors.replaceChildren(...colors.textContent.split(/、|, /).map(name => {
        const line = document.createElement("span");
        line.textContent = name;
        return line;
      }));
    }
    $("hero-title").removeAttribute("data-outline");
    if (showcase?.layout === "motion") {
      updateMotionHero();
    } else if (showcase?.layout === "court") {
      $("hero-title").lang = "en";
      $("color-names").textContent = showcase.eyebrow;
      $("showcase-approach").hidden = false;
      $("showcase-approach-label").textContent = t("击球速度", "Shot speed");
      $("showcase-disciplines").innerHTML = `<li>128 <small>KM/H</small></li>`;
      $("showcase-approach").setAttribute("aria-label", t("示例击球数据", "Sample shot data"));
    } else {
      $("hero-title").removeAttribute("lang");
      $("showcase-approach").removeAttribute("aria-label");
    }
    catalogLink.hidden = !catalog;
    catalogLink.textContent = catalogLink.dataset[copyLanguage];
    if (catalog) catalogLink.href = catalog.href;
  }

  function updatePrompts() {
    const id = activeOverride?.id;
    const slug = activePalette?.sourceSlug ?? id;
    const source = builtIns[slug];
    const direction = source?.showcase?.[`direction_${language}`];
    globalThis.DigUIPalettePrompts(direction ? {
      slug, direction, language,
      name: source.name[language],
      reference: source.showcase.layout === "motion" ? source.showcase.title_en : source.name[language],
      theme: sample.dataset.digTheme,
      catalog: catalogSelect.value,
      attachment: appliedPalettes.has(id) || personalPalettes.has(id) ? `${exportPalette().id}.json` : "",
    } : null);
  }

  function render(sync = true) {
    const catalogId = catalogSelect.value;
    const paletteId = paletteSelect.value;
    const catalog = catalogs[catalogId];
    const palette = palettes[paletteId];
    const singleMode = catalog && !catalog.dark && !palette;
    const mode = singleMode ? catalog.default_mode : requestedMode;
    activeOverride = palette ? composition.createPaletteOverride(
      paletteId, appliedPalettes.get(paletteId)?.themes ?? palette.theme_tokens,
    ) : null;
    activePalette = palette ?? null;

    for (const token of previousCatalogTokens) sample.style.removeProperty(token);
    previousCatalogTokens = [];
    const tokens = catalog ? (mode === "dark" && catalog.dark ? catalog.dark : catalog.light) : null;
    if (tokens) {
      for (const [token, value] of Object.entries(tokens)) {
        if (!palette || !colorRoles.has(token)) {
          sample.style.setProperty(token, value);
          previousCatalogTokens.push(token);
        }
      }
    }

    if (palette) sample.dataset.digPalette = paletteId;
    else delete sample.dataset.digPalette;
    if (catalog) sample.dataset.catalog = catalogId;
    else delete sample.dataset.catalog;
    if (palette?.showcase?.layout) sample.dataset.showcaseLayout = palette.showcase.layout;
    else delete sample.dataset.showcaseLayout;
    sample.dataset.digTheme = mode;
    $("palette-override").textContent = activeOverride?.css ?? "";
    for (const button of modeButtons) {
      button.disabled = Boolean(singleMode && button.dataset.theme !== mode);
      button.setAttribute("aria-pressed", String(button.dataset.theme === mode));
    }

    const name = palette?.name[language] ?? catalog?.name[language];
    $("page-title").textContent = catalog && palette ? `${catalog.name[language]} + ${name}` : name;
    document.title = `${$("page-title").textContent} · Dig UI`;
    updateShowcase(palette, name, catalog);
    $("download-css").disabled = $("download-json").disabled = !palette;
    updatePreviewContrast(palette);
    updateSwatches();
    updateEditor(paletteId, mode);
    updatePrompts();
    syncSelects(document);
    if (sync) syncUrl();
  }

  function download(contents, name, type) {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportPalette() {
    const { id } = activeOverride;
    const stored = personalPalettes.get(id);
    const targetId = appliedPalettes.get(id)?.exportId ?? (stored
      ? composition.personalPaletteExportId(id, stored, isReservedPaletteId)
      : composition.personalPaletteBaseId({ export_id: id }, isReservedPaletteId));
    return targetId === id ? activeOverride : composition.createPaletteOverride(targetId, activeOverride.theme_tokens);
  }

  function downloadCss() {
    if (!activeOverride) return;
    const { id, css } = exportPalette();
    download(css, `${id}.css`, "text/css");
  }
  $("download-css").addEventListener("click", downloadCss);
  $("showcase-download-css").addEventListener("click", downloadCss);
  $("download-json").addEventListener("click", () => {
    if (!activeOverride) return;
    const { id: targetId, theme_tokens } = exportPalette();
    const light = theme_tokens.light;
    const { "--dig-bg": canvas, "--dig-text": ink, "--dig-accent": primary, "--dig-accent-2": support,
      "--dig-accent-strong": primary_strong, "--dig-accent-2-strong": support_strong } = light;
    const { id } = activeOverride;
    const { slug, name, description } = personalPalettes.get(id) ?? { ...activePalette, slug: id };
    const payload = {
      schema: "dig.palette.export.v1",
      token_contract: "palette_v1",
      slug,
      export_id: targetId,
      name,
      description,
      anchors: { canvas, ink, primary, support },
      roles: { primary_strong, support_strong },
      tokens: light,
      theme_tokens,
    };
    download(JSON.stringify(payload, null, 2) + "\n", `${targetId}.json`, "application/json");
  });

  $("open-palette-lab").addEventListener("click", () => {
    lab.open = true;
    lab.scrollIntoView({ block: "start" });
    $("palette-lab-theme").focus({ preventScroll: true });
  });
  $("palette-lab-theme").addEventListener("change", event => {
    requestedMode = event.target.value;
    render();
  });
  $("palette-lab-fields").addEventListener("input", event => {
    const { target } = event;
    const role = target.dataset.token;
    const fields = editorFields.get(role);
    if (!fields) return;
    const id = paletteSelect.value;
    const mode = sample.dataset.digTheme;
    const before = editorThemes(id);
    const draft = { ...before, [mode]: { ...before[mode], [role]: target.value } };
    paletteDrafts.set(id, draft);
    const color = composition.normalizeHexColor(target.value);
    if (target === fields.picker) fields.hex.value = color;
    else if (color) fields.picker.value = color;
    setStatus("palette-lab-status", t("有待应用的修改。", "Changes are ready to apply."));
  });
  $("palette-lab-form").addEventListener("submit", event => {
    event.preventDefault();
    const id = paletteSelect.value;
    const themes = editorThemes(id);
    try {
      const normalized = Object.fromEntries(["light", "dark"].map(mode => [
        mode, Object.fromEntries(composition.roles.map(role => [role, composition.normalizeHexColor(themes[mode][role])])),
      ]));
      const validated = composition.validatePaletteThemes(normalized);
      const applied = appliedPalettes.get(id);
      if (composition.samePaletteThemes(validated, palettes[id].theme_tokens)) {
        appliedPalettes.delete(id);
      } else if (!composition.samePaletteThemes(validated, applied?.themes)) {
        const suffix = [...crypto.getRandomValues(new Uint8Array(8))]
          .map(byte => byte.toString(16).padStart(2, "0")).join("");
        const source = composition.personalPaletteBaseId({ export_id: palettes[id].sourceSlug ?? id }, () => false);
        const versionId = composition.paletteIdWithSuffix(source, `.custompalette-${suffix}`);
        appliedPalettes.set(id, { themes: validated, exportId: versionId });
      }
      paletteDrafts.delete(id);
      render(false);
      setStatus("palette-lab-status", t("已应用。可以下载 Palette JSON 保存。", "Applied. Download Palette JSON to keep this version."));
    } catch (error) {
      setStatus("palette-lab-status", formatEditError(error), true);
    }
  });
  $("reset-palette-lab").addEventListener("click", () => {
    const id = paletteSelect.value;
    paletteDrafts.delete(id);
    appliedPalettes.delete(id);
    render(false);
    setStatus("palette-lab-status", t("已恢复原配色。", "Colors reset."));
  });
  $("import-palette").addEventListener("change", async event => {
    const [file] = event.target.files;
    event.target.value = "";
    if (!file) return;
    let payload;
    try {
      payload = readPersonalPalette(JSON.parse(await file.text()));
    } catch {
      setStatus("palette-import-status", t(
        "导入失败。请检查文件是否为有效的双主题 Palette JSON。",
        "Import failed. Choose a valid Palette JSON with light and dark themes.",
      ), true);
      return;
    }
    const recovered = await ready;
    const original = payload.export_id || payload.slug || file.name;
    let id = matchingRecoveredVersion(original, recovered, payload);
    let saved = true;
    if (!id) {
      const base = composition.personalPaletteBaseId(payload, isReservedPaletteId, file.name);
      let record;
      try { record = await savePersonalPalette(base, payload); }
      catch {
        saved = false;
        record = { ...payload, export_id: availablePersonalId(base, payload) };
      }
      id = record.export_id;
      if (!personalPalettes.has(id)) addPersonalPalette(id, record);
    }
    updateLanguage();
    paletteSelect.value = id;
    setStatus("palette-lab-status", "");
    render();
    setStatus("palette-import-status", saved
      ? t("已导入个人配色。", "Personal palette imported.")
      : t("已载入当前预览。下载 Palette JSON 可以保存它。", "Loaded for this preview. Download Palette JSON to keep it."));
  });

  const updateLanguageSwitch = languageSwitch($("language"), next => {
    language = next;
    try { localStorage.setItem("dig-ui-lang", language); } catch { /* Storage is optional. */ }
    setStatus("palette-import-status", "");
    setStatus("palette-lab-status", "");
    updateLanguage();
    render(false);
  });
  buildEditorFields();
  const ready = restorePersonalPalettes().then(recovered => {
    updateLanguage();
    const catalogId = params.get("catalog");
    const requestedPalette = params.get("palette");
    let paletteId = has(aliases, requestedPalette) ? aliases[requestedPalette] : requestedPalette;
    // Before presets existed, Composer URLs only named personal colors or the draft.
    const legacyLink = defaultPalette === "draft" && params.get("paletteSource") !== "builtin";
    if (paletteId && paletteId !== "none" && paletteId !== "draft" && (legacyLink || !has(palettes, paletteId))) {
      paletteId = resolvePersonalId(paletteId, recovered) ?? paletteId;
    }
    catalogSelect.value = catalogId === "none" ? "" : has(catalogs, catalogId) ? catalogId : defaultCatalog;
    paletteSelect.value = paletteId === "none" && catalogSelect.value ? "" : has(palettes, paletteId) ? paletteId : defaultPalette;
    render(false);

    catalogSelect.addEventListener("change", () => {
      if (!catalogSelect.value && !paletteSelect.value) paletteSelect.value = defaultPalette;
      render();
    });
    paletteSelect.addEventListener("change", () => {
      if (!paletteSelect.value && !catalogSelect.value) catalogSelect.value = defaultCatalog || "dig";
      setStatus("palette-lab-status", "");
      render();
    });
    for (const button of modeButtons) {
      button.addEventListener("click", () => {
        requestedMode = button.dataset.theme;
        render();
      });
    }
    return recovered;
  });
})();
