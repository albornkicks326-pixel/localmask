# LocalMask

**把问题交给 AI，把隐私留在本地。**  
**Share the problem. Keep your secrets local.**

面向 AI 时代的纯本地隐私保护工作台 —— 零后端、零第三方 CDN、零埋点、零构建依赖，直接在浏览器本地完成截图打码、日志与配置文件脱敏，以及 AI 协作中的可逆隐私替换。

> **Live Demo / 在线试用：** https://albornkicks326-pixel.github.io/localmask/

[English](#english) | [中文说明](#中文说明)

---

## 为什么做 LocalMask？（AI 协作完整流程）

当你把报错日志、`.env` 或 JSON 配置发给 AI 排查时，直接用 `[IP]` 或 `****` 替换会丢失两台主机或两个变量的关联；如果用 LocalMask 的 **AI 可逆占位模式**：

```text
原始报错日志 / JSON / .env
        ↓
LocalMask 自动脱敏（相同敏感值映射为同一编号，如 <IP_1> / <SECRET_1>）
        ↓
复制脱敏内容给 AI 排查
        ↓
获取 AI 修复建议（仍带 <IP_1> / <SECRET_1>）
        ↓
LocalMask 本地还原工作区（映射仅存内存，防跨任务串用）
        ↓
获得可直接使用的真实修复内容
```

---

## 中文说明

### 界面预览

![图片打码工作台预览](assets/preview-image.png)

![文本脱敏工作台预览](assets/preview-text.png)

### 核心能力

1. **图片快速打码（100% Canvas 本地处理）**
   - 支持拖拽、选择图片或 `Ctrl+V` 直接粘贴截图，切图时自动提醒未导出的遮罩修改；
   - **可编辑遮罩对象**：支持切换「选择/调整（`V`）」，直接点选、移动、四角拖拽缩放、修改类型与强度或按 `Del` 删除单个遮罩；
   - 提供 **纯黑遮罩（高敏推荐，`3`）**、**马赛克（`1`）**、**高斯模糊（`2`）**、**像素洗牌（`4`）** 四种模式（纯黑模式下自动隐藏无效强度滑块）；
   - 支持 **画布缩放（`-` / `适应` / `+`）**、**按住对比原图**、无损 **撤销（`Ctrl+Z`）/ 重做（`Ctrl+Y`）**；
   - 内置 **JPEG EXIF / GPS 元数据本地检测**，导出全新 PNG 时自动彻底剥离设备与定位元数据。

2. **结构化文本与配置文件脱敏**
   - 全面识别 **JSON、YAML、TOML、`.env`、HTTP 请求头（`Authorization` / `Cookie` / `Set-Cookie`）、URL 查询参数（精准截断，保留 `&page=2` 等普通参数）与数据库连接串** 中的敏感字段；
   - 自动识别 **API Key / Token / JWT / PEM 私钥块**、**手机号**、**邮箱**、**身份证号**、**银行卡号（Luhn 校验）**、**IPv4（自动排除 `v1.2.3.4` 版本号/日期误判）** 与 **IPv6**；
   - **高亮对照模式**：左右双栏 XSS 安全高亮对比、同步滚动、上/下一处命中导航、点击规则标签定位，以及点击高亮片段**单独排除/恢复误判项**；
   - **自定义正则安全校验**：提供逐行语法报错、ReDoS 卡顿保护与每条规则命中次数统计；
   - **AI 可逆占位与跨任务隔离**：自动检测并避让原文已有 `<TAG_N>` 占位符防止冲突；清空或任务切换时严格隔离旧工单回复，支持锁定当前映射及顶部 **一键清除全部数据**。

3. **严格模式、场景预设与分享前隐私检查**
   - 顶栏一键切换 **常规模式**（马赛克 + 掩码）与 **严格模式**（纯黑遮罩 + 完整 `[标签]` 替换）；
   - 提供 **AI 编程求助、日志分享、个人隐私、金融信息、快递与电商、自定义模式** 六大场景预设；
   - 在复制和导出前展示 **分享前隐私检查**（仅报告已核实处理的项目与潜在告警）。

4. **轻量化与离线 PWA**
   - 零外部请求、支持中英文与深浅色主题切换、支持离线 PWA 安装；
   - 离线 OCR 智能打码可行性与扩展架构见 [docs/local-ocr-architecture.md](docs/local-ocr-architecture.md)。

### 快速使用与测试

- **在线试用**：访问 https://albornkicks326-pixel.github.io/localmask/
- **离线打开**：下载仓库后双击 [index.html](index.html) 即可在本地浏览器直接运行。
- **运行自动化测试**：

```bash
node tests/text-redactor.test.js
node tests/exif-inspector.test.js
```

---

## English

**Share the problem. Keep your secrets local.**

**LocalMask** is a **100% offline, zero-backend, zero-dependency** local privacy workbench for redacting screenshots, logs, and config files before sharing with teammates or AI assistants.

### Key Features

- **Interactive Image Redaction**: Drag & drop or paste (`Ctrl+V`) screenshots; draw **Boxes (`B`)** or **Brush (`P`)** strokes, or switch to **Select (`V`)** to move, corner-resize, re-style, or delete (`Del`) individual masks. Includes **Blackout (`3`, recommended for high-sensitivity data)**, **Mosaic (`1`)**, **Blur (`2`)**, and **Scramble (`4`)**, **Zoom**, **Hold to Compare**, lossless **Undo/Redo**, and local **JPEG EXIF/GPS detection** (stripped automatically on PNG export).
- **Structured & Unstructured Text Sanitization**: Redacts secrets across **JSON, YAML, TOML, `.env`, HTTP headers, Cookies, DB connection strings, and URL query parameters** (preserving unrelated parameters), plus **PEM keys, JWTs, Phones, Emails, National IDs, Luhn-checked Bank Cards, IPv4 (version-safe), and IPv6**.
- **Safe Highlight Diff & Reversible AI Mode**: Side-by-side XSS-safe highlight comparison with synchronized scrolling, prev/next hit navigation, click-to-exclude false positives, collision-free deterministic `<TAG_N>` placeholders, cross-task restore isolation, **Standard / Strict** presets, 6 **Scenario Presets**, and a **Pre-Share Privacy Check**.
- **Zero Setup & Offline PWA**: Light/Dark theme, EN/ZH toggle, pure HTML/CSS/JS—works directly via `file://` or on **GitHub Pages**.

### License

[MIT](LICENSE)
