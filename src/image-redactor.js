(function (root) {
  'use strict';

  function cloneOp(op) {
    var copy = {
      shape: op.shape,
      mode: op.mode,
      strength: op.strength
    };
    if (op.shape === 'box') {
      copy.x = op.x;
      copy.y = op.y;
      copy.w = op.w;
      copy.h = op.h;
    } else {
      copy.radius = op.radius;
      copy.points = (op.points || []).map(function (pt) {
        return { x: pt.x, y: pt.y };
      });
    }
    return copy;
  }

  function cloneOps(ops) {
    return (ops || []).map(cloneOp);
  }

  /**
   * 负责 Canvas 图像加载、无损历史栈（新增/移动/缩放/改属性/删除的撤销与重做）与打码渲染
   */
  function ImageRedactor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { willReadFrequently: true });
    this.sourceCanvas = document.createElement('canvas');
    this.sourceCtx = this.sourceCanvas.getContext('2d', { willReadFrequently: true });
    this.operations = [];
    this.undoStack = [];
    this.redoStack = [];
    this.selectedIndex = -1;
    this.hasImage = false;
    this.dirtyExport = false;
    this.showingOriginal = false;
    this.metadataInfo = { hasMetadata: false, hasExif: false, hasGps: false, tagsFound: [] };
    this.onStateChange = null;
  }

  ImageRedactor.prototype.notify = function () {
    if (typeof this.onStateChange === 'function') {
      var selectedOp = (this.selectedIndex >= 0 && this.selectedIndex < this.operations.length)
        ? this.operations[this.selectedIndex]
        : null;
      this.onStateChange({
        hasImage: this.hasImage,
        canUndo: this.undoStack.length > 0,
        canRedo: this.redoStack.length > 0,
        opCount: this.operations.length,
        selectedIndex: this.selectedIndex,
        selectedOp: selectedOp,
        dirtyExport: this.dirtyExport,
        width: this.sourceCanvas.width,
        height: this.sourceCanvas.height,
        metadata: this.metadataInfo
      });
    }
  };

  ImageRedactor.prototype.pushSnapshot = function (snapshot) {
    this.undoStack.push(snapshot || cloneOps(this.operations));
    this.redoStack = [];
  };

  ImageRedactor.prototype.setSourceDrawable = function (drawable, width, height, metadataInfo) {
    this.sourceCanvas.width = width;
    this.sourceCanvas.height = height;
    this.sourceCtx.clearRect(0, 0, width, height);
    this.sourceCtx.drawImage(drawable, 0, 0, width, height);

    this.canvas.width = width;
    this.canvas.height = height;
    this.operations = [];
    this.undoStack = [];
    this.redoStack = [];
    this.selectedIndex = -1;
    this.hasImage = true;
    this.dirtyExport = false;
    this.showingOriginal = false;
    this.metadataInfo = metadataInfo || { hasMetadata: false, hasExif: false, hasGps: false, tagsFound: [] };
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.loadFile = function (file) {
    var self = this;
    return new Promise(function (resolve, reject) {
      var isImageMime = file && file.type && file.type.indexOf('image/') === 0;
      var isImageExt = file && /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name || '');
      if (!file || (!isImageMime && !isImageExt)) {
        reject(new Error('INVALID_IMAGE'));
        return;
      }
      var bufferPromise = typeof file.arrayBuffer === 'function'
        ? file.arrayBuffer().then(function (buf) { return inspectImageMetadata(buf); }).catch(function () { return null; })
        : Promise.resolve(null);

      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        bufferPromise.then(function (meta) {
          self.setSourceDrawable(img, img.naturalWidth || img.width, img.naturalHeight || img.height, meta);
          URL.revokeObjectURL(url);
          resolve();
        });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('LOAD_FAILED'));
      };
      img.src = url;
    });
  };

  /**
   * 纯本地生成模拟账单/配置截图示例
   */
  ImageRedactor.prototype.loadSampleImage = function () {
    var sample = document.createElement('canvas');
    var w = 960;
    var h = 600;
    sample.width = w;
    sample.height = h;
    var sctx = sample.getContext('2d');

    sctx.fillStyle = '#F6F4EF';
    sctx.fillRect(0, 0, w, h);

    sctx.fillStyle = '#FFFFFF';
    sctx.strokeStyle = '#DCD8CE';
    sctx.lineWidth = 2;
    roundRect(sctx, 48, 42, w - 96, h - 84, 16, true, true);

    sctx.fillStyle = '#18181B';
    sctx.fillRect(48, 42, w - 96, 68);
    sctx.fillStyle = '#F6F4EF';
    sctx.font = 'bold 22px system-ui, sans-serif';
    sctx.fillText('DEMO · 服务凭证与账号信息截图示例', 80, 84);

    var rows = [
      ['账户邮箱 Email', 'alex.chen@example.com'],
      ['绑定手机 Phone', '+86 138-0013-8000'],
      ['API Secret Key', 'sk-proj-9f8e7d6c5b4a3210fedcba987654'],
      ['节点公网 IP', '192.168.10.42 (Prod Gateway)'],
      ['结算卡号 Card', '6222 0202 0011 2230'],
      ['订单流水号 Order', 'ORD-20261221-8841209']
    ];

    var y = 165;
    for (var i = 0; i < rows.length; i++) {
      sctx.fillStyle = '#71717A';
      sctx.font = '600 17px system-ui, sans-serif';
      sctx.fillText(rows[i][0], 84, y);

      sctx.fillStyle = '#18181B';
      sctx.font = '500 20px Consolas, monospace';
      sctx.fillText(rows[i][1], 320, y);

      sctx.strokeStyle = '#EFECE6';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(84, y + 22);
      sctx.lineTo(w - 84, y + 22);
      sctx.stroke();

      y += 66;
    }

    this.setSourceDrawable(sample, w, h);
  };

  ImageRedactor.prototype.addOperation = function (op) {
    if (!this.hasImage) return;
    this.pushSnapshot();
    this.operations.push(cloneOp(op));
    this.selectedIndex = -1;
    this.dirtyExport = true;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.commitMutationSnapshot = function (beforeOps) {
    this.pushSnapshot(beforeOps);
    this.dirtyExport = true;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.cloneCurrentOperations = function () {
    return cloneOps(this.operations);
  };

  ImageRedactor.prototype.selectIndex = function (idx) {
    var next = (idx >= 0 && idx < this.operations.length) ? idx : -1;
    if (this.selectedIndex === next) return;
    this.selectedIndex = next;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.hitTestOperation = function (x, y) {
    var tol = Math.max(6, Math.round(this.canvas.width / 140));
    for (var i = this.operations.length - 1; i >= 0; i--) {
      var op = this.operations[i];
      if (op.shape === 'box') {
        var x1 = Math.min(op.x, op.x + op.w) - tol;
        var y1 = Math.min(op.y, op.y + op.h) - tol;
        var x2 = Math.max(op.x, op.x + op.w) + tol;
        var y2 = Math.max(op.y, op.y + op.h) + tol;
        if (x >= x1 && x <= x2 && y >= y1 && y <= y2) return i;
      } else {
        var pts = op.points || [];
        var r = (op.radius || 20) + tol;
        for (var j = 0; j < pts.length; j++) {
          if (Math.hypot(x - pts[j].x, y - pts[j].y) <= r) return i;
        }
      }
    }
    return -1;
  };

  ImageRedactor.prototype.hitTestHandle = function (x, y) {
    if (this.selectedIndex < 0 || this.selectedIndex >= this.operations.length) return null;
    var op = this.operations[this.selectedIndex];
    if (op.shape !== 'box') return null;

    var x1 = Math.min(op.x, op.x + op.w);
    var y1 = Math.min(op.y, op.y + op.h);
    var x2 = Math.max(op.x, op.x + op.w);
    var y2 = Math.max(op.y, op.y + op.h);
    var hr = Math.max(12, Math.round(this.canvas.width / 70));

    var handles = [
      { id: 'nw', hx: x1, hy: y1 },
      { id: 'ne', hx: x2, hy: y1 },
      { id: 'sw', hx: x1, hy: y2 },
      { id: 'se', hx: x2, hy: y2 }
    ];
    for (var i = 0; i < handles.length; i++) {
      if (Math.abs(x - handles[i].hx) <= hr && Math.abs(y - handles[i].hy) <= hr) {
        return handles[i].id;
      }
    }
    return null;
  };

  ImageRedactor.prototype.updateSelected = function (patch) {
    if (this.selectedIndex < 0 || this.selectedIndex >= this.operations.length) return false;
    var op = this.operations[this.selectedIndex];
    var changed = false;
    if (patch.mode && patch.mode !== op.mode) changed = true;
    if (typeof patch.strength === 'number' && patch.strength !== op.strength) changed = true;
    if (!changed) return false;

    this.pushSnapshot();
    if (patch.mode) op.mode = patch.mode;
    if (typeof patch.strength === 'number') op.strength = patch.strength;
    this.dirtyExport = true;
    this.render();
    this.notify();
    return true;
  };

  ImageRedactor.prototype.deleteSelected = function () {
    if (this.selectedIndex < 0 || this.selectedIndex >= this.operations.length) return false;
    this.pushSnapshot();
    this.operations.splice(this.selectedIndex, 1);
    this.selectedIndex = -1;
    this.dirtyExport = this.operations.length > 0;
    this.render();
    this.notify();
    return true;
  };

  ImageRedactor.prototype.undo = function () {
    if (this.undoStack.length === 0) return;
    this.redoStack.push(cloneOps(this.operations));
    this.operations = this.undoStack.pop();
    if (this.selectedIndex >= this.operations.length) {
      this.selectedIndex = this.operations.length - 1;
    }
    this.dirtyExport = this.operations.length > 0;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.redo = function () {
    if (this.redoStack.length === 0) return;
    this.undoStack.push(cloneOps(this.operations));
    this.operations = this.redoStack.pop();
    if (this.selectedIndex >= this.operations.length) {
      this.selectedIndex = this.operations.length - 1;
    }
    this.dirtyExport = this.operations.length > 0;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.clearOperations = function () {
    if (this.operations.length === 0) return;
    this.pushSnapshot();
    this.operations = [];
    this.selectedIndex = -1;
    this.dirtyExport = false;
    this.render();
    this.notify();
  };

  ImageRedactor.prototype.markExported = function () {
    this.dirtyExport = false;
    this.notify();
  };

  ImageRedactor.prototype.purgeAll = function () {
    this.sourceCtx.clearRect(0, 0, this.sourceCanvas.width, this.sourceCanvas.height);
    this.sourceCanvas.width = 1;
    this.sourceCanvas.height = 1;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.canvas.width = 1;
    this.canvas.height = 1;
    this.operations = [];
    this.undoStack = [];
    this.redoStack = [];
    this.selectedIndex = -1;
    this.hasImage = false;
    this.dirtyExport = false;
    this.showingOriginal = false;
    this.metadataInfo = { hasMetadata: false, hasExif: false, hasGps: false, tagsFound: [] };
    this.notify();
  };

  ImageRedactor.prototype.setShowingOriginal = function (flag) {
    if (!this.hasImage) return;
    this.showingOriginal = Boolean(flag);
    this.render();
  };

  ImageRedactor.prototype.render = function (previewOp, hoverCursor) {
    if (!this.hasImage) return;
    var w = this.canvas.width;
    var h = this.canvas.height;
    this.ctx.clearRect(0, 0, w, h);
    this.ctx.drawImage(this.sourceCanvas, 0, 0);

    if (!this.showingOriginal) {
      for (var i = 0; i < this.operations.length; i++) {
        this.applyOperation(this.operations[i], false);
      }
      if (previewOp) {
        this.applyOperation(previewOp, true);
      }
      if (this.selectedIndex >= 0 && this.selectedIndex < this.operations.length && !previewOp) {
        this.drawSelectionOverlay(this.operations[this.selectedIndex]);
      }
    }

    if (hoverCursor && !this.showingOriginal) {
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(hoverCursor.x, hoverCursor.y, hoverCursor.radius, 0, Math.PI * 2);
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      this.ctx.lineWidth = Math.max(2, Math.round(w / 420));
      this.ctx.stroke();
      this.ctx.beginPath();
      this.ctx.arc(hoverCursor.x, hoverCursor.y, hoverCursor.radius, 0, Math.PI * 2);
      this.ctx.setLineDash([4, 4]);
      this.ctx.strokeStyle = '#0f766e';
      this.ctx.lineWidth = Math.max(1.5, Math.round(w / 520));
      this.ctx.stroke();
      this.ctx.restore();
    }
  };

  ImageRedactor.prototype.drawSelectionOverlay = function (op) {
    var bounds = getOperationBounds(op, this.canvas.width, this.canvas.height);
    if (!bounds) return;
    var ctx = this.ctx;
    var lw = Math.max(2, Math.round(this.canvas.width / 420));

    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = lw + 1.5;
    ctx.strokeRect(bounds.x, bounds.y, bounds.w, bounds.h);

    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = lw;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(bounds.x, bounds.y, bounds.w, bounds.h);
    ctx.setLineDash([]);

    if (op.shape === 'box') {
      var hs = Math.max(8, Math.round(this.canvas.width / 95));
      var corners = [
        [bounds.x, bounds.y],
        [bounds.x + bounds.w, bounds.y],
        [bounds.x, bounds.y + bounds.h],
        [bounds.x + bounds.w, bounds.y + bounds.h]
      ];
      for (var i = 0; i < corners.length; i++) {
        ctx.fillStyle = '#0f766e';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1.5, lw * 0.75);
        ctx.fillRect(corners[i][0] - hs / 2, corners[i][1] - hs / 2, hs, hs);
        ctx.strokeRect(corners[i][0] - hs / 2, corners[i][1] - hs / 2, hs, hs);
      }
    }
    ctx.restore();
  };

  ImageRedactor.prototype.applyOperation = function (op, isPreview) {
    var bounds = getOperationBounds(op, this.canvas.width, this.canvas.height);
    if (!bounds || bounds.w <= 1 || bounds.h <= 1) return;

    this.ctx.save();
    this.buildClipPath(op);
    this.ctx.clip();

    if (op.mode === 'black') {
      this.ctx.fillStyle = '#141413';
      this.ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
    } else if (op.mode === 'blur') {
      this.applyBlur(bounds, op.strength);
    } else if (op.mode === 'scramble') {
      this.applyScramble(bounds, op.strength);
    } else {
      this.applyMosaic(bounds, op.strength);
    }
    this.ctx.restore();

    if (isPreview && op.shape === 'box') {
      this.ctx.save();
      this.ctx.strokeStyle = '#0F766E';
      this.ctx.lineWidth = Math.max(2, Math.round(this.canvas.width / 450));
      this.ctx.setLineDash([6, 4]);
      this.ctx.strokeRect(op.x, op.y, op.w, op.h);
      this.ctx.restore();
    }
  };

  ImageRedactor.prototype.buildClipPath = function (op) {
    var ctx = this.ctx;
    ctx.beginPath();
    if (op.shape === 'box') {
      ctx.rect(op.x, op.y, op.w, op.h);
      return;
    }
    var pts = op.points || [];
    var r = op.radius || 20;
    for (var i = 0; i < pts.length; i++) {
      ctx.moveTo(pts[i].x + r, pts[i].y);
      ctx.arc(pts[i].x, pts[i].y, r, 0, Math.PI * 2);
      if (i > 0) {
        var prev = pts[i - 1];
        var dx = pts[i].x - prev.x;
        var dy = pts[i].y - prev.y;
        var dist = Math.hypot(dx, dy);
        var step = Math.max(2, r * 0.45);
        if (dist > step) {
          var steps = Math.ceil(dist / step);
          for (var s = 1; s < steps; s++) {
            var ix = prev.x + (dx * s) / steps;
            var iy = prev.y + (dy * s) / steps;
            ctx.moveTo(ix + r, iy);
            ctx.arc(ix, iy, r, 0, Math.PI * 2);
          }
        }
      }
    }
  };

  ImageRedactor.prototype.applyMosaic = function (bounds, strength) {
    var blockSize = Math.max(4, Math.min(48, Math.round(strength || 14)));
    var imgData = this.ctx.getImageData(bounds.x, bounds.y, bounds.w, bounds.h);
    var data = imgData.data;

    for (var by = 0; by < bounds.h; by += blockSize) {
      var bh = Math.min(blockSize, bounds.h - by);
      for (var bx = 0; bx < bounds.w; bx += blockSize) {
        var bw = Math.min(blockSize, bounds.w - bx);
        var r = 0, g = 0, b = 0, a = 0, count = 0;

        for (var y = by; y < by + bh; y++) {
          var rowOffset = y * bounds.w * 4;
          for (var x = bx; x < bx + bw; x++) {
            var idx = rowOffset + x * 4;
            r += data[idx];
            g += data[idx + 1];
            b += data[idx + 2];
            a += data[idx + 3];
            count++;
          }
        }

        var avgR = Math.round(r / count);
        var avgG = Math.round(g / count);
        var avgB = Math.round(b / count);
        var avgA = Math.round(a / count);

        for (var y2 = by; y2 < by + bh; y2++) {
          var rowOffset2 = y2 * bounds.w * 4;
          for (var x2 = bx; x2 < bx + bw; x2++) {
            var idx2 = rowOffset2 + x2 * 4;
            data[idx2] = avgR;
            data[idx2 + 1] = avgG;
            data[idx2 + 2] = avgB;
            data[idx2 + 3] = avgA;
          }
        }
      }
    }
    this.ctx.putImageData(imgData, bounds.x, bounds.y);
  };

  ImageRedactor.prototype.applyScramble = function (bounds, strength) {
    var cell = Math.max(4, Math.min(24, Math.round((strength || 14) * 0.65)));
    var imgData = this.ctx.getImageData(bounds.x, bounds.y, bounds.w, bounds.h);
    var src = new Uint8ClampedArray(imgData.data);
    var dst = imgData.data;

    var cols = Math.max(1, Math.ceil(bounds.w / cell));
    var rows = Math.max(1, Math.ceil(bounds.h / cell));
    var totalCells = cols * rows;
    var perm = new Array(totalCells);
    for (var i = 0; i < totalCells; i++) perm[i] = i;

    var seed = ((bounds.x * 73856093) ^ (bounds.y * 19349663) ^ (bounds.w * 83492791) ^ (bounds.h * 26544357)) >>> 0;
    function rand() {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    for (var c = totalCells - 1; c > 0; c--) {
      var swapIdx = Math.floor(rand() * (c + 1));
      var tmp = perm[c];
      perm[c] = perm[swapIdx];
      perm[swapIdx] = tmp;
    }

    for (var r = 0; r < rows; r++) {
      for (var col = 0; col < cols; col++) {
        var targetCell = perm[r * cols + col];
        var tr = Math.floor(targetCell / cols);
        var tc = targetCell % cols;
        var bh = Math.min(cell, bounds.h - r * cell);
        var bw = Math.min(cell, bounds.w - col * cell);
        var jitter = Math.round((rand() - 0.5) * 28);

        for (var y = 0; y < bh; y++) {
          var sy = Math.min(bounds.h - 1, tr * cell + y);
          var dy = r * cell + y;
          for (var x = 0; x < bw; x++) {
            var sx = Math.min(bounds.w - 1, tc * cell + x);
            var dx = col * cell + x;
            var sIdx = (sy * bounds.w + sx) * 4;
            var dIdx = (dy * bounds.w + dx) * 4;
            dst[dIdx] = clampByte(src[sIdx] + jitter);
            dst[dIdx + 1] = clampByte(src[sIdx + 1] + jitter);
            dst[dIdx + 2] = clampByte(src[sIdx + 2] + jitter);
            dst[dIdx + 3] = src[sIdx + 3];
          }
        }
      }
    }

    this.ctx.putImageData(imgData, bounds.x, bounds.y);
  };

  ImageRedactor.prototype.applyBlur = function (bounds, strength) {
    var blurPx = Math.max(4, Math.min(36, Math.round(strength || 14)));
    var pad = blurPx * 2;
    var sx = Math.max(0, bounds.x - pad);
    var sy = Math.max(0, bounds.y - pad);
    var ex = Math.min(this.canvas.width, bounds.x + bounds.w + pad);
    var ey = Math.min(this.canvas.height, bounds.y + bounds.h + pad);
    var sw = ex - sx;
    var sh = ey - sy;

    var off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    var octx = off.getContext('2d');

    if (typeof octx.filter === 'string') {
      octx.filter = 'blur(' + blurPx + 'px)';
      octx.drawImage(this.canvas, sx, sy, sw, sh, 0, 0, sw, sh);
    } else {
      var scale = 0.12;
      var tw = Math.max(1, Math.round(sw * scale));
      var th = Math.max(1, Math.round(sh * scale));
      var tiny = document.createElement('canvas');
      tiny.width = tw;
      tiny.height = th;
      tiny.getContext('2d').drawImage(this.canvas, sx, sy, sw, sh, 0, 0, tw, th);
      octx.drawImage(tiny, 0, 0, tw, th, 0, 0, sw, sh);
    }

    this.ctx.drawImage(
      off,
      bounds.x - sx,
      bounds.y - sy,
      bounds.w,
      bounds.h,
      bounds.x,
      bounds.y,
      bounds.w,
      bounds.h
    );
  };

  ImageRedactor.prototype.toPngBlob = function () {
    var self = this;
    return new Promise(function (resolve, reject) {
      if (!self.hasImage) {
        reject(new Error('NO_IMAGE'));
        return;
      }
      self.canvas.toBlob(function (blob) {
        if (!blob) {
          reject(new Error('EXPORT_FAILED'));
          return;
        }
        resolve(blob);
      }, 'image/png');
    });
  };

  function getOperationBounds(op, maxW, maxH) {
    var x1, y1, x2, y2;
    if (op.shape === 'box') {
      x1 = Math.min(op.x, op.x + op.w);
      y1 = Math.min(op.y, op.y + op.h);
      x2 = Math.max(op.x, op.x + op.w);
      y2 = Math.max(op.y, op.y + op.h);
    } else {
      var pts = op.points || [];
      if (pts.length === 0) return null;
      var r = op.radius || 20;
      x1 = Infinity;
      y1 = Infinity;
      x2 = -Infinity;
      y2 = -Infinity;
      for (var i = 0; i < pts.length; i++) {
        if (pts[i].x - r < x1) x1 = pts[i].x - r;
        if (pts[i].y - r < y1) y1 = pts[i].y - r;
        if (pts[i].x + r > x2) x2 = pts[i].x + r;
        if (pts[i].y + r > y2) y2 = pts[i].y + r;
      }
    }
    var cx1 = Math.max(0, Math.floor(x1));
    var cy1 = Math.max(0, Math.floor(y1));
    var cx2 = Math.min(maxW, Math.ceil(x2));
    var cy2 = Math.min(maxH, Math.ceil(y2));
    return { x: cx1, y: cy1, w: cx2 - cx1, h: cy2 - cy1 };
  }

  function roundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function clampByte(n) {
    return n < 0 ? 0 : (n > 255 ? 255 : n);
  }

  function inspectImageMetadata(buffer) {
    var result = { hasMetadata: false, hasExif: false, hasGps: false, tagsFound: [] };
    if (!buffer || buffer.byteLength < 12) return result;
    var view = new DataView(buffer);
    if (view.getUint16(0, false) !== 0xFFD8) return result;

    var offset = 2;
    while (offset + 4 <= view.byteLength) {
      if (view.getUint8(offset) !== 0xFF) break;
      var marker = view.getUint8(offset + 1);
      if (marker === 0xDA || marker === 0xD9) break;
      if (marker === 0x00 || (marker >= 0xD0 && marker <= 0xD7)) {
        offset += 2;
        continue;
      }
      var segLen = view.getUint16(offset + 2, false);
      if (segLen < 2 || offset + 2 + segLen > view.byteLength) break;

      if (marker === 0xE1 && segLen >= 16) {
        if (view.getUint32(offset + 4, false) === 0x45786966 && view.getUint16(offset + 8, false) === 0x0000) {
          result.hasMetadata = true;
          result.hasExif = true;
          if (result.tagsFound.indexOf('EXIF') === -1) result.tagsFound.push('EXIF');
          parseTiffForGps(view, offset + 10, offset + 2 + segLen, result);
        } else {
          result.hasMetadata = true;
          if (result.tagsFound.indexOf('XMP') === -1) result.tagsFound.push('XMP');
        }
      } else if (marker === 0xED) {
        result.hasMetadata = true;
        if (result.tagsFound.indexOf('IPTC') === -1) result.tagsFound.push('IPTC');
      } else if (marker === 0xFE) {
        result.hasMetadata = true;
        if (result.tagsFound.indexOf('COMMENT') === -1) result.tagsFound.push('COMMENT');
      }
      offset += 2 + segLen;
    }
    return result;
  }

  function parseTiffForGps(view, tiffStart, segEnd, result) {
    if (tiffStart + 8 > segEnd) return;
    var endian = view.getUint16(tiffStart, false);
    var le = endian === 0x4949;
    if (!le && endian !== 0x4D4D) return;
    if (view.getUint16(tiffStart + 2, le) !== 0x002A) return;
    var ifdOffset = view.getUint32(tiffStart + 4, le);
    var ifdStart = tiffStart + ifdOffset;
    if (ifdStart + 2 > segEnd) return;

    var entries = view.getUint16(ifdStart, le);
    for (var i = 0; i < entries; i++) {
      var entryOffset = ifdStart + 2 + i * 12;
      if (entryOffset + 12 > segEnd) break;
      var tag = view.getUint16(entryOffset, le);
      if (tag === 0x8825) {
        result.hasGps = true;
        if (result.tagsFound.indexOf('GPS') === -1) result.tagsFound.push('GPS');
      } else if (tag === 0x010F || tag === 0x0110) {
        if (result.tagsFound.indexOf('Device') === -1) result.tagsFound.push('Device');
      }
    }
  }

  ImageRedactor.inspectImageMetadata = inspectImageMetadata;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageRedactor;
  } else {
    root.LocalMaskImage = ImageRedactor;
  }
})(typeof window !== 'undefined' ? window : globalThis);
