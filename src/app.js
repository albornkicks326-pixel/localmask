(function () {
  'use strict';

  var I18N = {
    zh: {
      subtitle: '纯本地隐私打码与敏感文本脱敏工作台',
      tabImage: '图片打码',
      tabText: '文本脱敏',
      offlineBadge: '100% 本地处理 · 零网络请求',
      uploadBtn: '选择图片',
      sampleImgBtn: '加载示例图',
      shapeBox: '框选矩形',
      shapeBrush: '涂抹画笔',
      modeMosaic: '马赛克',
      modeBlur: '高斯模糊',
      modeBlack: '纯黑遮罩',
      modeScramble: '像素洗牌',
      zoomFit: '适应',
      strengthLabel: '强度',
      themeDark: '深色',
      themeLight: '浅色',
      compareBtn: '按住对比原图',
      undoBtn: '撤销',
      redoBtn: '重做',
      clearBtn: '清空遮罩',
      copyImgBtn: '复制图片',
      downloadBtn: '下载 PNG',
      emptyTitle: '拖入截图，或直接 Ctrl+V 粘贴图片',
      emptyDesc: '所有图像处理仅在当前浏览器 Canvas 内完成，断网也能安全使用，不上传任何像素数据。',
      imageHint: '快捷键：B 框选 / P 画笔 · 1 马赛克 / 2 模糊 / 3 黑条 / 4 洗牌 · Ctrl+Z 撤销',
      exifDetected: '检测到元数据（{tags}），导出 PNG 将自动彻底剥离',
      exifClean: '导出 PNG 不含 EXIF / GPS 元数据',
      ruleApiKey: 'API Key / 密钥',
      rulePhone: '手机号',
      ruleEmail: '邮箱',
      ruleIdCard: '身份证号',
      ruleBankCard: '银行卡号',
      ruleIpv4: 'IPv4 地址',
      ruleCustom: '自定义规则',
      styleMask: '保留前后缀掩码',
      styleRedacted: '替换为 [标签]',
      styleReversible: 'AI 可逆占位',
      customLabel: '自定义关键词 / 正则（每行一条）：',
      rawTitle: '原始文本 / 日志 / 配置',
      outputTitle: '脱敏结果（可直接复制分享）',
      restoreTitle: 'AI 回复本地还原工作区（映射仅存于当前内存，刷新即销毁）',
      restoreInputTitle: '粘贴含 <TAG_N> 占位符的文本 / AI 回复',
      restoreOutputTitle: '本地还原结果',
      copyRestoredBtn: '复制还原结果',
      restoreCountSuffix: ' 处已还原',
      importTextBtn: '导入文件',
      downloadTextBtn: '导出 TXT',
      sampleTextBtn: '填入示例',
      clearTextBtn: '清空',
      copyTextBtn: '复制结果',
      copiedToast: '已复制到剪贴板',
      copyFailToast: '当前环境不支持直接写剪贴板，请使用下载或手动复制',
      downloadedToast: '已导出无元数据 PNG 图片',
      textDownloadedToast: '已导出脱敏文本',
      fileLoadedToast: '已载入本地文本文件',
      sampleLoadedToast: '已加载示例，可直接测试打码',
      countSuffix: ' 处脱敏'
    },
    en: {
      subtitle: '100% Local Privacy Redaction for Screenshots & Text',
      tabImage: 'Image Redact',
      tabText: 'Text Sanitize',
      offlineBadge: '100% Offline · Zero Network Calls',
      uploadBtn: 'Open Image',
      sampleImgBtn: 'Load Sample',
      shapeBox: 'Box Select',
      shapeBrush: 'Brush',
      modeMosaic: 'Mosaic',
      modeBlur: 'Blur',
      modeBlack: 'Blackout',
      modeScramble: 'Scramble',
      zoomFit: 'Fit',
      strengthLabel: 'Size',
      themeDark: 'Dark',
      themeLight: 'Light',
      compareBtn: 'Hold to Compare',
      undoBtn: 'Undo',
      redoBtn: 'Redo',
      clearBtn: 'Reset',
      copyImgBtn: 'Copy Image',
      downloadBtn: 'Download PNG',
      emptyTitle: 'Drop an image here, or press Ctrl+V to paste',
      emptyDesc: 'All pixels stay in your browser Canvas. Works offline with zero uploads.',
      imageHint: 'Shortcuts: B Box / P Brush · 1 Mosaic / 2 Blur / 3 Blackout / 4 Scramble · Ctrl+Z Undo',
      exifDetected: 'Metadata found ({tags}) — stripped automatically on PNG export',
      exifClean: 'PNG export strips all EXIF/GPS metadata',
      ruleApiKey: 'API Keys / Secrets',
      rulePhone: 'Phone',
      ruleEmail: 'Email',
      ruleIdCard: 'National ID',
      ruleBankCard: 'Bank Card',
      ruleIpv4: 'IPv4',
      ruleCustom: 'Custom',
      styleMask: 'Partial Mask',
      styleRedacted: 'Tag [REDACTED]',
      styleReversible: 'Reversible <TAG_N>',
      customLabel: 'Custom keywords or /regex/ (one per line):',
      rawTitle: 'Raw Text / Logs / Config',
      outputTitle: 'Sanitized Output',
      restoreTitle: 'Local Restore Workspace (Mapping lives in memory only, cleared on refresh)',
      restoreInputTitle: 'Paste AI reply or text containing <TAG_N> tokens',
      restoreOutputTitle: 'Restored Output',
      copyRestoredBtn: 'Copy Restored',
      restoreCountSuffix: ' restored',
      importTextBtn: 'Import File',
      downloadTextBtn: 'Export TXT',
      sampleTextBtn: 'Insert Sample',
      clearTextBtn: 'Clear',
      copyTextBtn: 'Copy Output',
      copiedToast: 'Copied to clipboard',
      copyFailToast: 'Clipboard blocked here, please download or copy manually',
      downloadedToast: 'Exported clean PNG',
      textDownloadedToast: 'Exported sanitized text',
      fileLoadedToast: 'Loaded local text file',
      sampleLoadedToast: 'Sample loaded, try drawing on it',
      countSuffix: ' redacted'
    }
  };

  var SAMPLE_TEXT = [
    '# 线上排查日志与 .env 配置片段（示例数据，均为虚构）',
    '2026-12-21T10:12:04Z INFO user_login email=alex.chen@example.com phone=13800138000 ip=192.168.10.42',
    '2026-12-21T10:12:05Z DEBUG auth header="Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo"',
    'OPENAI_API_KEY=sk-proj-9f8e7d6c5b4a3210fedcba987654',
    'GITHUB_TOKEN=ghp_1234567890abcdefghijklmnopqr',
    'DB_PASSWORD=superSecretPass99',
    'POSTGRES_URL=https://admin:myPass123@db.internal.example.com/app',
    '身份证号: 11010119920518431X  银行卡: 6222 0202 0011 2230',
    '内部订单: ORD-20261221-8841'
  ].join('\n');

  var lang = 'zh';
  var activeTab = 'image';
  var drawShape = 'box';
  var drawMode = 'mosaic';
  var textStyle = 'mask';
  var toastTimer = null;

  var canvas = document.getElementById('redact-canvas');
  var stage = document.getElementById('canvas-stage');
  var emptyState = document.getElementById('empty-state');
  var fileInput = document.getElementById('file-input');
  var strengthRange = document.getElementById('strength-range');
  var strengthVal = document.getElementById('strength-val');
  var imageDims = document.getElementById('image-dims');
  var exifBadge = document.getElementById('exif-badge');

  var btnZoomOut = document.getElementById('btn-zoom-out');
  var btnZoomFit = document.getElementById('btn-zoom-fit');
  var btnZoomIn = document.getElementById('btn-zoom-in');
  var btnCompare = document.getElementById('btn-compare');
  var btnUndo = document.getElementById('btn-undo');
  var btnRedo = document.getElementById('btn-redo');
  var btnClearImg = document.getElementById('btn-clear-img');
  var btnCopyImg = document.getElementById('btn-copy-img');
  var btnDownloadImg = document.getElementById('btn-download-img');
  var themeToggle = document.getElementById('theme-toggle');

  var textInput = document.getElementById('text-input');
  var textOutput = document.getElementById('text-output');
  var customTerms = document.getElementById('custom-terms');
  var redactCount = document.getElementById('redact-count');
  var ruleBreakdown = document.getElementById('rule-breakdown');
  var textFileInput = document.getElementById('text-file-input');
  var restorePanel = document.getElementById('restore-panel');
  var mappingList = document.getElementById('mapping-list');
  var restoreInput = document.getElementById('restore-input');
  var restoreOutput = document.getElementById('restore-output');
  var restoreCount = document.getElementById('restore-count');
  var btnCopyRestored = document.getElementById('btn-copy-restored');
  var currentMapping = [];
  var zoomLevel = 'fit';
  var lastImageState = null;
  var theme = localStorage.getItem('localmask-theme') === 'dark' ? 'dark' : 'light';

  var redactor = new window.LocalMaskImage(canvas);

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || key;
  }

  function showToast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? t('themeLight') : t('themeDark');
  }

  function applyZoom() {
    if (!redactor.hasImage || zoomLevel === 'fit') {
      canvas.style.maxWidth = '';
      canvas.style.maxHeight = '';
      canvas.style.width = '';
      canvas.style.height = '';
      btnZoomFit.textContent = t('zoomFit');
      return;
    }
    canvas.style.maxWidth = 'none';
    canvas.style.maxHeight = 'none';
    canvas.style.width = Math.round(canvas.width * zoomLevel) + 'px';
    canvas.style.height = Math.round(canvas.height * zoomLevel) + 'px';
    btnZoomFit.textContent = Math.round(zoomLevel * 100) + '%';
  }

  function updateExifBadge(state) {
    if (!state || !state.hasImage) {
      exifBadge.hidden = true;
      return;
    }
    exifBadge.hidden = false;
    var meta = state.metadata;
    if (meta && meta.hasMetadata) {
      var tags = (meta.tagsFound && meta.tagsFound.length) ? meta.tagsFound.join(' / ') : 'EXIF';
      exifBadge.textContent = t('exifDetected').replace('{tags}', tags);
      exifBadge.classList.add('has-warning');
    } else {
      exifBadge.textContent = t('exifClean');
      exifBadge.classList.remove('has-warning');
    }
  }

  function applyI18n() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = t(key);
    }
    applyTheme();
    applyZoom();
    updateExifBadge(lastImageState);
    runTextSanitize();
  }

  // Tab switching
  var tabButtons = document.querySelectorAll('[data-tab]');
  for (var i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener('click', function () {
      activeTab = this.getAttribute('data-tab');
      for (var j = 0; j < tabButtons.length; j++) {
        var isCur = tabButtons[j].getAttribute('data-tab') === activeTab;
        tabButtons[j].classList.toggle('is-active', isCur);
        tabButtons[j].setAttribute('aria-selected', String(isCur));
      }
      document.getElementById('panel-image').classList.toggle('is-active', activeTab === 'image');
      document.getElementById('panel-text').classList.toggle('is-active', activeTab === 'text');
    });
  }

  document.getElementById('lang-toggle').addEventListener('click', function () {
    lang = lang === 'zh' ? 'en' : 'zh';
    applyI18n();
  });

  themeToggle.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('localmask-theme', theme);
    applyTheme();
  });

  // Image controls
  redactor.onStateChange = function (state) {
    lastImageState = state;
    emptyState.style.display = state.hasImage ? 'none' : 'block';
    canvas.classList.toggle('is-visible', state.hasImage);
    btnZoomOut.disabled = !state.hasImage;
    btnZoomFit.disabled = !state.hasImage;
    btnZoomIn.disabled = !state.hasImage;
    btnCompare.disabled = !state.canUndo;
    btnUndo.disabled = !state.canUndo;
    btnRedo.disabled = !state.canRedo;
    btnClearImg.disabled = !state.canUndo;
    btnCopyImg.disabled = !state.hasImage;
    btnDownloadImg.disabled = !state.hasImage;
    imageDims.textContent = state.hasImage ? state.width + ' × ' + state.height + ' px · ' + state.opCount + ' ops' : '';
    applyZoom();
    updateExifBadge(state);
  };

  btnZoomOut.addEventListener('click', function () {
    var base = zoomLevel === 'fit' ? 1 : zoomLevel;
    zoomLevel = Math.max(0.25, Number((base - 0.25).toFixed(2)));
    applyZoom();
  });
  btnZoomIn.addEventListener('click', function () {
    var base = zoomLevel === 'fit' ? 1 : zoomLevel;
    zoomLevel = Math.min(2.5, Number((base + 0.25).toFixed(2)));
    applyZoom();
  });
  btnZoomFit.addEventListener('click', function () {
    zoomLevel = zoomLevel === 'fit' ? 1 : 'fit';
    applyZoom();
  });

  function openFilePicker() {
    fileInput.value = '';
    fileInput.click();
  }

  document.getElementById('btn-upload').addEventListener('click', openFilePicker);
  document.getElementById('btn-empty-upload').addEventListener('click', openFilePicker);

  function loadDemoImage() {
    redactor.loadSampleImage();
    showToast(t('sampleLoadedToast'));
  }
  document.getElementById('btn-sample-img').addEventListener('click', loadDemoImage);
  document.getElementById('btn-empty-sample').addEventListener('click', loadDemoImage);

  fileInput.addEventListener('change', function () {
    if (this.files && this.files[0]) {
      redactor.loadFile(this.files[0]).catch(function () {});
    }
  });

  // Shape / Mode / Strength
  var shapeBtns = document.querySelectorAll('[data-shape]');
  var modeBtns = document.querySelectorAll('[data-mode]');
  function selectShape(shape) {
    drawShape = shape;
    for (var k = 0; k < shapeBtns.length; k++) {
      shapeBtns[k].classList.toggle('is-selected', shapeBtns[k].getAttribute('data-shape') === shape);
    }
  }

  function selectMode(mode) {
    drawMode = mode;
    for (var k = 0; k < modeBtns.length; k++) {
      modeBtns[k].classList.toggle('is-selected', modeBtns[k].getAttribute('data-mode') === mode);
    }
  }

  for (var s = 0; s < shapeBtns.length; s++) {
    shapeBtns[s].addEventListener('click', function () {
      selectShape(this.getAttribute('data-shape'));
    });
  }

  for (var m = 0; m < modeBtns.length; m++) {
    modeBtns[m].addEventListener('click', function () {
      selectMode(this.getAttribute('data-mode'));
    });
  }

  strengthRange.addEventListener('input', function () {
    strengthVal.textContent = this.value;
  });

  btnCompare.addEventListener('pointerdown', function () {
    redactor.setShowingOriginal(true);
  });
  function stopCompare() {
    if (redactor.showingOriginal) redactor.setShowingOriginal(false);
  }
  btnCompare.addEventListener('pointerup', stopCompare);
  btnCompare.addEventListener('pointerleave', stopCompare);
  btnCompare.addEventListener('pointercancel', stopCompare);

  btnUndo.addEventListener('click', function () { redactor.undo(); });
  btnRedo.addEventListener('click', function () { redactor.redo(); });
  btnClearImg.addEventListener('click', function () { redactor.clearOperations(); });

  btnDownloadImg.addEventListener('click', function () {
    redactor.toPngBlob().then(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'localmask-' + Date.now() + '.png';
      a.click();
      URL.revokeObjectURL(url);
      showToast(t('downloadedToast'));
    }).catch(function () {});
  });

  btnCopyImg.addEventListener('click', function () {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast(t('copyFailToast'));
      return;
    }
    redactor.toPngBlob().then(function (blob) {
      return navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    }).then(function () {
      showToast(t('copiedToast'));
    }).catch(function () {
      showToast(t('copyFailToast'));
    });
  });

  // Drag & Drop + Paste
  stage.addEventListener('dragover', function (e) {
    e.preventDefault();
    stage.classList.add('is-dragover');
  });
  stage.addEventListener('dragleave', function () {
    stage.classList.remove('is-dragover');
  });
  stage.addEventListener('drop', function (e) {
    e.preventDefault();
    stage.classList.remove('is-dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      redactor.loadFile(e.dataTransfer.files[0]).catch(function () {});
    }
  });

  document.addEventListener('paste', function (e) {
    if (activeTab !== 'image') return;
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var idx = 0; idx < items.length; idx++) {
      if (items[idx].type.indexOf('image/') === 0) {
        var file = items[idx].getAsFile();
        if (file) redactor.loadFile(file).catch(function () {});
        break;
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (activeTab !== 'image') return;
    var tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    var key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && key === 'z') {
      if (e.shiftKey) {
        e.preventDefault();
        redactor.redo();
      } else {
        e.preventDefault();
        redactor.undo();
      }
    } else if ((e.ctrlKey || e.metaKey) && key === 'y') {
      e.preventDefault();
      redactor.redo();
    } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (key === 'b') selectShape('box');
      else if (key === 'p') selectShape('brush');
      else if (key === '1') selectMode('mosaic');
      else if (key === '2') selectMode('blur');
      else if (key === '3') selectMode('black');
      else if (key === '4') selectMode('scramble');
    }
  });

  // Pointer drawing on Canvas with requestAnimationFrame throttling
  var drawing = false;
  var currentOp = null;
  var rafPending = false;
  var pendingHover = null;

  function scheduleRender() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      redactor.render(currentOp, pendingHover);
    });
  }

  function toCanvasPoint(e) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    return {
      x: Math.max(0, Math.min(canvas.width, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(canvas.height, (e.clientY - rect.top) * scaleY))
    };
  }

  function getBrushRadius() {
    return Math.max(12, Math.round(Number(strengthRange.value) * 1.4));
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (!redactor.hasImage || e.button !== 0) return;
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    var pt = toCanvasPoint(e);
    var strength = Number(strengthRange.value);

    if (drawShape === 'box') {
      currentOp = {
        shape: 'box',
        mode: drawMode,
        strength: strength,
        x: pt.x,
        y: pt.y,
        w: 0,
        h: 0
      };
      pendingHover = null;
    } else {
      var radius = getBrushRadius();
      currentOp = {
        shape: 'brush',
        mode: drawMode,
        strength: strength,
        radius: radius,
        points: [pt]
      };
      pendingHover = { x: pt.x, y: pt.y, radius: radius };
    }
    scheduleRender();
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!redactor.hasImage) return;
    var pt = toCanvasPoint(e);
    if (drawShape === 'brush') {
      pendingHover = { x: pt.x, y: pt.y, radius: getBrushRadius() };
    } else {
      pendingHover = null;
    }

    if (drawing && currentOp) {
      if (currentOp.shape === 'box') {
        currentOp.w = pt.x - currentOp.x;
        currentOp.h = pt.y - currentOp.y;
      } else {
        currentOp.points.push(pt);
      }
    }
    if (drawing || drawShape === 'brush') {
      scheduleRender();
    }
  });

  canvas.addEventListener('pointerleave', function () {
    if (!drawing && pendingHover) {
      pendingHover = null;
      scheduleRender();
    }
  });

  function finishStroke() {
    if (!drawing || !currentOp) return;
    drawing = false;

    if (currentOp.shape === 'box') {
      var nx = Math.min(currentOp.x, currentOp.x + currentOp.w);
      var ny = Math.min(currentOp.y, currentOp.y + currentOp.h);
      var nw = Math.abs(currentOp.w);
      var nh = Math.abs(currentOp.h);
      if (nw >= 4 && nh >= 4) {
        redactor.addOperation({
          shape: 'box',
          mode: currentOp.mode,
          strength: currentOp.strength,
          x: nx,
          y: ny,
          w: nw,
          h: nh
        });
      } else {
        redactor.render(null, pendingHover);
      }
    } else if (currentOp.points.length >= 1) {
      redactor.addOperation(currentOp);
    }
    currentOp = null;
  }

  canvas.addEventListener('pointerup', finishStroke);
  canvas.addEventListener('pointercancel', finishStroke);

  // Text Sanitizer
  var RULE_LABEL_KEYS = {
    apiKey: 'ruleApiKey',
    phone: 'rulePhone',
    email: 'ruleEmail',
    idCard: 'ruleIdCard',
    bankCard: 'ruleBankCard',
    ipv4: 'ruleIpv4',
    custom: 'ruleCustom'
  };

  function getEnabledRules() {
    var rules = {};
    var checks = document.querySelectorAll('[data-rule]');
    for (var i = 0; i < checks.length; i++) {
      rules[checks[i].getAttribute('data-rule')] = checks[i].checked;
    }
    return rules;
  }

  function renderRuleBreakdown(countsByRule) {
    ruleBreakdown.innerHTML = '';
    var keys = Object.keys(RULE_LABEL_KEYS);
    var hasAny = false;
    for (var i = 0; i < keys.length; i++) {
      var id = keys[i];
      var count = countsByRule[id] || 0;
      if (count > 0) {
        hasAny = true;
        var pill = document.createElement('span');
        pill.className = 'breakdown-pill';
        pill.textContent = t(RULE_LABEL_KEYS[id]) + ' ×' + count;
        ruleBreakdown.appendChild(pill);
      }
    }
    ruleBreakdown.classList.toggle('is-visible', hasAny);
  }

  function renderMappingPanel(mapping) {
    currentMapping = mapping || [];
    var shouldShow = textStyle === 'reversible' && currentMapping.length > 0;
    restorePanel.hidden = !shouldShow;
    if (!shouldShow) {
      mappingList.innerHTML = '';
      restoreCount.textContent = '0' + t('restoreCountSuffix');
      return;
    }
    mappingList.innerHTML = '';
    for (var i = 0; i < currentMapping.length; i++) {
      var pill = document.createElement('span');
      pill.className = 'mapping-pill';
      pill.textContent = currentMapping[i].placeholder + ' → ' + currentMapping[i].original;
      mappingList.appendChild(pill);
    }
    runRestore();
  }

  function runRestore() {
    if (!restoreInput.value || currentMapping.length === 0) {
      restoreOutput.value = '';
      restoreCount.textContent = '0' + t('restoreCountSuffix');
      return;
    }
    var restored = window.LocalMaskText.restoreText(restoreInput.value, currentMapping);
    restoreOutput.value = restored.output;
    restoreCount.textContent = restored.restoredCount + t('restoreCountSuffix');
  }

  function runTextSanitize() {
    var res = window.LocalMaskText.redactText(textInput.value, {
      enabledRules: getEnabledRules(),
      style: textStyle,
      customTerms: customTerms.value
    });
    textOutput.value = res.output;
    redactCount.textContent = res.totalCount + t('countSuffix');
    renderRuleBreakdown(res.countsByRule);
    renderMappingPanel(res.mapping);
  }

  var ruleChecks = document.querySelectorAll('[data-rule]');
  for (var r = 0; r < ruleChecks.length; r++) {
    ruleChecks[r].addEventListener('change', runTextSanitize);
  }

  var styleBtns = document.querySelectorAll('[data-style]');
  for (var sb = 0; sb < styleBtns.length; sb++) {
    styleBtns[sb].addEventListener('click', function () {
      textStyle = this.getAttribute('data-style');
      for (var k = 0; k < styleBtns.length; k++) {
        styleBtns[k].classList.toggle('is-selected', styleBtns[k] === this);
      }
      runTextSanitize();
    });
  }

  textInput.addEventListener('input', runTextSanitize);
  customTerms.addEventListener('input', runTextSanitize);
  restoreInput.addEventListener('input', runRestore);

  btnCopyRestored.addEventListener('click', function () {
    if (!restoreOutput.value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(restoreOutput.value).then(function () {
        showToast(t('copiedToast'));
      }).catch(function () {
        restoreOutput.select();
        showToast(t('copyFailToast'));
      });
    } else {
      restoreOutput.select();
      document.execCommand('copy');
      showToast(t('copiedToast'));
    }
  });

  document.getElementById('btn-import-text').addEventListener('click', function () {
    textFileInput.value = '';
    textFileInput.click();
  });

  textFileInput.addEventListener('change', function () {
    var file = this.files && this.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      textInput.value = String(reader.result || '');
      runTextSanitize();
      showToast(t('fileLoadedToast'));
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-download-text').addEventListener('click', function () {
    if (!textOutput.value) return;
    var blob = new Blob([textOutput.value], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'localmask-sanitized-' + Date.now() + '.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('textDownloadedToast'));
  });

  document.getElementById('btn-sample-text').addEventListener('click', function () {
    textInput.value = SAMPLE_TEXT;
    runTextSanitize();
  });

  document.getElementById('btn-clear-text').addEventListener('click', function () {
    textInput.value = '';
    runTextSanitize();
  });

  document.getElementById('btn-copy-text').addEventListener('click', function () {
    if (!textOutput.value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textOutput.value).then(function () {
        showToast(t('copiedToast'));
      }).catch(function () {
        textOutput.select();
        showToast(t('copyFailToast'));
      });
    } else {
      textOutput.select();
      document.execCommand('copy');
      showToast(t('copiedToast'));
    }
  });

  applyI18n();

  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
})();
