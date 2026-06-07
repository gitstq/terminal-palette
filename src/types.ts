/**
 * Terminal Palette - Core Type Definitions
 * Defines all interfaces and types used across the application
 */

/** RGB color representation */
export interface RGB {
  r: number;
  g: number;
  b: number;
}

/** HSL color representation */
export interface HSL {
  h: number;
  s: number;
  l: number;
}

/** A single color entry in a palette */
export interface ColorEntry {
  name: string;
  hex: string;
  rgb: RGB;
  hsl: HSL;
  ansi256: number;
  ansi16: number;
}

/** Complete color palette with metadata */
export interface ColorPalette {
  name: string;
  description: string;
  author?: string;
  version: string;
  colors: {
    background: string;
    foreground: string;
    cursor: string;
    selection: string;
    black: ColorEntry;
    red: ColorEntry;
    green: ColorEntry;
    yellow: ColorEntry;
    blue: ColorEntry;
    magenta: ColorEntry;
    cyan: ColorEntry;
    white: ColorEntry;
    brightBlack: ColorEntry;
    brightRed: ColorEntry;
    brightGreen: ColorEntry;
    brightYellow: ColorEntry;
    brightBlue: ColorEntry;
    brightMagenta: ColorEntry;
    brightCyan: ColorEntry;
    brightWhite: ColorEntry;
  };
}

/** Export format options */
export type ExportFormat = 'json' | 'yaml' | 'toml' | 'css' | 'scss' | 'less' | 'xresources' | 'alacritty' | 'kitty' | 'wezterm' | 'windows-terminal' | 'iterm2' | 'vscode';

/** Preview mode options */
export type PreviewMode = 'grid' | 'spectrum' | 'gradient' | 'text' | 'rainbow';

/** Theme filter options */
export interface ThemeFilter {
  dark?: boolean;
  light?: boolean;
  minContrast?: number;
  search?: string;
}

/** Contrast analysis result */
export interface ContrastResult {
  ratio: number;
  wcagAA: boolean;
  wcagAAA: boolean;
  wcagAALarge: boolean;
  wcagAAALarge: boolean;
}

/** Palette similarity result */
export interface SimilarityResult {
  palette1: string;
  palette2: string;
  similarity: number;
  details: {
    hueSimilarity: number;
    saturationSimilarity: number;
    lightnessSimilarity: number;
  };
}
