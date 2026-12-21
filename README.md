# LocalMask

[English](#english) | [中文说明](#中文说明)

---

## 中文说明

**LocalMask** 是一个 **100% 纯本地运行、零网络请求、零构建依赖** 的隐私打码与文本脱敏小工具。

无论是截图发群求助、晒账单/快递单，还是把报错日志和配置发给同事或 AI，都可以直接用它快速隐藏敏感信息——所有数据都在你自己的浏览器内完成处理，断网也能安全使用。

### 核心特性

- **图片隐私打码（Canvas 本地处理）**
  - 支持拖拽文件、点击上传或 `Ctrl+V` 直接粘贴剪贴板截图
  - 提供 **框选矩形** 与 **自由涂抹画笔** 两种工具
  - 支持 **马赛克 / 高斯模糊 / 纯黑遮罩** 三种模式与强度调节
  - 支持无损 **撤销（`Ctrl+Z`）/ 重做（`Ctrl+Y`）/ 清空遮罩**
  - 支持一键复制处理后的图片或导出全新 PNG（不含原图 EXIF 元数据）
  - 内置“加载示例图”按钮，点开即可零门槛试用
- **敏感文本自动脱敏**
  - 自动识别 **API Key / Token**（`sk-`、`ghp_`、`AKIA`、`AIza`、`Bearer`、`password=` 等）、**手机号**、**邮箱**、**身份证号**、**银行卡号（含 Luhn 校验）**、**IPv4 地址**
  - 支持 **保留前后缀掩码**（如 `138****8000`）与 **标签替换**（如 `[PHONE]`）两种风格
  - 支持自定义关键词和 `/正则表达式/`（每行一条）
- **极简与隐私**
  - 零第三方 CDN、零埋点、零后端服务器
  - 支持中英文界面一键切换

### 快速使用

1. **直接本地打开**：下载仓库后，直接用浏览器双击打开 [index.html](index.html) 即可离线使用。
2. **部署到 GitHub Pages**：
   - 将仓库推送到你的 GitHub；
   - 进入仓库 `Settings -> Pages`；
   - Source 选择 `Deploy from a branch`，分支选择 `main`（根目录 `/`），保存后即可获得可公开访问的在线演示链接。

### 运行测试

如果你本机安装了 Node.js，可以运行文本脱敏单元测试：

```bash
node tests/text-redactor.test.js
```

### 目录结构

```text
.
├── index.html             # 页面入口
├── styles.css             # 界面样式
├── src/
│   ├── text-redactor.js   # 文本敏感信息识别与脱敏引擎
│   ├── image-redactor.js  # Canvas 图像打码与撤销栈
│   └── app.js             # 页面交互与中英文文案
├── tests/
│   └── text-redactor.test.js
├── LICENSE
└── README.md
```

---

## English

**LocalMask** is a **100% offline, zero-dependency, zero-network-call** browser tool for redacting sensitive details in screenshots and text snippets.

### Features

- **Image Redaction**: Drag & drop or paste (`Ctrl+V`) screenshots, redact via **Box** or **Brush** using **Mosaic**, **Blur**, or **Blackout**, with lossless **Undo/Redo** (`Ctrl+Z` / `Ctrl+Y`), one-click **Copy Image**, and clean **PNG Export**.
- **Text Sanitization**: Automatically detects **API Keys/Secrets**, **Phone Numbers**, **Emails**, **National IDs**, **Bank Cards (Luhn-checked)**, **IPv4 addresses**, plus custom keywords or `/regex/` patterns.
- **Zero Setup**: Pure HTML/CSS/JS—works directly via `file://` or on **GitHub Pages** without any build step.

### License

[MIT](LICENSE)
