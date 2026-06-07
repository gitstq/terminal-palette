/**
 * Terminal Preview Utilities
 * Renders color previews in the terminal using ANSI escape codes
 */

import { ColorPalette, PreviewMode } from '../types';

// ANSI escape codes
const ESC = '\x1b[';
const RESET = `${ESC}0m`;
const BOLD = `${ESC}1m`;

/**
 * Set background color using ANSI 256
 */
function bg256(code: number): string {
  return `${ESC}48;5;${code}m`;
}

/**
 * Set foreground color using ANSI 256
 */
function fg256(code: number): string {
  return `${ESC}38;5;${code}m`;
}

/**
 * Set truecolor background
 */
function bgTrue(r: number, g: number, b: number): string {
  return `${ESC}48;2;${r};${g};${b}m`;
}

/**
 * Set truecolor foreground
 */
function fgTrue(r: number, g: number, b: number): string {
  return `${ESC}38;2;${r};${g};${b}m`;
}

/**
 * Render a color block
 */
function block(color: string, text: string = '  '): string {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `${bgTrue(r, g, b)}${text}${RESET}`;
}

/**
 * Render color name with its color as background
 */
function namedBlock(name: string, color: string, fgColor: string = '#000000'): string {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  const fr = parseInt(fgColor.slice(1, 3), 16);
  const fg = parseInt(fgColor.slice(3, 5), 16);
  const fb = parseInt(fgColor.slice(5, 7), 16);
  const padded = name.padEnd(12);
  return `${bgTrue(r, g, b)}${fgTrue(fr, fg, fb)} ${padded} ${RESET}`;
}

/**
 * Preview palette in grid mode
 */
export function previewGrid(palette: ColorPalette): string {
  const lines: string[] = [];
  lines.push(`${BOLD}${palette.name}${RESET} - ${palette.description}`);
  lines.push('');

  const c = palette.colors;
  const colorNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'] as const;
  const brightNames = ['brightBlack', 'brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'] as const;

  // Normal colors row
  let row = '';
  for (const name of colorNames) {
    row += block(c[name].hex, '    ');
  }
  lines.push(row);
  lines.push('');

  // Bright colors row
  row = '';
  for (const name of brightNames) {
    row += block(c[name].hex, '    ');
  }
  lines.push(row);
  lines.push('');

  // Named blocks
  lines.push('Normal Colors:');
  row = '';
  for (const name of colorNames) {
    const entry = c[name];
    const fg = entry.hsl.l > 50 ? '#000000' : '#ffffff';
    row += namedBlock(entry.name, entry.hex, fg);
  }
  lines.push(row);
  lines.push('');

  lines.push('Bright Colors:');
  row = '';
  for (const name of brightNames) {
    const entry = c[name];
    const fg = entry.hsl.l > 50 ? '#000000' : '#ffffff';
    row += namedBlock(entry.name, entry.hex, fg);
  }
  lines.push(row);

  return lines.join('\n');
}

/**
 * Preview palette in spectrum mode
 */
export function previewSpectrum(palette: ColorPalette): string {
  const lines: string[] = [];
  lines.push(`${BOLD}${palette.name}${RESET} - Color Spectrum`);
  lines.push('');

  const c = palette.colors;
  const allColors = [
    c.black, c.red, c.green, c.yellow,
    c.blue, c.magenta, c.cyan, c.white,
    c.brightBlack, c.brightRed, c.brightGreen, c.brightYellow,
    c.brightBlue, c.brightMagenta, c.brightCyan, c.brightWhite,
  ];

  // Spectrum bar
  let spectrum = '';
  for (const color of allColors) {
    spectrum += block(color.hex, '  ');
  }
  lines.push(spectrum);
  lines.push('');

  // Gradient spectrum (blended transitions)
  lines.push('Gradient Spectrum:');
  spectrum = '';
  for (let i = 0; i < allColors.length; i++) {
    const color1 = allColors[i];
    const color2 = allColors[(i + 1) % allColors.length];
    spectrum += block(color1.hex, ' ');
    // Blend
    const r = Math.round((color1.rgb.r + color2.rgb.r) / 2);
    const g = Math.round((color1.rgb.g + color2.rgb.g) / 2);
    const b = Math.round((color1.rgb.b + color2.rgb.b) / 2);
    spectrum += `${ESC}48;2;${r};${g};${b}m ${RESET}`;
  }
  lines.push(spectrum);

  return lines.join('\n');
}

/**
 * Preview palette in text mode with sample code
 */
export function previewText(palette: ColorPalette): string {
  const lines: string[] = [];
  lines.push(`${BOLD}${palette.name}${RESET} - Text Preview`);
  lines.push('');

  const c = palette.colors;

  // Sample code snippet
  const codeLines = [
    { text: 'function hello() {', fg: c.cyan.hex, bg: c.background },
    { text: '  const msg = "Hello World";', fg: c.green.hex, bg: c.background },
    { text: '  console.log(msg);', fg: c.yellow.hex, bg: c.background },
    { text: '  return true;', fg: c.magenta.hex, bg: c.background },
    { text: '}', fg: c.cyan.hex, bg: c.background },
    { text: '', fg: c.foreground, bg: c.background },
    { text: '// TODO: Add error handling', fg: c.brightBlack.hex, bg: c.background },
    { text: '/* Deprecated API */', fg: c.red.hex, bg: c.background },
  ];

  const bgR = parseInt(c.background.slice(1, 3), 16);
  const bgG = parseInt(c.background.slice(3, 5), 16);
  const bgB = parseInt(c.background.slice(5, 7), 16);

  for (const cl of codeLines) {
    const fr = parseInt(cl.fg.slice(1, 3), 16);
    const fg = parseInt(cl.fg.slice(3, 5), 16);
    const fb = parseInt(cl.fg.slice(5, 7), 16);
    lines.push(`${bgTrue(bgR, bgG, bgB)}${fgTrue(fr, fg, fb)} ${cl.text.padEnd(40)} ${RESET}`);
  }

  return lines.join('\n');
}

/**
 * Preview palette in rainbow mode
 */
export function previewRainbow(palette: ColorPalette): string {
  const lines: string[] = [];
  lines.push(`${BOLD}${palette.name}${RESET} - Rainbow Preview`);
  lines.push('');

  const c = palette.colors;
  const rainbowColors = [c.red, c.yellow, c.green, c.cyan, c.blue, c.magenta];

  // Rainbow bars
  for (let row = 0; row < 6; row++) {
    let line = '';
    for (let col = 0; col < 40; col++) {
      const colorIndex = (col + row) % rainbowColors.length;
      const color = rainbowColors[colorIndex];
      const r = color.rgb.r;
      const g = color.rgb.g;
      const b = color.rgb.b;
      // Vary brightness based on row
      const factor = 1 - (row / 8);
      line += `${ESC}48;2;${Math.round(r * factor)};${Math.round(g * factor)};${Math.round(b * factor)}m ${RESET}`;
    }
    lines.push(line);
  }

  return lines.join('\n');
}

/**
 * Main preview function
 */
export function previewPalette(palette: ColorPalette, mode: PreviewMode = 'grid'): string {
  switch (mode) {
    case 'grid': return previewGrid(palette);
    case 'spectrum': return previewSpectrum(palette);
    case 'text': return previewText(palette);
    case 'rainbow': return previewRainbow(palette);
    default: return previewGrid(palette);
  }
}
