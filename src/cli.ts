#!/usr/bin/env node
/**
 * Terminal Palette CLI
 * Main entry point for the terminal-palette command-line tool
 */

import { Command } from 'commander';
import { listThemes } from './commands/list';
import { previewTheme, previewAllThemes } from './commands/preview';
import { exportTheme, exportAllThemes, getSupportedFormats } from './commands/export';
import { analyzeTheme, compareThemes, findSimilar } from './commands/analyze';
import { randomPreview } from './commands/random';
import { version } from '../package.json';

const program = new Command();

program
  .name('tpalette')
  .description('A CLI tool for managing and previewing terminal color themes')
  .version(version);

// List command
program
  .command('list')
  .description('List all available color themes')
  .option('-d, --dark', 'Show only dark themes')
  .option('-l, --light', 'Show only light themes')
  .option('-s, --search <query>', 'Search themes by name or description')
  .option('-c, --contrast <ratio>', 'Filter by minimum contrast ratio', parseFloat)
  .action((options) => {
    console.log(listThemes({
      dark: options.dark,
      light: options.light,
      search: options.search,
      minContrast: options.contrast,
    }));
  });

// Preview command
program
  .command('preview <theme>')
  .description('Preview a color theme')
  .option('-m, --mode <mode>', 'Preview mode: grid, spectrum, text, rainbow', 'grid')
  .action((theme, options) => {
    console.log(previewTheme(theme, options.mode));
  });

// Preview all command
program
  .command('preview-all')
  .description('Preview all themes (compact)')
  .action(() => {
    console.log(previewAllThemes());
  });

// Export command
program
  .command('export <theme>')
  .description('Export a theme to a specific format')
  .option('-f, --format <format>', 'Export format', 'json')
  .option('-o, --output <path>', 'Output file path')
  .action((theme, options) => {
    console.log(exportTheme(theme, options.format, options.output));
  });

// Export all command
program
  .command('export-all')
  .description('Export all themes to a directory')
  .option('-f, --format <format>', 'Export format', 'json')
  .option('-o, --output <dir>', 'Output directory', './tpalette-export')
  .action((options) => {
    console.log(exportAllThemes(options.format, options.output));
  });

// Formats command
program
  .command('formats')
  .description('Show supported export formats')
  .action(() => {
    console.log(getSupportedFormats());
  });

// Analyze command
program
  .command('analyze <theme>')
  .description('Analyze a theme\'s color properties')
  .action((theme) => {
    console.log(analyzeTheme(theme));
  });

// Compare command
program
  .command('compare <theme1> <theme2>')
  .description('Compare two themes')
  .action((theme1, theme2) => {
    console.log(compareThemes(theme1, theme2));
  });

// Similar command
program
  .command('similar <theme>')
  .description('Find similar themes')
  .option('-t, --threshold <percent>', 'Similarity threshold (0-100)', parseFloat, 60)
  .action((theme, options) => {
    console.log(findSimilar(theme, options.threshold));
  });

// Random command
program
  .command('random')
  .description('Generate random color palettes')
  .option('-n, --count <number>', 'Number of palettes to generate', parseInt, 1)
  .action((options) => {
    console.log(randomPreview(options.count));
  });

// Interactive mode (default when no args)
if (process.argv.length <= 2) {
  console.log(`
  🎨 Terminal Palette v${version}

  A CLI tool for managing and previewing terminal color themes.

  Usage: tpalette <command> [options]

  Commands:
    list              List all available themes
    preview <theme>   Preview a specific theme
    preview-all       Preview all themes
    export <theme>    Export a theme to a file
    export-all        Export all themes
    formats           Show supported export formats
    analyze <theme>   Analyze theme properties
    compare <t1> <t2> Compare two themes
    similar <theme>   Find similar themes
    random            Generate random palettes

  Options:
    -h, --help        Display help
    -V, --version     Display version

  Examples:
    tpalette list --dark
    tpalette preview dracula --mode grid
    tpalette export nord --format alacritty --output ~/.config/alacritty/nord.yml
    tpalette analyze monokai
    tpalette compare dracula nord
    tpalette random --count 3
`);
} else {
  program.parse();
}
