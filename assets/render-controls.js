// Shared by the file-based Palette previews and the standalone Effect Lab.
(() => {
  function languageSwitch(group, change) {
    group.className = "render-language";
    group.setAttribute("role", "group");
    group.innerHTML = '<button type="button" data-lang="zh" lang="zh-CN" aria-label="中文">中</button>' +
      '<span aria-hidden="true">/</span><button type="button" data-lang="en" lang="en" aria-label="English">EN</button>';
    const update = () => {
      const current = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
      group.setAttribute("aria-label", current === "zh" ? "语言" : "Language");
      for (const button of group.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(current === button.dataset.lang));
      }
    };
    group.addEventListener("click", event => {
      const button = event.target.closest("button") || group.querySelector('[aria-pressed="false"]');
      if (button.getAttribute("aria-pressed") === "false") change(button.dataset.lang);
    });
    update();
    return update;
  }

  const list = document.createElement("div");
  list.id = "render-options";
  list.setAttribute("role", "listbox");
  list.hidden = true;
  document.body.append(list);
  let active, cursor, search = "", lastKey = 0;

  function close() {
    if (!active) return;
    active.button.setAttribute("aria-expanded", "false");
    active.button.removeAttribute("aria-activedescendant");
    list.hidden = true;
    list.replaceChildren();
    active = null;
    search = "";
  }

  function highlight(index) {
    const item = list.querySelector('[data-index="' + index + '"]');
    if (!item || item.ariaDisabled === "true") return;
    cursor = index;
    list.querySelector(".highlight")?.classList.remove("highlight");
    item.classList.add("highlight");
    active.button.setAttribute("aria-activedescendant", item.id);
    item.scrollIntoView({ block: "nearest" });
  }

  function open(control) {
    close();
    const { button, select } = control;
    button.focus({ preventScroll: true });
    active = control;
    button.setAttribute("aria-expanded", "true");
    list.setAttribute("aria-label", button.getAttribute("aria-label"));
    let group;
    for (const option of select.options) {
      if (option.parentElement.tagName === "OPTGROUP" && group !== option.parentElement) {
        group = option.parentElement;
        const heading = document.createElement("div");
        heading.className = "render-option-group";
        heading.textContent = group.label;
        list.append(heading);
      }
      const row = document.createElement("div");
      row.id = "render-option-" + option.index;
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(option.selected));
      row.setAttribute("aria-disabled", String(option.matches(":disabled")));
      row.dataset.index = option.index;
      row.textContent = option.label;
      list.append(row);
    }
    const rect = button.getBoundingClientRect();
    control.anchorTop = rect.top;
    const gap = 8, below = innerHeight - rect.bottom - 2 * gap, above = rect.top - 2 * gap;
    const up = below < Math.min(280, list.children.length * 44 + 10) && above > below;
    list.style.width = Math.min(rect.width, innerWidth - 2 * gap) + "px";
    list.style.left = Math.max(gap, Math.min(rect.left, innerWidth - rect.width - gap)) + "px";
    list.style.maxHeight = Math.min(320, Math.max(above, below)) + "px";
    list.hidden = false;
    list.style.top = (up ? rect.top - gap - list.offsetHeight : rect.bottom + gap) + "px";
    cursor = select.selectedIndex;
    highlight(cursor);
  }

  function choose(index) {
    const { select, button } = active;
    if (!select.options[index] || select.options[index].matches(":disabled")) return;
    close();
    button.focus({ preventScroll: true });
    if (index === select.selectedIndex) return;
    select.selectedIndex = index;
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function navigate(event, control) {
    const { key } = event;
    if (key === "Tab") return close();
    if (key === "Escape" && active) { event.preventDefault(); return close(); }
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      return active ? choose(cursor) : open(control);
    }
    const typing = key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
    if (!typing && !["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
    event.preventDefault();
    if (!active) open(control);
    const options = [...control.select.options].filter(option => !option.matches(":disabled"));
    if (!options.length) return;
    if (typing) {
      search = (event.timeStamp - lastKey < 650 ? search : "") + key.toLowerCase();
      lastKey = event.timeStamp;
      const match = options.find(option => option.label.toLowerCase().startsWith(search));
      if (match) highlight(match.index);
      return;
    }
    const pos = options.findIndex(option => option.index === cursor);
    const next = key === "Home" ? 0 : key === "End" ? options.length - 1 : pos + (key === "ArrowDown" ? 1 : -1);
    highlight(options[Math.min(options.length - 1, Math.max(0, next))].index);
  }

  // Keep existing form values, option groups and input/change handlers as the data source.
  const triggers = new WeakMap();
  function syncSelects(root) {
    if (active && !active.button.isConnected) close();
    for (const select of root.querySelectorAll("select")) {
      let button = triggers.get(select);
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "render-select";
        button.setAttribute("role", "combobox");
        button.setAttribute("aria-controls", list.id);
        button.setAttribute("aria-expanded", "false");
        const control = { select, button };
        button.addEventListener("click", () => active === control ? close() : open(control));
        button.addEventListener("keydown", event => navigate(event, control));
        select.before(button);
        select.tabIndex = -1;
        select.setAttribute("aria-hidden", "true");
        select.classList.add("render-select-source");
        select.addEventListener("focus", () => button.focus({ preventScroll: true }));
        select.addEventListener("change", () => syncSelects(root));
        triggers.set(select, button);
      }
      button.textContent = select.selectedOptions[0]?.label || "";
      button.setAttribute("aria-label", select.getAttribute("aria-label") || select.parentElement.querySelector("span").textContent);
      button.disabled = select.disabled;
      button.setAttribute("aria-required", String(select.required));
      button.setAttribute("aria-invalid", String(!select.validity.valid));
    }
  }

  list.addEventListener("mousedown", event => event.preventDefault());
  list.addEventListener("click", event => {
    const row = event.target.closest("[role=option]");
    if (active && row) choose(Number(row.dataset.index));
  });
  function dismiss(event) {
    if (active && !active.button.contains(event.target) && !list.contains(event.target)) close();
  }
  document.addEventListener("pointerdown", dismiss, true);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("scroll", () => {
    // A scroll queued before opening can arrive after the click.
    if (active && active.button.getBoundingClientRect().top !== active.anchorTop) close();
  }, true);
  window.addEventListener("resize", close);
  globalThis.DigRenderControls = { languageSwitch, syncSelects };
})();
