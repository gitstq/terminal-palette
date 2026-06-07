<div align="center">

# 🎨 Terminal Palette

**A powerful CLI tool for managing, previewing, and exporting terminal color themes**

[![npm version](https://img.shields.io/npm/v/terminal-palette.svg)](https://www.npmjs.com/package/terminal-palette)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D16.0.0-green.svg)](https://nodejs.org/)

[English](#english) | [简体中文](#简体中文) | [繁體中文](#繁體中文)

</div>

---

<a name="english"></a>
## 🎉 Introduction

**Terminal Palette** is a comprehensive CLI tool designed for developers who care about their terminal aesthetics. It provides **11 curated color themes**, live terminal previews, advanced color analysis, and seamless export to **12+ terminal emulator formats**.

### Why Terminal Palette?

- 🎯 **Zero Configuration** — Start using immediately with built-in themes
- 🚀 **Live Preview** — See colors directly in your terminal before applying
- 📦 **Multi-Format Export** — One-click export to Alacritty, Kitty, WezTerm, VS Code, and more
- 🔬 **Color Analysis** — WCAG contrast checking, similarity comparison, temperature analysis
- 🎲 **Random Generation** — Generate unique palettes on the fly
- 🌍 **Cross-Platform** — Works on macOS, Linux, and Windows

### Inspiration

Inspired by the lack of unified tools for terminal theme management, Terminal Palette bridges the gap between theme discovery and application, making it effortless to find and apply the perfect color scheme.

---

## ✨ Core Features

| Feature | Description |
|---------|-------------|
| 🎨 **11 Built-in Themes** | Dracula, Nord, One Dark, Monokai, Gruvbox, Solarized, Tokyo Night, Catppuccin, and more |
| 👁️ **4 Preview Modes** | Grid, Spectrum, Text (code snippet), and Rainbow |
| 📤 **12 Export Formats** | Alacritty, Kitty, WezTerm, Windows Terminal, VS Code, XResources, CSS, SCSS, JSON, YAML, TOML |
| 🔬 **Color Analysis** | Contrast ratios, WCAG compliance, saturation & brightness metrics |
| ⚖️ **Theme Comparison** | Side-by-side comparison with similarity scoring |
| 🔍 **Similarity Search** | Find themes that match your preferences |
| 🎲 **Random Generation** | Create unique palettes with harmonious color schemes |
| 🔍 **Smart Filtering** | Filter by dark/light, contrast ratio, or search terms |

---

## 🚀 Quick Start

### Requirements

- **Node.js** >= 16.0.0
- **npm** or **yarn**

### Installation

```bash
# Install globally
npm install -g terminal-palette

# Or use with npx (no installation)
npx terminal-palette list
```

### Basic Commands

```bash
# List all themes
tpalette list

# Preview a theme
tpalette preview dracula
tpalette preview nord --mode text

# Export to Alacritty
tpalette export dracula --format alacritty --output ~/.config/alacritty/dracula.yml

# Analyze color properties
tpalette analyze monokai

# Compare two themes
tpalette compare dracula nord

# Find similar themes
tpalette similar tokyo-night --threshold 70

# Generate random palettes
tpalette random --count 3
```

---

## 📖 Detailed Usage Guide

### Listing Themes

```bash
# List all themes
tpalette list

# Filter dark themes only
tpalette list --dark

# Search themes
tpalette list --search "dark"

# Filter by minimum contrast ratio
tpalette list --contrast 4.5
```

### Preview Modes

```bash
# Grid view (default) - shows color blocks
tpalette preview dracula --mode grid

# Spectrum view - shows color transitions
tpalette preview dracula --mode spectrum

# Text view - simulates code highlighting
tpalette preview dracula --mode text

# Rainbow view - artistic color display
tpalette preview dracula --mode rainbow
```

### Export Formats

```bash
# Terminal emulators
tpalette export dracula --format alacritty
tpalette export dracula --format kitty
tpalette export dracula --format wezterm
tpalette export dracula --format windows-terminal
tpalette export dracula --format xresources

# Editors
tpalette export dracula --format vscode

# Web/CSS
tpalette export dracula --format css
tpalette export dracula --format scss

# Data formats
tpalette export dracula --format json
tpalette export dracula --format yaml
tpalette export dracula --format toml

# Export all themes to a directory
tpalette export-all --format alacritty --output ./themes
```

### Analysis Commands

```bash
# Full color analysis
tpalette analyze dracula

# Compare two themes
tpalette compare dracula nord

# Find similar themes (0-100%)
tpalette similar dracula --threshold 60
```

---

## 💡 Design Philosophy & Roadmap

### Design Principles

1. **Simplicity First** — Intuitive commands with sensible defaults
2. **Developer-Centric** — Built by developers, for developers
3. **Standards Compliant** — Follows WCAG guidelines for accessibility
4. **Extensible** — Easy to add new themes and export formats

### Technology Choices

- **TypeScript** — Type safety and modern JavaScript features
- **Commander.js** — Robust CLI framework
- **Jest** — Comprehensive test coverage
- **Chalk** — Cross-platform terminal styling

### Roadmap

- [ ] Custom theme creation wizard
- [ ] Import from image (extract dominant colors)
- [ ] Web UI for visual theme editing
- [ ] Community theme repository
- [ ] Shell completion scripts (bash, zsh, fish)
- [ ] Theme synchronization across devices

---

## 📦 Building & Deployment

### Local Development

```bash
# Clone the repository
git clone https://github.com/gitstq/terminal-palette.git
cd terminal-palette

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Run locally
npm start -- list
```

### Publishing to npm

```bash
# Build and test
npm run build
npm test

# Publish
npm publish
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork** the repository
2. Create a **feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'feat: add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. Open a **Pull Request**

### Commit Convention

- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation update
- `refactor:` — Code refactoring
- `test:` — Test additions/changes
- `chore:` — Build/tooling changes

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<a name="简体中文"></a>
## 简体中文

### 🎉 项目介绍

**Terminal Palette** 是一款专为追求终端美学的开发者打造的强大 CLI 工具。它提供 **11 款精选配色主题**、实时终端预览、高级色彩分析，并支持 **12+ 种终端模拟器格式**的无缝导出。

### ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🎨 **11 款内置主题** | Dracula、Nord、One Dark、Monokai、Gruvbox、Solarized、Tokyo Night、Catppuccin 等 |
| 👁️ **4 种预览模式** | 网格、光谱、文本（代码片段）、彩虹 |
| 📤 **12 种导出格式** | Alacritty、Kitty、WezTerm、Windows Terminal、VS Code、XResources、CSS、SCSS、JSON、YAML、TOML |
| 🔬 **色彩分析** | 对比度比率、WCAG 合规性、饱和度与亮度指标 |
| ⚖️ **主题对比** | 并排对比并计算相似度评分 |
| 🔍 **相似度搜索** | 找到符合您偏好的主题 |
| 🎲 **随机生成** | 创建具有和谐配色方案的独特调色板 |
| 🔍 **智能筛选** | 按深色/浅色、对比度比率或关键词筛选 |

### 🚀 快速开始

```bash
# 全局安装
npm install -g terminal-palette

# 列出所有主题
tpalette list

# 预览主题
tpalette preview dracula

# 导出到 Alacritty
tpalette export dracula --format alacritty --output ~/.config/alacritty/dracula.yml

# 分析色彩属性
tpalette analyze monokai
```

### 📦 打包与部署

```bash
# 本地构建
npm run build

# 运行测试
npm test

# 发布到 npm
npm publish
```

---

<a name="繁體中文"></a>
## 繁體中文

### 🎉 專案介紹

**Terminal Palette** 是一款專為追求終端美學的開發者打造的強大 CLI 工具。它提供 **11 款精選配色主題**、即時終端預覽、進階色彩分析，並支援 **12+ 種終端模擬器格式**的無縫匯出。

### ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🎨 **11 款內建主題** | Dracula、Nord、One Dark、Monokai、Gruvbox、Solarized、Tokyo Night、Catppuccin 等 |
| 👁️ **4 種預覽模式** | 網格、光譜、文字（程式碼片段）、彩虹 |
| 📤 **12 種匯出格式** | Alacritty、Kitty、WezTerm、Windows Terminal、VS Code、XResources、CSS、SCSS、JSON、YAML、TOML |
| 🔬 **色彩分析** | 對比度比率、WCAG 合規性、飽和度與亮度指標 |
| ⚖️ **主題比較** | 並排比較並計算相似度評分 |
| 🔍 **相似度搜尋** | 找到符合您偏好的主題 |
| 🎲 **隨機生成** | 建立具有和諧配色方案的獨特調色盤 |
| 🔍 **智慧篩選** | 按深色/淺色、對比度比率或關鍵詞篩選 |

### 🚀 快速開始

```bash
# 全域安裝
npm install -g terminal-palette

# 列出所有主題
tpalette list

# 預覽主題
tpalette preview dracula

# 匯出到 Alacritty
tpalette export dracula --format alacritty --output ~/.config/alacritty/dracula.yml

# 分析色彩屬性
tpalette analyze monokai
```

### 📦 打包與部署

```bash
# 本地建置
npm run build

# 執行測試
npm test

# 發佈到 npm
npm publish
```

---

<div align="center">

**Made with ❤️ for terminal enthusiasts**

[⭐ Star us on GitHub](https://github.com/gitstq/terminal-palette) · [🐛 Report Issues](https://github.com/gitstq/terminal-palette/issues) · [🤝 Contribute](https://github.com/gitstq/terminal-palette/pulls)

</div>
