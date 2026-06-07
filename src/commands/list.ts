/**
 * List Command
 * Lists all available color palettes with optional filtering
 */

import { ColorPalette, ThemeFilter } from '../types';
import { allThemes, getDarkThemes, getLightThemes } from '../themes';
import { hexToRgb, isDarkColor } from '../utils/color-utils';

/**
 * Format a theme for display
 */
function formatTheme(theme: ColorPalette, index: number): string {
  const bg = theme.colors.background;
  const fg = theme.colors.foreground;
  const isDark = isDarkColor(hexToRgb(bg));
  const indicator = isDark ? '◐' : '◯';
  const contrast = getContrastRatio(hexToRgb(bg), hexToRgb(fg));
  return `  ${(index + 1).toString().padStart(2)}. ${indicator} ${theme.name.padEnd(18)} ${theme.description.slice(0, 40)}${theme.description.length > 40 ? '...' : ''} (contrast: ${contrast.toFixed(1)}:1)`;
}

/**
 * Calculate contrast ratio for display
 */
function getContrastRatio(rgb1: ReturnType<typeof hexToRgb>, rgb2: ReturnType<typeof hexToRgb>): number {
  const lum1 = (0.2126 * rgb1.r + 0.7152 * rgb1.g + 0.0722 * rgb1.b) / 255;
  const lum2 = (0.2126 * rgb2.r + 0.7152 * rgb2.g + 0.0722 * rgb2.b) / 255;
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

/**
 * List all themes with optional filtering
 */
export function listThemes(filter?: ThemeFilter): string {
  let themes = [...allThemes];

  if (filter?.dark) {
    themes = getDarkThemes();
  } else if (filter?.light) {
    themes = getLightThemes();
  }

  if (filter?.search) {
    const search = filter.search.toLowerCase();
    themes = themes.filter(t =>
      t.name.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search)
    );
  }

  if (filter?.minContrast) {
    themes = themes.filter(t => {
      const ratio = getContrastRatio(hexToRgb(t.colors.background), hexToRgb(t.colors.foreground));
      return ratio >= filter.minContrast!;
    });
  }

  const lines: string[] = [];
  lines.push(`\n  📋 Available Themes (${themes.length} total)\n`);
  lines.push('  ' + '─'.repeat(70));

  if (themes.length === 0) {
    lines.push('  No themes match the current filters.');
  } else {
    themes.forEach((theme, i) => {
      lines.push(formatTheme(theme, i));
    });
  }

  lines.push('  ' + '─'.repeat(70));
  lines.push('');
  lines.push('  Legend: ◐ = Dark theme  ◯ = Light theme');
  lines.push('');

  return lines.join('\n');
}
