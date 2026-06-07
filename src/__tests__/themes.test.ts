/**
 * Theme Tests
 */

import { allThemes, getTheme, getThemeNames, getDarkThemes, getLightThemes } from '../themes';

describe('Themes', () => {
  it('has at least 10 built-in themes', () => {
    expect(allThemes.length).toBeGreaterThanOrEqual(10);
  });

  it('has unique theme names', () => {
    const names = allThemes.map(t => t.name);
    const uniqueNames = [...new Set(names)];
    expect(names.length).toBe(uniqueNames.length);
  });

  it('each theme has all required colors', () => {
    for (const theme of allThemes) {
      expect(theme.colors.background).toBeDefined();
      expect(theme.colors.foreground).toBeDefined();
      expect(theme.colors.black).toBeDefined();
      expect(theme.colors.red).toBeDefined();
      expect(theme.colors.green).toBeDefined();
      expect(theme.colors.yellow).toBeDefined();
      expect(theme.colors.blue).toBeDefined();
      expect(theme.colors.magenta).toBeDefined();
      expect(theme.colors.cyan).toBeDefined();
      expect(theme.colors.white).toBeDefined();
    }
  });

  it('getTheme returns correct theme', () => {
    const dracula = getTheme('Dracula');
    expect(dracula).toBeDefined();
    expect(dracula?.name).toBe('Dracula');
  });

  it('getTheme is case-insensitive', () => {
    const dracula = getTheme('dracula');
    expect(dracula).toBeDefined();
    expect(dracula?.name).toBe('Dracula');
  });

  it('getTheme returns undefined for unknown theme', () => {
    expect(getTheme('nonexistent')).toBeUndefined();
  });

  it('getThemeNames returns all names', () => {
    const names = getThemeNames();
    expect(names.length).toBe(allThemes.length);
    expect(names).toContain('Dracula');
    expect(names).toContain('Nord');
  });

  it('dark and light themes are disjoint', () => {
    const dark = getDarkThemes();
    const light = getLightThemes();
    const darkNames = new Set(dark.map(t => t.name));
    const lightNames = new Set(light.map(t => t.name));
    for (const name of darkNames) {
      expect(lightNames.has(name)).toBe(false);
    }
  });
});
