/**
 * Analyze Command
 * Provides color analysis, contrast checking, and similarity comparison
 */

import { ColorPalette, ContrastResult, SimilarityResult } from '../types';
import { allThemes, getTheme } from '../themes';
import { hexToRgb, getContrastRatio, analyzeContrast, colorDistance, rgbToHsl } from '../utils/color-utils';

/**
 * Analyze a theme's color properties
 */
export function analyzeTheme(name: string): string {
  const theme = getTheme(name);
  if (!theme) {
    return `\n  ❌ Theme "${name}" not found.\n  Use "tpalette list" to see available themes.\n`;
  }

  const c = theme.colors;
  const lines: string[] = [];
  lines.push(`\n  🔬 Analysis: ${theme.name}\n`);
  lines.push('  ' + '─'.repeat(60));

  // Background/Foreground contrast
  const bgRgb = hexToRgb(c.background);
  const fgRgb = hexToRgb(c.foreground);
  const mainContrast = analyzeContrast(bgRgb, fgRgb);
  lines.push(`\n  📊 Background/Foreground Contrast`);
  lines.push(`     Ratio: ${mainContrast.ratio}:1`);
  lines.push(`     WCAG AA:  ${mainContrast.wcagAA ? '✅ Pass' : '❌ Fail'}`);
  lines.push(`     WCAG AAA: ${mainContrast.wcagAAA ? '✅ Pass' : '❌ Fail'}`);

  // Color temperature analysis
  lines.push(`\n  🌡️  Color Temperature`);
  const colors = [c.red, c.green, c.yellow, c.blue, c.magenta, c.cyan];
  let warmCount = 0;
  let coolCount = 0;
  for (const color of colors) {
    if (color.hsl.h >= 0 && color.hsl.h <= 60) warmCount++;
    else if (color.hsl.h >= 180 && color.hsl.h <= 240) coolCount++;
  }
  lines.push(`     Warm colors: ${warmCount} | Cool colors: ${coolCount}`);

  // Saturation analysis
  lines.push(`\n  🎨 Saturation Analysis`);
  const avgSaturation = colors.reduce((sum, c) => sum + c.hsl.s, 0) / colors.length;
  lines.push(`     Average saturation: ${avgSaturation.toFixed(1)}%`);
  lines.push(`     Character: ${avgSaturation > 70 ? 'Vibrant' : avgSaturation > 40 ? 'Balanced' : 'Muted'}`);

  // Brightness analysis
  lines.push(`\n  💡 Brightness Analysis`);
  const avgLightness = colors.reduce((sum, c) => sum + c.hsl.l, 0) / colors.length;
  lines.push(`     Average lightness: ${avgLightness.toFixed(1)}%`);
  lines.push(`     Character: ${avgLightness > 60 ? 'Light' : avgLightness > 40 ? 'Medium' : 'Dark'}`);

  // Per-color contrast
  lines.push(`\n  📋 Per-Color Contrast (vs Background)`);
  const colorNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'] as const;
  for (const name of colorNames) {
    const colorRgb = hexToRgb(c[name].hex);
    const ratio = getContrastRatio(bgRgb, colorRgb);
    const indicator = ratio >= 4.5 ? '✅' : ratio >= 3 ? '⚠️' : '❌';
    lines.push(`     ${indicator} ${name.padEnd(12)} ${ratio.toFixed(2)}:1`);
  }

  lines.push('\n  ' + '─'.repeat(60));
  lines.push('');

  return lines.join('\n');
}

/**
 * Compare two themes
 */
export function compareThemes(name1: string, name2: string): string {
  const theme1 = getTheme(name1);
  const theme2 = getTheme(name2);

  if (!theme1) {
    return `\n  ❌ Theme "${name1}" not found.\n`;
  }
  if (!theme2) {
    return `\n  ❌ Theme "${name2}" not found.\n`;
  }

  const lines: string[] = [];
  lines.push(`\n  ⚖️  Comparison: ${theme1.name} vs ${theme2.name}\n`);
  lines.push('  ' + '─'.repeat(60));

  // Background comparison
  const bg1 = hexToRgb(theme1.colors.background);
  const bg2 = hexToRgb(theme2.colors.background);
  const bgDist = colorDistance(bg1, bg2);
  lines.push(`\n  🎨 Background Similarity`);
  lines.push(`     Distance: ${bgDist.toFixed(1)} (max: 441.7)`);
  lines.push(`     Similarity: ${(100 - (bgDist / 441.7) * 100).toFixed(1)}%`);

  // Overall color similarity
  const colorNames = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan'] as const;
  let totalDist = 0;
  for (const name of colorNames) {
    const rgb1 = hexToRgb(theme1.colors[name].hex);
    const rgb2 = hexToRgb(theme2.colors[name].hex);
    totalDist += colorDistance(rgb1, rgb2);
  }
  const avgDist = totalDist / colorNames.length;
  lines.push(`\n  🎯 Average Color Distance`);
  lines.push(`     Distance: ${avgDist.toFixed(1)}`);
  lines.push(`     Similarity: ${(100 - (avgDist / 441.7) * 100).toFixed(1)}%`);

  // Hue analysis
  lines.push(`\n  🌈 Hue Comparison`);
  for (const name of colorNames) {
    const h1 = theme1.colors[name].hsl.h;
    const h2 = theme2.colors[name].hsl.h;
    const diff = Math.abs(h1 - h2);
    const arrow = diff < 15 ? '≈' : diff < 45 ? '~' : '≠';
    lines.push(`     ${arrow} ${name.padEnd(12)} ${h1.toString().padStart(3)}° vs ${h2.toString().padStart(3)}° (diff: ${diff}°)`);
  }

  lines.push('\n  ' + '─'.repeat(60));
  lines.push('');

  return lines.join('\n');
}

/**
 * Find similar themes
 */
export function findSimilar(name: string, threshold: number = 60): string {
  const theme = getTheme(name);
  if (!theme) {
    return `\n  ❌ Theme "${name}" not found.\n`;
  }

  const lines: string[] = [];
  lines.push(`\n  🔍 Themes Similar to "${theme.name}" (threshold: ${threshold}%)\n`);
  lines.push('  ' + '─'.repeat(60));

  const colorNames = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan'] as const;
  const results: Array<{ name: string; similarity: number }> = [];

  for (const other of allThemes) {
    if (other.name === theme.name) continue;

    let totalDist = 0;
    for (const colorName of colorNames) {
      const rgb1 = hexToRgb(theme.colors[colorName].hex);
      const rgb2 = hexToRgb(other.colors[colorName].hex);
      totalDist += colorDistance(rgb1, rgb2);
    }
    const avgDist = totalDist / colorNames.length;
    const similarity = 100 - (avgDist / 441.7) * 100;

    if (similarity >= threshold) {
      results.push({ name: other.name, similarity });
    }
  }

  results.sort((a, b) => b.similarity - a.similarity);

  if (results.length === 0) {
    lines.push('  No similar themes found at this threshold.');
  } else {
    for (const result of results) {
      const bar = '█'.repeat(Math.round(result.similarity / 5));
      lines.push(`  ${result.similarity.toFixed(1)}% ${bar.padEnd(20)} ${result.name}`);
    }
  }

  lines.push('\n  ' + '─'.repeat(60));
  lines.push('');

  return lines.join('\n');
}
