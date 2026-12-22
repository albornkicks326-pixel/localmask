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

  function escapeJsonInner(str) {
    return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }

  function isValidIPv6(addr) {
    if (!addr || addr.length < 3 || addr.indexOf(':::') !== -1) return false;
    var halves = addr.split('::');
    if (halves.length > 2) return false;
    var hasDoubleColon = halves.length === 2;
    var left = halves[0] ? halves[0].split(':') : [];
    var right = hasDoubleColon && halves[1] ? halves[1].split(':') : [];
    var all = left.concat(right);
    for (var i = 0; i < all.length; i++) {
      if (!/^[0-9A-Fa-f]{1,4}$/.test(all[i])) return false;
    }
    if (hasDoubleColon) {
      if (all.length >= 8) return false;
      // Avoid matching pseudo-elements like ::dead unless digits or multiple groups exist
      if (addr !== '::1' && all.length < 2) return false;
      return true;
    }
    return all.length === 8;
  }

  var REVERSIBLE_PREFIX = {
    apiKey: 'SECRET',
    email: 'EMAIL',
    phone: 'PHONE',
    idCard: 'ID_CARD',
    bankCard: 'CARD',
    ipv4: 'IP',
    ipv6: 'IP',
    custom: 'CUSTOM'
  };

  var SENSITIVE_KEY_NAMES =
    '(?:api[_-]?key|apikey|access[_-]?token|refresh[_-]?token|client[_-]?secret|auth[_-]?token|private[_-]?key|session[_-]?id|sessionid|authorization|password|passwd|pwd|secret)';

  var BUILTIN_RULES = [
    {
      id: 'apiKey',
      priority: 1,
      patterns: [
        // 1. PEM private key blocks
        /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g,
        // 2. OpenAI / Anthropic / common sk- keys
        /\bsk-[A-Za-z0-9_-]{16,}\b/g,
        // 3. GitHub tokens
        /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/g,
        // 4. AWS Access Key ID
        /\bAKIA[0-9A-Z]{16}\b/g,
        // 5. Google API Key
        /\bAIza[0-9A-Za-z_-]{35}\b/g,
        // 6. JWT tokens
        /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g,
        // 7. Database & URL credentials (postgres://user:pass@host, redis://:pass@host, https://user:pass@host)
        /(\b(?:https?|postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis|rediss|amqp|amqps|mssql|sqlserver):\/\/[^:\s/@"']*:)([^@\s/"']+)(@)/gi,
        // 8. URL query sensitive parameters (?access_token=xxx&page=2 -> stop at &)
        new RegExp('([?&](?:access_token|refresh_token|api_?key|apikey|client_secret|session_?id|sessionid|auth_?token|token|secret|password|passwd|pwd|auth|sig|signature)=)([^&#\\s"\'<>]+)', 'gi'),
        // 9. Set-Cookie / Cookie sensitive values
        /(Set-Cookie\s*:\s*[^=;\r\n]+=)([^;\r\n]+)/gi,
        /(?<![A-Za-z0-9_.-])([A-Za-z0-9_.-]*(?:session[_-]?id|sessionid|csrftoken|xsrf[-_]?token|auth[_-]?token|sid)=)([^;\s"'\r\n]+)/gi,
        // 10. Bearer tokens
        /\b(Bearer\s+)([A-Za-z0-9._~+/=-]{16,})/gi,
        // 11. Quoted JSON / TOML / YAML / JS object sensitive key-value pairs
        new RegExp(
          '(?<![A-Za-z0-9_.-])(["\']?[A-Za-z0-9_.-]*' + SENSITIVE_KEY_NAMES + '[A-Za-z0-9_.-]*["\']?\\s*[:=]\\s*)(?:"((?:\\\\.|[^"\\\\\\r\\n])+)"|\'((?:\\\\.|[^\'\\\\\\r\\n])+)\')',
          'gi'
        ),
        // 12. Unquoted YAML / Env / HTTP Header / Connection-string key-value pairs (stops at ; , & # whitespace)
        new RegExp(
          '(?<![A-Za-z0-9_.-])([A-Za-z0-9_.-]*' + SENSITIVE_KEY_NAMES + '[A-Za-z0-9_.-]*\\s*[:=]\\s*(?:Bearer\\s+)?)([^\\s"\'`,;&#\\r\\n}{[\\]]+)',
          'gi'
        )
      ],
      format: function (match, style, groups, allocateToken) {
        if (match.indexOf('-----BEGIN ') === 0) {
          if (style === 'reversible' && allocateToken) return allocateToken('apiKey', match);
          return style === 'redacted'
            ? '[PRIVATE_KEY]'
            : '-----BEGIN PRIVATE KEY-----\n[REDACTED]\n-----END PRIVATE KEY-----';
        }
        // DB / URL user:pass@host
        if (groups && groups.length >= 3 && /^[a-z+]+:\/\//i.test(groups[0])) {
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', groups[1]) + groups[2];
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : '****') + groups[2];
        }
        // URL query parameter
        if (groups && groups.length >= 2 && (groups[0][0] === '?' || groups[0][0] === '&')) {
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', groups[1]);
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(groups[1], 2, 2));
        }
        // Set-Cookie / Cookie
        if (groups && groups.length >= 2 && (/^Set-Cookie/i.test(groups[0]) || /=$/.test(groups[0]))) {
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', groups[1]);
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(groups[1], 2, 2));
        }
        // Bearer header
        if (groups && groups.length >= 2 && /^Bearer\s+/i.test(groups[0])) {
          var btoken = groups[1];
          if (style === 'reversible' && allocateToken) {
            return groups[0] + allocateToken('apiKey', btoken);
          }
          return groups[0] + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(btoken, 4, 4));
        }
        // Quoted JSON / TOML / YAML key-value (groups: [prefix, dblQuotedVal, sglQuotedVal])
        if (groups && groups.length >= 3 && (groups[1] !== undefined || groups[2] !== undefined)) {
          var prefixQ = groups[0];
          var isDouble = groups[1] !== undefined;
          var quoteChar = isDouble ? '"' : "'";
          var valQ = isDouble ? groups[1] : groups[2];
          if (style === 'reversible' && allocateToken) {
            return prefixQ + quoteChar + allocateToken('apiKey', valQ) + quoteChar;
          }
          var maskedQ = style === 'redacted' ? '[REDACTED]' : maskKeepEnds(valQ, 2, 2);
          if (isDouble) maskedQ = escapeJsonInner(maskedQ);
          return prefixQ + quoteChar + maskedQ + quoteChar;
        }
        // Unquoted key-value
        if (groups && groups.length >= 2 && groups[1] !== undefined) {
          var prefixU = groups[0];
          var valU = groups[1];
          if (style === 'reversible' && allocateToken) {
            return prefixU + allocateToken('apiKey', valU);
          }
          return prefixU + (style === 'redacted' ? '[REDACTED]' : maskKeepEnds(valU, 2, 2));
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
      patterns: [/(?<![A-Za-z0-9._-])(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}(?![A-Za-z0-9._-])/g],
      validate: function (match, fullText, index) {
        var before = fullText.slice(Math.max(0, index - 28), index);
        if (/(?:^|[\s([{"'])(?:ver(?:sion)?|release|build|tag|rev|v|date|order|no\.?|编号|单号|版本|日期)\s*[:=#-]?\s*$/i.test(before)) {
          return false;
        }
        var after = fullText.slice(index + match.length, index + match.length + 16);
        if (/^(?:-(?:alpha|beta|rc|dev|snapshot|final)|\.[A-Za-z]{2,4}\b)/i.test(after)) {
          return false;
        }
        return true;
      },
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('ipv4', match);
        if (style === 'redacted') return '[IP]';
        var parts = match.split('.');
        return parts[0] + '.' + parts[1] + '.*.*';
      }
    },
    {
      id: 'ipv6',
      priority: 7,
      patterns: [/(?<![A-Za-z0-9:])(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?![A-Za-z0-9:])/g],
      validate: function (match) {
        return isValidIPv6(match);
      },
      format: function (match, style, _groups, allocateToken) {
        if (style === 'reversible' && allocateToken) return allocateToken('ipv6', match);
        if (style === 'redacted') return '[IPv6]';
        var parts = match.split(':');
        return parts.slice(0, 2).join(':') + ':****';
      }
    }
  ];

  function hasCatastrophicQuantifierRisk(body) {
    // 常见 ReDoS 模式：嵌套量词如 (.+)+, (a*)*, (\w+){2,}
    return /\([^)]*(?:[+*]|\{\d+,\d*\})[^)]*\)(?:[+*]|\{\d+,\d*\})/.test(body);
  }

  /**
   * 解析并校验自定义规则（区分普通文本与 /regex/flags）
   */
  function parseCustomRules(customInput) {
    var rules = [];
    var errors = [];
    if (!customInput || !customInput.trim()) {
      return { rules: rules, errors: errors };
    }
    var lines = customInput.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var rawLine = lines[i].trim();
      if (!rawLine) continue;
      var lineNo = i + 1;

      if (rawLine[0] === '/') {
        var lastSlash = rawLine.lastIndexOf('/');
        if (lastSlash <= 0) {
          errors.push({
            line: lineNo,
            raw: rawLine,
            code: 'MISSING_CLOSING_SLASH',
            reason: 'Missing closing "/" for regex'
          });
          continue;
        }
        var body = rawLine.slice(1, lastSlash);
        var flags = rawLine.slice(lastSlash + 1);
        if (!body) {
          errors.push({
            line: lineNo,
            raw: rawLine,
            code: 'EMPTY_REGEX',
            reason: 'Empty regex pattern'
          });
          continue;
        }
        if (hasCatastrophicQuantifierRisk(body)) {
          errors.push({
            line: lineNo,
            raw: rawLine,
            code: 'REDOS_RISK',
            reason: 'Nested quantifier may hang browser (ReDoS risk)'
          });
          continue;
        }
        if (flags.indexOf('g') === -1) flags += 'g';
        try {
          var compiled = new RegExp(body, flags);
          rules.push({ line: lineNo, raw: rawLine, isRegex: true, regex: compiled });
        } catch (err) {
          errors.push({
            line: lineNo,
            raw: rawLine,
            code: 'SYNTAX_ERROR',
            reason: err && err.message ? err.message : 'Invalid regex syntax'
          });
        }
        continue;
      }

      rules.push({
        line: lineNo,
        raw: rawLine,
        isRegex: false,
        regex: new RegExp(escapeRegExp(rawLine), 'g')
      });
    }
    return { rules: rules, errors: errors };
  }

  /**
   * 扫描潜在未脱敏的高风险特征（用于分享前隐私检查提醒）
   */
  function detectSuspiciousLeftovers(outputText) {
    if (!outputText) return 0;
    var count = 0;
    var hits = outputText.match(/\b[A-Za-z0-9+/=_-]{36,}\b/g);
    if (hits) {
      for (var i = 0; i < hits.length; i++) {
        // 忽略占位符或普通英文单词组合
        if (!/^<[A-Z0-9_]+>$/.test(hits[i]) && /[0-9]/.test(hits[i]) && /[A-Za-z]/.test(hits[i])) {
          count++;
        }
      }
    }
    return count;
  }

  /**
   * 对输入文本执行非重叠跨度扫描与脱敏
   * @param {string} text
   * @param {object} options
   */
  function redactText(text, options) {
    var opts = options || {};
    var parsedCustom = parseCustomRules(opts.customTerms || '');

    if (!text) {
      return {
        output: '',
        totalCount: 0,
        countsByRule: {},
        mapping: [],
        spans: [],
        customRuleDetails: parsedCustom.rules.map(function (r) {
          return { line: r.line, raw: r.raw, hits: 0, isRegex: r.isRegex };
        }),
        customErrors: parsedCustom.errors,
        suspiciousCount: 0
      };
    }

    var enabledRules = opts.enabledRules || {
      apiKey: true,
      email: true,
      idCard: true,
      bankCard: true,
      phone: true,
      ipv4: true,
      ipv6: true
    };
    var style = (opts.style === 'redacted' || opts.style === 'reversible') ? opts.style : 'mask';
    var excludedSet = Object.create(null);
    if (Array.isArray(opts.excludedKeys)) {
      for (var ex = 0; ex < opts.excludedKeys.length; ex++) {
        excludedSet[opts.excludedKeys[ex]] = true;
      }
    }

    var candidates = [];

    for (var r = 0; r < BUILTIN_RULES.length; r++) {
      var rule = BUILTIN_RULES[r];
      if (!enabledRules[rule.id]) continue;

      for (var p = 0; p < rule.patterns.length; p++) {
        var baseRegex = rule.patterns[p];
        var regex = new RegExp(baseRegex.source, baseRegex.flags);
        var m;
        var steps = 0;
        while ((m = regex.exec(text)) !== null) {
          if (++steps > 8000) break;
          if (m[0].length === 0) {
            regex.lastIndex++;
            continue;
          }
          if (rule.validate && !rule.validate(m[0], text, m.index)) continue;

          var spanKey = m.index + ':' + (m.index + m[0].length) + ':' + m[0];
          if (excludedSet[spanKey]) continue;

          var groups = m.length > 1 ? m.slice(1) : null;
          candidates.push({
            start: m.index,
            end: m.index + m[0].length,
            priority: rule.priority,
            ruleId: rule.id,
            raw: m[0],
            key: spanKey,
            groups: groups,
            formatter: rule.format
          });
        }
      }
    }

    var customHitMap = Object.create(null);
    for (var c = 0; c < parsedCustom.rules.length; c++) {
      var crule = parsedCustom.rules[c];
      var cregex = new RegExp(crule.regex.source, crule.regex.flags);
      var cm;
      var csteps = 0;
      var startTime = Date.now();
      var timedOut = false;

      while ((cm = cregex.exec(text)) !== null) {
        if (++csteps > 4000 || Date.now() - startTime > 30) {
          timedOut = true;
          break;
        }
        if (cm[0].length === 0) {
          cregex.lastIndex++;
          continue;
        }
        var cSpanKey = cm.index + ':' + (cm.index + cm[0].length) + ':' + cm[0];
        if (excludedSet[cSpanKey]) continue;

        candidates.push({
          start: cm.index,
          end: cm.index + cm[0].length,
          priority: 10,
          ruleId: 'custom',
          customLine: crule.line,
          raw: cm[0],
          key: cSpanKey,
          groups: null,
          formatter: function (raw, st, _g, allocateToken) {
            if (st === 'reversible' && allocateToken) return allocateToken('custom', raw);
            return st === 'redacted' ? '[CUSTOM]' : maskKeepEnds(raw, 1, 1);
          }
        });
      }

      if (timedOut) {
        parsedCustom.errors.push({
          line: crule.line,
          raw: crule.raw,
          code: 'TIMEOUT',
          reason: 'Regex execution timed out and was aborted'
        });
      }
    }

    // 排序：起点靠前优先 -> 优先级数值小优先 -> 匹配更长优先
    candidates.sort(function (a, b) {
      if (a.start !== b.start) return a.start - b.start;
      if (a.priority !== b.priority) return a.priority - b.priority;
      return (b.end - b.start) - (a.end - a.start);
    });

    // 预扫描原文中已存在的 <TAG_N> 形式字符串，防止可逆占位符冲突
    var reservedPlaceholders = Object.create(null);
    if (style === 'reversible') {
      var existingTags = text.match(/<[A-Z][A-Z0-9_]*_\d+>/g);
      if (existingTags) {
        for (var et = 0; et < existingTags.length; et++) {
          reservedPlaceholders[existingTags[et]] = true;
        }
      }
    }

    var accepted = [];
    var cursor = 0;
    var countsByRule = {};
    var tokenMap = Object.create(null);
    var tokenCounters = Object.create(null);
    var mapping = [];

    function allocateToken(ruleId, secretValue) {
      var mapKey = ruleId + '\0' + secretValue;
      if (tokenMap[mapKey]) return tokenMap[mapKey];
      var prefix = REVERSIBLE_PREFIX[ruleId] || 'TOKEN';
      var nextIdx = (tokenCounters[prefix] || 0) + 1;
      var tag = '<' + prefix + '_' + nextIdx + '>';
      while (reservedPlaceholders[tag]) {
        nextIdx++;
        tag = '<' + prefix + '_' + nextIdx + '>';
      }
      tokenCounters[prefix] = nextIdx;
      reservedPlaceholders[tag] = true;
      tokenMap[mapKey] = tag;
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
      if (item.customLine) {
        customHitMap[item.customLine] = (customHitMap[item.customLine] || 0) + 1;
      }
    }

    var chunks = [];
    var pos = 0;
    var outPos = 0;
    var spans = [];

    for (var j = 0; j < accepted.length; j++) {
      var span = accepted[j];
      if (span.start > pos) {
        var plain = text.slice(pos, span.start);
        chunks.push(plain);
        outPos += plain.length;
      }
      var outStart = outPos;
      chunks.push(span.replacement);
      outPos += span.replacement.length;

      spans.push({
        index: j,
        origStart: span.start,
        origEnd: span.end,
        outStart: outStart,
        outEnd: outPos,
        ruleId: span.ruleId,
        raw: span.raw,
        replacement: span.replacement,
        key: span.key
      });
      pos = span.end;
    }
    if (pos < text.length) chunks.push(text.slice(pos));

    var output = chunks.join('');
    var customRuleDetails = parsedCustom.rules.map(function (r) {
      return {
        line: r.line,
        raw: r.raw,
        isRegex: r.isRegex,
        hits: customHitMap[r.line] || 0
      };
    });

    return {
      output: output,
      totalCount: accepted.length,
      countsByRule: countsByRule,
      mapping: mapping,
      spans: spans,
      customRuleDetails: customRuleDetails,
      customErrors: parsedCustom.errors,
      suspiciousCount: detectSuspiciousLeftovers(output)
    };
  }

  /**
   * 根据内存映射表把 <TAG_N> 占位符单遍安全还原为原始值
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
    parseCustomRules: parseCustomRules,
    isValidLuhn: isValidLuhn,
    isValidIPv6: isValidIPv6
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LocalMaskText = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
