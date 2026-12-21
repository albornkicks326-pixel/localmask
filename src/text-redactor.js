(function (root) {
  'use strict';

  /**
   * 校验银行卡号是否符合 Luhn 算法，避免误伤普通长数字或订单号
   */
  function isValidLuhn(digits) {
    if (digits.length < 13 || digits.length > 19) return false;
    var sum = 0;
    var shouldDouble = false;
    for (var i = digits.length - 1; i >= 0; i--) {
      var n = digits.charCodeAt(i) - 48;
      if (n < 0 || n > 9) return false;
      if (shouldDouble) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }

  /**
   * 保留前后缀的通用掩码函数
   */
  function maskKeepEnds(value, keepStart, keepEnd, maskChar) {
    var ch = maskChar || '*';
    if (value.length <= keepStart + keepEnd) {
      return ch.repeat(Math.max(value.length, 4));
    }
    var hiddenCount = Math.min(Math.max(value.length - keepStart - keepEnd, 4), 8);
    return value.slice(0, keepStart) + ch.repeat(hiddenCount) + value.slice(value.length - keepEnd);
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var REVERSIBLE_PREFIX = {
    apiKey: 'SECRET',
    email: 'EMAIL',
    phone: 'PHONE',
    idCard: 'ID_CARD',
    bankCard: 'CARD',
    ipv4: 'IP',
    custom: 'CUSTOM'
  };

  var BUILTIN_RULES = [
    {
      id: 'apiKey',
      priority: 1,
      patterns: [
        // PEM private key blocks
        /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g,
        // OpenAI / Anthropic / common sk- keys
        /\bsk-[A-Za-z0-9_-]{16,}\b/g,
        // GitHub tokens
        /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/g,
        // AWS Access Key ID
        /\bAKIA[0-9A-Z]{16}\b/g,
        // Google API Key
        /\bAIza[0-9A-Za-z_-]{35}\b/g,
        // JWT tokens
        /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g,
        // URL credentials (https://user:pass@host)
        /(\bhttps?:\/\/[^:\s/@]+:)([^@\s/]+)(@)/gi,
        // Bearer tokens
        /\b(Bearer\s+)([A-Za-z0-9._~+/=-]{16,})/gi,
        // Key-value secrets including prefixed env vars such as DB_PASSWORD=..., OPENAI_API_KEY=...
        /(?<![A-Za-z0-9_])([A-Za-z0-9_]*(?:api[_-]?key|access[_-]?token|secret[_-]?key|auth[_-]?token|private[_-]?key|secret|token|password|passwd|pwd)\s*[:=]\s*["']?)([^\s"',;]{4,})(["']?)/gi
      ],
      format: function (match, style, groups, allocateToken) {
        if (match.indexOf('-----BEGIN ') === 0) {
          if (style === 'reversible' && allocateToken) return allocateToken('apiKey', match);
          return style === 'redacted'
            ? '[PRIVATE_KEY]'
            : '-----BEGIN PRIVATE KEY-----\n[REDACTED]\n-----END PRIVATE KEY-----';
        }
        if (groups && groups.length >= 3 && /^https?:\/\//i.test(groups[0])) {
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', groups[1]) + groups[2];
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : '****') + groups[2];
        }
        if (groups && groups.length >= 2 && /^Bearer\s+/i.test(groups[0])) {
          var token = groups[1];
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', token);
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(token, 4, 4));
        }
        if (groups && groups.length >= 3) {
          var prefix = groups[0];
          var secretVal = groups[1];
          var suffix = groups[2] || '';
          if (style === 'reversible' && allocateToken) {
            return prefix + allocateToken('apiKey', secretVal) + suffix;
          }
          return prefix + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(secretVal, 2, 2)) + suffix;
        }
        if (style === 'reversible' && allocateToken) {
          return allocateToken('apiKey', match);
        }
        if (match.indexOf('eyJ') === 0) {
          return style === 'redacted' ? '[JWT]' : maskKeepEnds(match, 6, 4);
        }
        return style === 'redacted' ? '[REDACTED]' : maskKeepEnds(match, 4, 4);
      }
    },
    {
      id: 'email',
      priority: 2,
      patterns: [/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}(?![A-Za-z0-9._%+-])/g],
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('email', match);
        if (style === 'redacted') return '[EMAIL]';
        var atIdx = match.indexOf('@');
        var local = match.slice(0, atIdx);
        var domain = match.slice(atIdx);
        var visible = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
        return visible + '***' + domain;
      }
    },
    {
      id: 'idCard',
      priority: 3,
      patterns: [/(?<![0-9])[1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx](?![0-9A-Za-z])/g],
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('idCard', match);
        return style === 'redacted' ? '[ID_CARD]' : maskKeepEnds(match, 4, 4);
      }
    },
    {
      id: 'bankCard',
      priority: 4,
      patterns: [/(?<![0-9-])(?:\d[ -]?){15,18}\d(?![0-9-])/g],
      validate: function (match) {
        var digits = match.replace(/[ -]/g, '');
        return isValidLuhn(digits);
      },
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('bankCard', match);
        if (style === 'redacted') return '[BANK_CARD]';
        var digits = match.replace(/[ -]/g, '');
        return digits.slice(0, 4) + ' **** **** ' + digits.slice(-4);
      }
    },
    {
      id: 'phone',
      priority: 5,
      patterns: [/(?<!\d)(?:\+?86[- ]?)?1[3-9]\d(?:[- ]?\d{4}){2}(?!\d)/g],
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('phone', match);
        if (style === 'redacted') return '[PHONE]';
        var digits = match.replace(/\D/g, '');
        var prefix = digits.startsWith('86') && digits.length === 13 ? '+86 ' : '';
        var core = prefix ? digits.slice(2) : digits;
        return prefix + core.slice(0, 3) + '****' + core.slice(-4);
      }
    },
    {
      id: 'ipv4',
      priority: 6,
      patterns: [/(?<![0-9.])(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?![0-9.])/g],
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('ipv4', match);
        if (style === 'redacted') return '[IP]';
        var parts = match.split('.');
        return parts[0] + '.' + parts[1] + '.*.*';
      }
    }
  ];

  function parseCustomPatterns(customInput) {
    if (!customInput || !customInput.trim()) return [];
    var lines = customInput.split(/\r?\n/);
    var patterns = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.length >= 2 && line[0] === '/' && line.lastIndexOf('/') > 0) {
        var lastSlash = line.lastIndexOf('/');
        var body = line.slice(1, lastSlash);
        var flags = line.slice(lastSlash + 1);
        if (flags.indexOf('g') === -1) flags += 'g';
        try {
          patterns.push(new RegExp(body, flags));
          continue;
        } catch (err) {
          // 正则语法无效时降级为普通文本匹配
        }
      }
      patterns.push(new RegExp(escapeRegExp(line), 'g'));
    }
    return patterns;
  }

  /**
   * 对输入文本执行非重叠跨度扫描与脱敏
   * @param {string} text
   * @param {object} options
   * @returns {{ output: string, totalCount: number, countsByRule: object, customError: boolean }}
   */
  function redactText(text, options) {
    if (!text) {
      return { output: '', totalCount: 0, countsByRule: {}, mapping: [], customError: false };
    }

    var opts = options || {};
    var enabledRules = opts.enabledRules || {
      apiKey: true,
      email: true,
      idCard: true,
      bankCard: true,
      phone: true,
      ipv4: true
    };
    var style = (opts.style === 'redacted' || opts.style === 'reversible') ? opts.style : 'mask';
    var candidates = [];

    for (var r = 0; r < BUILTIN_RULES.length; r++) {
      var rule = BUILTIN_RULES[r];
      if (!enabledRules[rule.id]) continue;

      for (var p = 0; p < rule.patterns.length; p++) {
        var baseRegex = rule.patterns[p];
        var regex = new RegExp(baseRegex.source, baseRegex.flags);
        var m;
        while ((m = regex.exec(text)) !== null) {
          if (m[0].length === 0) {
            regex.lastIndex++;
            continue;
          }
          if (rule.validate && !rule.validate(m[0])) continue;

          var groups = m.length > 1 ? m.slice(1) : null;
          candidates.push({
            start: m.index,
            end: m.index + m[0].length,
            priority: rule.priority,
            ruleId: rule.id,
            raw: m[0],
            groups: groups,
            formatter: rule.format
          });
        }
      }
    }

    var customPatterns = parseCustomPatterns(opts.customTerms || '');
    for (var c = 0; c < customPatterns.length; c++) {
      var cregex = customPatterns[c];
      var cm;
      while ((cm = cregex.exec(text)) !== null) {
        if (cm[0].length === 0) {
          cregex.lastIndex++;
          continue;
        }
        candidates.push({
          start: cm.index,
          end: cm.index + cm[0].length,
          priority: 10,
          ruleId: 'custom',
          raw: cm[0],
          groups: null,
          formatter: function (raw, st, _g, allocateToken) {
            if (st === 'reversible' && allocateToken) return allocateToken('custom', raw);
            return st === 'redacted' ? '[CUSTOM]' : maskKeepEnds(raw, 1, 1);
          }
        });
      }
    }

    // 排序：起点靠前优先 -> 优先级数值小优先 -> 匹配更长优先
    candidates.sort(function (a, b) {
      if (a.start !== b.start) return a.start - b.start;
      if (a.priority !== b.priority) return a.priority - b.priority;
      return (b.end - b.start) - (a.end - a.start);
    });

    var accepted = [];
    var cursor = 0;
    var countsByRule = {};
    var tokenMap = Object.create(null);
    var tokenCounters = Object.create(null);
    var mapping = [];

    function allocateToken(ruleId, secretValue) {
      var key = ruleId + '\0' + secretValue;
      if (tokenMap[key]) return tokenMap[key];
      var nextIdx = (tokenCounters[ruleId] || 0) + 1;
      tokenCounters[ruleId] = nextIdx;
      var tag = '<' + (REVERSIBLE_PREFIX[ruleId] || 'TOKEN') + '_' + nextIdx + '>';
      tokenMap[key] = tag;
      mapping.push({ placeholder: tag, original: secretValue, ruleId: ruleId });
      return tag;
    }

    for (var i = 0; i < candidates.length; i++) {
      var item = candidates[i];
      if (item.start < cursor) continue;
      item.replacement = item.formatter(item.raw, style, item.groups, style === 'reversible' ? allocateToken : null);
      accepted.push(item);
      cursor = item.end;
      countsByRule[item.ruleId] = (countsByRule[item.ruleId] || 0) + 1;
    }

    var chunks = [];
    var pos = 0;
    for (var j = 0; j < accepted.length; j++) {
      var span = accepted[j];
      if (span.start > pos) chunks.push(text.slice(pos, span.start));
      chunks.push(span.replacement);
      pos = span.end;
    }
    if (pos < text.length) chunks.push(text.slice(pos));

    return {
      output: chunks.join(''),
      totalCount: accepted.length,
      countsByRule: countsByRule,
      mapping: mapping,
      customError: false
    };
  }

  /**
   * 根据内存映射表把 <TAG_N> 占位符单遍安全还原为原始值
   * @param {string} text
   * @param {Array<{placeholder: string, original: string}>} mapping
   * @returns {{ output: string, restoredCount: number }}
   */
  function restoreText(text, mapping) {
    if (!text || !Array.isArray(mapping) || mapping.length === 0) {
      return { output: text || '', restoredCount: 0 };
    }
    var lookup = Object.create(null);
    var tokens = [];
    for (var i = 0; i < mapping.length; i++) {
      var entry = mapping[i];
      if (!entry || !entry.placeholder) continue;
      if (!Object.prototype.hasOwnProperty.call(lookup, entry.placeholder)) {
        lookup[entry.placeholder] = entry.original;
        tokens.push(escapeRegExp(entry.placeholder));
      }
    }
    if (tokens.length === 0) {
      return { output: text, restoredCount: 0 };
    }
    tokens.sort(function (a, b) { return b.length - a.length; });
    var regex = new RegExp(tokens.join('|'), 'g');
    var count = 0;
    var restored = text.replace(regex, function (match) {
      count++;
      return lookup[match];
    });
    return { output: restored, restoredCount: count };
  }

  var api = {
    redactText: redactText,
    restoreText: restoreText,
    isValidLuhn: isValidLuhn
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LocalMaskText = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
