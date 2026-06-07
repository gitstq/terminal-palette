/**
 * Random Command
 * Generates random color palettes and variations
 */

import { ColorPalette } from '../types';
import { createColorEntry, randomColor, blendColors, hexToRgb, rgbToHex, rgbToHsl } from '../utils/color-utils';
import { previewPalette } from '../utils/preview';

/**
 * Generate a random color palette
 */
export function generateRandomPalette(): ColorPalette {
  const baseHue = Math.floor(Math.random() * 360);
  const saturation = 50 + Math.floor(Math.random() * 40);
  const isDark = Math.random() > 0.5;

  const bgLightness = isDark ? 5 + Math.floor(Math.random() * 15) : 85 + Math.floor(Math.random() * 10);
  const fgLightness = isDark ? 80 + Math.floor(Math.random() * 15) : 15 + Math.floor(Math.random() * 15);

  const bg = hslToHex(baseHue, saturation, bgLightness);
  const fg = hslToHex(baseHue, saturation, fgLightness);

  const colors = {
    background: bg,
    foreground: fg,
    cursor: fg,
    selection: blendColors(bg, fg, 0.2),
    black: hslToHex(baseHue, 10, isDark ? 10 : 90),
    red: hslToHex((baseHue + 0) % 360, saturation, 50),
    green: hslToHex((baseHue + 120) % 360, saturation, 50),
    yellow: hslToHex((baseHue + 60) % 360, saturation, 55),
    blue: hslToHex((baseHue + 240) % 360, saturation, 55),
    magenta: hslToHex((baseHue + 300) % 360, saturation, 50),
    cyan: hslToHex((baseHue + 180) % 360, saturation, 50),
    white: hslToHex(baseHue, 10, isDark ? 90 : 10),
    brightBlack: hslToHex(baseHue, 10, isDark ? 25 : 75),
    brightRed: hslToHex((baseHue + 0) % 360, saturation + 10, 60),
    brightGreen: hslToHex((baseHue + 120) % 360, saturation + 10, 60),
    brightYellow: hslToHex((baseHue + 60) % 360, saturation + 10, 65),
    brightBlue: hslToHex((baseHue + 240) % 360, saturation + 10, 65),
    brightMagenta: hslToHex((baseHue + 300) % 360, saturation + 10, 60),
    brightCyan: hslToHex((baseHue + 180) % 360, saturation + 10, 60),
    brightWhite: hslToHex(baseHue, 10, isDark ? 100 : 0),
  };

  return {
    name: `Random-${Math.floor(Math.random() * 10000)}`,
    description: `A randomly generated ${isDark ? 'dark' : 'light'} color palette`,
    version: '1.0.0',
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

/**
 * Convert HSL to hex
 */
function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(color * 255);
  };
  return rgbToHex({ r: f(0), g: f(8), b: f(4) });
}

/**
 * Generate and preview a random palette
 */
export function randomPreview(count: number = 1): string {
  const lines: string[] = [];
  lines.push(`\n  🎲 Random Palette${count > 1 ? 's' : ''}\n`);

  for (let i = 0; i < count; i++) {
    const palette = generateRandomPalette();
    lines.push(previewPalette(palette, 'grid'));
    lines.push('');

    // Show hex values
    const c = palette.colors;
    lines.push('  Colors:');
    lines.push(`    bg: ${c.background}  fg: ${c.foreground}`);
    lines.push(`    black: ${c.black.hex}  red: ${c.red.hex}  green: ${c.green.hex}  yellow: ${c.yellow.hex}`);
    lines.push(`    blue: ${c.blue.hex}  magenta: ${c.magenta.hex}  cyan: ${c.cyan.hex}  white: ${c.white.hex}`);
    lines.push('');
  }

  return lines.join('\n');
}
