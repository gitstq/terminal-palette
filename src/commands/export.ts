/**
 * Export Command
 * Exports color palettes to various formats
 */

import * as fs from 'fs';
import * as path from 'path';
import { ColorPalette, ExportFormat } from '../types';
import { getTheme } from '../themes';
import { exportPalette, getExportExtension } from '../utils/exporter';

const VALID_FORMATS: ExportFormat[] = [
  'json', 'yaml', 'toml', 'css', 'scss', 'less',
  'alacritty', 'kitty', 'wezterm', 'windows-terminal',
  'vscode', 'xresources'
];

/**
 * Export a theme to a file
 */
export function exportTheme(
  name: string,
  format: ExportFormat,
  outputPath?: string
): string {
  const theme = getTheme(name);
  if (!theme) {
    return `\n  ❌ Theme "${name}" not found.\n  Use "tpalette list" to see available themes.\n`;
  }

  if (!VALID_FORMATS.includes(format)) {
    return `\n  ❌ Invalid format "${format}".\n  Valid formats: ${VALID_FORMATS.join(', ')}\n`;
  }

  const content = exportPalette(theme, format);

  if (outputPath) {
    try {
      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(outputPath, content, 'utf-8');
      return `\n  ✅ Exported "${theme.name}" to ${format}\n  📁 Saved to: ${path.resolve(outputPath)}\n`;
    } catch (err) {
      return `\n  ❌ Failed to write file: ${(err as Error).message}\n`;
    }
  }

  return '\n' + content + '\n';
}

/**
 * Export all themes to a directory
 */
export function exportAllThemes(format: ExportFormat, outputDir: string): string {
  if (!VALID_FORMATS.includes(format)) {
    return `\n  ❌ Invalid format "${format}".\n  Valid formats: ${VALID_FORMATS.join(', ')}\n`;
  }

  const { allThemes } = require('../themes');

  try {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    let count = 0;
    for (const theme of allThemes) {
      const safeName = theme.name.toLowerCase().replace(/\s+/g, '-');
      const ext = getExportExtension(format);
      const filePath = path.join(outputDir, `${safeName}${ext}`);
      const content = exportPalette(theme, format);
      fs.writeFileSync(filePath, content, 'utf-8');
      count++;
    }

    return `\n  ✅ Exported ${count} themes to ${format}\n  📁 Directory: ${path.resolve(outputDir)}\n`;
  } catch (err) {
    return `\n  ❌ Failed to export themes: ${(err as Error).message}\n`;
  }
}

/**
 * Get supported export formats
 */
export function getSupportedFormats(): string {
  const lines: string[] = [];
  lines.push('\n  📤 Supported Export Formats\n');
  lines.push('  Terminal Emulators:');
  lines.push('    • alacritty    - Alacritty terminal');
  lines.push('    • kitty        - Kitty terminal');
  lines.push('    • wezterm      - WezTerm terminal');
  lines.push('    • windows-terminal - Windows Terminal');
  lines.push('    • xresources   - XResources (X11)');
  lines.push('');
  lines.push('  Editors & IDEs:');
  lines.push('    • vscode       - Visual Studio Code theme');
  lines.push('');
  lines.push('  Web & Styles:');
  lines.push('    • css          - CSS custom properties');
  lines.push('    • scss         - SCSS variables');
  lines.push('    • less         - LESS variables');
  lines.push('');
  lines.push('  Data Formats:');
  lines.push('    • json         - JSON format');
  lines.push('    • yaml         - YAML format');
  lines.push('    • toml         - TOML format');
  lines.push('');

  return lines.join('\n');
}
