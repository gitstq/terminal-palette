/**
 * Export Utilities
 * Converts palettes to various terminal emulator and editor formats
 */

import { ColorPalette, ExportFormat } from '../types';

/**
 * Export palette to JSON format
 */
export function exportJson(palette: ColorPalette): string {
  return JSON.stringify(palette, null, 2);
}

/**
 * Export palette to YAML format
 */
export function exportYaml(palette: ColorPalette): string {
  const c = palette.colors;
  return `# ${palette.name}
# ${palette.description}
name: ${palette.name}
version: ${palette.version}
colors:
  background: "${c.background}"
  foreground: "${c.foreground}"
  cursor: "${c.cursor}"
  selection: "${c.selection}"
  black: "${c.black.hex}"
  red: "${c.red.hex}"
  green: "${c.green.hex}"
  yellow: "${c.yellow.hex}"
  blue: "${c.blue.hex}"
  magenta: "${c.magenta.hex}"
  cyan: "${c.cyan.hex}"
  white: "${c.white.hex}"
  brightBlack: "${c.brightBlack.hex}"
  brightRed: "${c.brightRed.hex}"
  brightGreen: "${c.brightGreen.hex}"
  brightYellow: "${c.brightYellow.hex}"
  brightBlue: "${c.brightBlue.hex}"
  brightMagenta: "${c.brightMagenta.hex}"
  brightCyan: "${c.brightCyan.hex}"
  brightWhite: "${c.brightWhite.hex}"
`;
}

/**
 * Export palette to TOML format
 */
export function exportToml(palette: ColorPalette): string {
  const c = palette.colors;
  return `# ${palette.name}
# ${palette.description}
name = "${palette.name}"
version = "${palette.version}"

[colors]
background = "${c.background}"
foreground = "${c.foreground}"
cursor = "${c.cursor}"
selection = "${c.selection}"
black = "${c.black.hex}"
red = "${c.red.hex}"
green = "${c.green.hex}"
yellow = "${c.yellow.hex}"
blue = "${c.blue.hex}"
magenta = "${c.magenta.hex}"
cyan = "${c.cyan.hex}"
white = "${c.white.hex}"
bright_black = "${c.brightBlack.hex}"
bright_red = "${c.brightRed.hex}"
bright_green = "${c.brightGreen.hex}"
bright_yellow = "${c.brightYellow.hex}"
bright_blue = "${c.brightBlue.hex}"
bright_magenta = "${c.brightMagenta.hex}"
bright_cyan = "${c.brightCyan.hex}"
bright_white = "${c.brightWhite.hex}"
`;
}

/**
 * Export palette to CSS variables
 */
export function exportCss(palette: ColorPalette): string {
  const c = palette.colors;
  return `:root {
  /* ${palette.name} - ${palette.description} */
  --tp-bg: ${c.background};
  --tp-fg: ${c.foreground};
  --tp-cursor: ${c.cursor};
  --tp-selection: ${c.selection};
  --tp-black: ${c.black.hex};
  --tp-red: ${c.red.hex};
  --tp-green: ${c.green.hex};
  --tp-yellow: ${c.yellow.hex};
  --tp-blue: ${c.blue.hex};
  --tp-magenta: ${c.magenta.hex};
  --tp-cyan: ${c.cyan.hex};
  --tp-white: ${c.white.hex};
  --tp-bright-black: ${c.brightBlack.hex};
  --tp-bright-red: ${c.brightRed.hex};
  --tp-bright-green: ${c.brightGreen.hex};
  --tp-bright-yellow: ${c.brightYellow.hex};
  --tp-bright-blue: ${c.brightBlue.hex};
  --tp-bright-magenta: ${c.brightMagenta.hex};
  --tp-bright-cyan: ${c.brightCyan.hex};
  --tp-bright-white: ${c.brightWhite.hex};
}
`;
}

/**
 * Export palette to SCSS variables
 */
export function exportScss(palette: ColorPalette): string {
  const c = palette.colors;
  return `// ${palette.name} - ${palette.description}
$tp-bg: ${c.background};
$tp-fg: ${c.foreground};
$tp-cursor: ${c.cursor};
$tp-selection: ${c.selection};
$tp-black: ${c.black.hex};
$tp-red: ${c.red.hex};
$tp-green: ${c.green.hex};
$tp-yellow: ${c.yellow.hex};
$tp-blue: ${c.blue.hex};
$tp-magenta: ${c.magenta.hex};
$tp-cyan: ${c.cyan.hex};
$tp-white: ${c.white.hex};
$tp-bright-black: ${c.brightBlack.hex};
$tp-bright-red: ${c.brightRed.hex};
$tp-bright-green: ${c.brightGreen.hex};
$tp-bright-yellow: ${c.brightYellow.hex};
$tp-bright-blue: ${c.brightBlue.hex};
$tp-bright-magenta: ${c.brightMagenta.hex};
$tp-bright-cyan: ${c.brightCyan.hex};
$tp-bright-white: ${c.brightWhite.hex};
`;
}

/**
 * Export palette to Alacritty format
 */
export function exportAlacritty(palette: ColorPalette): string {
  const c = palette.colors;
  return `# ${palette.name}
# ${palette.description}
[colors.primary]
background = "${c.background}"
foreground = "${c.foreground}"

[colors.cursor]
text = "${c.background}"
cursor = "${c.cursor}"

[colors.selection]
text = "${c.foreground}"
background = "${c.selection}"

[colors.normal]
black = "${c.black.hex}"
red = "${c.red.hex}"
green = "${c.green.hex}"
yellow = "${c.yellow.hex}"
blue = "${c.blue.hex}"
magenta = "${c.magenta.hex}"
cyan = "${c.cyan.hex}"
white = "${c.white.hex}"

[colors.bright]
black = "${c.brightBlack.hex}"
red = "${c.brightRed.hex}"
green = "${c.brightGreen.hex}"
yellow = "${c.brightYellow.hex}"
blue = "${c.brightBlue.hex}"
magenta = "${c.brightMagenta.hex}"
cyan = "${c.brightCyan.hex}"
white = "${c.brightWhite.hex}"
`;
}

/**
 * Export palette to Kitty format
 */
export function exportKitty(palette: ColorPalette): string {
  const c = palette.colors;
  return `# ${palette.name}
# ${palette.description}
background ${c.background}
foreground ${c.foreground}
cursor ${c.cursor}
selection_background ${c.selection}
color0 ${c.black.hex}
color1 ${c.red.hex}
color2 ${c.green.hex}
color3 ${c.yellow.hex}
color4 ${c.blue.hex}
color5 ${c.magenta.hex}
color6 ${c.cyan.hex}
color7 ${c.white.hex}
color8 ${c.brightBlack.hex}
color9 ${c.brightRed.hex}
color10 ${c.brightGreen.hex}
color11 ${c.brightYellow.hex}
color12 ${c.brightBlue.hex}
color13 ${c.brightMagenta.hex}
color14 ${c.brightCyan.hex}
color15 ${c.brightWhite.hex}
`;
}

/**
 * Export palette to WezTerm format
 */
export function exportWezTerm(palette: ColorPalette): string {
  const c = palette.colors;
  return `-- ${palette.name}
-- ${palette.description}
return {
  colors = {
    foreground = "${c.foreground}",
    background = "${c.background}",
    cursor_bg = "${c.cursor}",
    cursor_fg = "${c.background}",
    selection_bg = "${c.selection}",
    selection_fg = "${c.foreground}",
    ansi = {
      "${c.black.hex}",
      "${c.red.hex}",
      "${c.green.hex}",
      "${c.yellow.hex}",
      "${c.blue.hex}",
      "${c.magenta.hex}",
      "${c.cyan.hex}",
      "${c.white.hex}",
    },
    brights = {
      "${c.brightBlack.hex}",
      "${c.brightRed.hex}",
      "${c.brightGreen.hex}",
      "${c.brightYellow.hex}",
      "${c.brightBlue.hex}",
      "${c.brightMagenta.hex}",
      "${c.brightCyan.hex}",
      "${c.brightWhite.hex}",
    },
  },
}
`;
}

/**
 * Export palette to Windows Terminal format
 */
export function exportWindowsTerminal(palette: ColorPalette): string {
  const c = palette.colors;
  const scheme = {
    name: palette.name,
    background: c.background,
    foreground: c.foreground,
    cursorColor: c.cursor,
    selectionBackground: c.selection,
    black: c.black.hex,
    red: c.red.hex,
    green: c.green.hex,
    yellow: c.yellow.hex,
    blue: c.blue.hex,
    purple: c.magenta.hex,
    cyan: c.cyan.hex,
    white: c.white.hex,
    brightBlack: c.brightBlack.hex,
    brightRed: c.brightRed.hex,
    brightGreen: c.brightGreen.hex,
    brightYellow: c.brightYellow.hex,
    brightBlue: c.brightBlue.hex,
    brightPurple: c.brightMagenta.hex,
    brightCyan: c.brightCyan.hex,
    brightWhite: c.brightWhite.hex,
  };
  return JSON.stringify(scheme, null, 2);
}

/**
 * Export palette to VS Code format
 */
export function exportVscode(palette: ColorPalette): string {
  const c = palette.colors;
  const theme = {
    name: palette.name,
    type: c.background > '#808080' ? 'light' : 'dark',
    colors: {
      'editor.background': c.background,
      'editor.foreground': c.foreground,
      'terminal.background': c.background,
      'terminal.foreground': c.foreground,
      'terminalCursor.background': c.background,
      'terminalCursor.foreground': c.cursor,
      'terminal.selectionBackground': c.selection,
      'terminal.ansiBlack': c.black.hex,
      'terminal.ansiRed': c.red.hex,
      'terminal.ansiGreen': c.green.hex,
      'terminal.ansiYellow': c.yellow.hex,
      'terminal.ansiBlue': c.blue.hex,
      'terminal.ansiMagenta': c.magenta.hex,
      'terminal.ansiCyan': c.cyan.hex,
      'terminal.ansiWhite': c.white.hex,
      'terminal.ansiBrightBlack': c.brightBlack.hex,
      'terminal.ansiBrightRed': c.brightRed.hex,
      'terminal.ansiBrightGreen': c.brightGreen.hex,
      'terminal.ansiBrightYellow': c.brightYellow.hex,
      'terminal.ansiBrightBlue': c.brightBlue.hex,
      'terminal.ansiBrightMagenta': c.brightMagenta.hex,
      'terminal.ansiBrightCyan': c.brightCyan.hex,
      'terminal.ansiBrightWhite': c.brightWhite.hex,
    },
  };
  return JSON.stringify(theme, null, 2);
}

/**
 * Export palette to XResources format
 */
export function exportXresources(palette: ColorPalette): string {
  const c = palette.colors;
  return `! ${palette.name}
! ${palette.description}
*.background: ${c.background}
*.foreground: ${c.foreground}
*.cursorColor: ${c.cursor}
*.color0: ${c.black.hex}
*.color1: ${c.red.hex}
*.color2: ${c.green.hex}
*.color3: ${c.yellow.hex}
*.color4: ${c.blue.hex}
*.color5: ${c.magenta.hex}
*.color6: ${c.cyan.hex}
*.color7: ${c.white.hex}
*.color8: ${c.brightBlack.hex}
*.color9: ${c.brightRed.hex}
*.color10: ${c.brightGreen.hex}
*.color11: ${c.brightYellow.hex}
*.color12: ${c.brightBlue.hex}
*.color13: ${c.brightMagenta.hex}
*.color14: ${c.brightCyan.hex}
*.color15: ${c.brightWhite.hex}
`;
}

/**
 * Main export function
 */
export function exportPalette(palette: ColorPalette, format: ExportFormat): string {
  switch (format) {
    case 'json': return exportJson(palette);
    case 'yaml': return exportYaml(palette);
    case 'toml': return exportToml(palette);
    case 'css': return exportCss(palette);
    case 'scss': return exportScss(palette);
    case 'alacritty': return exportAlacritty(palette);
    case 'kitty': return exportKitty(palette);
    case 'wezterm': return exportWezTerm(palette);
    case 'windows-terminal': return exportWindowsTerminal(palette);
    case 'vscode': return exportVscode(palette);
    case 'xresources': return exportXresources(palette);
    default: return exportJson(palette);
  }
}

/**
 * Get file extension for export format
 */
export function getExportExtension(format: ExportFormat): string {
  const map: Record<string, string> = {
    json: '.json',
    yaml: '.yaml',
    toml: '.toml',
    css: '.css',
    scss: '.scss',
    less: '.less',
    alacritty: '.toml',
    kitty: '.conf',
    wezterm: '.lua',
    'windows-terminal': '.json',
    vscode: '.json',
    xresources: '.Xresources',
  };
  return map[format] || '.txt';
}
