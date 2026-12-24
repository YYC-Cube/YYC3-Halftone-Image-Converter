# YYC3-Halftone-Image-Converter — 半调图像转换器

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Halftone-Image-Converter/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Halftone-Image-Converter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.0.1-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested_with-Vitest_5.0.3-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

半调图像转换器——将任意图片转换为线条（lines）或网点（dots）风格的半调版画效果，基于 React 18 + Vite 8 + Canvas 的本地浏览器端工具（Figma Make 导出工程），由 **YYC³ Team** · YYC³ (YanYuCloudCube™) 开发。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **多种半调类型**：支持线条（lines）与网点等半调样式切换（`HalftoneSettings.type`）
- **全参数控制**：对比度、亮度、角度、频率、分辨率、线宽范围（min/max）、反相、前景色与背景色
- **Canvas 实时预览**：`CanvasPreview` 组件即时渲染转换结果
- **图片上传**：基于 `react-dropzone` 的拖拽/选择上传
- **结果下载**：一键下载转换后的图像
- **内置示例图**：默认加载示例图片快速上手
- **本地优先**：全部处理在浏览器内完成，无服务端上传

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/app/App.tsx<br/>设置状态与下载触发"]
    C --> D["HalftoneControls<br/>参数面板"]
    C --> E["CanvasPreview<br/>Canvas 渲染与导出"]
    E --> F["src/lib<br/>半调算法与工具"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` / `src/main.tsx` | 应用入口，挂载至 `#root` |
| `src/app/App.tsx` | 顶层状态：`HalftoneSettings`、上传文件、下载触发器，组装控制面板与预览 |
| `src/app/components/HalftoneControls.tsx` | 半调参数控制面板（类型、对比度、亮度、角度、频率、分辨率、颜色等） |
| `src/app/components/CanvasPreview.tsx` | Canvas 预览与图像导出 |
| `src/lib` | 通用工具库 |
| `vite.figma.config.ts` | Figma Make 导出的构建配置（含资源别名与站点配置） |

## 安全 / 隐私

- 无账号、付费、追踪或图像上传：所有半调处理经 Canvas 在浏览器内完成
- 用户图片仅本地处理，不在服务端持久化
- 导入内容不执行任意代码，转换输出为纯图像数据
- 安全漏洞请勿公开提交 issue，遵循 [SECURITY.md](SECURITY.md) 私下报告

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-halftone-image-converter/README.md) · [架构说明](./docs/yyc3-halftone-image-converter/yyc3-halftone-image-converter-架构说明.md) · [快速开始与构建测试](./docs/yyc3-halftone-image-converter/yyc3-halftone-image-converter-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-halftone-image-converter/yyc3-halftone-image-converter-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/YYC3-项目规范-设计指导.md](docs/YYC3-项目规范-设计指导.md) | 项目设计规范 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

## English

# YYC3-Halftone-Image-Converter — Halftone Image Converter

> **_YYC³_**（YanYuCloudCube™ · Registered Trademark）
> _Words Initiate Quadrants, Language Serves as Core for Future_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

**English** | [中文](#中文)

A halftone image converter that turns any picture into line/dot halftone artwork, built with React 18 + Vite 8 + Canvas as a fully local browser-side tool (exported from Figma Make). Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **Halftone types**: switch between line (lines) and dot styles (`HalftoneSettings.type`)
- **Full parameter control**: contrast, brightness, angle, frequency, resolution, line width range (min/max), inverted, foreground/background colors
- **Live Canvas preview**: instant rendering via the `CanvasPreview` component
- **Image upload**: drag-and-drop or picker upload via `react-dropzone`
- **Download**: one-click export of the converted image
- **Built-in example image**: loads a sample picture by default
- **Local-first**: all processing happens in the browser, no server uploads

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/app/App.tsx<br/>settings state & download trigger"]
    C --> D["HalftoneControls<br/>parameter panel"]
    C --> E["CanvasPreview<br/>canvas rendering & export"]
    E --> F["src/lib<br/>halftone helpers"]
```

See the Chinese section above for the module responsibility table.

## Security / Privacy

- No accounts, payments, tracking, or image uploads: all halftone processing runs in-browser via Canvas
- User images are processed locally and never persisted server-side
- Imported content never executes arbitrary code; conversion output is plain image data

## Documentation

| Document | Description |
| --- | --- |
| [中文](#中文) | Chinese README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
