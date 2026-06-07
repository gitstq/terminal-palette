/**
 * Terminal Palette - Main Entry Point
 * Programmatic API for the terminal-palette library
 */

export { ColorPalette, ExportFormat, PreviewMode, ThemeFilter, ContrastResult, SimilarityResult } from './types';
export { allThemes, getTheme, getThemeNames, getDarkThemes, getLightThemes } from './themes';
export {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  rgbToAnsi256,
  rgbToAnsi16,
  getLuminance,
  getContrastRatio,
  analyzeContrast,
  createColorEntry,
  colorDistance,
  isDarkColor,
  randomColor,
  blendColors,
} from './utils/color-utils';
export { previewPalette } from './utils/preview';
export { exportPalette, getExportExtension } from './utils/exporter';
export { listThemes } from './commands/list';
export { previewTheme, previewAllThemes } from './commands/preview';
export { exportTheme, exportAllThemes, getSupportedFormats } from './commands/export';
export { analyzeTheme, compareThemes, findSimilar } from './commands/analyze';
export { generateRandomPalette, randomPreview } from './commands/random';
