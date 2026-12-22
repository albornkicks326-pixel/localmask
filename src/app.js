(function () {
  'use strict';

  var I18N = {
    zh: {
      subtitle: '把问题交给 AI，把隐私留在本地 · 本地隐私工作台',
      tabImage: '图片打码',
      tabText: '文本脱敏',
      offlineBadge: '100% 本地处理 · 零网络请求',
      levelStandard: '常规模式',
      levelStrict: '严格模式',
      purgeAllBtn: '清除全部数据',
      onboardingText: '快速上手：1. 拖入截图或粘贴日志 → 2. 画布点选调整遮罩 / 文本高亮复核 → 3. 分享前查看隐私检查，或用 AI 可逆占位本地还原',
      uploadBtn: '选择图片',
      sampleImgBtn: '加载示例图',
      shapeSelect: '选择/调整',
      shapeBox: '框选矩形',
      shapeBrush: '涂抹画笔',
      modeMosaic: '马赛克',
      modeBlur: '高斯模糊',
      modeBlack: '纯黑遮罩(推荐)',
      modeScramble: '像素洗牌',
      zoomFit: '适应',
      strengthNextLabel: '下一笔强度',
      strengthSelectedLabel: '选中遮罩强度',
      themeDark: '深色',
      themeLight: '浅色',
      compareBtn: '按住对比原图',
      deleteSelectedBtn: '删除选中',
      undoBtn: '撤销',
      redoBtn: '重做',
      clearBtn: '清空遮罩',
      copyImgBtn: '复制图片',
      downloadBtn: '下载 PNG',
      imageRiskTip: '高敏信息建议使用「纯黑遮罩」；马赛克、高斯模糊与像素洗牌仍可能保留部分视觉轮廓。',
      imageBlackTip: '✓ 当前为不可逆「纯黑遮罩」，最适合高敏感截图。',
      emptyTitle: '拖入截图，或直接 Ctrl+V 粘贴图片',
      emptyDesc: '所有图像处理仅在当前浏览器 Canvas 内完成，断网也能安全使用，不上传任何像素数据。',
      imageHint: '快捷键：V 选择/拖拽 · B 框选 · P 画笔 · 1 马赛克 / 2 模糊 / 3 黑条 / 4 洗牌 · Del 删除选中 · Ctrl+Z/Y 撤销重做',
      exifDetected: '检测到元数据（{tags}），导出 PNG 将自动彻底剥离',
      exifClean: '导出 PNG 不含 EXIF / GPS 元数据',
      opsCountFmt: '已操作 {n} 次',
      unsavedImageConfirm: '当前图片已有 {n} 处打码尚未导出，确认替换为新图片吗？',
      confirmReplaceBtn: '确认替换',
      cancelReplaceBtn: '取消',
      scenarioLabel: '场景预设：',
      scAiCode: 'AI 编程求助',
      scLogs: '日志分享',
      scPersonal: '个人隐私',
      scFinance: '金融信息',
      scDelivery: '快递与电商',
      scCustom: '自定义模式',
      ruleApiKey: 'API Key / 密钥',
      rulePhone: '手机号',
      ruleEmail: '邮箱',
      ruleIdCard: '身份证号',
      ruleBankCard: '银行卡号',
      ruleIpv4: 'IPv4',
      ruleIpv6: 'IPv6',
      ruleCustom: '自定义/场景规则',
      styleMask: '保留前后缀掩码',
      styleRedacted: '完整替换为 [标签]',
      styleReversible: 'AI 可逆占位',
      customLabel: '自定义关键词 / 正则（每行一条）：',
      viewEditBtn: '文本编辑模式',
      viewHighlightBtn: '高亮对照模式',
      prevHitBtn: '上一处',
      nextHitBtn: '下一处',
      clickHighlightTip: '点击高亮片段可单独排除或恢复',
      resetExclusionsBtn: '恢复已排除项',
      rawTitle: '原始文本 / 日志 / 配置',
      outputTitle: '脱敏结果 · 分享前请检查是否仍有敏感信息',
      zeroMatchWarn: '未检测到符合当前规则的敏感信息，请确认原文是否适合分享。',
      invalidRegexAlert: '存在 {n} 条无效自定义规则未生效，请修正后再复制分享。',
      restoreTitle: 'AI 回复本地还原工作区（映射仅存于当前内存，刷新或清空即销毁）',
      lockMappingBtn: '锁定当前映射',
      unlockMappingBtn: '已锁定映射',
      restoreStaleMsg: '原文或脱敏映射已变化，为防止把新任务数据错误套用到旧 AI 回复，已暂停自动还原。',
      rerunRestoreBtn: '用当前映射重新还原',
      clearRestoreBtn: '清空旧回复',
      restoreInputTitle: '粘贴含 <TAG_N> 占位符的文本 / AI 回复',
      restoreOutputTitle: '本地还原结果',
      copyRestoredBtn: '复制还原结果',
      restoreCountSuffix: ' 处已还原',
      importTextBtn: '导入文件',
      downloadTextBtn: '导出 TXT',
      sampleTextBtn: '填入示例',
      clearTextBtn: '清空',
      copyTextBtn: '复制结果',
      privacyCheckTitle: '分享前隐私检查',
      copiedToast: '已复制到剪贴板',
      copyFailToast: '当前环境不支持直接写剪贴板，请使用下载或手动复制',
      downloadedToast: '已导出无元数据 PNG 图片',
      loadImgFailToast: '图片无法读取或格式损坏，请更换图片',
      textDownloadedToast: '已导出脱敏文本',
      fileLoadedToast: '已载入本地文本文件',
      sampleLoadedToast: '已加载示例，可直接测试打码',
      purgedToast: '已清除全部图片、文本、AI 回复及内存映射',
      countSuffix: ' 处脱敏',
      strictSwitchedToast: '已切换为严格脱敏模式（纯黑遮罩 + 完整标签替换）',
      standardSwitchedToast: '已切换为常规脱敏模式（马赛克 + 前后缀掩码）'
    },
    en: {
      subtitle: 'Share the problem. Keep your secrets local. · Local Privacy Workbench',
      tabImage: 'Image Redact',
      tabText: 'Text Sanitize',
      offlineBadge: '100% Offline · Zero Network Calls',
      levelStandard: 'Standard',
      levelStrict: 'Strict',
      purgeAllBtn: 'Purge All Data',
      onboardingText: 'Quick Start: 1. Drop screenshot or paste logs → 2. Adjust masks / inspect highlights → 3. Verify pre-share checks or restore AI replies locally',
      uploadBtn: 'Open Image',
      sampleImgBtn: 'Load Sample',
      shapeSelect: 'Select/Move',
      shapeBox: 'Box Select',
      shapeBrush: 'Brush',
      modeMosaic: 'Mosaic',
      modeBlur: 'Blur',
      modeBlack: 'Blackout (Best)',
      modeScramble: 'Scramble',
      zoomFit: 'Fit',
      strengthNextLabel: 'Next Size',
      strengthSelectedLabel: 'Selected Size',
      themeDark: 'Dark',
      themeLight: 'Light',
      compareBtn: 'Hold to Compare',
      deleteSelectedBtn: 'Delete Mask',
      undoBtn: 'Undo',
      redoBtn: 'Redo',
      clearBtn: 'Reset',
      copyImgBtn: 'Copy Image',
      downloadBtn: 'Download PNG',
      imageRiskTip: 'Use Blackout for high-sensitivity data; Mosaic, Blur, and Scramble may retain visual contours.',
      imageBlackTip: '✓ Irreversible Blackout active — recommended for high-sensitivity screenshots.',
      emptyTitle: 'Drop an image here, or press Ctrl+V to paste',
      emptyDesc: 'All pixels stay in your browser Canvas. Works offline with zero uploads.',
      imageHint: 'Shortcuts: V Select · B Box · P Brush · 1 Mosaic / 2 Blur / 3 Blackout / 4 Scramble · Del Delete · Ctrl+Z/Y Undo/Redo',
      exifDetected: 'Metadata found ({tags}) — stripped automatically on PNG export',
      exifClean: 'PNG export strips all EXIF/GPS metadata',
      opsCountFmt: '{n} ops',
      unsavedImageConfirm: 'You have {n} unexported redaction(s). Replace the current image?',
      confirmReplaceBtn: 'Replace Image',
      cancelReplaceBtn: 'Cancel',
      scenarioLabel: 'Preset:',
      scAiCode: 'AI Coding Help',
      scLogs: 'Log Sharing',
      scPersonal: 'Personal PII',
      scFinance: 'Finance',
      scDelivery: 'Orders & Delivery',
      scCustom: 'Custom',
      ruleApiKey: 'API Keys / Secrets',
      rulePhone: 'Phone',
      ruleEmail: 'Email',
      ruleIdCard: 'National ID',
      ruleBankCard: 'Bank Card',
      ruleIpv4: 'IPv4',
      ruleIpv6: 'IPv6',
      ruleCustom: 'Custom/Preset Rules',
      styleMask: 'Partial Mask',
      styleRedacted: 'Full Tag [REDACTED]',
      styleReversible: 'Reversible <TAG_N>',
      customLabel: 'Custom keywords or /regex/ (one per line):',
      viewEditBtn: 'Edit Text',
      viewHighlightBtn: 'Highlight Diff',
      prevHitBtn: 'Prev',
      nextHitBtn: 'Next',
      clickHighlightTip: 'Click any highlighted span to exclude/restore it',
      resetExclusionsBtn: 'Restore Excluded',
      rawTitle: 'Raw Text / Logs / Config',
      outputTitle: 'Sanitized Output · Review before sharing',
      zeroMatchWarn: 'No sensitive items matched current rules. Verify before sharing.',
      invalidRegexAlert: '{n} invalid custom rule(s) failed to apply. Fix before copying.',
      restoreTitle: 'Local Restore Workspace (Memory only, cleared on refresh or clear)',
      lockMappingBtn: 'Lock Mapping',
      unlockMappingBtn: 'Mapping Locked',
      restoreStaleMsg: 'Source text or mapping changed. Auto-restore paused to avoid mixing tasks.',
      rerunRestoreBtn: 'Restore with Current Mapping',
      clearRestoreBtn: 'Clear Old Reply',
      restoreInputTitle: 'Paste AI reply or text containing <TAG_N> tokens',
      restoreOutputTitle: 'Restored Output',
      copyRestoredBtn: 'Copy Restored',
      restoreCountSuffix: ' restored',
      importTextBtn: 'Import File',
      downloadTextBtn: 'Export TXT',
      sampleTextBtn: 'Insert Sample',
      clearTextBtn: 'Clear',
      copyTextBtn: 'Copy Output',
      privacyCheckTitle: 'Pre-Share Privacy Check',
      copiedToast: 'Copied to clipboard',
      copyFailToast: 'Clipboard blocked here, please download or copy manually',
      downloadedToast: 'Exported clean PNG',
      loadImgFailToast: 'Failed to decode image file. Please try another image.',
      textDownloadedToast: 'Exported sanitized text',
      fileLoadedToast: 'Loaded local text file',
      sampleLoadedToast: 'Sample loaded, try drawing on it',
      purgedToast: 'Cleared all images, text, AI replies, and memory mappings',
      countSuffix: ' redacted',
      strictSwitchedToast: 'Strict mode active (Blackout + Full Tag Replacement)',
      standardSwitchedToast: 'Standard mode active (Mosaic + Partial Mask)'
    }
  };

  var SCENARIOS = {
    'ai-code': {
      rules: { apiKey: true, phone: false, email: true, idCard: false, bankCard: false, ipv4: true, ipv6: true },
      extraTerms: '/(?:\\/Users\\/|\\/home\\/|C:\\\\Users\\\\)[^\\s"\'\\/\\\\]+/gi'
    },
    'logs': {
      rules: { apiKey: true, phone: false, email: true, idCard: false, bankCard: false, ipv4: true, ipv6: true },
      extraTerms: ''
    },
    'personal': {
      rules: { apiKey: false, phone: true, email: true, idCard: true, bankCard: false, ipv4: false, ipv6: false },
      extraTerms: '/(?:收货地址|家庭地址|住址|address)\\s*[:=：]\\s*[^\\r\\n,;，；]{4,}/gi'
    },
    'finance': {
      rules: { apiKey: false, phone: true, email: false, idCard: true, bankCard: true, ipv4: false, ipv6: false },
      extraTerms: '/(?:银行账号|账户号|交易流水|流水号|account_no|tx_id)\\s*[:=：]\\s*[A-Za-z0-9-]{6,}/gi'
    },
    'delivery': {
      rules: { apiKey: false, phone: true, email: false, idCard: false, bankCard: false, ipv4: false, ipv6: false },
      extraTerms: '/(?:快递单号|运单号|订单号|收件人|收货地址)\\s*[:=：]\\s*[^\\r\\n,;，；]{3,}/gi'
    },
    'custom': null
  };

  var SAMPLE_TEXT = [
    '{',
    '  "service": "order-gateway",',
    '  "password": "DEMO_ONLY_NOT_REAL",',
    '  "api_key": "sk-proj-9f8e7d6c5b4a3210fedcba987654",',
    '  "access_token": "DEMO_TOKEN_ABC123456"',
    '}',
    'DATABASE_URL=postgres://admin:myPass123@db.internal.example.com:5432/app',
    'Callback: https://example.org/test?access_token=DEMO_QUERY_TOKEN&page=2&sort=asc',
    'Host IPv4: 192.0.2.45  IPv6: 2001:db8::1  AppVersion: v1.2.3.4',
    'Owner: alex.chen@example.com  Phone: +86 138-0013-8000',
    'ID: 11010119920518431X  Card: 6222 0202 0011 2230'
  ].join('\n');

  var lang = localStorage.getItem('localmask-lang') === 'en' ? 'en' : 'zh';
  var theme = localStorage.getItem('localmask-theme') === 'dark' ? 'dark' : 'light';
  var activeTab = 'image';
  var securityLevel = 'standard';
  var drawShape = 'box';
  var drawMode = 'mosaic';
  var textStyle = 'mask';
  var activeScenario = 'custom';
  var textViewMode = 'edit';
  var excludedKeys = [];
  var activeHitIndex = -1;
  var lastSanitizeResult = null;
  var currentMapping = [];
  var mappingLocked = false;
  var restoreMappingSig = '';
  var zoomLevel = 'fit';
  var lastImageState = null;
  var toastTimer = null;
  var syncingScroll = false;

  var canvas = document.getElementById('redact-canvas');
  var stage = document.getElementById('canvas-stage');
  var emptyState = document.getElementById('empty-state');
  var fileInput = document.getElementById('file-input');
  var strengthControl = document.getElementById('strength-control');
  var strengthLabel = document.getElementById('strength-label');
  var strengthRange = document.getElementById('strength-range');
  var strengthVal = document.getElementById('strength-val');
  var imageDims = document.getElementById('image-dims');
  var exifBadge = document.getElementById('exif-badge');
  var imageSecurityNote = document.getElementById('image-security-note');
  var replaceConfirmBanner = document.getElementById('replace-confirm-banner');
  var replaceConfirmMsg = document.getElementById('replace-confirm-msg');
  var pendingReplaceAction = null;
  var imagePrivacyCheck = document.getElementById('image-privacy-check');

  var btnZoomOut = document.getElementById('btn-zoom-out');
  var btnZoomFit = document.getElementById('btn-zoom-fit');
  var btnZoomIn = document.getElementById('btn-zoom-in');
  var btnCompare = document.getElementById('btn-compare');
  var btnDeleteSelected = document.getElementById('btn-delete-selected');
  var btnUndo = document.getElementById('btn-undo');
  var btnRedo = document.getElementById('btn-redo');
  var btnClearImg = document.getElementById('btn-clear-img');
  var btnCopyImg = document.getElementById('btn-copy-img');
  var btnDownloadImg = document.getElementById('btn-download-img');
  var themeToggle = document.getElementById('theme-toggle');

  var onboardingBanner = document.getElementById('onboarding-banner');
  var textInput = document.getElementById('text-input');
  var textOutput = document.getElementById('text-output');
  var highlightRaw = document.getElementById('highlight-raw');
  var highlightOut = document.getElementById('highlight-out');
  var highlightNav = document.getElementById('highlight-nav');
  var hitCursor = document.getElementById('hit-cursor');
  var btnViewEdit = document.getElementById('btn-view-edit');
  var btnViewHighlight = document.getElementById('btn-view-highlight');
  var btnResetExclusions = document.getElementById('btn-reset-exclusions');
  var customTerms = document.getElementById('custom-terms');
  var customRulesStatus = document.getElementById('custom-rules-status');
  var redactCount = document.getElementById('redact-count');
  var ruleBreakdown = document.getElementById('rule-breakdown');
  var textAlertBanner = document.getElementById('text-alert-banner');
  var textPrivacyCheck = document.getElementById('text-privacy-check');
  var textFileInput = document.getElementById('text-file-input');

  var restorePanel = document.getElementById('restore-panel');
  var mappingList = document.getElementById('mapping-list');
  var restoreInput = document.getElementById('restore-input');
  var restoreOutput = document.getElementById('restore-output');
  var restoreCount = document.getElementById('restore-count');
  var btnLockMapping = document.getElementById('btn-lock-mapping');
  var restoreStaleBanner = document.getElementById('restore-stale-banner');
  var btnCopyRestored = document.getElementById('btn-copy-restored');

  var redactor = new window.LocalMaskImage(canvas);

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || key;
  }

  function showToast(msg, kind) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast is-visible' + (kind === 'warn' ? ' is-warn' : kind === 'error' ? ' is-error' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, kind === 'warn' || kind === 'error' ? 3200 : 2200);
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

  function updateStrengthVisibility() {
    var sel = lastImageState && lastImageState.selectedOp;
    var effectiveMode = sel ? sel.mode : drawMode;
    strengthControl.style.display = effectiveMode === 'black' ? 'none' : 'inline-flex';
    strengthLabel.textContent = sel ? t('strengthSelectedLabel') : t('strengthNextLabel');

    if (effectiveMode === 'black') {
      imageSecurityNote.textContent = t('imageBlackTip');
      imageSecurityNote.style.background = 'var(--accent-soft)';
      imageSecurityNote.style.color = 'var(--accent)';
    } else {
      imageSecurityNote.textContent = t('imageRiskTip');
      imageSecurityNote.style.background = '';
      imageSecurityNote.style.color = '';
    }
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

  function renderPrivacyCheckCard(container, items) {
    container.innerHTML = '';
    if (!items || items.length === 0) {
      container.hidden = true;
      return;
    }
    container.hidden = false;
    var title = document.createElement('div');
    title.className = 'privacy-check-title';
    title.textContent = t('privacyCheckTitle');
    container.appendChild(title);

    var row = document.createElement('div');
    row.className = 'privacy-check-items';
    for (var i = 0; i < items.length; i++) {
      var span = document.createElement('span');
      span.className = items[i].warn ? 'check-warn' : 'check-ok';
      span.textContent = (items[i].warn ? '⚠ ' : '✓ ') + items[i].text;
      row.appendChild(span);
    }
    container.appendChild(row);
  }

  function updateImagePrivacyCheck(state) {
    if (!state || !state.hasImage) {
      imagePrivacyCheck.hidden = true;
      return;
    }
    var items = [];
    if (state.opCount > 0) {
      items.push({
        warn: false,
        text: lang === 'zh' ? '已添加 ' + state.opCount + ' 处视觉遮挡' : state.opCount + ' redaction mask(s) applied'
      });
    } else {
      items.push({
        warn: true,
        text: lang === 'zh' ? '尚未添加任何遮罩，分享前请确认' : 'No masks drawn yet — verify before sharing'
      });
    }
    var hasMeta = state.metadata && state.metadata.hasMetadata;
    items.push({
      warn: false,
      text: hasMeta
        ? (lang === 'zh' ? '已检测到原图元数据，导出 PNG 将彻底移除' : 'EXIF/GPS metadata will be stripped on PNG export')
        : (lang === 'zh' ? '无 EXIF/GPS 隐私元数据' : 'No EXIF/GPS metadata detected')
    });
    renderPrivacyCheckCard(imagePrivacyCheck, items);
  }

  function applyI18n() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = t(key);
    }
    applyTheme();
    applyZoom();
    updateStrengthVisibility();
    updateExifBadge(lastImageState);
    updateImagePrivacyCheck(lastImageState);
    if (lastImageState && lastImageState.hasImage) {
      imageDims.textContent = lastImageState.width + ' × ' + lastImageState.height + ' px · ' +
        t('opsCountFmt').replace('{n}', String(lastImageState.opCount));
    }
    btnLockMapping.textContent = mappingLocked ? t('unlockMappingBtn') : t('lockMappingBtn');
    runTextSanitize();
  }

  // Onboarding
  if (localStorage.getItem('localmask-onboarded') !== '1') {
    onboardingBanner.hidden = false;
  }
  document.getElementById('btn-dismiss-onboarding').addEventListener('click', function () {
    onboardingBanner.hidden = true;
    localStorage.setItem('localmask-onboarded', '1');
  });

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
    localStorage.setItem('localmask-lang', lang);
    applyI18n();
  });

  themeToggle.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('localmask-theme', theme);
    applyTheme();
  });

  // Security level presets (Standard vs Strict)
  var levelBtns = document.querySelectorAll('[data-level]');
  for (var lb = 0; lb < levelBtns.length; lb++) {
    levelBtns[lb].addEventListener('click', function () {
      securityLevel = this.getAttribute('data-level');
      for (var k = 0; k < levelBtns.length; k++) {
        levelBtns[k].classList.toggle('is-selected', levelBtns[k] === this);
      }
      if (securityLevel === 'strict') {
        selectMode('black');
        if (textStyle !== 'reversible') setTextStyle('redacted');
        var allRuleChecks = document.querySelectorAll('[data-rule]');
        for (var c = 0; c < allRuleChecks.length; c++) allRuleChecks[c].checked = true;
        activeScenario = 'custom';
        updateScenarioButtons();
        runTextSanitize();
        showToast(t('strictSwitchedToast'));
      } else {
        selectMode('mosaic');
        if (textStyle !== 'reversible') setTextStyle('mask');
        runTextSanitize();
        showToast(t('standardSwitchedToast'));
      }
    });
  }

  // Purge all sensitive data
  document.getElementById('btn-purge-all').addEventListener('click', function () {
    redactor.purgeAll();
    textInput.value = '';
    customTerms.value = '';
    textOutput.value = '';
    restoreInput.value = '';
    restoreOutput.value = '';
    excludedKeys = [];
    currentMapping = [];
    mappingLocked = false;
    restoreMappingSig = '';
    activeHitIndex = -1;
    btnLockMapping.classList.remove('is-selected');
    btnLockMapping.textContent = t('lockMappingBtn');
    restoreStaleBanner.hidden = true;
    replaceConfirmBanner.hidden = true;
    pendingReplaceAction = null;
    runTextSanitize();
    showToast(t('purgedToast'));
  });

  // Image controls
  var shapeBtns = document.querySelectorAll('[data-shape]');
  var modeBtns = document.querySelectorAll('[data-mode]');

  function selectShape(shape) {
    drawShape = shape;
    for (var k = 0; k < shapeBtns.length; k++) {
      shapeBtns[k].classList.toggle('is-selected', shapeBtns[k].getAttribute('data-shape') === shape);
    }
    canvas.style.cursor = shape === 'select' ? 'default' : 'crosshair';
    if (shape !== 'brush') pendingHover = null;
    if (redactor.hasImage) redactor.render(null, pendingHover);
  }

  function selectMode(mode) {
    drawMode = mode;
    for (var k = 0; k < modeBtns.length; k++) {
      modeBtns[k].classList.toggle('is-selected', modeBtns[k].getAttribute('data-mode') === mode);
    }
    if (lastImageState && lastImageState.selectedIndex >= 0) {
      redactor.updateSelected({ mode: mode });
    }
    updateStrengthVisibility();
  }

  redactor.onStateChange = function (state) {
    lastImageState = state;
    emptyState.style.display = state.hasImage ? 'none' : 'block';
    canvas.classList.toggle('is-visible', state.hasImage);
    btnZoomOut.disabled = !state.hasImage;
    btnZoomFit.disabled = !state.hasImage;
    btnZoomIn.disabled = !state.hasImage;
    btnCompare.disabled = state.opCount === 0;
    btnDeleteSelected.disabled = state.selectedIndex < 0;
    btnUndo.disabled = !state.canUndo;
    btnRedo.disabled = !state.canRedo;
    btnClearImg.disabled = state.opCount === 0;
    btnCopyImg.disabled = !state.hasImage;
    btnDownloadImg.disabled = !state.hasImage;

    imageDims.textContent = state.hasImage
      ? state.width + ' × ' + state.height + ' px · ' + t('opsCountFmt').replace('{n}', String(state.opCount))
      : '';

    if (state.selectedOp) {
      for (var k = 0; k < modeBtns.length; k++) {
        modeBtns[k].classList.toggle('is-selected', modeBtns[k].getAttribute('data-mode') === state.selectedOp.mode);
      }
      strengthRange.value = String(state.selectedOp.strength || 14);
      strengthVal.textContent = strengthRange.value;
    } else {
      for (var m = 0; m < modeBtns.length; m++) {
        modeBtns[m].classList.toggle('is-selected', modeBtns[m].getAttribute('data-mode') === drawMode);
      }
    }

    applyZoom();
    updateStrengthVisibility();
    updateExifBadge(state);
    updateImagePrivacyCheck(state);
  };

  function runWithReplaceGuard(action) {
    if (redactor.hasImage && redactor.dirtyExport && redactor.operations.length > 0) {
      pendingReplaceAction = action;
      replaceConfirmMsg.textContent = t('unsavedImageConfirm').replace('{n}', String(redactor.operations.length));
      replaceConfirmBanner.hidden = false;
      return;
    }
    replaceConfirmBanner.hidden = true;
    pendingReplaceAction = null;
    action();
  }

  document.getElementById('btn-confirm-replace').addEventListener('click', function () {
    var act = pendingReplaceAction;
    pendingReplaceAction = null;
    replaceConfirmBanner.hidden = true;
    if (typeof act === 'function') act();
  });

  document.getElementById('btn-cancel-replace').addEventListener('click', function () {
    pendingReplaceAction = null;
    replaceConfirmBanner.hidden = true;
  });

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
    runWithReplaceGuard(function () {
      fileInput.value = '';
      fileInput.click();
    });
  }

  document.getElementById('btn-upload').addEventListener('click', openFilePicker);
  document.getElementById('btn-empty-upload').addEventListener('click', openFilePicker);

  function loadDemoImage() {
    runWithReplaceGuard(function () {
      redactor.loadSampleImage();
      showToast(t('sampleLoadedToast'));
    });
  }
  document.getElementById('btn-sample-img').addEventListener('click', loadDemoImage);
  document.getElementById('btn-empty-sample').addEventListener('click', loadDemoImage);

  fileInput.addEventListener('change', function () {
    if (this.files && this.files[0]) {
      redactor.loadFile(this.files[0]).catch(function () {
        showToast(t('loadImgFailToast'), 'error');
      });
    }
  });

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
    if (lastImageState && lastImageState.selectedIndex >= 0) {
      redactor.updateSelected({ strength: Number(this.value) });
    }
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

  btnDeleteSelected.addEventListener('click', function () { redactor.deleteSelected(); });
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
      redactor.markExported();
      showToast(t('downloadedToast'));
    }).catch(function () {});
  });

  btnCopyImg.addEventListener('click', function () {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast(t('copyFailToast'), 'warn');
      return;
    }
    redactor.toPngBlob().then(function (blob) {
      return navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    }).then(function () {
      redactor.markExported();
      showToast(t('copiedToast'));
    }).catch(function () {
      showToast(t('copyFailToast'), 'warn');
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
      var droppedFile = e.dataTransfer.files[0];
      runWithReplaceGuard(function () {
        redactor.loadFile(droppedFile).catch(function () {});
      });
    }
  });

  document.addEventListener('paste', function (e) {
    if (activeTab !== 'image') return;
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var idx = 0; idx < items.length; idx++) {
      if (items[idx].type.indexOf('image/') === 0) {
        var file = items[idx].getAsFile();
        if (file) {
          runWithReplaceGuard(function () {
            redactor.loadFile(file).catch(function () {});
          });
        }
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
    } else if (e.key === 'Escape' && lastImageState && lastImageState.selectedIndex >= 0) {
      redactor.selectIndex(-1);
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && lastImageState && lastImageState.selectedIndex >= 0) {
      e.preventDefault();
      redactor.deleteSelected();
    } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (key === 'v') selectShape('select');
      else if (key === 'b') selectShape('box');
      else if (key === 'p') selectShape('brush');
      else if (key === '1') selectMode('mosaic');
      else if (key === '2') selectMode('blur');
      else if (key === '3') selectMode('black');
      else if (key === '4') selectMode('scramble');
    }
  });

  // Canvas interaction: draw OR select/move/resize
  var pointerAction = null; // { kind: 'draw' | 'move' | 'resize', ... }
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
    var pt = toCanvasPoint(e);

    if (drawShape === 'select') {
      var handle = redactor.hitTestHandle(pt.x, pt.y);
      if (handle) {
        canvas.setPointerCapture(e.pointerId);
        var selOp = redactor.operations[redactor.selectedIndex];
        pointerAction = {
          kind: 'resize',
          handle: handle,
          beforeOps: redactor.cloneCurrentOperations(),
          origBox: { x: selOp.x, y: selOp.y, w: selOp.w, h: selOp.h },
          changed: false
        };
        return;
      }

      var hitIdx = redactor.hitTestOperation(pt.x, pt.y);
      redactor.selectIndex(hitIdx);
      if (hitIdx >= 0) {
        canvas.setPointerCapture(e.pointerId);
        var op = redactor.operations[hitIdx];
        pointerAction = {
          kind: 'move',
          startPt: pt,
          beforeOps: redactor.cloneCurrentOperations(),
          origBox: op.shape === 'box' ? { x: op.x, y: op.y, w: op.w, h: op.h } : null,
          origPts: op.shape === 'brush' ? op.points.map(function (p) { return { x: p.x, y: p.y }; }) : null,
          changed: false
        };
      }
      return;
    }

    canvas.setPointerCapture(e.pointerId);
    pointerAction = { kind: 'draw' };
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

    if (pointerAction && pointerAction.kind === 'move') {
      var dx = pt.x - pointerAction.startPt.x;
      var dy = pt.y - pointerAction.startPt.y;
      if (Math.abs(dx) >= 1 || Math.abs(dy) >= 1) pointerAction.changed = true;
      var op = redactor.operations[redactor.selectedIndex];
      if (op.shape === 'box') {
        op.x = Math.max(0, Math.min(canvas.width - op.w, pointerAction.origBox.x + dx));
        op.y = Math.max(0, Math.min(canvas.height - op.h, pointerAction.origBox.y + dy));
      } else {
        for (var i = 0; i < op.points.length; i++) {
          op.points[i].x = Math.max(0, Math.min(canvas.width, pointerAction.origPts[i].x + dx));
          op.points[i].y = Math.max(0, Math.min(canvas.height, pointerAction.origPts[i].y + dy));
        }
      }
      scheduleRender();
      return;
    }

    if (pointerAction && pointerAction.kind === 'resize') {
      pointerAction.changed = true;
      var rop = redactor.operations[redactor.selectedIndex];
      var ob = pointerAction.origBox;
      var x1 = ob.x;
      var y1 = ob.y;
      var x2 = ob.x + ob.w;
      var y2 = ob.y + ob.h;
      var h = pointerAction.handle;
      if (h === 'nw' || h === 'sw') x1 = Math.min(pt.x, x2 - 6);
      if (h === 'ne' || h === 'se') x2 = Math.max(pt.x, x1 + 6);
      if (h === 'nw' || h === 'ne') y1 = Math.min(pt.y, y2 - 6);
      if (h === 'sw' || h === 'se') y2 = Math.max(pt.y, y1 + 6);
      rop.x = Math.max(0, x1);
      rop.y = Math.max(0, y1);
      rop.w = Math.min(canvas.width - rop.x, x2 - rop.x);
      rop.h = Math.min(canvas.height - rop.y, y2 - rop.y);
      scheduleRender();
      return;
    }

    if (drawShape === 'brush') {
      pendingHover = { x: pt.x, y: pt.y, radius: getBrushRadius() };
    } else {
      pendingHover = null;
    }

    if (pointerAction && pointerAction.kind === 'draw' && currentOp) {
      if (currentOp.shape === 'box') {
        currentOp.w = pt.x - currentOp.x;
        currentOp.h = pt.y - currentOp.y;
      } else {
        currentOp.points.push(pt);
      }
    }
    if ((pointerAction && pointerAction.kind === 'draw') || drawShape === 'brush') {
      scheduleRender();
    }
  });

  canvas.addEventListener('pointerleave', function () {
    if (!pointerAction && pendingHover) {
      pendingHover = null;
      scheduleRender();
    }
  });

  function finishPointer() {
    if (!pointerAction) return;
    var act = pointerAction;
    pointerAction = null;

    if (act.kind === 'move' || act.kind === 'resize') {
      if (act.changed) {
        redactor.commitMutationSnapshot(act.beforeOps);
      }
      return;
    }

    if (!currentOp) return;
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

  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);

  // Text Sanitizer + Highlight Diff + Scenario Presets + Reversible Isolation
  var RULE_LABEL_KEYS = {
    apiKey: 'ruleApiKey',
    phone: 'rulePhone',
    email: 'ruleEmail',
    idCard: 'ruleIdCard',
    bankCard: 'ruleBankCard',
    ipv4: 'ruleIpv4',
    ipv6: 'ruleIpv6',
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

  function updateScenarioButtons() {
    var btns = document.querySelectorAll('[data-scenario]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('is-selected', btns[i].getAttribute('data-scenario') === activeScenario);
    }
  }

  var scenarioBtns = document.querySelectorAll('[data-scenario]');
  for (var sc = 0; sc < scenarioBtns.length; sc++) {
    scenarioBtns[sc].addEventListener('click', function () {
      activeScenario = this.getAttribute('data-scenario');
      updateScenarioButtons();
      var preset = SCENARIOS[activeScenario];
      if (preset && preset.rules) {
        var checks = document.querySelectorAll('[data-rule]');
        for (var c = 0; c < checks.length; c++) {
          var id = checks[c].getAttribute('data-rule');
          if (Object.prototype.hasOwnProperty.call(preset.rules, id)) {
            checks[c].checked = preset.rules[id];
          }
        }
      }
      runTextSanitize();
    });
  }

  function setTextStyle(style) {
    textStyle = style;
    var btns = document.querySelectorAll('[data-style]');
    for (var k = 0; k < btns.length; k++) {
      btns[k].classList.toggle('is-selected', btns[k].getAttribute('data-style') === style);
    }
  }

  function renderCustomRuleStatus(details, errors) {
    customRulesStatus.innerHTML = '';
    var hasAny = (details && details.length > 0) || (errors && errors.length > 0);
    customRulesStatus.hidden = !hasAny;
    if (!hasAny) return;

    for (var e = 0; e < errors.length; e++) {
      var err = errors[e];
      var epill = document.createElement('span');
      epill.className = 'custom-pill is-error';
      epill.textContent = (lang === 'zh'
        ? '第 ' + err.line + ' 行无效正则: ' + err.reason
        : 'Line ' + err.line + ' invalid regex: ' + err.reason);
      customRulesStatus.appendChild(epill);
    }

    for (var d = 0; d < details.length; d++) {
      var det = details[d];
      var dpill = document.createElement('span');
      dpill.className = 'custom-pill';
      dpill.textContent = (lang === 'zh' ? '第 ' + det.line + ' 行' : 'L' + det.line) +
        ' (' + det.raw + ') ×' + det.hits;
      customRulesStatus.appendChild(dpill);
    }
  }

  function buildSafeHighlightDom(container, fullText, spans, isOutput) {
    container.innerHTML = '';
    var cursor = 0;
    for (var i = 0; i < spans.length; i++) {
      var sp = spans[i];
      var s = isOutput ? sp.outStart : sp.origStart;
      var e = isOutput ? sp.outEnd : sp.origEnd;
      if (s > cursor) {
        container.appendChild(document.createTextNode(fullText.slice(cursor, s)));
      }
      var mark = document.createElement('mark');
      mark.className = 'hl-mark hl-' + sp.ruleId + (i === activeHitIndex ? ' is-current-hit' : '');
      mark.setAttribute('data-span-idx', String(i));
      mark.setAttribute('data-key', sp.key);
      mark.title = t('clickHighlightTip');
      mark.textContent = fullText.slice(s, e);
      container.appendChild(mark);
      cursor = e;
    }
    if (cursor < fullText.length) {
      container.appendChild(document.createTextNode(fullText.slice(cursor)));
    }
  }

  function renderHighlightView() {
    var isHighlight = textViewMode === 'highlight';
    textInput.hidden = isHighlight;
    textOutput.hidden = isHighlight;
    highlightRaw.hidden = !isHighlight;
    highlightOut.hidden = !isHighlight;
    highlightNav.hidden = !isHighlight;
    btnViewEdit.classList.toggle('is-selected', !isHighlight);
    btnViewHighlight.classList.toggle('is-selected', isHighlight);
    btnResetExclusions.hidden = excludedKeys.length === 0;

    if (!isHighlight || !lastSanitizeResult) return;

    var spans = lastSanitizeResult.spans || [];
    if (spans.length === 0) activeHitIndex = -1;
    else if (activeHitIndex < 0 || activeHitIndex >= spans.length) activeHitIndex = 0;

    buildSafeHighlightDom(highlightRaw, textInput.value, spans, false);
    buildSafeHighlightDom(highlightOut, lastSanitizeResult.output, spans, true);
    hitCursor.textContent = spans.length > 0 ? (activeHitIndex + 1) + ' / ' + spans.length : '0 / 0';
  }

  function jumpToHit(index) {
    if (!lastSanitizeResult || !lastSanitizeResult.spans || lastSanitizeResult.spans.length === 0) return;
    var total = lastSanitizeResult.spans.length;
    activeHitIndex = ((index % total) + total) % total;
    if (textViewMode !== 'highlight') {
      textViewMode = 'highlight';
    }
    renderHighlightView();
    var targetRaw = highlightRaw.querySelector('[data-span-idx="' + activeHitIndex + '"]');
    var targetOut = highlightOut.querySelector('[data-span-idx="' + activeHitIndex + '"]');
    if (targetRaw) targetRaw.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (targetOut) targetOut.scrollIntoView({ block: 'center', behavior: 'smooth' });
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
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'breakdown-pill';
        pill.setAttribute('data-jump-rule', id);
        pill.textContent = t(RULE_LABEL_KEYS[id]) + ' ×' + count;
        ruleBreakdown.appendChild(pill);
      }
    }
    ruleBreakdown.classList.toggle('is-visible', hasAny);
  }

  ruleBreakdown.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest('[data-jump-rule]');
    if (!btn || !lastSanitizeResult || !lastSanitizeResult.spans) return;
    var ruleId = btn.getAttribute('data-jump-rule');
    var spans = lastSanitizeResult.spans;
    for (var offset = 1; offset <= spans.length; offset++) {
      var idx = (Math.max(activeHitIndex, -1) + offset) % spans.length;
      if (spans[idx].ruleId === ruleId) {
        jumpToHit(idx);
        return;
      }
    }
  });

  function handleHighlightClick(e) {
    var mark = e.target && e.target.closest('mark[data-key]');
    if (!mark) return;
    var key = mark.getAttribute('data-key');
    var idx = excludedKeys.indexOf(key);
    if (idx === -1) excludedKeys.push(key);
    else excludedKeys.splice(idx, 1);
    runTextSanitize();
  }
  highlightRaw.addEventListener('click', handleHighlightClick);
  highlightOut.addEventListener('click', handleHighlightClick);

  function syncScroll(src, dst) {
    if (syncingScroll) return;
    syncingScroll = true;
    var maxSrc = src.scrollHeight - src.clientHeight;
    var maxDst = dst.scrollHeight - dst.clientHeight;
    if (maxSrc > 0 && maxDst > 0) {
      dst.scrollTop = (src.scrollTop / maxSrc) * maxDst;
    }
    requestAnimationFrame(function () { syncingScroll = false; });
  }
  highlightRaw.addEventListener('scroll', function () { syncScroll(highlightRaw, highlightOut); });
  highlightOut.addEventListener('scroll', function () { syncScroll(highlightOut, highlightRaw); });

  btnViewEdit.addEventListener('click', function () {
    textViewMode = 'edit';
    renderHighlightView();
  });
  btnViewHighlight.addEventListener('click', function () {
    textViewMode = 'highlight';
    renderHighlightView();
  });
  document.getElementById('btn-prev-hit').addEventListener('click', function () {
    jumpToHit(activeHitIndex - 1);
  });
  document.getElementById('btn-next-hit').addEventListener('click', function () {
    jumpToHit(activeHitIndex + 1);
  });
  btnResetExclusions.addEventListener('click', function () {
    excludedKeys = [];
    runTextSanitize();
  });

  function updateTextAlertsAndChecks(res) {
    var hasInput = textInput.value.trim().length > 0;
    var errCount = res.customErrors ? res.customErrors.length : 0;

    if (errCount > 0) {
      textAlertBanner.hidden = false;
      textAlertBanner.classList.add('is-error');
      textAlertBanner.textContent = t('invalidRegexAlert').replace('{n}', String(errCount));
    } else if (hasInput && res.totalCount === 0) {
      textAlertBanner.hidden = false;
      textAlertBanner.classList.remove('is-error');
      textAlertBanner.textContent = t('zeroMatchWarn');
    } else {
      textAlertBanner.hidden = true;
    }

    if (!hasInput) {
      textPrivacyCheck.hidden = true;
      return;
    }

    var checks = [];
    var c = res.countsByRule || {};
    if (c.email) checks.push({ warn: false, text: lang === 'zh' ? '已处理 ' + c.email + ' 个邮箱地址' : c.email + ' email(s) redacted' });
    if (c.phone) checks.push({ warn: false, text: lang === 'zh' ? '已处理 ' + c.phone + ' 个手机号' : c.phone + ' phone(s) redacted' });
    var credCount = (c.apiKey || 0) + (c.bankCard || 0) + (c.idCard || 0) + (c.ipv4 || 0) + (c.ipv6 || 0) + (c.custom || 0);
    if (credCount > 0) {
      checks.push({ warn: false, text: lang === 'zh' ? '已处理 ' + credCount + ' 处凭证 / 网络 / 证件信息' : credCount + ' secret/ID/network item(s) redacted' });
    }
    if (errCount > 0) {
      checks.push({ warn: true, text: lang === 'zh' ? '存在 ' + errCount + ' 条无效自定义规则' : errCount + ' invalid custom rule(s)' });
    }
    if (res.suspiciousCount > 0) {
      checks.push({ warn: true, text: lang === 'zh' ? '发现 ' + res.suspiciousCount + ' 处疑似长随机凭证，请人工确认' : res.suspiciousCount + ' suspicious long token(s) remain — verify manually' });
    }
    if (checks.length === 0) {
      checks.push({ warn: true, text: lang === 'zh' ? '未命中规则，请人工确认无敏感信息后分享' : '0 matches — confirm manually before sharing' });
    }
    renderPrivacyCheckCard(textPrivacyCheck, checks);
  }

  function mappingSignature(mapping) {
    return JSON.stringify(mapping || []);
  }

  function renderMappingPanel(nextMapping) {
    var incoming = nextMapping || [];
    var newSig = mappingSignature(incoming);

    if (mappingLocked) {
      restorePanel.hidden = currentMapping.length === 0;
      return;
    }

    var hadReply = restoreInput.value.trim().length > 0;
    if (hadReply && restoreMappingSig && restoreMappingSig !== newSig) {
      currentMapping = incoming;
      restoreOutput.value = '';
      restoreCount.textContent = '0' + t('restoreCountSuffix');
      restoreStaleBanner.hidden = false;
    } else {
      currentMapping = incoming;
      restoreStaleBanner.hidden = true;
      if (!hadReply) restoreMappingSig = newSig;
      runRestore();
    }

    var shouldShow = textStyle === 'reversible' && (currentMapping.length > 0 || hadReply);
    restorePanel.hidden = !shouldShow;
    mappingList.innerHTML = '';
    for (var i = 0; i < currentMapping.length; i++) {
      var pill = document.createElement('span');
      pill.className = 'mapping-pill';
      pill.textContent = currentMapping[i].placeholder + ' → ' + currentMapping[i].original;
      mappingList.appendChild(pill);
    }
  }

  function runRestore() {
    if (!restoreInput.value || currentMapping.length === 0) {
      restoreOutput.value = '';
      restoreCount.textContent = '0' + t('restoreCountSuffix');
      return;
    }
    restoreMappingSig = mappingSignature(currentMapping);
    restoreStaleBanner.hidden = true;
    var restored = window.LocalMaskText.restoreText(restoreInput.value, currentMapping);
    restoreOutput.value = restored.output;
    restoreCount.textContent = restored.restoredCount + t('restoreCountSuffix');
  }

  function runTextSanitize() {
    var preset = SCENARIOS[activeScenario];
    var combinedCustom = customTerms.value || '';
    if (preset && preset.extraTerms) {
      combinedCustom = combinedCustom ? combinedCustom + '\n' + preset.extraTerms : preset.extraTerms;
    }

    var res = window.LocalMaskText.redactText(textInput.value, {
      enabledRules: getEnabledRules(),
      style: textStyle,
      customTerms: combinedCustom,
      excludedKeys: excludedKeys
    });
    lastSanitizeResult = res;
    textOutput.value = res.output;
    redactCount.textContent = res.totalCount + t('countSuffix');
    renderCustomRuleStatus(res.customRuleDetails, res.customErrors);
    renderRuleBreakdown(res.countsByRule);
    updateTextAlertsAndChecks(res);
    renderHighlightView();
    renderMappingPanel(res.mapping);
  }

  var ruleChecks = document.querySelectorAll('[data-rule]');
  for (var r = 0; r < ruleChecks.length; r++) {
    ruleChecks[r].addEventListener('change', function () {
      activeScenario = 'custom';
      updateScenarioButtons();
      runTextSanitize();
    });
  }

  var styleBtns = document.querySelectorAll('[data-style]');
  for (var sb = 0; sb < styleBtns.length; sb++) {
    styleBtns[sb].addEventListener('click', function () {
      setTextStyle(this.getAttribute('data-style'));
      runTextSanitize();
    });
  }

  textInput.addEventListener('input', function () {
    excludedKeys = [];
    runTextSanitize();
  });
  customTerms.addEventListener('input', function () {
    excludedKeys = [];
    runTextSanitize();
  });
  restoreInput.addEventListener('input', runRestore);

  btnLockMapping.addEventListener('click', function () {
    mappingLocked = !mappingLocked;
    btnLockMapping.classList.toggle('is-selected', mappingLocked);
    btnLockMapping.textContent = mappingLocked ? t('unlockMappingBtn') : t('lockMappingBtn');
    if (!mappingLocked) {
      runTextSanitize();
    }
  });

  document.getElementById('btn-rerun-restore').addEventListener('click', function () {
    runRestore();
  });
  document.getElementById('btn-clear-restore').addEventListener('click', function () {
    restoreInput.value = '';
    restoreOutput.value = '';
    restoreMappingSig = mappingSignature(currentMapping);
    restoreStaleBanner.hidden = true;
    restoreCount.textContent = '0' + t('restoreCountSuffix');
  });

  btnCopyRestored.addEventListener('click', function () {
    if (!restoreOutput.value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(restoreOutput.value).then(function () {
        showToast(t('copiedToast'));
      }).catch(function () {
        restoreOutput.select();
        showToast(t('copyFailToast'), 'warn');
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
      excludedKeys = [];
      restoreInput.value = '';
      restoreOutput.value = '';
      restoreMappingSig = '';
      mappingLocked = false;
      btnLockMapping.classList.remove('is-selected');
      btnLockMapping.textContent = t('lockMappingBtn');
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
    excludedKeys = [];
    restoreInput.value = '';
    restoreOutput.value = '';
    restoreMappingSig = '';
    textInput.value = SAMPLE_TEXT;
    runTextSanitize();
  });

  document.getElementById('btn-clear-text').addEventListener('click', function () {
    excludedKeys = [];
    textInput.value = '';
    textOutput.value = '';
    restoreInput.value = '';
    restoreOutput.value = '';
    currentMapping = [];
    mappingLocked = false;
    restoreMappingSig = '';
    activeHitIndex = -1;
    btnLockMapping.classList.remove('is-selected');
    btnLockMapping.textContent = t('lockMappingBtn');
    restoreStaleBanner.hidden = true;
    replaceConfirmBanner.hidden = true;
    pendingReplaceAction = null;
    runTextSanitize();
  });

  document.getElementById('btn-copy-text').addEventListener('click', function () {
    if (!textOutput.value) return;
    if (lastSanitizeResult && lastSanitizeResult.customErrors && lastSanitizeResult.customErrors.length > 0) {
      showToast(t('invalidRegexAlert').replace('{n}', String(lastSanitizeResult.customErrors.length)), 'warn');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textOutput.value).then(function () {
        showToast(t('copiedToast'));
      }).catch(function () {
        textOutput.select();
        showToast(t('copyFailToast'), 'warn');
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
