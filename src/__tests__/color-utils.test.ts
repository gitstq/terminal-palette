/**
 * Color Utility Tests
 */

import {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  getLuminance,
  getContrastRatio,
  analyzeContrast,
  createColorEntry,
  colorDistance,
  isDarkColor,
  blendColors,
} from '../utils/color-utils';

describe('Color Utilities', () => {
  describe('hexToRgb', () => {
    it('converts hex to RGB correctly', () => {
      expect(hexToRgb('#ff0000')).toEqual({ r: 255, g: 0, b: 0 });
      expect(hexToRgb('#00ff00')).toEqual({ r: 0, g: 255, b: 0 });
      expect(hexToRgb('#0000ff')).toEqual({ r: 0, g: 0, b: 255 });
      expect(hexToRgb('#ffffff')).toEqual({ r: 255, g: 255, b: 255 });
      expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
    });
  });

  describe('rgbToHex', () => {
    it('converts RGB to hex correctly', () => {
      expect(rgbToHex({ r: 255, g: 0, b: 0 })).toBe('#ff0000');
      expect(rgbToHex({ r: 0, g: 255, b: 0 })).toBe('#00ff00');
      expect(rgbToHex({ r: 0, g: 0, b: 255 })).toBe('#0000ff');
    });
  });

  describe('rgbToHsl', () => {
    it('converts RGB to HSL correctly', () => {
      const red = rgbToHsl({ r: 255, g: 0, b: 0 });
      expect(red.h).toBe(0);
      expect(red.s).toBe(100);

      const green = rgbToHsl({ r: 0, g: 255, b: 0 });
      expect(green.h).toBe(120);

      const blue = rgbToHsl({ r: 0, g: 0, b: 255 });
      expect(blue.h).toBe(240);
    });
  });

  describe('getLuminance', () => {
    it('calculates luminance correctly', () => {
      expect(getLuminance({ r: 255, g: 255, b: 255 })).toBeCloseTo(1, 2);
      expect(getLuminance({ r: 0, g: 0, b: 0 })).toBeCloseTo(0, 2);
      expect(getLuminance({ r: 128, g: 128, b: 128 })).toBeGreaterThan(0);
    });
  });

  describe('getContrastRatio', () => {
    it('calculates contrast ratio correctly', () => {
      const black = { r: 0, g: 0, b: 0 };
      const white = { r: 255, g: 255, b: 255 };
      expect(getContrastRatio(black, white)).toBeCloseTo(21, 0);
    });
  });

  describe('analyzeContrast', () => {
    it('returns correct WCAG results', () => {
      const black = { r: 0, g: 0, b: 0 };
      const white = { r: 255, g: 255, b: 255 };
      const result = analyzeContrast(black, white);
      expect(result.ratio).toBeCloseTo(21, 0);
      expect(result.wcagAA).toBe(true);
      expect(result.wcagAAA).toBe(true);
    });
  });

  describe('createColorEntry', () => {
    it('creates a complete color entry', () => {
      const entry = createColorEntry('test', '#ff0000');
      expect(entry.name).toBe('test');
      expect(entry.hex).toBe('#ff0000');
      expect(entry.rgb).toEqual({ r: 255, g: 0, b: 0 });
      expect(entry.ansi256).toBeDefined();
      expect(entry.ansi16).toBeDefined();
    });
  });

  describe('colorDistance', () => {
    it('calculates Euclidean distance', () => {
      const black = { r: 0, g: 0, b: 0 };
      const white = { r: 255, g: 255, b: 255 };
      expect(colorDistance(black, white)).toBeCloseTo(441.67, 1);
    });
  });

  describe('isDarkColor', () => {
    it('identifies dark colors', () => {
      expect(isDarkColor({ r: 0, g: 0, b: 0 })).toBe(true);
      expect(isDarkColor({ r: 255, g: 255, b: 255 })).toBe(false);
    });
  });

  describe('blendColors', () => {
    it('blends two colors', () => {
      const result = blendColors('#000000', '#ffffff', 0.5);
      expect(result).toBe('#808080');
    });
  });
});
