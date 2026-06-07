/**
 * Preview Command
 * Shows color palette previews in various modes
 */

import { ColorPalette, PreviewMode } from '../types';
import { getTheme } from '../themes';
import { previewPalette } from '../utils/preview';

/**
 * Preview a theme by name
 */
export function previewTheme(name: string, mode: PreviewMode = 'grid'): string {
  const theme = getTheme(name);
  if (!theme) {
    return `\n  ❌ Theme "${name}" not found.\n  Use "tpalette list" to see available themes.\n`;
  }

  return '\n' + previewPalette(theme, mode) + '\n';
}

/**
 * Preview all themes (compact)
 */
export function previewAllThemes(): string {
  const { allThemes } = require('../themes');
  const lines: string[] = [];
  lines.push('\n  🎨 All Themes Preview\n');

  for (const theme of allThemes) {
    lines.push(previewPalette(theme, 'grid'));
    lines.push('');
  }

  return lines.join('\n');
}
