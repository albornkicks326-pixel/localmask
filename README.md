# LocalMask

**100% offline, zero-dependency browser workbench for redacting screenshots & sanitizing sensitive text (with reversible `<TAG_N>` placeholders for AI debugging).**

> **Live Demo / 在线试用：** https://albornkicks326-pixel.github.io/localmask/

[English](#english) | [中文说明](#中文说明)

---

## 中文说明

**LocalMask** 是一个 **100% 纯本地运行、零网络请求、零构建依赖** 的隐私打码与文本脱敏小工具。

无论是截图发群求助、晒账单/快递单，还是把报错日志和 `.env` 配置发给同事或 AI，都可以直接用它快速隐藏敏感信息——所有数据都在你自己的浏览器内完成处理，断网也能安全使用。

### 界面预览

![图片打码工作台预览](assets/preview-image.png)

![文本脱敏工作台预览](assets/preview-text.png)

### 核心特性

- **图片隐私打码（Canvas 本地处理）**
  - 支持拖拽文件、点击上传或 `Ctrl+V` 直接粘贴剪贴板截图
  - 提供 **框选矩形（`B`）** 与 **自由涂抹画笔（`P`）**（带画笔半径实时光标圈）
  - 支持 **马赛克（`1`）/ 高斯模糊（`2`）/ 纯黑遮罩（`3`）/ 像素洗牌（`4`）** 四种模式与强度调节
  - 支持 **画布缩放（适应 / 放大 / 缩小）**、**按住对比原图**、无损 **撤销（`Ctrl+Z`）/ 重做（`Ctrl+Y`）/ 清空遮罩**
  - 内置本地 **JPEG EXIF / GPS 元数据检测**，导出全新 PNG 时自动彻底剥离元数据
  - 内置“加载示例图”按钮，点开即可零门槛试用
- **敏感文本自动脱敏**
  - 自动识别 **API Key / Token / 凭证**：支持 `sk-`、`ghp_`、`AKIA`、`AIza`、JWT、`Bearer`、PEM 私钥块、URL 内嵌密码（`https://user:pass@host`）及带前缀环境变量（如 `OPENAI_API_KEY=`、`DB_PASSWORD=`）
  - 自动识别 **手机号**、**邮箱**、**身份证号**、**银行卡号（含 Luhn 校验）**、**IPv4 地址**
  - 实时展示 **分规则命中统计明细**，支持 **保留前后缀掩码**、**标签替换** 与 **AI 可逆占位（`<TAG_N>`）** 三种风格
  - **AI 协作可逆还原工作区**：相同敏感值映射为同一编号（如 `<IP_1>`），将 AI 回复贴回还原框即可一键本地还原（映射仅存内存）
  - 支持自定义关键词和 `/正则表达式/`（每行一条）、导入本地 `.txt / .log / .env` 文件及导出脱敏 `.txt`
- **极简与隐私**
  - 零第三方 CDN、零埋点、零后端服务器，支持 **离线 PWA 安装**（可安装为桌面独立小应用）
  - 支持 **浅色 / 深色主题** 切换与 **中英文界面** 一键切换

### 快速使用

1. **直接在线试用**：访问 [LocalMask GitHub Pages](https://albornkicks326-pixel.github.io/localmask/)。
2. **完全离线使用**：下载仓库后，直接用浏览器双击打开 [index.html](index.html) 即可使用。

### 运行测试

```bash
node tests/text-redactor.test.js
```

### 目录结构

```text
.
├── .github/workflows/ci.yml  # GitHub Actions 自动单元测试
├── assets/                   # README 预览截图
├── index.html                # 页面入口
├── styles.css                # 浅色/深色主题与界面样式
├── src/
│   ├── text-redactor.js      # 文本敏感信息识别与脱敏引擎
│   ├── image-redactor.js     # Canvas 图像打码与撤销栈
│   └── app.js                # 页面交互、快捷键与中英文文案
├── tests/
│   └── text-redactor.test.js
├── LICENSE
└── README.md
```

---

## English

**LocalMask** is a **100% offline, zero-dependency, zero-network-call** browser tool for redacting sensitive details in screenshots and text snippets.

### Features

- **Image Redaction**: Drag & drop or paste (`Ctrl+V`) screenshots, redact via **Box (`B`)** or **Brush (`P`)** with live brush cursor ring using **Mosaic (`1`)**, **Blur (`2`)**, **Blackout (`3`)**, or **Scramble (`4`)**, **Zoom**, **Hold to Compare** original pixels, lossless **Undo/Redo** (`Ctrl+Z` / `Ctrl+Y`), local **EXIF/GPS metadata check**, and clean **PNG Export**.
- **Text Sanitization**: Automatically detects **API Keys/Secrets**, **Env Vars (`DB_PASSWORD=...`)**, **JWTs**, **PEM Private Keys**, **URL credentials**, **Phone Numbers**, **Emails**, **National IDs**, **Bank Cards (Luhn-checked)**, **IPv4 addresses**, plus custom keywords or `/regex/` patterns with **Reversible `<TAG_N>` Mode + Local Restore**, per-rule breakdown, and `.txt/.log/.env` import/export.
- **Zero Setup & PWA**: Light/Dark theme, EN/ZH toggle, offline PWA installable, pure HTML/CSS/JS—works directly via `file://` or on **GitHub Pages**.

### License

[MIT](LICENSE)
