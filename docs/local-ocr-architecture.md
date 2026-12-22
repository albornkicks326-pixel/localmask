# LocalMask 本地离线 OCR 智能打码可行性与架构设计

## 1. 设计目标与硬性约束

- **100% 本地推理**：所有图像像素与 OCR 识别均在用户浏览器（WebAssembly / WebGPU / Web Worker）内完成，绝不调用第三方云端 OCR 接口、不上传任何图片。
- **核心版保持零体积负担**：不把数十 MB 的模型文件打包进核心版首屏资源；OCR 作为**可选扩展（Opt-in）**提供，用户未主动开启和下载扩展包前，核心版保持零外部下载、秒开可用。
- **候选确认制（Human-in-the-loop）**：OCR 只生成“候选遮罩框”，由用户确认、移动、增删后再导出最终图片，避免漏检误导或误遮关键内容。

## 2. 推荐技术路线对比

| 方案 | 模型体积 | 中英文混排精度 | 浏览器兼容性 | 推荐定位 |
| :--- | :--- | :--- | :--- | :--- |
| **Tesseract.js (WASM + 量化 tessdata)** | `eng` ~4MB / `chi_sim` ~12MB | 中等（适合清晰截屏文字） | 极佳（全现代浏览器） | **轻量首选（v1 扩展）** |
| **ONNX Runtime Web + PP-OCRv4 轻量化模型** | ~10–18MB（检测+识别） | 极高（中文截图/手机号/订单号准确） | 良好（WASM SIMD / WebGPU） | **高精度进阶版** |

## 3. 端到端数据流架构

```text
用户粘贴/上传截图 (ImageBitmap / OffscreenCanvas)
        ↓
[Web Worker] 离屏 OCR 推理（不阻塞主线程 UI）
        ↓  输出：[{ text, bbox: { x, y, w, h }, confidence }]
[复用 LocalMaskText.redactText()] 敏感信息分类器
        ↓  筛选出命中的邮箱、手机号、API Key、身份证、银行卡、IP 等 bbox
[ImageRedactor] 自动生成候选遮罩（默认标记为待确认/可选中框）
        ↓
用户审核（V 选中/拖动/缩放/删除，或切换纯黑遮罩）
        ↓
[ImageRedactor.toPngBlob()] 导出无 EXIF 元数据 PNG
```

## 4. 关键工程细节

1. **零默认网络请求保证**：
   - 模型权重与 WASM 运行时放置在独立扩展包或明确标注的本地模型目录；只有当用户点击“启用离线 OCR 扩展并缓存模型”后，才允许一次性下载并持久化到本地 Cache Storage / IndexedDB，且下载完成后断网永久可用。
2. **复用现有模块**：
   - 直接复用 `src/text-redactor.js` 的敏感信息正则与校验逻辑对 OCR 输出的文本行做分类，并把命中文本对应的单词级边界框（word bounding boxes）精确映射为 `ImageRedactor` 的 `box` 操作对象。
3. **误检与漏检兜底**：
   - 对低置信度识别结果使用虚线候选框提醒；同时在隐私检查面板中明确提示“OCR 为辅助识别，导出前请人工复核”。
