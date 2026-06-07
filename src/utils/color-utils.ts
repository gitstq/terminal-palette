/**
 * Color Utility Functions
 * Provides color conversion, analysis, and manipulation utilities
 */

import { RGB, HSL, ColorEntry, ContrastResult } from '../types';

/**
 * Convert hex color to RGB
 */
export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

/**
 * Convert RGB to hex color
 */
export function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

/**
 * Convert RGB to HSL
 */
export function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

/**
 * Convert RGB to ANSI 256 color code
 */
export function rgbToAnsi256(rgb: RGB): number {
  const { r, g, b } = rgb;
  if (r === g && g === b) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round(((r - 8) / 247) * 24) + 232;
  }
  return 16
    + (36 * Math.round(r / 255 * 5))
    + (6 * Math.round(g / 255 * 5))
    + Math.round(b / 255 * 5);
}

/**
 * Convert RGB to ANSI 16 color code
 */
export function rgbToAnsi16(rgb: RGB): number {
  const { r, g, b } = rgb;
  let value = rgbToAnsi256(rgb);
  if (value >= 232) {
    value = ((value - 232) * 10 + 8) / 255 * 5;
    return value < 3 ? 30 : 97;
  }
  const red = Math.round(r / 255 * 5);
  const green = Math.round(g / 255 * 5);
  const blue = Math.round(b / 255 * 5);
  const code = 30
    + (blue > 0 ? 4 : 0)
    + (green > 0 ? 2 : 0)
    + (red > 0 ? 1 : 0);
  return code;
}

/**
 * Calculate relative luminance of a color
 */
export function getLuminance(rgb: RGB): number {
  const [rs, gs, bs] = [rgb.r, rgb.g, rgb.b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 */
export function getContrastRatio(rgb1: RGB, rgb2: RGB): number {
  const lum1 = getLuminance(rgb1);
  const lum2 = getLuminance(rgb2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

/**
 * Analyze WCAG contrast compliance
 */
export function analyzeContrast(rgb1: RGB, rgb2: RGB): ContrastResult {
  const ratio = getContrastRatio(rgb1, rgb2);
  return {
    ratio: Math.round(ratio * 100) / 100,
    wcagAA: ratio >= 4.5,
    wcagAAA: ratio >= 7,
    wcagAALarge: ratio >= 3,
    wcagAAALarge: ratio >= 4.5,
  };
}

/**
 * Create a ColorEntry from hex string
 */
export function createColorEntry(name: string, hex: string): ColorEntry {
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb);
  return {
    name,
    hex,
    rgb,
    hsl,
    ansi256: rgbToAnsi256(rgb),
    ansi16: rgbToAnsi16(rgb),
  };
}

/**
 * Calculate color distance (Euclidean in RGB space)
 */
export function colorDistance(rgb1: RGB, rgb2: RGB): number {
  return Math.sqrt(
    Math.pow(rgb1.r - rgb2.r, 2) +
    Math.pow(rgb1.g - rgb2.g, 2) +
    Math.pow(rgb1.b - rgb2.b, 2)
  );
}

/**
 * Determine if a color is dark or light
 */
export function isDarkColor(rgb: RGB): boolean {
  return getLuminance(rgb) < 0.5;
}

/**
 * Generate a random color
 */
export function randomColor(): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(Math.floor(Math.random() * 256))}${toHex(Math.floor(Math.random() * 256))}${toHex(Math.floor(Math.random() * 256))}`;
}

/**
 * Blend two colors with a given ratio
 */
export function blendColors(hex1: string, hex2: string, ratio: number = 0.5): string {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const blended: RGB = {
    r: Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio),
    g: Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio),
    b: Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio),
  };
  return rgbToHex(blended);
}
