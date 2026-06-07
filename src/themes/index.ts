/**
 * Built-in Color Themes
 * A curated collection of popular terminal color palettes
 */

import { ColorPalette } from '../types';
import { createColorEntry } from '../utils/color-utils';

/**
 * Create a palette from color definitions
 */
function createPalette(
  name: string,
  description: string,
  version: string,
  colors: {
    background: string;
    foreground: string;
    cursor: string;
    selection: string;
    black: string;
    red: string;
    green: string;
    yellow: string;
    blue: string;
    magenta: string;
    cyan: string;
    white: string;
    brightBlack: string;
    brightRed: string;
    brightGreen: string;
    brightYellow: string;
    brightBlue: string;
    brightMagenta: string;
    brightCyan: string;
    brightWhite: string;
  }
): ColorPalette {
  return {
    name,
    description,
    version,
    colors: {
      background: colors.background,
      foreground: colors.foreground,
      cursor: colors.cursor,
      selection: colors.selection,
      black: createColorEntry('black', colors.black),
      red: createColorEntry('red', colors.red),
      green: createColorEntry('green', colors.green),
      yellow: createColorEntry('yellow', colors.yellow),
      blue: createColorEntry('blue', colors.blue),
      magenta: createColorEntry('magenta', colors.magenta),
      cyan: createColorEntry('cyan', colors.cyan),
      white: createColorEntry('white', colors.white),
      brightBlack: createColorEntry('brightBlack', colors.brightBlack),
      brightRed: createColorEntry('brightRed', colors.brightRed),
      brightGreen: createColorEntry('brightGreen', colors.brightGreen),
      brightYellow: createColorEntry('brightYellow', colors.brightYellow),
      brightBlue: createColorEntry('brightBlue', colors.brightBlue),
      brightMagenta: createColorEntry('brightMagenta', colors.brightMagenta),
      brightCyan: createColorEntry('brightCyan', colors.brightCyan),
      brightWhite: createColorEntry('brightWhite', colors.brightWhite),
    },
  };
}

// ===== DARK THEMES =====

export const dracula = createPalette(
  'Dracula',
  'A dark theme for many editors, shells, and more',
  '1.0.0',
  {
    background: '#282a36',
    foreground: '#f8f8f2',
    cursor: '#f8f8f2',
    selection: '#44475a',
    black: '#21222c',
    red: '#ff5555',
    green: '#50fa7b',
    yellow: '#f1fa8c',
    blue: '#bd93f9',
    magenta: '#ff79c6',
    cyan: '#8be9fd',
    white: '#f8f8f2',
    brightBlack: '#6272a4',
    brightRed: '#ff6e6e',
    brightGreen: '#69ff94',
    brightYellow: '#ffffa5',
    brightBlue: '#d6acff',
    brightMagenta: '#ff92df',
    brightCyan: '#a4ffff',
    brightWhite: '#ffffff',
  }
);

export const nord = createPalette(
  'Nord',
  'An arctic, north-bluish clean and elegant theme',
  '1.0.0',
  {
    background: '#2e3440',
    foreground: '#d8dee9',
    cursor: '#d8dee9',
    selection: '#434c5e',
    black: '#3b4252',
    red: '#bf616a',
    green: '#a3be8c',
    yellow: '#ebcb8b',
    blue: '#81a1c1',
    magenta: '#b48ead',
    cyan: '#88c0d0',
    white: '#e5e9f0',
    brightBlack: '#4c566a',
    brightRed: '#bf616a',
    brightGreen: '#a3be8c',
    brightYellow: '#ebcb8b',
    brightBlue: '#81a1c1',
    brightMagenta: '#b48ead',
    brightCyan: '#8fbcbb',
    brightWhite: '#eceff4',
  }
);

export const oneDark = createPalette(
  'One Dark',
  'Atom One Dark theme for terminals',
  '1.0.0',
  {
    background: '#282c34',
    foreground: '#abb2bf',
    cursor: '#528bff',
    selection: '#3e4451',
    black: '#282c34',
    red: '#e06c75',
    green: '#98c379',
    yellow: '#e5c07b',
    blue: '#61afef',
    magenta: '#c678dd',
    cyan: '#56b6c2',
    white: '#abb2bf',
    brightBlack: '#545862',
    brightRed: '#e06c75',
    brightGreen: '#98c379',
    brightYellow: '#e5c07b',
    brightBlue: '#61afef',
    brightMagenta: '#c678dd',
    brightCyan: '#56b6c2',
    brightWhite: '#c8ccd4',
  }
);

export const monokai = createPalette(
  'Monokai',
  'Classic Monokai theme with vibrant colors',
  '1.0.0',
  {
    background: '#272822',
    foreground: '#f8f8f2',
    cursor: '#f8f8f0',
    selection: '#49483e',
    black: '#272822',
    red: '#f92672',
    green: '#a6e22e',
    yellow: '#f4bf75',
    blue: '#66d9ef',
    magenta: '#ae81ff',
    cyan: '#a1efe4',
    white: '#f8f8f2',
    brightBlack: '#75715e',
    brightRed: '#f92672',
    brightGreen: '#a6e22e',
    brightYellow: '#f4bf75',
    brightBlue: '#66d9ef',
    brightMagenta: '#ae81ff',
    brightCyan: '#a1efe4',
    brightWhite: '#f9f8f5',
  }
);

export const gruvboxDark = createPalette(
  'Gruvbox Dark',
  'Retro groove color scheme',
  '1.0.0',
  {
    background: '#282828',
    foreground: '#ebdbb2',
    cursor: '#ebdbb2',
    selection: '#504945',
    black: '#282828',
    red: '#cc241d',
    green: '#98971a',
    yellow: '#d79921',
    blue: '#458588',
    magenta: '#b16286',
    cyan: '#689d6a',
    white: '#a89984',
    brightBlack: '#928374',
    brightRed: '#fb4934',
    brightGreen: '#b8bb26',
    brightYellow: '#fabd2f',
    brightBlue: '#83a598',
    brightMagenta: '#d3869b',
    brightCyan: '#8ec07c',
    brightWhite: '#ebdbb2',
  }
);

export const solarizedDark = createPalette(
  'Solarized Dark',
  'Precision colors for machines and people',
  '1.0.0',
  {
    background: '#002b36',
    foreground: '#839496',
    cursor: '#93a1a1',
    selection: '#073642',
    black: '#073642',
    red: '#dc322f',
    green: '#859900',
    yellow: '#b58900',
    blue: '#268bd2',
    magenta: '#d33682',
    cyan: '#2aa198',
    white: '#eee8d5',
    brightBlack: '#002b36',
    brightRed: '#cb4b16',
    brightGreen: '#586e75',
    brightYellow: '#657b83',
    brightBlue: '#839496',
    brightMagenta: '#6c71c4',
    brightCyan: '#93a1a1',
    brightWhite: '#fdf6e3',
  }
);

export const tokyoNight = createPalette(
  'Tokyo Night',
  'A clean, dark theme that celebrates the lights of downtown Tokyo at night',
  '1.0.0',
  {
    background: '#1a1b26',
    foreground: '#a9b1d6',
    cursor: '#c0caf5',
    selection: '#28344a',
    black: '#15161e',
    red: '#f7768e',
    green: '#9ece6a',
    yellow: '#e0af68',
    blue: '#7aa2f7',
    magenta: '#bb9af7',
    cyan: '#7dcfff',
    white: '#a9b1d6',
    brightBlack: '#414868',
    brightRed: '#f7768e',
    brightGreen: '#9ece6a',
    brightYellow: '#e0af68',
    brightBlue: '#7aa2f7',
    brightMagenta: '#bb9af7',
    brightCyan: '#7dcfff',
    brightWhite: '#c0caf5',
  }
);

export const catppuccinMocha = createPalette(
  'Catppuccin Mocha',
  'Soothing pastel theme for the high-spirited',
  '1.0.0',
  {
    background: '#1e1e2e',
    foreground: '#cdd6f4',
    cursor: '#f5e0dc',
    selection: '#353749',
    black: '#45475a',
    red: '#f38ba8',
    green: '#a6e3a1',
    yellow: '#f9e2af',
    blue: '#89b4fa',
    magenta: '#f5c2e7',
    cyan: '#94e2d5',
    white: '#bac2de',
    brightBlack: '#585b70',
    brightRed: '#f38ba8',
    brightGreen: '#a6e3a1',
    brightYellow: '#f9e2af',
    brightBlue: '#89b4fa',
    brightMagenta: '#f5c2e7',
    brightCyan: '#94e2d5',
    brightWhite: '#a6adc8',
  }
);

// ===== LIGHT THEMES =====

export const solarizedLight = createPalette(
  'Solarized Light',
  'Precision colors for machines and people (light variant)',
  '1.0.0',
  {
    background: '#fdf6e3',
    foreground: '#657b83',
    cursor: '#586e75',
    selection: '#eee8d5',
    black: '#073642',
    red: '#dc322f',
    green: '#859900',
    yellow: '#b58900',
    blue: '#268bd2',
    magenta: '#d33682',
    cyan: '#2aa198',
    white: '#eee8d5',
    brightBlack: '#002b36',
    brightRed: '#cb4b16',
    brightGreen: '#586e75',
    brightYellow: '#657b83',
    brightBlue: '#839496',
    brightMagenta: '#6c71c4',
    brightCyan: '#93a1a1',
    brightWhite: '#fdf6e3',
  }
);

export const oneLight = createPalette(
  'One Light',
  'Atom One Light theme for terminals',
  '1.0.0',
  {
    background: '#fafafa',
    foreground: '#383a42',
    cursor: '#526fff',
    selection: '#e5e5e6',
    black: '#383a42',
    red: '#e45649',
    green: '#50a14f',
    yellow: '#c18401',
    blue: '#0184bc',
    magenta: '#a626a4',
    cyan: '#0997b3',
    white: '#fafafa',
    brightBlack: '#4f525e',
    brightRed: '#e45649',
    brightGreen: '#50a14f',
    brightYellow: '#c18401',
    brightBlue: '#0184bc',
    brightMagenta: '#a626a4',
    brightCyan: '#0997b3',
    brightWhite: '#ffffff',
  }
);

export const gruvboxLight = createPalette(
  'Gruvbox Light',
  'Retro groove color scheme (light variant)',
  '1.0.0',
  {
    background: '#fbf1c7',
    foreground: '#3c3836',
    cursor: '#3c3836',
    selection: '#d5c4a1',
    black: '#fbf1c7',
    red: '#cc241d',
    green: '#98971a',
    yellow: '#d79921',
    blue: '#458588',
    magenta: '#b16286',
    cyan: '#689d6a',
    white: '#7c6f64',
    brightBlack: '#928374',
    brightRed: '#9d0006',
    brightGreen: '#79740e',
    brightYellow: '#b57614',
    brightBlue: '#076678',
    brightMagenta: '#8f3f71',
    brightCyan: '#427b58',
    brightWhite: '#3c3836',
  }
);

// ===== ALL THEMES =====

export const allThemes: ColorPalette[] = [
  dracula,
  nord,
  oneDark,
  monokai,
  gruvboxDark,
  solarizedDark,
  tokyoNight,
  catppuccinMocha,
  solarizedLight,
  oneLight,
  gruvboxLight,
];

/**
 * Get theme by name (case-insensitive)
 */
export function getTheme(name: string): ColorPalette | undefined {
  return allThemes.find(t => t.name.toLowerCase() === name.toLowerCase());
}

/**
 * Get all theme names
 */
export function getThemeNames(): string[] {
  return allThemes.map(t => t.name);
}

/**
 * Get dark themes only
 */
export function getDarkThemes(): ColorPalette[] {
  return allThemes.filter(t => {
    const bg = t.colors.background;
    const r = parseInt(bg.slice(1, 3), 16);
    const g = parseInt(bg.slice(3, 5), 16);
    const b = parseInt(bg.slice(5, 7), 16);
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return luminance < 0.5;
  });
}

/**
 * Get light themes only
 */
export function getLightThemes(): ColorPalette[] {
  return allThemes.filter(t => {
    const bg = t.colors.background;
    const r = parseInt(bg.slice(1, 3), 16);
    const g = parseInt(bg.slice(3, 5), 16);
    const b = parseInt(bg.slice(5, 7), 16);
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return luminance >= 0.5;
  });
}
