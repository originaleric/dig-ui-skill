(() => {
  const library = globalThis.DigUIPaletteLibrary;
  const composition = globalThis.DigUIPaletteComposition;
  const $ = id => document.getElementById(id);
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
  const { catalogs } = library;
  const palettes = Object.create(null);
  palettes[defaultPalette] = {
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
  const isReservedPaletteId = id => id === defaultPalette;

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
    const sourceSlug = payload.slug;
    personalPalettes.set(id, payload);
    palettes[id] = {
      name: localCopy(payload.name, id),
      description: localCopy(payload.description, ""),
      theme_tokens: payload.theme_tokens,
      sourceSlug: composition.isPaletteId(sourceSlug) ? sourceSlug : id,
    };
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

    for (const [id, data] of Object.entries(legacy)) {
      // The previous library allowed case variants of built-in IDs and of the URL sentinel.
      if (!composition.isPaletteId(id) || id === "none" || isReservedPaletteId(id)) continue;
      try { addPersonalPalette(id, readPersonalPalette(data)); } catch { /* Skip invalid saved entries. */ }
    }

    const database = await personalDatabase;
    if (database) {
      try {
        const records = await new Promise((resolve, reject) => {
          const request = database.transaction(personalStore).objectStore(personalStore).getAll();
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
        for (const data of records) {
          const id = data?.export_id;
          if (!composition.isPaletteId(id) || id.toLowerCase() === "none" || isReservedPaletteId(id.toLowerCase())) continue;
          try { addPersonalPalette(id, readPersonalPalette(data)); } catch { /* Skip invalid saved entries. */ }
        }
      } catch { /* Imports can still be previewed when storage is unavailable. */ }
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
    $("language").textContent = t("English", "中文");
    $("language").lang = t("en", "zh-CN");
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
    paletteSelect.add(new Option(palettes[defaultPalette].name[language], defaultPalette));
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
    if (palette) return;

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
    params.set("theme", requestedMode);
    try { history.replaceState(null, "", `?${params}${location.hash}`); } catch { /* Disk previews still work. */ }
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
    sample.dataset.digTheme = mode;
    $("palette-override").textContent = activeOverride?.css ?? "";
    for (const button of modeButtons) {
      button.disabled = Boolean(singleMode && button.dataset.theme !== mode);
      button.setAttribute("aria-pressed", String(button.dataset.theme === mode));
    }

    const name = palette?.name[language] ?? catalog?.name[language];
    $("page-title").textContent = catalog && palette ? `${catalog.name[language]} + ${name}` : name;
    document.title = `${$("page-title").textContent} · Dig UI`;
    $("hero-title").textContent = name;
    $("hero-description").textContent = palette?.description[language] ?? "";
    $("catalog-link").hidden = !catalog;
    if (catalog) $("catalog-link").href = catalog.href;
    $("download-css").disabled = $("download-json").disabled = !palette;
    updatePreviewContrast(palette);
    updateSwatches();
    updateEditor(paletteId, mode);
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
    await ready;
    const base = composition.personalPaletteBaseId(payload, isReservedPaletteId, file.name);
    let record;
    let saved = true;
    try { record = await savePersonalPalette(base, payload); }
    catch {
      saved = false;
      record = { ...payload, export_id: availablePersonalId(base, payload) };
    }
    const id = record.export_id;
    addPersonalPalette(id, record);
    updateLanguage();
    paletteSelect.value = id;
    setStatus("palette-lab-status", "");
    render();
    setStatus("palette-import-status", saved
      ? t("已导入个人配色。", "Personal palette imported.")
      : t("已载入当前预览。下载 Palette JSON 可以保存它。", "Loaded for this preview. Download Palette JSON to keep it."));
  });

  buildEditorFields();
  const ready = restorePersonalPalettes().then(() => {
    updateLanguage();
    const catalogId = params.get("catalog");
    const requestedPalette = params.get("palette");
    let paletteId = requestedPalette;
    if (paletteId && !has(palettes, paletteId) && paletteId !== "none") {
      const matches = composition.matchingPaletteIds(personalPalettes.keys(), paletteId);
      if (matches.length === 1) paletteId = matches[0];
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
    $("language").addEventListener("click", () => {
      language = t("en", "zh");
      try { localStorage.setItem("dig-ui-lang", language); } catch { /* Storage is optional. */ }
      setStatus("palette-import-status", "");
      setStatus("palette-lab-status", "");
      updateLanguage();
      render(false);
    });
  });
})();
