/* Shared by the CLI and previews served over HTTP or opened from disk. */
(() => {
  const roles = Object.freeze([
    "--dig-bg", "--dig-bg-soft", "--dig-surface", "--dig-surface-strong", "--dig-surface-elevated",
    "--dig-text", "--dig-text-muted", "--dig-text-soft",
    "--dig-accent", "--dig-accent-strong", "--dig-on-accent", "--dig-accent-2", "--dig-accent-2-strong",
    "--dig-border", "--dig-border-strong", "--dig-grid-line", "--dig-control-bg", "--dig-control-bg-hover",
    "--dig-focus", "--dig-success", "--dig-warning", "--dig-danger", "--dig-info",
  ]);
  const readingSurfaces = ["bg", "bg-soft", "surface", "surface-strong", "surface-elevated", "control-bg", "control-bg-hover"];
  const textRoles = ["text", "text-muted", "text-soft", "accent", "accent-strong", "accent-2-strong", "success", "warning", "danger", "info"];
  const idPattern = /^[a-z0-9][a-z0-9._-]*$/i;
  const isPaletteId = id => typeof id === "string" && idPattern.test(id);
  // Leave room for the .json extension on filesystems with a 255-byte component limit.
  const maxAssetIdLength = 240;
  const redundantIdEnding = /(?:\.(?:json|zip)|[.-])+$/i;

  function paletteIdWithSuffix(id, suffix) {
    const stem = id.slice(0, maxAssetIdLength - suffix.length).replace(redundantIdEnding, "") || "custom-palette";
    return stem + suffix;
  }

  function personalPaletteBaseId(payload, isReserved, fallback = "custom-palette") {
    const raw = (payload.export_id || payload.slug || fallback).trim()
      .replace(/[^a-z0-9._-]+/gi, "-")
      .replace(/^[^a-z0-9]+/i, "");
    const candidate = paletteIdWithSuffix(raw, "");
    const key = candidate.toLowerCase();
    return key === "none" || isReserved(key) ? paletteIdWithSuffix(candidate, ".custompalette") : candidate;
  }

  function personalPaletteExportId(storedId, payload, isReserved) {
    if (personalPaletteBaseId({ export_id: storedId }, isReserved) === storedId) return storedId;
    // FNV-1a 128 keeps the same ID in a file preview and the CLI without relying on a secure browser origin.
    const identity = JSON.stringify([storedId, paletteVersionData(validatePalettePayload(payload))]);
    let hash = 0x6c62272e07bb014262b821756295c58dn;
    const prime = (1n << 88n) + 0x13bn;
    for (const byte of new TextEncoder().encode(identity)) {
      hash = BigInt.asUintN(128, (hash ^ BigInt(byte)) * prime);
    }
    const suffix = `.legacy-palette-${hash.toString(16).padStart(32, "0")}`;
    const stem = storedId.slice(0, maxAssetIdLength - suffix.length);
    return personalPaletteBaseId({ export_id: stem + suffix }, isReserved);
  }

  function matchingPaletteIds(ids, requested) {
    const folded = requested.toLowerCase();
    const matches = [];
    for (const id of ids) {
      if (id === requested) return [id];
      if (id.toLowerCase() === folded) matches.push(id);
    }
    return matches;
  }

  function samePaletteThemes(left, right) {
    return ["light", "dark"].every(mode => left?.[mode] && right?.[mode] &&
      roles.every(role => left[mode][role] === right[mode][role]));
  }

  function paletteVersionData(payload) {
    const localized = value => typeof value === "string" ? value : [value?.zh ?? null, value?.en ?? null];
    const themes = payload.theme_tokens;
    const colors = themes
      ? ["light", "dark"].map(mode => roles.map(role => themes[mode]?.[role]))
      : Object.keys(payload.tokens ?? {}).sort().map(role => [role, payload.tokens[role]]);
    return [Boolean(themes), colors, payload.slug ?? null, localized(payload.name), localized(payload.description)];
  }

  function samePaletteVersion(left, right) {
    return JSON.stringify(paletteVersionData(left)) === JSON.stringify(paletteVersionData(right));
  }

  function luminance(hex) {
    return [1, 3, 5].reduce((sum, index, channel) => {
      const input = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
      const linear = input <= 0.04045 ? input / 12.92 : ((input + 0.055) / 1.055) ** 2.4;
      return sum + linear * [0.2126, 0.7152, 0.0722][channel];
    }, 0);
  }

  function contrastRatio(first, second) {
    const a = luminance(first);
    const b = luminance(second);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }

  // Derive an editable starting point from the existing Dig themes. The original
  // Catalog includes translucent surfaces and controls with independent ink.
  function createPaletteDraft(catalog) {
    const themes = {};
    for (const mode of ["light", "dark"]) {
      const source = catalog[mode];
      const canvas = source["--dig-bg"];
      const ink = source["--dig-text"];
      const colors = {};
      for (const role of roles) {
        colors[role] = normalizeHexColor(source[role]) || canvas;
      }
      const surfaces = readingSurfaces.map(role => colors["--dig-" + role]);
      for (const role of [...textRoles, "focus", "border-strong"]) {
        const key = "--dig-" + role;
        const minimum = textRoles.includes(role) ? 4.5 : 3;
        const original = normalizeHexColor(source[key]) || source["--dig-accent"];
        // Move only failing colors toward the Catalog text until all surfaces pass.
        for (let step = 0; step <= 100; step++) {
          const color = original.replace(/[0-9a-f]{2}/gi, (pair, index) => {
            const channel = parseInt(pair, 16);
            const target = parseInt(ink.slice(index, index + 2), 16);
            return Math.round(channel + (target - channel) * step / 100).toString(16).padStart(2, "0");
          });
          if (surfaces.every(bg => contrastRatio(color, bg) >= minimum)) {
            colors[key] = color;
            break;
          }
        }
      }
      colors["--dig-on-accent"] = canvas;
      themes[mode] = colors;
    }
    return validatePaletteThemes(themes);
  }

  function validatePaletteThemes(themes) {
    const validated = {};
    for (const mode of ["light", "dark"]) {
      const source = themes?.[mode];
      const tokens = {};
      for (const role of roles) {
        if (typeof source?.[role] !== "string" || !/^#[\da-f]{6}$/i.test(source[role])) {
          throw new Error(`${mode} palette requires a six-digit hex color for ${role}`);
        }
        tokens[role] = source[role].toUpperCase();
      }
      const check = (foreground, background, minimum) => {
        const ratio = contrastRatio(tokens[`--dig-${foreground}`], tokens[`--dig-${background}`]);
        if (ratio < minimum) {
          throw new Error(`${mode} palette ${foreground} on ${background} has contrast ${ratio.toFixed(2)}:1, requires ${minimum}:1`);
        }
      };
      for (const surface of readingSurfaces) {
        for (const text of textRoles) check(text, surface, 4.5);
        for (const outline of ["focus", "border-strong"]) check(outline, surface, 3);
      }
      for (const button of ["accent", "accent-strong"]) check("on-accent", button, 4.5);
      validated[mode] = tokens;
    }
    return validated;
  }

  function normalizeHexColor(rawValue) {
    const value = String(rawValue ?? "").trim();
    if (/^#[0-9a-fA-F]{3}$/.test(value)) {
      return `#${value
        .slice(1)
        .split("")
        .map((char) => char + char)
        .join("")
        .toUpperCase()}`;
    }
    if (/^#[0-9a-fA-F]{6}$/.test(value)) {
      return value.toUpperCase();
    }
    return "";
  }

  function validatePalettePayload(payload) {
    if (!payload || typeof payload !== "object") {
      throw new Error("Palette payload must be a JSON object");
    }
    if (payload.schema !== "dig.palette.export.v1") {
      throw new Error("Palette payload schema must be dig.palette.export.v1");
    }
    if (payload.token_contract !== "palette_v1") {
      throw new Error("Palette payload token_contract must be palette_v1");
    }
    for (const key of ["slug", "export_id"]) {
      if (payload[key] != null && typeof payload[key] !== "string") {
        throw new Error(`Palette payload ${key} must be a string`);
      }
    }
    for (const key of ["name", "description"]) {
      const value = payload[key];
      if (value == null || typeof value === "string") continue;
      if (typeof value !== "object" || Array.isArray(value) ||
          ["zh", "en"].some(lang => value[lang] != null && typeof value[lang] !== "string")) {
        throw new Error(`Palette payload ${key} must be text or contain localized text`);
      }
    }

    const normalized = {
      ...payload,
      anchors: { ...(payload.anchors ?? {}) },
      roles: { ...(payload.roles ?? {}) },
      tokens: { ...(payload.tokens ?? {}) },
    };
    const roleToToken = {
      "anchors.canvas": "--dig-bg",
      "anchors.ink": "--dig-text",
      "anchors.primary": "--dig-accent",
      "roles.primary_strong": "--dig-accent-strong",
      "anchors.support": "--dig-accent-2",
      "roles.support_strong": "--dig-accent-2-strong",
    };

    for (const [rolePath, tokenName] of Object.entries(roleToToken)) {
      const [group, key] = rolePath.split(".");
      const roleValue = normalizeHexColor(normalized[group]?.[key]);
      const tokenValue = normalizeHexColor(normalized.tokens?.[tokenName]);
      if (!roleValue) {
        throw new Error(`Palette payload missing valid ${rolePath} hex`);
      }
      if (!tokenValue) {
        throw new Error(`Palette payload missing valid tokens.${tokenName} hex`);
      }
      if (roleValue !== tokenValue) {
        throw new Error(`Palette payload mismatch: ${rolePath} (${roleValue}) must equal tokens.${tokenName} (${tokenValue})`);
      }
      normalized[group][key] = roleValue;
      normalized.tokens[tokenName] = tokenValue;
    }

    if (Object.hasOwn(payload, "theme_tokens")) {
      normalized.theme_tokens = validatePaletteThemes(payload.theme_tokens);
      for (const tokenName of Object.values(roleToToken)) {
        if (normalized.tokens[tokenName] !== normalized.theme_tokens.light[tokenName]) {
          throw new Error(`Palette payload mismatch: tokens.${tokenName} must equal the light theme token`);
        }
      }
    }

    normalized.css = Object.entries(roleToToken)
      .map(([, tokenName]) => `${tokenName}: ${normalized.tokens[tokenName]};`)
      .join("\n");
    return normalized;
  }

  function createPaletteOverride(id, themes) {
    if (!isPaletteId(id)) throw new Error("Invalid palette ID");
    const tokens = validatePaletteThemes(themes);
    const scope = `[data-dig-palette="${id}"]`;
    // A guaranteed-invalid flag selects its var() fallback. The empty flag contributes nothing.
    // Both flags inherit together, so the nearest theme controls the palette without affecting its neighbors.
    const themedValue = (light, dark) => `var(--dig-palette-light, ${light}) var(--dig-palette-dark, ${dark})`;
    const declarations = [
      `  color-scheme: ${themedValue("light", "dark")};`,
      ...roles.map(role => `  ${role}: ${themedValue(tokens.light[role], tokens.dark[role])};`),
    ].join("\n");
    const themeFlags = `:where(:root, [data-dig-theme="light"]) {
  --dig-palette-light: initial;
  --dig-palette-dark: ;
}
:where([data-dig-theme="dark"]) {
  --dig-palette-light: ;
  --dig-palette-dark: initial;
}`;

    return {
      id,
      theme_tokens: tokens,
      css: `${themeFlags}\n${scope} {\n${declarations}\n}\n`,
    };
  }

  globalThis.DigUIPaletteComposition = Object.freeze({
    roles, isPaletteId, personalPaletteBaseId, personalPaletteExportId, paletteIdWithSuffix, matchingPaletteIds,
    samePaletteThemes, samePaletteVersion, normalizeHexColor,
    createPaletteDraft, validatePaletteThemes, validatePalettePayload, createPaletteOverride, contrastRatio,
  });
})();
