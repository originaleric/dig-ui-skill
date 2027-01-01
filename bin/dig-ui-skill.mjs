#!/usr/bin/env node

import fs from "node:fs";
import fsp from "node:fs/promises";
import crypto from "node:crypto";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import "../assets/palette-composition.js";

const {
  personalPaletteBaseId, personalPaletteExportId, paletteIdWithSuffix, matchingPaletteIds, samePaletteVersion, validatePalettePayload,
} = globalThis.DigUIPaletteComposition;
const personalPalettePrefix = "personal:";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, "..");

const TARGETS = {
  codex: {
    label: "Codex",
    skillDir: () => path.join(os.homedir(), ".codex", "skills", "dig-ui"),
  },
  cursor: {
    label: "Cursor",
    skillDir: () => path.join(os.homedir(), ".cursor", "skills", "dig-ui"),
  },
  "claude-code": {
    label: "Claude Code",
    skillDir: () => path.join(os.homedir(), ".claude", "skills", "dig-ui"),
  },
};

const TARGET_ALIASES = {
  claude: "claude-code",
};

const SKILL_TOP_LEVEL_FILES = [
  "SKILL.md",
  "SKILL.en.md",
  "SKILL.zh-CN.md",
  "README.md",
  "README.zh-CN.md",
  "USAGE.md",
  "USAGE.zh-CN.md",
  "INSTALL.md",
  "INSTALL.zh-CN.md",
  "LICENSE",
  "sync-renders.sh",
  "sync_renders.py",
  "validate-dig-catalog-preview.mjs",
  "validate-dig-render-ops.mjs",
  "package.json",
];

const SKILL_DIRS = ["references", "assets", "renders", "agents", "adapters", "bin"];

const RETIRED_TOP_LEVEL_FILES = [
  "sync_layout_renders.py",
  "validate-dig-layout-preview.mjs",
];

const SUPPORTED_LANGUAGES = new Set(["en", "zh-CN"]);
const DEFAULT_LANGUAGE = "zh-CN";
const LANGUAGE_RECORD = "dig-ui-language.json";
const LOCALIZED_MARKDOWN_PATTERN = /\.(en|zh-CN)\.md$/;

const USER_CONFIG_DIR = path.join(os.homedir(), ".config", "dig-ui-skill");
const USER_LOCAL_RULES_PATH = path.join(USER_CONFIG_DIR, "global-rules.local.md");
const USER_PALETTES_DIR = path.join(USER_CONFIG_DIR, "palettes");
const USER_STYLES_DIR = path.join(USER_CONFIG_DIR, "styles");
const LOCAL_RULES_RELATIVE = path.join("references", "global-rules.local.md");
const LOCAL_PALETTES_RELATIVE = path.join("references", "local", "palettes");
const LOCAL_STYLES_RELATIVE = path.join("references", "local", "styles");
const LOCAL_EFFECTS_RELATIVE = path.join("references", "local", "effects");
const DEFAULT_WORKBUDDY_EXPORT_FILE = path.join(USER_CONFIG_DIR, "dig-ui-workbuddy.zip");

const PROTECTED_RELATIVE_PATHS = new Set([
  "references/global-rules.local.md",
  LOCAL_PALETTES_RELATIVE,
  LOCAL_STYLES_RELATIVE,
  LOCAL_EFFECTS_RELATIVE,
]);
const SKIP_COPY_RELATIVE_PATHS = new Set([
  "references/global-rules.local.md",
  LOCAL_PALETTES_RELATIVE,
  LOCAL_STYLES_RELATIVE,
  LOCAL_EFFECTS_RELATIVE,
]);
const SKIP_COPY_FILE_NAMES = new Set([".DS_Store"]);

const LOCAL_RULE_SECTIONS = [
  "Layout / Components Consistency",
  "Header / Topbar",
  "Footer",
  "Sidebar / Navigation",
  "Main Content / Page Sections",
  "Toolbars / Filters / Actions",
  "Collections / Lists / Tables / Grids",
  "Cards / Panels / Empty States",
  "Forms / Settings Rows",
  "Responsive Behavior",
  "CSS / Primitive Discipline",
  "Buttons / Form Controls",
  "i18n",
  "Dark / Light Theme",
  "Select (HTML Preview / React)",
  "Interaction / Icons",
];

const STYLE_BRAND_REQUIRED_TOKEN_ROLES = [
  "--dig-bg",
  "--dig-bg-soft",
  "--dig-surface",
  "--dig-surface-strong",
  "--dig-surface-elevated",
  "--dig-text",
  "--dig-text-muted",
  "--dig-text-soft",
  "--dig-accent",
  "--dig-accent-2",
  "--dig-border",
  "--dig-grid-line",
  "--dig-control-bg",
  "--dig-control-bg-hover",
];

const STYLE_V1_ADDITIONAL_TOKEN_ROLES = [
  "--dig-accent-strong",
  "--dig-accent-2-strong",
  "--dig-border-strong",
  "--dig-stroke-width",
  "--dig-stroke-width-strong",
  "--dig-shadow-chunky",
  "--dig-motion-bounce",
];

const STYLE_ARCHETYPE_TOKEN_ROLES = {
  "monochrome-workspace": [
    "--dig-on-accent", "--dig-chart-line", "--dig-chart-fill",
    "--dig-field-line", "--dig-field-node", "--dig-field-halo",
  ],
  "mobile-game-companion": [
    "--dig-game-sky-start",
    "--dig-game-sky-mid",
    "--dig-game-sky-end",
    "--dig-game-hill-front",
    "--dig-game-hill-mid",
    "--dig-game-hill-back",
    "--dig-game-cloud",
    "--dig-mascot-primary",
    "--dig-mascot-secondary",
    "--dig-mascot-face",
    "--dig-mascot-belly",
    "--dig-mission-surface",
    "--dig-coach-surface-start",
    "--dig-coach-surface-end",
    "--dig-gear-surface",
    "--dig-gear-icon-surface",
    "--dig-game-on-accent",
  ],
  "signal-ops-console": [
    "--dig-signal-paper-bg",
    "--dig-signal-paper-panel",
    "--dig-signal-paper-border",
    "--dig-signal-terminal-bg",
    "--dig-signal-terminal-panel",
    "--dig-signal-terminal-border",
    "--dig-signal-terminal-text",
    "--dig-signal-terminal-muted",
    "--dig-signal-terminal-tape-bg",
    "--dig-signal-positive",
    "--dig-signal-negative",
    "--dig-signal-warning",
    "--dig-signal-info",
    "--dig-signal-grid-line",
    "--dig-signal-tape-bg",
    "--dig-signal-node",
    "--dig-signal-node-active",
    "--dig-signal-book-bid",
    "--dig-signal-book-ask",
    "--dig-signal-chart-line",
    "--dig-signal-chart-fill",
  ],
};

const CURSOR_RULE_TEMPLATE = path.join(
  PACKAGE_ROOT,
  "adapters",
  "cursor",
  "dig-ui.mdc",
);

function printHelp() {
  console.log(`dig-ui-skill — install and update Dig UI skill across AI tools

Usage:
  dig-ui-skill run --input-json <path> --output-json <path>
  dig-ui-skill install <target> [options]
  dig-ui-skill update <target> [options]
  dig-ui-skill render <catalogs|layouts|blocks|all>
  dig-ui-skill validate renders
  dig-ui-skill local <action> [options]
  dig-ui-skill palette <action> [options]
  dig-ui-skill style <action> [options]
  dig-ui-skill effect <action> [options]
  dig-ui-skill export workbuddy [options]
  dig-ui-skill status

Targets:
  codex         Install to ~/.codex/skills/dig-ui
  cursor        Install to ~/.cursor/skills/dig-ui
  claude-code   Install to ~/.claude/skills/dig-ui (alias: claude)

User config (local rules source of truth):
  ~/.config/dig-ui-skill/global-rules.local.md
  ~/.config/dig-ui-skill/palettes/
  ~/.config/dig-ui-skill/styles/

Local actions:
  local path                         Print the user local rules path
  local show                         Print user local rules
  local init                         Create user local rules from the example
  local sync [target|--all]          Sync user local rules to installed tools
  local import --from <target|file>  Import rules into user config
  local export --output <file>       Export user rules to a Markdown file
  local add --section <heading> <bullet>
                                     Add a preference bullet under a canonical section

Palette actions:
  palette path                       Print the user local palettes directory
  palette list                       List imported user palettes
  palette import <json|zip> [target|--all]
                                     Import an exported custom palette into user config
  palette sync [target|--all]        Sync user palettes into installed skill local assets
  palette show <id-or-file>          Print an imported user palette JSON
  palette compose <catalog> <id>     Resolve an override (personal:<id> selects the user library)

Style actions:
  style path                         Print the user local styles directory
  style list                         List imported user styles
  style import <md|json|zip> [target|--all]
                                     Import a custom style into user config
  style sync [target|--all]          Sync user styles into installed skill local assets
  style show <id-or-file>            Print an imported user style asset

Export actions:
  export workbuddy [--output <zip>]  Create a WorkBuddy-uploadable skill ZIP
                                     (defaults to ~/.config/dig-ui-skill/dig-ui-workbuddy.zip; replaces it when present)

Options:
  --input-json <path>    Read DigKit ui.design bridge input JSON
  --output-json <path>   Write DigKit ui.design bridge output JSON
  --all                 Install/update/sync all supported targets
  --link                Use symlink instead of copy for skill install (local dev)
  --link-local          Use symlink instead of copy when syncing local rules
  --no-sync             With local add, write only; do not sync to installed tools
  --with-local          After update, sync user local rules to targets
  --from-config         On conflict, overwrite target with user config
  --from <target|file>  Source for local import
  --output <file>       Destination for a local-rules or WorkBuddy export
  --force               Overwrite a conflicting import or local-rules export
  --backup              Before a local-rules overwrite, create a .backup file
  --skip-conflicts      Skip conflicting targets and continue
  --source <path>       Source repo path (default: package root)
  --project <path>      Cursor only: also install .cursor/rules/dig-ui.mdc
  --lang <en|zh-CN>     Install one language (default: zh-CN; updates reuse installed language when present)
  -h, --help            Show this help

Examples:
  dig-ui-skill run --input-json input.json --output-json output.json
  npx dig-ui-skill install cursor
  npx dig-ui-skill install cursor --lang en
  npx dig-ui-skill install codex --lang zh-CN
  npx dig-ui-skill install cursor --project .
  npx dig-ui-skill install --all --source .
  npx dig-ui-skill update --all --with-local --from-config
  npx dig-ui-skill local init
  npx dig-ui-skill local sync --all --from-config
  npx dig-ui-skill local add --section "Header / Topbar" "Header uses compact height by default."
  npx dig-ui-skill local import --from codex --force --backup
  npx dig-ui-skill local import --from ./global-rules.local.md
  npx dig-ui-skill local export --output ./global-rules.local.md
  npx dig-ui-skill local show
  npx dig-ui-skill palette import ~/Downloads/palette01.custompalette-20260710-120000.zip
  npx dig-ui-skill palette sync --all
  npx dig-ui-skill palette list
  npx dig-ui-skill palette compose dig palette07
  npx dig-ui-skill style import ~/Downloads/my-console-style.md
  npx dig-ui-skill style sync --all
  npx dig-ui-skill style list
  npx dig-ui-skill export workbuddy
  npx dig-ui-skill export workbuddy --output ~/Downloads/dig-ui-workbuddy.zip --lang en
  npx dig-ui-skill status

Legacy compatibility aliases: init-local, sync-local, import-local.
`);
}

function parseArgs(argv) {
  const args = [...argv];
  const options = {
    command: args[0],
    targets: [],
    all: false,
    link: false,
    linkLocal: false,
    withLocal: false,
    fromConfig: false,
    fromTarget: false,
    from: null,
    output: null,
    force: false,
    backup: false,
    noSync: false,
    skipConflicts: false,
    source: PACKAGE_ROOT,
    project: null,
    lang: null,
    inputJson: null,
    outputJson: null,
    localAction: null,
    exportAction: null,
    section: null,
    values: [],
    help: false,
  };

  if (!options.command || options.command === "-h" || options.command === "--help") {
    options.help = true;
    return options;
  }

  let index = 1;
  while (index < args.length) {
    const arg = args[index];

    if (arg === "--all") {
      options.all = true;
      index += 1;
      continue;
    }

    if (arg === "--link") {
      options.link = true;
      index += 1;
      continue;
    }

    if (arg === "--link-local") {
      options.linkLocal = true;
      index += 1;
      continue;
    }

    if (arg === "--with-local") {
      options.withLocal = true;
      index += 1;
      continue;
    }

    if (arg === "--no-sync") {
      options.noSync = true;
      index += 1;
      continue;
    }

    if (arg === "--from-config") {
      options.fromConfig = true;
      index += 1;
      continue;
    }

    if (arg === "--from-target") {
      options.fromTarget = true;
      index += 1;
      continue;
    }

    if (arg === "--from") {
      options.from = args[index + 1] ?? "";
      index += 2;
      continue;
    }

    if (arg === "--output") {
      options.output = args[index + 1] ?? "";
      index += 2;
      continue;
    }

    if (arg === "--force") {
      options.force = true;
      index += 1;
      continue;
    }

    if (arg === "--backup") {
      options.backup = true;
      index += 1;
      continue;
    }

    if (arg === "--skip-conflicts") {
      options.skipConflicts = true;
      index += 1;
      continue;
    }

    if (arg === "--source") {
      options.source = path.resolve(args[index + 1] ?? "");
      index += 2;
      continue;
    }

    if (arg === "--project") {
      options.project = path.resolve(args[index + 1] ?? process.cwd());
      index += 2;
      continue;
    }

    if (arg === "--lang") {
      options.lang = normalizeLanguage(args[index + 1] ?? "");
      index += 2;
      continue;
    }

    if (arg === "--input-json") {
      options.inputJson = path.resolve(args[index + 1] ?? "");
      index += 2;
      continue;
    }

    if (arg === "--output-json") {
      options.outputJson = path.resolve(args[index + 1] ?? "");
      index += 2;
      continue;
    }

    if (arg === "--section") {
      options.section = args[index + 1] ?? "";
      index += 2;
      continue;
    }

    if (arg === "-h" || arg === "--help") {
      options.help = true;
      return options;
    }

    if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    }

    if ((options.command === "local" || options.command === "palette" || options.command === "style") && !options.localAction) {
      options.localAction = arg;
    } else if (options.command === "local" || options.command === "palette" || options.command === "style") {
      options.values.push(arg);
    } else if (options.command === "export" && !options.exportAction) {
      options.exportAction = arg;
    } else if (options.command === "export") {
      options.values.push(arg);
    } else if (options.command === "render" || options.command === "validate") {
      options.targets.push(arg);
    } else {
      options.targets.push(normalizeTarget(arg));
    }
    index += 1;
  }

  if (options.all && options.command !== "render" && options.command !== "validate") {
    options.targets = Object.keys(TARGETS);
  }

  return options;
}

function normalizeLanguage(rawLang) {
  const lang = rawLang.trim();
  if (!SUPPORTED_LANGUAGES.has(lang)) {
    throw new Error(`Unsupported language "${rawLang}". Expected: en, zh-CN`);
  }
  return lang;
}

function normalizeTarget(rawTarget) {
  const normalized = TARGET_ALIASES[rawTarget] ?? rawTarget;
  if (!TARGETS[normalized]) {
    throw new Error(
      `Unknown target "${rawTarget}". Expected one of: ${Object.keys(TARGETS).join(", ")}, claude`,
    );
  }
  return normalized;
}

async function readInstalledLanguage(destRoot) {
  const recordPath = path.join(destRoot, LANGUAGE_RECORD);
  try {
    const record = JSON.parse(await fsp.readFile(recordPath, "utf8"));
    if (SUPPORTED_LANGUAGES.has(record.language)) {
      return record.language;
    }
  } catch {
    // Fall through to default.
  }
  return null;
}

async function resolveInstallLanguage(destRoot, options) {
  if (options.lang) {
    return options.lang;
  }
  if (await pathExists(destRoot)) {
    const installed = await readInstalledLanguage(destRoot);
    if (installed) {
      return installed;
    }
  }
  return DEFAULT_LANGUAGE;
}

function readPackageVersion(sourceRoot) {
  try {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(sourceRoot, "package.json"), "utf8"),
    );
    return pkg.version ?? "unknown";
  } catch {
    return "unknown";
  }
}


async function pathExists(targetPath) {
  try {
    await fsp.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function removePath(targetPath) {
  if (!(await pathExists(targetPath))) {
    return;
  }

  const stat = await fsp.lstat(targetPath);
  if (stat.isDirectory() && !stat.isSymbolicLink()) {
    await fsp.rm(targetPath, { recursive: true, force: true });
    return;
  }

  await fsp.unlink(targetPath);
}

async function ensureDir(dirPath) {
  await fsp.mkdir(dirPath, { recursive: true });
}

function getTargetLocalRulesPath(targetKey) {
  return path.join(TARGETS[targetKey].skillDir(), LOCAL_RULES_RELATIVE);
}

async function readFileIfExists(filePath) {
  if (!(await pathExists(filePath))) {
    return null;
  }
  return fsp.readFile(filePath, "utf8");
}

async function filesContentEqual(pathA, pathB) {
  const contentA = await readFileIfExists(pathA);
  const contentB = await readFileIfExists(pathB);
  if (contentA === null && contentB === null) {
    return true;
  }
  if (contentA === null || contentB === null) {
    return false;
  }
  return contentA === contentB;
}

async function isSymlinkTo(filePath, expectedTarget) {
  if (!(await pathExists(filePath))) {
    return false;
  }
  const stat = await fsp.lstat(filePath);
  if (!stat.isSymbolicLink()) {
    return false;
  }
  const linkTarget = await fsp.readlink(filePath);
  return (
    path.resolve(path.dirname(filePath), linkTarget) ===
    path.resolve(expectedTarget)
  );
}

async function backupFile(filePath) {
  const backupPath = `${filePath}.backup`;
  await fsp.copyFile(filePath, backupPath);
  return backupPath;
}

async function copyOrLinkLocalRules(sourcePath, destPath, { link = false } = {}) {
  await ensureDir(path.dirname(destPath));
  if (await pathExists(destPath)) {
    await removePath(destPath);
  }

  if (link) {
    await fsp.symlink(sourcePath, destPath);
    return;
  }

  await fsp.copyFile(sourcePath, destPath);
}

async function runInitLocal(options) {
  validateSource(options.source);
  const examplePath = path.join(
    options.source,
    "references",
    "global-rules.local.example.md",
  );

  if (!(await pathExists(examplePath))) {
    throw new Error(`Missing example file: ${examplePath}`);
  }

  await ensureDir(USER_CONFIG_DIR);

  if (await pathExists(USER_LOCAL_RULES_PATH)) {
    console.log(`Already exists: ${USER_LOCAL_RULES_PATH}`);
    console.log("Skipped (will not overwrite existing file).");
    return;
  }

  await fsp.copyFile(examplePath, USER_LOCAL_RULES_PATH);
  console.log(`Created: ${USER_LOCAL_RULES_PATH}`);
  console.log("Edit this file as your personal rules source of truth.");
  console.log("Run `dig-ui-skill local sync --all --from-config` to sync to all tools.");
}

async function importLocalRulesFromPath(sourcePath, sourceLabel, options) {
  if (!(await pathExists(sourcePath))) {
    throw new Error(`Local rules source not found: ${sourcePath}`);
  }

  const sourceStat = await fsp.stat(sourcePath);
  if (!sourceStat.isFile()) {
    throw new Error(`Local rules source must be a file: ${sourcePath}`);
  }

  if (path.resolve(sourcePath) === path.resolve(USER_LOCAL_RULES_PATH)) {
    console.log(`Already using ${sourcePath} as the user local rules source.`);
    return { status: "imported" };
  }

  const configExists = await pathExists(USER_LOCAL_RULES_PATH);
  if (configExists && (await filesContentEqual(sourcePath, USER_LOCAL_RULES_PATH))) {
    console.log(`Already imported: ${sourceLabel}`);
    return { status: "imported" };
  }

  if (configExists && !options.force) {
    console.warn(`User config conflict — ${sourceLabel} differs from ${USER_LOCAL_RULES_PATH}`);
    console.warn("  Use --force to replace the user config; add --backup to keep a backup.");
    return { status: "conflict" };
  }

  if (configExists && options.backup) {
    const backup = await backupFile(USER_LOCAL_RULES_PATH);
    console.log(`  backed up config to ${backup}`);
  }

  await ensureDir(USER_CONFIG_DIR);
  await fsp.copyFile(sourcePath, USER_LOCAL_RULES_PATH);
  console.log(`Imported ${sourceLabel} to ${USER_LOCAL_RULES_PATH}`);
  return { status: "imported" };
}

async function syncLocalToTarget(targetKey, options) {
  const target = TARGETS[targetKey];
  const skillDir = target.skillDir();
  if (!(await pathExists(skillDir))) {
    console.warn(`${target.label}: skipped — skill is not installed at ${skillDir}`);
    return { status: "skipped", reason: "not-installed" };
  }

  const targetPath = getTargetLocalRulesPath(targetKey);
  const configPath = USER_LOCAL_RULES_PATH;
  const configExists = await pathExists(configPath);
  const targetExists = await pathExists(targetPath);

  if (options.fromTarget) {
    if (!targetExists) {
      console.warn(`${target.label}: skipped — no local rules at ${targetPath}`);
      return { status: "skipped", reason: "no-target" };
    }
    return importLocalRulesFromPath(targetPath, target.label, options);
  }

  if (!configExists) {
    console.warn(`${target.label}: skipped — user config not found`);
    console.warn(`  Run \`dig-ui-skill local init\` to create ${configPath}`);
    return { status: "skipped", reason: "no-config" };
  }

  if (options.linkLocal && (await isSymlinkTo(targetPath, configPath))) {
    console.log(`${target.label}: already linked to user config`);
    return { status: "synced" };
  }

  if (
    !options.linkLocal &&
    targetExists &&
    (await filesContentEqual(configPath, targetPath))
  ) {
    const stat = await fsp.lstat(targetPath);
    if (!stat.isSymbolicLink()) {
      console.log(`${target.label}: already in sync`);
      return { status: "synced" };
    }
  }

  // Safe-by-default: content differs → conflict unless --from-config.
  // Never infer "newer" from mtime (unreliable after copy/unpack).
  if (targetExists && !(await filesContentEqual(configPath, targetPath))) {
    if (!options.fromConfig) {
      if (options.skipConflicts) {
        console.warn(`${target.label}: conflict skipped (files differ)`);
        return { status: "skipped", reason: "conflict" };
      }

      console.warn(`${target.label}: conflict — config and target differ`);
      console.warn(`  config: ${configPath}`);
      console.warn(`  target: ${targetPath}`);
      console.warn(
        `  Use --from-config to overwrite, \`local import --from ${targetKey} --force\` to import, or --skip-conflicts`,
      );
      return { status: "conflict" };
    }

    if (options.backup) {
      const backup = await backupFile(targetPath);
      console.log(`  backed up target to ${backup}`);
    }
  }

  await copyOrLinkLocalRules(configPath, targetPath, { link: options.linkLocal });
  const mode = options.linkLocal ? "linked" : "synced";
  console.log(`${target.label}: ${mode} ${configPath} -> ${targetPath}`);
  return { status: "synced" };
}

function resolveSyncTargets(options) {
  if (options.all) {
    return Object.keys(TARGETS);
  }

  if (options.targets.length === 0) {
    throw new Error("local sync requires a target (codex, cursor, claude-code) or --all");
  }

  return options.targets;
}

async function runSyncLocal(options) {
  if (options.fromTarget) {
    console.warn("Warning: `--from-target` is deprecated; use `local import --from <target>`.");
  }
  const targets = resolveSyncTargets(options);
  let conflicts = 0;
  let failures = 0;

  console.log(`User config: ${USER_LOCAL_RULES_PATH}`);
  console.log(`Mode: ${options.linkLocal ? "symlink" : "copy"}`);
  console.log("");

  for (const targetKey of targets) {
    try {
      const result = await syncLocalToTarget(targetKey, options);
      if (result.status === "conflict") {
        conflicts += 1;
      }
    } catch (error) {
      failures += 1;
      console.error(
        `${TARGETS[targetKey].label}: failed — ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  if (conflicts > 0 || failures > 0) {
    process.exitCode = 1;
  }
}

async function runImportLocal(options) {
  if (options.targets.length !== 1) {
    throw new Error("import-local requires exactly one target (codex, cursor, claude-code)");
  }

  console.warn("Warning: `import-local` is deprecated; use `local import --from <target>`.");
  await runLocalImport({ ...options, from: options.targets[0] });
}

function normalizeLocalSyncTarget(rawTarget) {
  if (!TARGETS[rawTarget]) {
    throw new Error(
      `Unknown local rules target "${rawTarget}". Expected one of: ${Object.keys(TARGETS).join(", ")}`,
    );
  }
  return rawTarget;
}

async function runLocalImport(options) {
  if (options.all || options.values.length > 0) {
    throw new Error("local import accepts exactly one source through --from <target|file>");
  }

  const source = (options.from ?? "").trim();
  if (!source) {
    throw new Error("local import requires --from <target|file>");
  }

  if (TARGETS[source]) {
    const targetPath = getTargetLocalRulesPath(source);
    const result = await importLocalRulesFromPath(targetPath, TARGETS[source].label, options);
    if (result.status === "conflict") {
      process.exitCode = 1;
    }
    return result;
  }

  const sourcePath = path.resolve(source);
  if (path.extname(sourcePath).toLowerCase() !== ".md") {
    throw new Error("local import file sources must use a .md extension");
  }
  const result = await importLocalRulesFromPath(sourcePath, sourcePath, options);
  if (result.status === "conflict") {
    process.exitCode = 1;
  }
  return result;
}

async function runLocalExport(options) {
  if (options.all || options.values.length > 0) {
    throw new Error("local export accepts only --output <file>");
  }

  const output = (options.output ?? "").trim();
  if (!output) {
    throw new Error("local export requires --output <file>");
  }
  if (!(await pathExists(USER_LOCAL_RULES_PATH))) {
    throw new Error(`User local rules not found: ${USER_LOCAL_RULES_PATH}`);
  }

  const outputPath = path.resolve(output);
  if (path.extname(outputPath).toLowerCase() !== ".md") {
    throw new Error("local export output must use a .md extension");
  }
  if (outputPath === path.resolve(USER_LOCAL_RULES_PATH)) {
    console.log(`Already using ${outputPath} as the user local rules source.`);
    return;
  }

  if (await pathExists(outputPath)) {
    if (!options.force) {
      throw new Error(`Export output already exists: ${outputPath}. Use --force to overwrite it.`);
    }
    if (options.backup) {
      const backup = await backupFile(outputPath);
      console.log(`  backed up output to ${backup}`);
    }
  }

  await ensureDir(path.dirname(outputPath));
  await fsp.copyFile(USER_LOCAL_RULES_PATH, outputPath);
  console.log(`Exported user local rules to ${outputPath}`);
}

function normalizeLocalSection(section) {
  const trimmed = (section ?? "").trim();
  if (!trimmed) {
    throw new Error("local add requires --section <canonical heading>");
  }

  const matched = LOCAL_RULE_SECTIONS.find(
    (candidate) => candidate.toLowerCase() === trimmed.toLowerCase(),
  );
  if (!matched) {
    throw new Error(
      `Unknown local rules section "${section}". Expected one of:\n  ${LOCAL_RULE_SECTIONS.join("\n  ")}`,
    );
  }

  return matched;
}

function normalizeBullet(rawBullet) {
  const text = rawBullet.join(" ").trim();
  if (!text) {
    throw new Error("local add requires a preference bullet");
  }

  return text.replace(/^\s*[-*]\s+/, "").trim();
}

function ensureTrailingNewline(content) {
  return content.endsWith("\n") ? content : `${content}\n`;
}

function createLocalRulesDocument() {
  return `# Dig UI Global Rules — Local Override

Personal preferences for Dig UI generation. This file is the user source of truth and should not be committed to shared repositories.

Use canonical English section headings from \`references/global-rules.md\`; bullets may be written in any language.
`;
}

function addBulletToMarkdownSection(content, section, bullet) {
  const normalizedContent = ensureTrailingNewline(content.trim() ? content : createLocalRulesDocument());
  const bulletLine = `- ${bullet}`;
  const escapedSection = section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const headingPattern = new RegExp(`^(#{2,6}) ${escapedSection}\\s*$`, "m");
  const headingMatch = normalizedContent.match(headingPattern);

  if (!headingMatch || headingMatch.index === undefined) {
    return {
      content: `${normalizedContent}\n## ${section}\n\n${bulletLine}\n`,
      added: true,
    };
  }

  const sectionStart = headingMatch.index;
  const afterHeadingIndex = sectionStart + headingMatch[0].length;
  const headingLevel = headingMatch[1].length;
  const nextHeadingMatch = normalizedContent
    .slice(afterHeadingIndex)
    .match(new RegExp(`\\n#{1,${headingLevel}}\\s+.+$`, "m"));
  const sectionEnd =
    nextHeadingMatch && nextHeadingMatch.index !== undefined
      ? afterHeadingIndex + nextHeadingMatch.index
      : normalizedContent.length;

  const beforeSectionEnd = normalizedContent.slice(0, sectionEnd);
  const sectionBody = normalizedContent.slice(afterHeadingIndex, sectionEnd);
  const afterSection = normalizedContent.slice(sectionEnd);
  const existingBullets = new Set(
    sectionBody
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2).trim().toLowerCase()),
  );

  if (existingBullets.has(bullet.toLowerCase())) {
    return { content: normalizedContent, added: false };
  }

  const separator = beforeSectionEnd.endsWith("\n\n")
    ? ""
    : beforeSectionEnd.endsWith("\n")
      ? "\n"
      : "\n\n";

  return {
    content: `${beforeSectionEnd}${separator}${bulletLine}\n${afterSection}`,
    added: true,
  };
}

async function runLocalAdd(options) {
  const section = normalizeLocalSection(options.section);
  const bullet = normalizeBullet(options.values);

  await ensureDir(USER_CONFIG_DIR);
  const existing = (await readFileIfExists(USER_LOCAL_RULES_PATH)) ?? "";
  const result = addBulletToMarkdownSection(existing, section, bullet);

  if (!result.added) {
    console.log("Skipped duplicate preference");
    console.log(`  section: ${section}`);
    console.log(`  file: ${USER_LOCAL_RULES_PATH}`);
    return;
  }

  await fsp.writeFile(USER_LOCAL_RULES_PATH, result.content, "utf8");
  console.log("Added local preference");
  console.log(`  section: ${section}`);
  console.log(`  file: ${USER_LOCAL_RULES_PATH}`);

  if (options.noSync) {
    console.log("  synced: no (--no-sync)");
    return;
  }

  const syncOptions = {
    ...options,
    all: options.all || options.targets.length === 0,
    fromConfig: options.fromConfig,
    targets: options.targets,
  };
  await runSyncLocal(syncOptions);
}

async function runLocalShow() {
  const content = await readFileIfExists(USER_LOCAL_RULES_PATH);
  if (content === null) {
    console.log(`No local rules found: ${USER_LOCAL_RULES_PATH}`);
    console.log("Run `dig-ui-skill local init` to create one.");
    return;
  }

  process.stdout.write(content);
  if (!content.endsWith("\n")) {
    process.stdout.write("\n");
  }
}

async function runLocalCommand(options) {
  const action = options.localAction;
  if (options.from && action !== "import") {
    throw new Error("--from is only supported by local import");
  }
  if (options.output && action !== "export") {
    throw new Error("--output is only supported by local export");
  }
  if (options.force && action !== "import" && action !== "export") {
    throw new Error("--force is only supported by local import and local export");
  }

  switch (action) {
    case "path":
      console.log(USER_LOCAL_RULES_PATH);
      break;
    case "show":
      await runLocalShow();
      break;
    case "init":
      await runInitLocal(options);
      break;
    case "sync":
      await runSyncLocal({
        ...options,
        all: options.all || options.values.length === 0,
        targets: options.values.map(normalizeLocalSyncTarget),
      });
      break;
    case "import":
      await runLocalImport(options);
      break;
    case "export":
      await runLocalExport(options);
      break;
    case "add":
      await runLocalAdd(options);
      break;
    default:
      throw new Error(
        "local requires an action: path, show, init, sync, import, export, or add",
      );
  }
}

async function storedPaletteMatches(file, payload) {
  try {
    return samePaletteVersion(validatePalettePayload(await readPalettePayload(file)), payload);
  } catch {
    return false;
  }
}

async function withPaletteLock(directory, name, action) {
  await ensureDir(directory);
  const { lock } = await import("./effect-lock.cjs");
  const release = await lock(directory, {
    lockfilePath: path.join(directory, name),
    stale: 10000,
    update: 2000,
    retries: { retries: 12, minTimeout: 1000, maxTimeout: 1000, factor: 1 },
  });
  try { return await action(); }
  finally { await release(); }
}

async function savePaletteAsset(baseId, payload) {
  return withPaletteLock(USER_PALETTES_DIR, ".write-lock", async () => {
    const savedIds = await listPaletteIds(USER_PALETTES_DIR);
    const replicaDir = await paletteReplicaDirectory(PACKAGE_ROOT);
    const replicaIds = await listPaletteIds(replicaDir);
    for (let number = 1; ; number += 1) {
      const candidate = number === 1 ? baseId : paletteIdWithSuffix(baseId, `-${number}`);
      const saved = matchingPaletteIds(savedIds, candidate);
      if (saved.length) {
        const file = path.join(USER_PALETTES_DIR, `${saved[0]}.json`);
        if (saved.length === 1 && await storedPaletteMatches(file, payload)) return { id: saved[0], file };
        continue;
      }
      const synced = matchingPaletteIds(replicaIds, candidate);
      if (synced.length > 1 || (synced.length === 1 &&
        !await storedPaletteMatches(path.join(replicaDir, `${synced[0]}.json`), payload))) continue;

      const id = synced[0] ?? candidate;
      const file = path.join(USER_PALETTES_DIR, `${id}.json`);
      await writeFileAtomically(file, `${JSON.stringify({ ...payload, export_id: id }, null, 2)}\n`, {
        createOnly: true,
      });
      return { id, file };
    }
  });
}

function parseStoredZipJson(buffer, sourcePath) {
  let offset = 0;
  while (offset + 30 <= buffer.length) {
    const signature = buffer.readUInt32LE(offset);
    if (signature !== 0x04034b50) {
      break;
    }
    const method = buffer.readUInt16LE(offset + 8);
    const compressedSize = buffer.readUInt32LE(offset + 18);
    const fileNameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const nameEnd = nameStart + fileNameLength;
    const dataStart = nameEnd + extraLength;
    const dataEnd = dataStart + compressedSize;
    const fileName = buffer.subarray(nameStart, nameEnd).toString("utf8");

    if (fileName.toLowerCase().endsWith(".json")) {
      if (method !== 0) {
        throw new Error(`Unsupported compressed palette JSON in ${sourcePath}. Exported Dig palettes use stored ZIP entries.`);
      }
      return JSON.parse(buffer.subarray(dataStart, dataEnd).toString("utf8"));
    }

    offset = dataEnd;
  }
  throw new Error(`No palette JSON found in ${sourcePath}`);
}

function parsePersonalPalette({ file, content }) {
  try {
    const payload = JSON.parse(content);
    validatePalettePayload(payload);
    return payload;
  } catch (error) {
    throw new Error(`${file}: ${error.message}`, { cause: error });
  }
}

function personalPaletteDocument(stored, { forExport = false } = {}) {
  const payload = parsePersonalPalette(stored);
  const id = forExport ? personalPaletteExportId(stored.id, payload, isReservedPaletteId) : stored.id;
  return payload.export_id === id
    ? stored.content
    : `${JSON.stringify({ ...payload, export_id: id }, null, 2)}\n`;
}

function isReservedPaletteId(id) {
  const { palettes, aliases = {} } = globalThis.DigUIPaletteLibrary;
  return id === "draft" || Object.hasOwn(palettes, id) || Object.hasOwn(aliases, id);
}

async function readPalettePayload(sourcePath) {
  const absolutePath = path.resolve(sourcePath);
  const buffer = await fsp.readFile(absolutePath);
  if (absolutePath.toLowerCase().endsWith(".zip")) {
    return parseStoredZipJson(buffer, absolutePath);
  }
  return JSON.parse(buffer.toString("utf8"));
}


async function runPaletteImport(options) {
  const sourcePath = options.values[0];
  if (!sourcePath) {
    throw new Error("palette import requires a JSON or ZIP file path");
  }

  const payload = validatePalettePayload(await readPalettePayload(sourcePath));
  const importedPayload = {
    ...payload,
    user_asset: {
      ...(payload.user_asset ?? {}),
      imported_at: new Date().toISOString(),
      source_file: path.resolve(sourcePath),
    },
  };
  await import("../renders/palettes/library.js");
  const baseId = personalPaletteBaseId(payload, isReservedPaletteId, path.basename(sourcePath));
  const saved = await savePaletteAsset(baseId, importedPayload);
  console.log("Imported local palette");
  console.log(`  id: ${saved.id}`);
  console.log(`  file: ${saved.file}`);
  console.log(`  name: ${payload.name?.zh || payload.name?.en || payload.slug || baseId}`);
  console.log(`  primary: ${payload.anchors.primary}`);
  console.log(`  support: ${payload.anchors.support}`);

  const syncTargets = collectPaletteSyncTargets(options, options.values.slice(1));
  if (syncTargets.length > 0) {
    console.log("");
    await runPaletteSync({ ...options, all: false, targets: syncTargets });
  }
}

async function listPaletteIds(directory, { allowMissing = true } = {}) {
  let entries;
  try {
    entries = await fsp.readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT" && allowMissing) return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => entry.name.slice(0, -5))
    .sort();
}

async function runPaletteList() {
  const entries = await listPaletteIds(USER_PALETTES_DIR);
  if (entries.length === 0) {
    console.log(`No local palettes found: ${USER_PALETTES_DIR}`);
    return;
  }
  for (const id of entries) {
    const entry = `${id}.json`;
    const fullPath = path.join(USER_PALETTES_DIR, entry);
    try {
      const payload = parsePersonalPalette({ file: fullPath, content: await fsp.readFile(fullPath, "utf8") });
      console.log(`${entry}  ${payload.name?.zh || payload.name?.en || payload.slug || "-"}  ${payload.anchors?.primary || "-"}`);
    } catch {
      console.log(`${entry}  unreadable`);
    }
  }
}

async function readPersonalPalette(reference) {
  for (const directory of [USER_PALETTES_DIR, await paletteReplicaDirectory(PACKAGE_ROOT)]) {
    const matches = matchingPaletteIds(await listPaletteIds(directory), reference);
    if (matches.length > 1) {
      throw new Error(`Multiple personal palettes match "${reference}": ${matches.join(", ")}. Use the exact ID.`);
    }
    if (matches.length === 1) {
      const [id] = matches;
      const file = path.join(directory, `${id}.json`);
      return { id, file, content: await fsp.readFile(file, "utf8") };
    }
  }
  return null;
}

async function runPaletteShow(options) {
  const reference = options.values[0];
  if (!reference) {
    throw new Error("palette show requires an id or JSON file name");
  }
  const id = reference.startsWith(personalPalettePrefix)
    ? reference.slice(personalPalettePrefix.length)
    : path.basename(reference);
  const jsonFile = id.endsWith(".json");
  let content;
  if (path.isAbsolute(reference)) {
    content = await fsp.readFile(jsonFile ? reference : `${reference}.json`, "utf8");
  } else {
    // Old IDs can themselves end in .json. Look up the exact ID before the filename alias.
    const stored = await readPersonalPalette(id) ?? (jsonFile ? await readPersonalPalette(id.slice(0, -5)) : null);
    if (!stored) throw new Error(`No personal palette found for "${reference}"`);
    await import("../renders/palettes/library.js");
    content = personalPaletteDocument(stored, { forExport: true });
  }
  process.stdout.write(content);
  if (!content.endsWith("\n")) {
    process.stdout.write("\n");
  }
}

function collectPaletteSyncTargets(options, rawTargets = []) {
  if (options.all) {
    return Object.keys(TARGETS);
  }
  if (options.targets.length > 0) {
    return options.targets;
  }
  return rawTargets.map(normalizeTarget);
}

function resolvePaletteSyncTargets(options) {
  const targets = collectPaletteSyncTargets(options, options.values);
  if (targets.length === 0) {
    throw new Error("palette sync requires a target (codex, cursor, claude-code) or --all");
  }
  return targets;
}

function paletteReplicaBackup(destDir) {
  return path.join(path.dirname(destDir), ".palettes-backup");
}

async function paletteReplicaDirectory(skillDir) {
  const destDir = path.join(skillDir, LOCAL_PALETTES_RELATIVE);
  return await pathExists(destDir) ? destDir : paletteReplicaBackup(destDir);
}

async function syncPalettesIntoSkillDir(skillDir) {
  const destDir = path.join(skillDir, LOCAL_PALETTES_RELATIVE);
  const parent = path.dirname(destDir);
  const backup = paletteReplicaBackup(destDir);
  return withPaletteLock(parent, ".palettes-sync-lock", async () => {
    if (await pathExists(backup)) {
      if (await pathExists(destDir)) await removePath(backup);
      else await fsp.rename(backup, destDir);
    }
    const stage = await fsp.mkdtemp(path.join(parent, ".palettes-stage-"));
    try {
      for (const id of await listPaletteIds(USER_PALETTES_DIR, { allowMissing: false })) {
        const filename = `${id}.json`;
        const file = path.join(USER_PALETTES_DIR, filename);
        const stagedFile = path.join(stage, filename);
        await fsp.copyFile(file, stagedFile);
        const content = await fsp.readFile(stagedFile, "utf8");
        const document = personalPaletteDocument({ id, file, content });
        if (document !== content) await fsp.writeFile(stagedFile, document, "utf8");
      }
      if (await pathExists(destDir)) await fsp.rename(destDir, backup);
      try {
        await fsp.rename(stage, destDir);
      } catch (error) {
        if (await pathExists(backup)) await fsp.rename(backup, destDir);
        throw error;
      }
      await removePath(backup);
      return destDir;
    } finally {
      await removePath(stage);
    }
  });
}

async function syncPalettesToTarget(targetKey) {
  const target = TARGETS[targetKey];
  const skillDir = target.skillDir();
  if (!(await pathExists(skillDir))) {
    console.warn(`${target.label}: skipped — skill is not installed at ${skillDir}`);
    return { status: "skipped", reason: "missing-skill" };
  }

  const destDir = await syncPalettesIntoSkillDir(skillDir);
  console.log(`${target.label}: synced ${USER_PALETTES_DIR} -> ${destDir}`);
  return { status: "synced" };
}

async function runPaletteSync(options) {
  const targets = resolvePaletteSyncTargets(options);
  console.log(`User palettes: ${USER_PALETTES_DIR}`);
  console.log("");
  for (const targetKey of targets) {
    await syncPalettesToTarget(targetKey);
  }
}

async function resolvePaletteComposition(catalog, reference) {
  const validId = /^[a-z0-9][a-z0-9._-]*$/i;
  if (typeof catalog !== "string" || !validId.test(catalog) || /^palette\d+$/i.test(catalog) || catalog === "custompalette") {
    throw new Error("A palette override requires one brand or style Catalog as its base");
  }
  const personal = typeof reference === "string" && reference.startsWith(personalPalettePrefix);
  const id = personal ? reference.slice(personalPalettePrefix.length) : reference;
  if (typeof id !== "string" || !validId.test(id)) {
    throw new Error("A palette override requires a built-in or imported palette ID");
  }
  await import("../renders/palettes/library.js");
  const { palettes: builtIn, aliases = {} } = globalThis.DigUIPaletteLibrary;
  const builtInId = Object.hasOwn(aliases, id) ? aliases[id] : id;
  let themes;
  let scopeId = id;
  if (!personal && Object.hasOwn(builtIn, builtInId)) {
    themes = builtIn[builtInId].theme_tokens;
  } else {
    const stored = await readPersonalPalette(id);
    if (stored) {
      const payload = parsePersonalPalette(stored);
      scopeId = personalPaletteExportId(stored.id, payload, isReservedPaletteId);
      if (!payload.theme_tokens) throw new Error(`Palette "${scopeId}" requires both light and dark theme tokens for composition`);
      themes = payload.theme_tokens;
    }
  }
  if (!themes) throw new Error(`No composable palette found for "${reference}"`);
  return globalThis.DigUIPaletteComposition.createPaletteOverride(scopeId, themes);
}

async function runPaletteCommand(options) {
  const action = options.localAction;
  switch (action) {
    case "path":
      console.log(USER_PALETTES_DIR);
      break;
    case "list":
      await runPaletteList();
      break;
    case "import":
      await runPaletteImport(options);
      break;
    case "sync":
      await runPaletteSync(options);
      break;
    case "show":
      await runPaletteShow(options);
      break;
    case "compose": {
      if (options.values.length !== 2) throw new Error("palette compose requires a Catalog and a palette ID");
      const [catalog, id] = options.values;
      const override = await resolvePaletteComposition(catalog, id);
      console.log(JSON.stringify({ catalog, palette: override.id, palette_override: override }, null, 2));
      break;
    }
    default:
      throw new Error("palette requires an action: path, list, import, sync, show, or compose");
  }
}

function sanitizeStyleAssetName(rawName) {
  const cleaned = String(rawName || "")
    .trim()
    .replace(/\.(md|json|zip)$/i, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || `customstyle-${new Date().toISOString().replace(/[:.]/g, "-")}`;
}

async function uniqueStyleAssetPath(baseName, extension) {
  await ensureDir(USER_STYLES_DIR);
  let candidate = path.join(USER_STYLES_DIR, `${baseName}.${extension}`);
  let index = 2;
  while (await pathExists(candidate)) {
    candidate = path.join(USER_STYLES_DIR, `${baseName}-${index}.${extension}`);
    index += 1;
  }
  return candidate;
}

function getRequiredStyleTokenRoles(archetype) {
  return [
    ...STYLE_BRAND_REQUIRED_TOKEN_ROLES,
    ...STYLE_V1_ADDITIONAL_TOKEN_ROLES,
    ...(STYLE_ARCHETYPE_TOKEN_ROLES[archetype] ?? []),
  ];
}

function hasMeaningfulStyleTokenValue(value) {
  const normalized = String(value ?? "").trim().replace(/^["']|["']$/g, "").trim();
  return normalized !== "" && normalized !== "undefined" && normalized !== "null" && normalized !== "~";
}

function getStyleAssetSlug(fileName, content) {
  try {
    if (fileName.endsWith(".json")) {
      const payload = JSON.parse(content);
      return typeof payload.slug === "string" ? payload.slug.trim() : "";
    }
    if (fileName.endsWith(".md")) {
      return parseFrontmatterFields(content).slug ?? "";
    }
  } catch {
    return "";
  }
  return "";
}

async function findStyleAssetPathBySlug(slug) {
  await ensureDir(USER_STYLES_DIR);
  const entries = (await fsp.readdir(USER_STYLES_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && (entry.name.endsWith(".json") || entry.name.endsWith(".md")))
    .sort((a, b) => a.name.localeCompare(b.name));
  const matches = [];
  for (const entry of entries) {
    const fullPath = path.join(USER_STYLES_DIR, entry.name);
    try {
      const content = await fsp.readFile(fullPath, "utf8");
      if (getStyleAssetSlug(entry.name, content) === slug) {
        const stat = await fsp.stat(fullPath);
        matches.push({ fullPath, mtimeMs: stat.mtimeMs });
      }
    } catch {
      // Ignore malformed or transiently unavailable local assets while resolving another slug.
    }
  }
  matches.sort((a, b) => b.mtimeMs - a.mtimeMs || a.fullPath.localeCompare(b.fullPath));
  return matches[0]?.fullPath ?? "";
}

async function resolveStyleAssetPath(id) {
  const rawId = String(id || "").trim();
  if (!rawId) {
    throw new Error("style asset id is required");
  }

  if (path.isAbsolute(rawId)) {
    if (await pathExists(rawId)) {
      return rawId;
    }
    if (!/\.(md|json)$/i.test(rawId)) {
      for (const extension of ["json", "md"]) {
        const candidate = `${rawId}.${extension}`;
        if (await pathExists(candidate)) {
          return candidate;
        }
      }
    }
    throw new Error(`Style asset not found: ${rawId}`);
  }

  const baseName = path.basename(rawId);
  const candidates = /\.(md|json)$/i.test(baseName)
    ? [path.join(USER_STYLES_DIR, baseName)]
    : [
        path.join(USER_STYLES_DIR, `${baseName}.json`),
        path.join(USER_STYLES_DIR, `${baseName}.md`),
      ];

  for (const candidate of candidates) {
    if (await pathExists(candidate)) {
      return candidate;
    }
  }

  if (!/\.(md|json)$/i.test(baseName)) {
    const slugMatch = await findStyleAssetPathBySlug(baseName);
    if (slugMatch) {
      return slugMatch;
    }
  }

  throw new Error(`Style asset not found: ${baseName}`);
}

function parseStoredZipStyleAsset(buffer, sourcePath) {
  let offset = 0;
  let jsonAsset = null;
  while (offset + 30 <= buffer.length) {
    const signature = buffer.readUInt32LE(offset);
    if (signature !== 0x04034b50) {
      break;
    }
    const method = buffer.readUInt16LE(offset + 8);
    const compressedSize = buffer.readUInt32LE(offset + 18);
    const fileNameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const nameEnd = nameStart + fileNameLength;
    const dataStart = nameEnd + extraLength;
    const dataEnd = dataStart + compressedSize;
    const fileName = buffer.subarray(nameStart, nameEnd).toString("utf8");
    const lowerName = fileName.toLowerCase();

    if (lowerName.endsWith(".md") || lowerName.endsWith(".json")) {
      if (method !== 0) {
        throw new Error(`Unsupported compressed style asset in ${sourcePath}. Exported Dig styles use stored ZIP entries.`);
      }
      const asset = {
        extension: lowerName.endsWith(".md") ? "md" : "json",
        content: buffer.subarray(dataStart, dataEnd).toString("utf8"),
      };
      if (asset.extension === "md") {
        return asset;
      }
      jsonAsset = jsonAsset ?? asset;
    }

    offset = dataEnd;
  }
  if (jsonAsset) {
    return jsonAsset;
  }
  throw new Error(`No style Markdown or JSON found in ${sourcePath}`);
}

async function readStyleAsset(sourcePath) {
  const absolutePath = path.resolve(sourcePath);
  const buffer = await fsp.readFile(absolutePath);
  if (absolutePath.toLowerCase().endsWith(".zip")) {
    return parseStoredZipStyleAsset(buffer, absolutePath);
  }
  const lowerPath = absolutePath.toLowerCase();
  if (lowerPath.endsWith(".md")) {
    return { extension: "md", content: buffer.toString("utf8") };
  }
  if (lowerPath.endsWith(".json")) {
    return { extension: "json", content: buffer.toString("utf8") };
  }
  throw new Error("style import requires a Markdown, JSON, or ZIP file path");
}

function parseFrontmatterFields(markdown) {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) {
    return {};
  }
  const fields = {};
  for (const line of match[1].split("\n")) {
    const fieldMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (fieldMatch) {
      fields[fieldMatch[1]] = fieldMatch[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  return fields;
}

function assertStyleTokenContract(tokens, archetype, sourcePath, label) {
  if (!tokens || typeof tokens !== "object" || !hasMeaningfulStyleTokenValue(tokens["--dig-bg"])) {
    throw new Error(`${label} missing Dig tokens (${sourcePath})`);
  }
  for (const tokenRole of getRequiredStyleTokenRoles(archetype)) {
    if (!hasMeaningfulStyleTokenValue(tokens[tokenRole])) {
      throw new Error(`${label} missing token role ${tokenRole} (${sourcePath})`);
    }
  }
}

function assertStyleThemeTokenContract(themeTokens, archetype, sourcePath, label) {
  if (!themeTokens || typeof themeTokens !== "object") {
    throw new Error(`${label} missing theme token maps (${sourcePath})`);
  }
  const requiredThemeRoles = [
    "--dig-bg", "--dig-bg-soft", "--dig-surface", "--dig-surface-strong", "--dig-surface-elevated",
    "--dig-text", "--dig-text-muted", "--dig-text-soft", "--dig-accent", "--dig-accent-2",
    "--dig-border", "--dig-border-strong", "--dig-grid-line", "--dig-control-bg", "--dig-control-bg-hover",
    "--dig-success", "--dig-warning", "--dig-danger", "--dig-info",
    // Monochrome's inverse foreground and graphics must not inherit light values in dark mode.
    ...(archetype === "monochrome-workspace" ? STYLE_ARCHETYPE_TOKEN_ROLES[archetype] : []),
  ];
  for (const mode of ["light", "dark"]) {
    for (const tokenRole of requiredThemeRoles) {
      if (!hasMeaningfulStyleTokenValue(themeTokens[mode]?.[tokenRole])) {
        throw new Error(`${label} ${mode} theme missing token role ${tokenRole} (${sourcePath})`);
      }
    }
  }
}

async function validateStyleMarkdown(markdown, sourcePath) {
  const fields = parseFrontmatterFields(markdown);
  if (Object.hasOwn(fields, "extends")) {
    throw new Error(`Style Markdown declares extends. Import the generated Catalog Markdown or export (${sourcePath})`);
  }
  if (fields.kind !== "style-catalog") {
    throw new Error(`Style Markdown must declare kind: style-catalog (${sourcePath})`);
  }
  if (fields.category !== "styles") {
    throw new Error(`Style Markdown must declare category: styles (${sourcePath})`);
  }
  if (fields.token_contract !== "style_v1") {
    throw new Error(`Style Markdown must declare token_contract: style_v1 (${sourcePath})`);
  }
  if (!fields.slug) {
    throw new Error(`Style Markdown missing frontmatter slug (${sourcePath})`);
  }
  const { readStyleRenderArchetype, readStyleThemeTokens } = await import("../assets/effects/protocol.mjs");
  const archetype = readStyleRenderArchetype(markdown);
  if (!archetype) {
    throw new Error(`Style Markdown must declare render.archetype (${sourcePath})`);
  }
  if (!markdown.includes("## Style Contract") || !markdown.includes("## Dig UI CSS Tokens")) {
    throw new Error(`Style Markdown must include Style Contract and Dig UI CSS Tokens sections (${sourcePath})`);
  }
  const themes = readStyleThemeTokens(markdown, sourcePath);
  assertStyleTokenContract(themes.light, archetype, sourcePath, "Style Markdown");
  assertStyleThemeTokenContract(themes, archetype, sourcePath, "Style Markdown");
  return { slug: fields.slug, name: fields.name_zh || fields.name_en || fields.name || fields.slug };
}

function validateStyleJsonPayload(payload, sourcePath) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Style payload must be a JSON object");
  }
  if (payload.schema !== "dig.style.export.v1") {
    throw new Error("Style payload schema must be dig.style.export.v1");
  }
  if (payload.token_contract !== "style_v1") {
    throw new Error("Style payload token_contract must be style_v1");
  }
  if (!payload.slug) {
    throw new Error(`Style payload missing slug (${sourcePath})`);
  }
  if (!payload.render?.archetype) {
    throw new Error(`Style payload missing render.archetype (${sourcePath})`);
  }
  if (!payload.style_contract) {
    throw new Error(`Style payload missing style_contract (${sourcePath})`);
  }
  assertStyleTokenContract(payload.tokens, payload.render.archetype, sourcePath, "Style payload");
  if (payload.theme_tokens) {
    assertStyleThemeTokenContract(payload.theme_tokens, payload.render.archetype, sourcePath, "Style payload");
  }
  return {
    ...payload,
    user_asset: {
      ...(payload.user_asset ?? {}),
      imported_at: new Date().toISOString(),
      source_file: path.resolve(sourcePath),
    },
  };
}

async function runStyleImport(options) {
  const sourcePath = options.values[0];
  if (!sourcePath) {
    throw new Error("style import requires a Markdown, JSON, or ZIP file path");
  }

  const asset = await readStyleAsset(sourcePath);
  let baseName;
  let destContent = asset.content;
  if (asset.extension === "md") {
    const metadata = await validateStyleMarkdown(asset.content, sourcePath);
    baseName = sanitizeStyleAssetName(metadata.slug || path.basename(sourcePath));
    console.log("Imported local style");
    console.log(`  name: ${metadata.name}`);
  } else {
    const payload = validateStyleJsonPayload(JSON.parse(asset.content), sourcePath);
    baseName = sanitizeStyleAssetName(payload.export_id || payload.slug || path.basename(sourcePath));
    destContent = `${JSON.stringify(payload, null, 2)}\n`;
    console.log("Imported local style");
    console.log(`  name: ${payload.name?.zh || payload.name?.en || payload.slug}`);
    console.log(`  archetype: ${payload.render.archetype}`);
  }

  const destPath = await uniqueStyleAssetPath(baseName, asset.extension);
  await fsp.writeFile(destPath, destContent.endsWith("\n") ? destContent : `${destContent}\n`, "utf8");
  console.log(`  file: ${destPath}`);

  const syncTargets = collectStyleSyncTargets(options, options.values.slice(1));
  if (syncTargets.length > 0) {
    console.log("");
    await runStyleSync({ ...options, all: false, targets: syncTargets });
  }
}

async function runStyleList() {
  await ensureDir(USER_STYLES_DIR);
  const entries = (await fsp.readdir(USER_STYLES_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && (entry.name.endsWith(".json") || entry.name.endsWith(".md")))
    .map((entry) => entry.name)
    .sort();
  if (entries.length === 0) {
    console.log(`No local styles found: ${USER_STYLES_DIR}`);
    return;
  }
  for (const entry of entries) {
    const fullPath = path.join(USER_STYLES_DIR, entry);
    try {
      const content = await fsp.readFile(fullPath, "utf8");
      if (entry.endsWith(".json")) {
        const payload = JSON.parse(content);
        console.log(`${entry}  ${payload.name?.zh || payload.name?.en || payload.slug || "-"}  ${payload.render?.archetype || "-"}`);
      } else {
        const metadata = await validateStyleMarkdown(content, fullPath);
        console.log(`${entry}  ${metadata.name}  markdown`);
      }
    } catch {
      console.log(`${entry}  unreadable`);
    }
  }
}

async function runStyleShow(options) {
  const id = options.values[0];
  if (!id) {
    throw new Error("style show requires an id or asset file name");
  }
  const fullPath = await resolveStyleAssetPath(id);
  const content = await fsp.readFile(fullPath, "utf8");
  process.stdout.write(content);
  if (!content.endsWith("\n")) {
    process.stdout.write("\n");
  }
}

function collectStyleSyncTargets(options, rawTargets = []) {
  if (options.all) {
    return Object.keys(TARGETS);
  }
  if (options.targets.length > 0) {
    return options.targets;
  }
  return rawTargets.map(normalizeTarget);
}

function resolveStyleSyncTargets(options) {
  const targets = collectStyleSyncTargets(options, options.values);
  if (targets.length === 0) {
    throw new Error("style sync requires a target (codex, cursor, claude-code) or --all");
  }
  return targets;
}

async function syncStylesIntoSkillDir(skillDir) {
  await ensureDir(USER_STYLES_DIR);
  const destDir = path.join(skillDir, LOCAL_STYLES_RELATIVE);
  await removePath(destDir);
  await copyDirectory(USER_STYLES_DIR, destDir);
  return destDir;
}

async function syncStylesToTarget(targetKey) {
  const target = TARGETS[targetKey];
  const skillDir = target.skillDir();
  if (!(await pathExists(skillDir))) {
    console.warn(`${target.label}: skipped — skill is not installed at ${skillDir}`);
    return { status: "skipped", reason: "missing-skill" };
  }

  const destDir = await syncStylesIntoSkillDir(skillDir);
  console.log(`${target.label}: synced ${USER_STYLES_DIR} -> ${destDir}`);
  return { status: "synced" };
}

async function runStyleSync(options) {
  const targets = resolveStyleSyncTargets(options);
  console.log(`User styles: ${USER_STYLES_DIR}`);
  console.log("");
  for (const targetKey of targets) {
    await syncStylesToTarget(targetKey);
  }
}

async function runStyleCommand(options) {
  const action = options.localAction;
  switch (action) {
    case "path":
      console.log(USER_STYLES_DIR);
      break;
    case "list":
      await runStyleList();
      break;
    case "import":
      await runStyleImport(options);
      break;
    case "sync":
      await runStyleSync(options);
      break;
    case "show":
      await runStyleShow(options);
      break;
    default:
      throw new Error("style requires an action: path, list, import, sync, or show");
  }
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date) {
  const year = Math.min(2107, Math.max(1980, date.getFullYear()));
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  return { date: dosDate, time: dosTime };
}

async function resolveOutputFilePath(outputPath) {
  let resolvedPath = outputPath;
  const seenPaths = new Set();

  while (true) {
    if (seenPaths.has(resolvedPath)) {
      throw new Error(`Output path contains a symbolic link cycle: ${outputPath}`);
    }
    seenPaths.add(resolvedPath);

    let stat;
    try {
      stat = await fsp.lstat(resolvedPath);
    } catch (error) {
      if (error.code === "ENOENT") {
        return resolvedPath;
      }
      throw error;
    }

    if (!stat.isSymbolicLink()) {
      return resolvedPath;
    }

    const linkTarget = await fsp.readlink(resolvedPath);
    resolvedPath = path.resolve(path.dirname(resolvedPath), linkTarget);
  }
}

async function getOutputFileMode(outputPath) {
  try {
    const stat = await fsp.stat(outputPath);
    return stat.isFile() ? stat.mode & 0o777 : 0o600;
  } catch (error) {
    if (error.code === "ENOENT") {
      return 0o600;
    }
    throw error;
  }
}

async function writeFileAtomically(outputPath, content, { createOnly = false } = {}) {
  const resolvedOutputPath = createOnly ? path.resolve(outputPath) : await resolveOutputFilePath(outputPath);
  const outputDir = path.dirname(resolvedOutputPath);
  const mode = createOnly ? 0o600 : await getOutputFileMode(resolvedOutputPath);
  const tempDir = await fsp.mkdtemp(path.join(outputDir, ".dig-write-"));
  const tempPath = path.join(tempDir, "output");

  try {
    await fsp.writeFile(tempPath, content, { mode });
    await fsp.chmod(tempPath, mode);
    if (createOnly) await fsp.link(tempPath, resolvedOutputPath);
    else await fsp.rename(tempPath, resolvedOutputPath);
  } finally {
    await fsp.rm(tempDir, { recursive: true, force: true });
  }
}

async function writeStoredZip(sourceRoot, outputPath) {
  const files = await listFilesRecursive(sourceRoot);
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const filePath of files.sort()) {
    const relativePath = path.relative(sourceRoot, filePath).split(path.sep).join("/");
    const fileName = Buffer.from(relativePath, "utf8");
    const content = await fsp.readFile(filePath);
    const stat = await fsp.stat(filePath);
    const { date, time } = toDosDateTime(stat.mtime);
    const checksum = crc32(content);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(0, 8);
    localHeader.writeUInt16LE(time, 10);
    localHeader.writeUInt16LE(date, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(content.length, 18);
    localHeader.writeUInt32LE(content.length, 22);
    localHeader.writeUInt16LE(fileName.length, 26);
    localHeader.writeUInt16LE(0, 28);
    localChunks.push(localHeader, fileName, content);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(0x0314, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(0, 10);
    centralHeader.writeUInt16LE(time, 12);
    centralHeader.writeUInt16LE(date, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(content.length, 20);
    centralHeader.writeUInt32LE(content.length, 24);
    centralHeader.writeUInt16LE(fileName.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    // Unix ZIP entries store the file type and permissions in the upper 16 bits.
    const unixMode = 0o100000 | (stat.mode & 0o777);
    centralHeader.writeUInt32LE(unixMode * 0x10000, 38);
    centralHeader.writeUInt32LE(offset, 42);
    centralChunks.push(centralHeader, fileName);
    offset += localHeader.length + fileName.length + content.length;
  }

  const centralDirectory = Buffer.concat(centralChunks);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(files.length, 8);
  endRecord.writeUInt16LE(files.length, 10);
  endRecord.writeUInt32LE(centralDirectory.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  await ensureDir(path.dirname(outputPath));
  await writeFileAtomically(
    outputPath,
    Buffer.concat([...localChunks, centralDirectory, endRecord]),
  );
  return files.length;
}

function resolveWorkBuddyExportPath(options) {
  const output = options.output
    ? path.resolve(options.output)
    : path.resolve(process.cwd(), DEFAULT_WORKBUDDY_EXPORT_FILE);
  if (path.extname(output).toLowerCase() !== ".zip") {
    throw new Error("WorkBuddy export output must use a .zip extension");
  }
  return output;
}

async function runWorkBuddyExport(options) {
  if (options.values.length > 0 || options.all) {
    throw new Error("export workbuddy accepts no positional values or --all");
  }
  if (options.link || options.linkLocal || options.withLocal || options.fromConfig || options.from || options.backup) {
    throw new Error("export workbuddy does not support install, sync, import, or backup options");
  }

  validateSource(options.source);
  const outputPath = resolveWorkBuddyExportPath(options);
  const stagingRoot = await fsp.mkdtemp(path.join(os.tmpdir(), "dig-ui-workbuddy-"));
  const language = await resolveInstallLanguage(stagingRoot, { lang: options.lang });
  const localRulesPath = path.join(stagingRoot, LOCAL_RULES_RELATIVE);
  const hasLocalRules = await pathExists(USER_LOCAL_RULES_PATH);
  const hasPalettes = await pathExists(USER_PALETTES_DIR);
  const hasStyles = await pathExists(USER_STYLES_DIR);

  try {
    await copySkillAssets(options.source, stagingRoot);
    const hasPaletteComposer = [
      "assets/palettes/preview-template.html",
      "renders/palettes/compose.html",
      "renders/palettes/library.js",
    ].some(file => fs.existsSync(path.join(stagingRoot, file)));
    if (hasPaletteComposer) validatePaletteRenders(stagingRoot);
    await applyLanguagePack(options.source, stagingRoot, language);
    if (hasPaletteComposer) validatePaletteRenders(stagingRoot);
    runChecked("node", [path.join(PACKAGE_ROOT, "validate-dig-catalog-preview.mjs"), "--style-sources"], stagingRoot);
    if (hasLocalRules) {
      await copyFileSafe(USER_LOCAL_RULES_PATH, localRulesPath);
    }

    const fileCount = await writeStoredZip(stagingRoot, outputPath);
    console.log(`Exported WorkBuddy skill bundle: ${outputPath}`);
    console.log(`  language: ${language}`);
    console.log(`  files: ${fileCount}`);
    console.log(`  local rules: ${hasLocalRules ? "included" : "not present"}`);
    console.log(`  palettes: ${hasPalettes ? "included" : "not present"}`);
    console.log(`  styles: ${hasStyles ? "included" : "not present"}`);
    console.log("  Upload this ZIP in WorkBuddy: Skills → Add Skill → Upload.");
  } finally {
    await fsp.rm(stagingRoot, { recursive: true, force: true });
  }
}

async function runExportCommand(options) {
  if (options.output && options.exportAction !== "workbuddy") {
    throw new Error("--output is only supported by export workbuddy");
  }

  switch (options.exportAction) {
    case "workbuddy":
      await runWorkBuddyExport(options);
      break;
    default:
      throw new Error("export requires a target: workbuddy");
  }
}

async function copyFileSafe(sourcePath, destPath) {
  await ensureDir(path.dirname(destPath));
  await fsp.copyFile(sourcePath, destPath);
  const stat = await fsp.stat(sourcePath);
  if (stat.mode & 0o111) {
    await fsp.chmod(destPath, stat.mode);
  }
}

function shouldSkipCopy(relativePath, entryName) {
  return (
    SKIP_COPY_FILE_NAMES.has(entryName) ||
    entryName.startsWith(".dig-render-") ||
    SKIP_COPY_RELATIVE_PATHS.has(relativePath)
  );
}

async function copyDirectory(
  sourceDir,
  destDir,
  { preserve = [], rootRelativeDir = "", copyRootRelativeDir = rootRelativeDir } = {},
) {
  await ensureDir(destDir);
  const entries = await fsp.readdir(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    const relativePath = rootRelativeDir
      ? path.join(rootRelativeDir, entry.name)
      : entry.name;

    if (shouldSkipCopy(relativePath, entry.name)) {
      continue;
    }

    const protectedMatch = [...preserve].some((item) => {
      const protectedRelative = copyRootRelativeDir
        ? path.join(copyRootRelativeDir, item)
        : item;
      return (
        relativePath === protectedRelative ||
        relativePath.startsWith(`${protectedRelative}${path.sep}`)
      );
    });

    if (protectedMatch && (await pathExists(destPath))) {
      continue;
    }

    if (entry.isDirectory()) {
      await copyDirectory(sourcePath, destPath, {
        preserve,
        rootRelativeDir: relativePath,
        copyRootRelativeDir,
      });
      continue;
    }

    if (entry.isSymbolicLink()) {
      const linkTarget = await fsp.readlink(sourcePath);
      await fsp.symlink(linkTarget, destPath);
      continue;
    }

    await copyFileSafe(sourcePath, destPath);
  }
}

async function listFilesRecursive(rootDir) {
  if (!(await pathExists(rootDir))) {
    return [];
  }
  const entries = await fsp.readdir(rootDir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFilesRecursive(fullPath)));
      continue;
    }
    if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

async function readProtectedRelativeEntries(baseDir, protectedRelativePaths) {
  const entries = new Map();
  for (const protectedRelative of protectedRelativePaths) {
    const protectedPath = path.join(baseDir, protectedRelative);
    if (!(await pathExists(protectedPath))) {
      continue;
    }

    const stat = await fsp.lstat(protectedPath);
    if (stat.isDirectory() && !stat.isSymbolicLink()) {
      const files = await listFilesRecursive(protectedPath);
      for (const filePath of files) {
        const childRelative = path.join(
          protectedRelative,
          path.relative(protectedPath, filePath),
        );
        entries.set(childRelative, await fsp.readFile(filePath, "utf8"));
      }
      continue;
    }

    entries.set(protectedRelative, await fsp.readFile(protectedPath, "utf8"));
  }
  return entries;
}

async function restoreProtectedRelativeEntries(baseDir, entries) {
  for (const [relativePath, content] of entries.entries()) {
    const targetPath = path.join(baseDir, relativePath);
    await ensureDir(path.dirname(targetPath));
    await fsp.writeFile(targetPath, content, "utf8");
  }
}

async function copySkillAssets(sourceRoot, destRoot) {
  for (const fileName of RETIRED_TOP_LEVEL_FILES) {
    await removePath(path.join(destRoot, fileName));
  }

  for (const fileName of SKILL_TOP_LEVEL_FILES) {
    const sourcePath = path.join(sourceRoot, fileName);
    if (!(await pathExists(sourcePath))) {
      continue;
    }
    await copyFileSafe(sourcePath, path.join(destRoot, fileName));
  }

  for (const dirName of SKILL_DIRS) {
    const sourcePath = path.join(sourceRoot, dirName);
    if (!(await pathExists(sourcePath))) {
      continue;
    }

    const destPath = path.join(destRoot, dirName);
    const preserve = [];

    for (const protectedRelative of PROTECTED_RELATIVE_PATHS) {
      if (protectedRelative.startsWith(`${dirName}/`)) {
        preserve.push(protectedRelative.slice(dirName.length + 1));
      }
    }

    const preservedFiles = await readProtectedRelativeEntries(destPath, preserve);

    await removePath(destPath);
    await restoreProtectedRelativeEntries(destPath, preservedFiles);

    await copyDirectory(sourcePath, destPath, {
      preserve,
      rootRelativeDir: dirName,
    });
  }

  if (await pathExists(USER_PALETTES_DIR)) {
    await syncPalettesIntoSkillDir(destRoot);
  }
  if (await pathExists(USER_STYLES_DIR)) {
    await syncStylesIntoSkillDir(destRoot);
  }
  const effects = await import('./effects-cli.mjs');
  if (await pathExists(effects.effectsDir())) {
    await effects.syncEffectsInto(destRoot);
  }
}

function stripLanguageSuffix(fileName, language) {
  return fileName.replace(new RegExp(`\\.${language}\\.md$`), ".md");
}

async function applyLocalizedDirectory(sourceRoot, destRoot, domain, language) {
  const sourceDir = path.join(sourceRoot, "references", domain);
  const destDir = path.join(destRoot, "references", domain);
  if (!(await pathExists(sourceDir))) {
    throw new Error(`Missing localized domain: references/${domain}`);
  }

  await ensureDir(destDir);

  const sourceFiles = await listFilesRecursive(sourceDir);
  let copied = 0;
  for (const sourcePath of sourceFiles) {
    if (!sourcePath.endsWith(`.${language}.md`)) {
      continue;
    }

    const rel = path.relative(sourceDir, sourcePath);
    const destRel = path.join(
      path.dirname(rel),
      stripLanguageSuffix(path.basename(rel), language),
    );
    await copyFileSafe(sourcePath, path.join(destDir, destRel));
    copied += 1;
  }

  if (!copied) {
    throw new Error(`Missing ${language} files in references/${domain}`);
  }
}

async function removeLocalizedSourceFiles(destRoot) {
  const refsRoot = path.join(destRoot, "references");
  for (const filePath of await listFilesRecursive(refsRoot)) {
    if (LOCALIZED_MARKDOWN_PATTERN.test(path.basename(filePath))) {
      await removePath(filePath);
    }
  }
}

async function applyLanguagePack(sourceRoot, destRoot, language) {
  const skillTemplate = path.join(sourceRoot, `SKILL.${language}.md`);

  if (!(await pathExists(skillTemplate))) {
    throw new Error(`Missing language skill template: ${skillTemplate}`);
  }

  await copyFileSafe(skillTemplate, path.join(destRoot, "SKILL.md"));
  await removePath(path.join(destRoot, "SKILL.en.md"));
  await removePath(path.join(destRoot, "SKILL.zh-CN.md"));

  for (const fileName of ["global-rules", "dig-read", "anti-tells", "preflight"]) {
    const sourcePath = path.join(sourceRoot, "references", `${fileName}.${language}.md`);
    const destPath = path.join(destRoot, "references", `${fileName}.md`);
    if (!(await pathExists(sourcePath))) {
      throw new Error(`Missing localized file: references/${fileName}.${language}.md`);
    }
    await copyFileSafe(sourcePath, destPath);
  }

  for (const domain of ["layouts", "catalogs", "blocks", "workflows"]) {
    await applyLocalizedDirectory(sourceRoot, destRoot, domain, language);
  }

  await removeLocalizedSourceFiles(destRoot);

  await fsp.writeFile(
    path.join(destRoot, LANGUAGE_RECORD),
    JSON.stringify(
      {
        language,
        installed_at: new Date().toISOString(),
        source: path.resolve(sourceRoot),
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );
}

async function installSkillTarget(targetKey, sourceRoot, { link = false, lang = null } = {}) {
  const target = TARGETS[targetKey];
  const destRoot = target.skillDir();
  const language = await resolveInstallLanguage(destRoot, { lang });

  if (link) {
    await ensureDir(path.dirname(destRoot));
    await removePath(destRoot);
    await fsp.symlink(sourceRoot, destRoot);
    console.log(`Linked ${target.label} skill: ${destRoot} -> ${sourceRoot}`);
    console.log("  language: source tree (link mode keeps all domain-localized assets)");
    return destRoot;
  }

  await ensureDir(destRoot);

  const localRulesPath = path.join(destRoot, "references", "global-rules.local.md");
  const hadLocalRules = await pathExists(localRulesPath);

  await copySkillAssets(sourceRoot, destRoot);
  await applyLanguagePack(sourceRoot, destRoot, language);

  console.log(`Installed ${target.label} skill to ${destRoot}`);
  console.log(`  language: ${language}`);

  if (hadLocalRules) {
    console.log("  kept existing references/global-rules.local.md");
  } else {
    const configExists = await pathExists(USER_LOCAL_RULES_PATH);
    if (configExists) {
      console.log(
        "  tip: run `dig-ui-skill local sync --all --from-config` to sync user config local rules",
      );
    } else {
      console.log(
        "  tip: run `dig-ui-skill local init` then `local sync --all --from-config` for personal overrides",
      );
    }
  }

  return destRoot;
}

async function installCursorProjectRule(projectPath, skillDir) {
  if (!(await pathExists(CURSOR_RULE_TEMPLATE))) {
    throw new Error(`Missing Cursor rule template: ${CURSOR_RULE_TEMPLATE}`);
  }

  const rulesDir = path.join(projectPath, ".cursor", "rules");
  const destRulePath = path.join(rulesDir, "dig-ui.mdc");
  await ensureDir(rulesDir);

  let template = await fsp.readFile(CURSOR_RULE_TEMPLATE, "utf8");
  template = template.replaceAll("{{SKILL_DIR}}", skillDir);

  await fsp.writeFile(destRulePath, template, "utf8");
  console.log(`Installed Cursor project rule: ${destRulePath}`);
}

async function runInstall(options) {
  validateSource(options.source);

  if (options.targets.length === 0 && !options.all) {
    throw new Error("install requires a target (codex, cursor, claude-code) or --all");
  }

  const version = readPackageVersion(options.source);
  console.log(`Source: ${options.source} (v${version})`);
  console.log(`Mode: ${options.link ? "symlink" : "copy"}`);

  if (options.project) {
    if (!options.targets.includes("cursor")) {
      throw new Error(
        "--project is only supported with the cursor target (e.g. install cursor --project .)",
      );
    }

    const nonCursorTargets = options.targets.filter((target) => target !== "cursor");
    if (nonCursorTargets.length > 0) {
      console.warn(
        `Note: --project only installs .cursor/rules/dig-ui.mdc for cursor (${nonCursorTargets.join(", ")} unaffected).`,
      );
    }
  }

  for (const targetKey of options.targets) {
    const destRoot = await installSkillTarget(targetKey, options.source, {
      link: options.link,
      lang: options.lang,
    });

    if (targetKey === "cursor" && options.project) {
      await installCursorProjectRule(options.project, destRoot);
    }
  }
}

async function runUpdate(options) {
  options.link = false;
  await runInstall(options);

  if (options.withLocal) {
    console.log("");
    console.log("Syncing local rules...");
    await runSyncLocal(options);
  }

  console.log("Update complete.");
}

function runChecked(command, args, cwd = PACKAGE_ROOT) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: false,
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed with exit code ${result.status}`);
  }
}

async function runRender(options) {
  const target = options.targets[0] ?? "all";
  const valid = new Set(["catalogs", "all"]);
  if (!valid.has(target)) {
    throw new Error("render supports catalogs only. Layout and block HTML renders have been retired.");
  }
  if (target === "catalogs" || target === "all") {
    runChecked("python3", [path.join(PACKAGE_ROOT, "sync_renders.py"), "--with-effects"]);
  }
}

async function runValidate(options) {
  const target = options.targets[0];
  if (target !== "renders") {
    throw new Error("validate requires target: renders");
  }
  validatePaletteRenders(PACKAGE_ROOT);
  runChecked("node", [path.join(PACKAGE_ROOT, "validate-dig-render-ops.mjs")]);
}

function validatePaletteRenders(directory) {
  runChecked("python3", [path.join(directory, "sync_renders.py"), "--check-palettes"], directory);
}

function digestBytes(data) {
  return `sha256:${crypto.createHash("sha256").update(data).digest("hex")}`;
}

function digestString(value) {
  return digestBytes(Buffer.from(String(value ?? ""), "utf8"));
}

function normalizeBridgeChoice(value, fallback) {
  const normalized = String(value ?? "").trim();
  if (!normalized || normalized === "auto") {
    return fallback;
  }
  return normalized;
}

function inferBridgeLayout(input) {
  const explicit = normalizeBridgeChoice(input.layout, "");
  if (explicit) {
    return explicit;
  }

  const haystack = [
    input.task,
    input.prompt,
    input.target?.kind,
    input.target?.audience,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (/\b(log|runtime|console|debug|trace|agent run)\b/.test(haystack)) {
    return "runtime-console";
  }
  if (/\b(table|workspace|list|data)\b/.test(haystack)) {
    return "data-table-workspace";
  }
  if (/\b(settings|preference|config)\b/.test(haystack)) {
    return "settings-form";
  }
  if (/\bdocs|article|documentation\b/.test(haystack)) {
    return "docs-article";
  }
  if (/\breview|preflight\b/.test(haystack)) {
    return "report-insight";
  }
  return "dashboard-overview";
}

function selectBridgeTargetFile(input) {
  const files = Array.isArray(input.context_files) ? input.context_files : [];
  const preferred = files
    .map((file) => ({
      file,
      path: normalizeBridgeArtifactPath(file?.path),
    }))
    .find((candidate) => candidate.path && /\.(tsx|jsx|html|vue)$/i.test(candidate.path));
  if (preferred?.path) {
    return {
      path: preferred.path,
      before: String(preferred.file?.content ?? ""),
      action: "update",
    };
  }

  if (input.framework === "html") {
    return { path: "src/index.html", before: "", action: "update" };
  }
  if (input.framework === "vue") {
    return { path: "src/App.vue", before: "", action: "update" };
  }
  return { path: "src/App.tsx", before: "", action: "update" };
}

function normalizeBridgeArtifactPath(rawPath) {
  const text = String(rawPath ?? "").trim().replaceAll("\\", "/");
  if (!text || text.includes("\0") || /[\r\n]/.test(text)) {
    return "";
  }
  if (path.posix.isAbsolute(text)) {
    return "";
  }
  const cleaned = path.posix.normalize(text);
  if (cleaned === "." || cleaned === ".." || cleaned.startsWith("../")) {
    return "";
  }
  return cleaned;
}

function buildBridgeFileContent(input, catalog, layout, palette) {
  const prompt = String(input.prompt ?? "").trim();
  const title = prompt
    ? prompt.replace(/\s+/g, " ").slice(0, 96)
    : "Dig UI Production Surface";
  const framework = normalizeBridgeChoice(input.framework, "react");
  const paletteAttribute = palette ? ` data-dig-palette="${escapeMarkupAttribute(palette.id)}"` : "";
  const styleTag = palette ? `<style>\n${palette.css}</style>` : "";

  if (framework === "html") {
    const catalogAttribute = escapeMarkupAttribute(catalog);
    const layoutAttribute = escapeMarkupAttribute(layout);
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dig UI</title>${styleTag ? `\n    ${styleTag}` : ""}
  </head>
  <body>
    <main class="dig-shell" data-catalog="${catalogAttribute}" data-layout="${layoutAttribute}"${paletteAttribute}>
      <h1>${escapeHtml(title)}</h1>
      <p>Generated by dig-ui-skill bridge.</p>
    </main>
  </body>
</html>
`;
  }

  if (framework === "vue") {
    const catalogAttribute = escapeMarkupAttribute(catalog);
    const layoutAttribute = escapeMarkupAttribute(layout);
    return `<template>
  <main class="dig-shell" data-catalog="${catalogAttribute}" data-layout="${layoutAttribute}"${paletteAttribute}>
    <h1>${escapeHtml(title)}</h1>
    <p>Generated by dig-ui-skill bridge.</p>
  </main>
</template>${styleTag ? `\n${styleTag}` : ""}
`;
  }

  const catalogAttribute = escapeMarkupAttribute(catalog);
  const layoutAttribute = escapeMarkupAttribute(layout);
  return `export default function App() {
  return (
    <main className="dig-shell" data-catalog="${catalogAttribute}" data-layout="${layoutAttribute}"${paletteAttribute}>${palette ? `\n      <style>{${JSON.stringify(palette.css)}}</style>` : ""}
      <section className="dig-page-header">
        <p className="dig-eyebrow">Dig UI</p>
        <h1>${escapeJsxText(title)}</h1>
        <p>Generated by dig-ui-skill bridge.</p>
      </section>
    </main>
  );
}
`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeMarkupAttribute(value) {
  return escapeHtml(value)
    .replaceAll("'", "&#39;")
    .replaceAll("\t", "&#9;")
    .replaceAll("\n", "&#10;")
    .replaceAll("\r", "&#13;");
}

function escapeJsxText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("{", "&#123;")
    .replaceAll("}", "&#125;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildUnifiedDiff(filePath, before, after) {
  const beforeLines = String(before ?? "").split("\n");
  const afterLines = String(after ?? "").split("\n");
  const removed = beforeLines
    .filter((line, index) => !(index === beforeLines.length - 1 && line === ""))
    .map((line) => `-${line}`)
    .join("\n");
  const added = afterLines
    .filter((line, index) => !(index === afterLines.length - 1 && line === ""))
    .map((line) => `+${line}`)
    .join("\n");
  return `--- ${filePath}
+++ ${filePath}
@@
${removed ? `${removed}\n` : ""}${added}
`;
}

async function runBridge(options) {
  if (!options.inputJson || !options.outputJson) {
    throw new Error("run requires --input-json <path> and --output-json <path>");
  }

  const input = JSON.parse(await fsp.readFile(options.inputJson, "utf8"));
  const catalog = normalizeBridgeChoice(input.catalog, "dig");
  const paletteId = normalizeBridgeChoice(input.palette, "");
  const palette = paletteId ? await resolvePaletteComposition(catalog, paletteId) : null;
  const layout = inferBridgeLayout(input);
  const version = readPackageVersion(PACKAGE_ROOT);
  const summary = `Dig UI ${input.task || "design"} bridge output using ${layout} + ${catalog}${palette ? ` + ${palette.id}` : ""}.`;
  const paletteDigest = palette ? `:${digestString(palette.css)}` : "";
  const output = {
    summary,
    task: String(input.task ?? "design"),
    catalog,
    layout,
    ...(palette ? { palette: palette.id, palette_override: palette } : {}),
    metadata: {
      dig_ui_skill_version: version,
      schema_version: "dig-ui-skill.bridge.v1",
      catalog,
      layout,
      ...(palette ? { palette: palette.id } : {}),
      style_profile: "dig-ui-bridge",
      theme_digest: digestString(`${catalog}:${layout}:theme${paletteDigest}`),
      design_system_digest: digestString(`${version}:${catalog}:${layout}${paletteDigest}`),
    },
  };

  if (input.options?.return_patch) {
    const target = selectBridgeTargetFile(input);
    const content = buildBridgeFileContent(input, catalog, layout, palette);
    const diff = buildUnifiedDiff(target.path, target.before, content);
    output.patch = diff;
    output.artifact_outputs = [
      {
        label: "file1",
        role: "file_content",
        content_type: "text/plain",
        content,
      },
      {
        label: "diff1",
        role: "diff",
        content_type: "text/x-diff",
        content: diff,
      },
    ];
    output.apply_plan = {
      schema_version: "dig-ui-skill.apply_plan.v1",
      workspace_id: "default",
      summary,
      operations: [
        {
          action: target.action,
          path: target.path,
          expected_sha256: digestString(target.before),
          after_sha256: digestString(content),
          content_artifact_label: "file1",
          diff_artifact_label: "diff1",
          diff_summary: `Update ${target.path} with Dig UI ${layout} structure and ${catalog} catalog markers.`,
        },
      ],
    };
  }

  await ensureDir(path.dirname(options.outputJson));
  await fsp.writeFile(options.outputJson, `${JSON.stringify(output, null, 2)}\n`, "utf8");
}

async function getTargetStatus(targetKey) {
  const target = TARGETS[targetKey];
  const skillDir = target.skillDir();
  const installed = await pathExists(skillDir);
  const localRulesPath = path.join(skillDir, "references", "global-rules.local.md");
  const examplePath = path.join(
    skillDir,
    "references",
    "global-rules.local.example.md",
  );

  let version = "-";
  let mode = "-";

  if (installed) {
    version = readPackageVersion(skillDir);
    const stat = await fsp.lstat(skillDir);
    mode = stat.isSymbolicLink() ? "symlink" : "copy";
  }

  let localRulesLinked = false;
  let localRulesInSync = false;
  let language = "-";

  if (installed && (await pathExists(localRulesPath))) {
    localRulesLinked = await isSymlinkTo(localRulesPath, USER_LOCAL_RULES_PATH);
    if (!localRulesLinked && (await pathExists(USER_LOCAL_RULES_PATH))) {
      localRulesInSync = await filesContentEqual(
        USER_LOCAL_RULES_PATH,
        localRulesPath,
      );
    }
  }
  if (installed) {
    language = (await readInstalledLanguage(skillDir)) ?? "-";
  }

  return {
    target: targetKey,
    label: target.label,
    installed,
    path: skillDir,
    version,
    mode,
    language,
    localRules: installed ? await pathExists(localRulesPath) : false,
    localRulesLinked,
    localRulesInSync,
    localExample: installed ? await pathExists(examplePath) : false,
  };
}

async function runStatus() {
  console.log("dig-ui-skill status\n");

  const configExists = await pathExists(USER_LOCAL_RULES_PATH);
  console.log("User config (local rules source of truth)");
  console.log(`  path:    ${USER_LOCAL_RULES_PATH}`);
  console.log(`  present: ${configExists ? "yes" : "no"}`);
  if (!configExists) {
    console.log("  tip: run `dig-ui-skill local init` to create personal rules");
  }
  console.log("");

  for (const targetKey of Object.keys(TARGETS)) {
    const status = await getTargetStatus(targetKey);
    console.log(`${status.label} (${status.target})`);
    console.log(`  installed: ${status.installed ? "yes" : "no"}`);
    console.log(`  path:      ${status.path}`);
    if (status.installed) {
      console.log(`  version:   ${status.version}`);
      console.log(`  mode:      ${status.mode}`);
      console.log(`  language:  ${status.language}`);

      let localRulesStatus = status.localRules ? "present" : "missing";
      if (status.localRulesLinked) {
        localRulesStatus = "linked to user config";
      } else if (status.localRulesInSync) {
        localRulesStatus = "in sync with user config";
      } else if (status.localRules && configExists) {
        localRulesStatus = "present (differs from user config)";
      }
      console.log(`  local rules: ${localRulesStatus}`);

      if (!status.localRules && configExists) {
        console.log("  tip: run `dig-ui-skill local sync " + status.target + " --from-config`");
      } else if (!status.localRules && !configExists && status.localExample) {
        console.log("  tip: run `dig-ui-skill local init` then `local sync --all --from-config`");
      }
    }
    console.log("");
  }
}

function validateSource(sourceRoot) {
  const skillPath = path.join(sourceRoot, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    throw new Error(`Invalid source "${sourceRoot}": missing SKILL.md`);
  }
}

async function main() {
  try {
    if (process.argv[2] === 'effect') {
      await (await import('./effects-cli.mjs')).runEffectCLI(process.argv.slice(3), { targets: TARGETS });
      return;
    }
    const options = parseArgs(process.argv.slice(2));

    if (options.help) {
      printHelp();
      return;
    }

    switch (options.command) {
      case "run":
        await runBridge(options);
        break;
      case "install":
        await runInstall(options);
        break;
      case "update":
        await runUpdate(options);
        break;
      case "render":
        await runRender(options);
        break;
      case "validate":
        await runValidate(options);
        break;
      case "local":
        await runLocalCommand(options);
        break;
      case "palette":
        await runPaletteCommand(options);
        break;
      case "style":
        await runStyleCommand(options);
        break;
      case "export":
        await runExportCommand(options);
        break;
      case "init-local":
        console.warn("Warning: `init-local` is deprecated; use `local init`.");
        await runInitLocal(options);
        break;
      case "sync-local":
        console.warn("Warning: `sync-local` is deprecated; use `local sync`.");
        await runSyncLocal(options);
        break;
      case "import-local":
        await runImportLocal(options);
        break;
      case "status":
        await runStatus();
        break;
      default:
        throw new Error(
          `Unknown command "${options.command}". Use run, install, update, render, validate, local, palette, style, export, or status.`,
        );
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

await main();
