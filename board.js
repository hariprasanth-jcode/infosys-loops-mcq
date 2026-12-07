/**
 * Dual-layer vector canvas controller optimized for iPad / Apple Pencil (120fps).
 * - baseCanvas caches all committed strokes & pasted question blocks.
 * - liveCanvas renders only the active in-progress stroke using coalesced pointer events.
 */
function createBoardController(config) {
  const {
    canvas, // top live interaction canvas
    baseCanvas, // optional bottom committed cache canvas
    onStateChange,
    getTheme = () => document.documentElement.getAttribute("data-theme") || "light"
  } = config;

  const liveCtx = canvas.getContext("2d");
  const baseCtx = baseCanvas ? baseCanvas.getContext("2d") : liveCtx;
  const hasDualLayer = Boolean(baseCanvas);

  const strokesByQ = {};
  const redoByQ = {};

  let currentQId = 1;
  let enabled = true;
  let tool = "pen"; // "pen" | "highlighter" | "arrow" | "rect" | "eraser"
  let color = "auto";
  let size = 3;
  let activeStroke = null;
  let activePointerId = null;
  let widthCss = 1;
  let heightCss = 1;

  function resolveColor(c) {
    if (c !== "auto") return c;
    return getTheme() === "dark" ? "#e6edf3" : "#161b22";
  }

  function getStrokes(qId = currentQId) {
    if (!strokesByQ[qId]) strokesByQ[qId] = [];
    return strokesByQ[qId];
  }

  function getRedo(qId = currentQId) {
    if (!redoByQ[qId]) redoByQ[qId] = [];
    return redoByQ[qId];
  }

  function notify() {
    if (typeof onStateChange === "function") {
      onStateChange({
        qId: currentQId,
        canUndo: getStrokes().length > 0,
        canRedo: getRedo().length > 0,
        count: getStrokes().length
      });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dpr = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
    widthCss = rect.width;
    heightCss = rect.height;

    const pxW = Math.round(rect.width * dpr);
    const pxH = Math.round(rect.height * dpr);
    canvas.width = pxW;
    canvas.height = pxH;
    liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (baseCanvas) {
      baseCanvas.width = pxW;
      baseCanvas.height = pxH;
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    redrawBase();
    redrawLive();
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawQuestionStamp(ctx, st) {
    const q = st.question;
    if (!q) return;
    const x = st.x || 16;
    const y = st.y || 16;
    const maxW = Math.min(500, Math.max(280, widthCss * 0.48));
    const pad = 12;
    const dark = getTheme() === "dark";

    ctx.save();
    // Measure height first
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    const promptLines = wrapLines(ctx, `Q${q.id} (${q.level}): ${q.prompt}`, maxW - pad * 2);

    ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, monospace";
    const codeLines = q.code.split("\n");

    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    const letters = ["A", "B", "C", "D"];
    const optLines = q.options.map((o, i) => `${letters[i]}) ${o}`);

    const promptH = promptLines.length * 18;
    const codeH = codeLines.length * 16 + 14;
    const optH = optLines.length * 17;
    const boxH = pad * 2 + promptH + 8 + codeH + 8 + optH;

    // Store bounding box for hit-erasing
    st.bounds = { x, y, w: maxW, h: boxH };

    // Card background
    ctx.fillStyle = dark ? "rgba(22, 27, 34, 0.94)" : "rgba(255, 255, 255, 0.95)";
    ctx.strokeStyle = dark ? "#30363d" : "#c4cdd5";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(x, y, maxW, boxH, 6);
    ctx.fill();
    ctx.stroke();

    // Prompt text
    let curY = y + pad + 13;
    ctx.fillStyle = dark ? "#e6edf3" : "#161b22";
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    for (const pl of promptLines) {
      ctx.fillText(pl, x + pad, curY);
      curY += 18;
    }

    // Code block box
    curY += 2;
    ctx.fillStyle = "#0d1117";
    ctx.beginPath();
    ctx.roundRect(x + pad, curY, maxW - pad * 2, codeH, 5);
    ctx.fill();

    ctx.fillStyle = "#e6edf3";
    ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, monospace";
    let codeY = curY + 17;
    for (let i = 0; i < codeLines.length; i++) {
      const ln = `${String(i + 1).padStart(2, " ")}  ${codeLines[i]}`;
      ctx.fillText(ln, x + pad + 8, codeY, maxW - pad * 2 - 16);
      codeY += 16;
    }

    // Options
    curY += codeH + 16;
    ctx.fillStyle = dark ? "#c9d1d9" : "#24292f";
    ctx.font = "500 12px -apple-system, BlinkMacSystemFont, sans-serif";
    for (const ol of optLines) {
      ctx.fillText(ol, x + pad, curY, maxW - pad * 2);
      curY += 17;
    }
    ctx.restore();
  }

  function drawArrowHead(ctx, x1, y1, x2, y2, headLen) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle - Math.PI / 6),
      y2 - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle + Math.PI / 6),
      y2 - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  }

  function drawStroke(ctx, st) {
    if (!st) return;
    if (st.tool === "question-stamp") {
      drawQuestionStamp(ctx, st);
      return;
    }
    if (!st.points || st.points.length === 0) return;

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const strokeColor = resolveColor(st.color);
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;

    if (st.tool === "highlighter") {
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = st.size * 5;
    } else {
      ctx.globalAlpha = 1;
      ctx.lineWidth = st.size;
    }

    const pts = st.points;
    if (st.tool === "arrow" && pts.length >= 2) {
      const start = pts[0];
      const end = pts[pts.length - 1];
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
      drawArrowHead(ctx, start.x, start.y, end.x, end.y, Math.max(10, st.size * 4));
      ctx.restore();
      return;
    }

    if (st.tool === "rect" && pts.length >= 2) {
      const start = pts[0];
      const end = pts[pts.length - 1];
      ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y);
      ctx.restore();
      return;
    }

    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
    ctx.restore();
  }

  function redrawBase() {
    baseCtx.clearRect(0, 0, widthCss, heightCss);
    const list = getStrokes();
    for (const st of list) {
      drawStroke(baseCtx, st);
    }
    if (!hasDualLayer && activeStroke) {
      drawStroke(baseCtx, activeStroke);
    }
  }

  function redrawLive() {
    if (!hasDualLayer) {
      redrawBase();
      return;
    }
    liveCtx.clearRect(0, 0, widthCss, heightCss);
    if (activeStroke) {
      drawStroke(liveCtx, activeStroke);
    }
  }

  function pointDistSq(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
  }

  function distToSegmentSq(px, py, ax, ay, bx, by) {
    const l2 = pointDistSq(ax, ay, bx, by);
    if (l2 === 0) return pointDistSq(px, py, ax, ay);
    let t = ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / l2;
    t = Math.max(0, Math.min(1, t));
    return pointDistSq(px, py, ax + t * (bx - ax), ay + t * (by - ay));
  }

  function eraseNear(x, y) {
    const list = getStrokes();
    const thresholdSq = 18 * 18;
    let removed = false;
    for (let i = list.length - 1; i >= 0; i--) {
      const st = list[i];
      if (st.tool === "question-stamp" && st.bounds) {
        const b = st.bounds;
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
          list.splice(i, 1);
          removed = true;
        }
        continue;
      }

      const pts = st.points || [];
      let hit = false;
      if (st.tool === "rect" && pts.length >= 2) {
        const minX = Math.min(pts[0].x, pts[pts.length - 1].x);
        const maxX = Math.max(pts[0].x, pts[pts.length - 1].x);
        const minY = Math.min(pts[0].y, pts[pts.length - 1].y);
        const maxY = Math.max(pts[0].y, pts[pts.length - 1].y);
        if (
          distToSegmentSq(x, y, minX, minY, maxX, minY) <= thresholdSq ||
          distToSegmentSq(x, y, maxX, minY, maxX, maxY) <= thresholdSq ||
          distToSegmentSq(x, y, maxX, maxY, minX, maxY) <= thresholdSq ||
          distToSegmentSq(x, y, minX, maxY, minX, minY) <= thresholdSq
        ) {
          hit = true;
        }
      } else if (st.tool === "arrow" && pts.length >= 2) {
        if (
          distToSegmentSq(
            x,
            y,
            pts[0].x,
            pts[0].y,
            pts[pts.length - 1].x,
            pts[pts.length - 1].y
          ) <= thresholdSq
        ) {
          hit = true;
        }
      } else {
        for (let j = 0; j < pts.length; j++) {
          if (pointDistSq(x, y, pts[j].x, pts[j].y) <= thresholdSq) {
            hit = true;
            break;
          }
          if (
            j > 0 &&
            distToSegmentSq(x, y, pts[j - 1].x, pts[j - 1].y, pts[j].x, pts[j].y) <=
              thresholdSq
          ) {
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        list.splice(i, 1);
        removed = true;
      }
    }
    if (removed) {
      redrawBase();
      notify();
    }
  }

  function extractPoint(ev, rect) {
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top,
      p: ev.pressure && ev.pressure > 0 ? ev.pressure : 0.5
    };
  }

  // Prevent iPadOS Safari touch scroll/zoom bounce inside drawing canvas
  ["touchstart", "touchmove"].forEach((evtName) => {
    canvas.addEventListener(
      evtName,
      (e) => {
        if (enabled) e.preventDefault();
      },
      { passive: false }
    );
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (!enabled) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    activePointerId = e.pointerId;
    if (canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure
      }
    }

    const rect = canvas.getBoundingClientRect();
    const pt = extractPoint(e, rect);
    if (tool === "eraser") {
      eraseNear(pt.x, pt.y);
      return;
    }

    const pressureBoost = e.pointerType === "pen" ? 0.65 + pt.p * 0.7 : 1;
    activeStroke = {
      tool,
      color,
      size: Math.max(1.5, size * pressureBoost),
      points: [pt]
    };
    redrawLive();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!enabled || activePointerId !== e.pointerId) return;
    e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const events =
      typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [e];
    const batch = events.length > 0 ? events : [e];

    if (tool === "eraser") {
      const lastEv = batch[batch.length - 1];
      const pt = extractPoint(lastEv, rect);
      eraseNear(pt.x, pt.y);
      return;
    }

    if (!activeStroke) return;
    if (activeStroke.tool === "arrow" || activeStroke.tool === "rect") {
      const pt = extractPoint(batch[batch.length - 1], rect);
      activeStroke.points = [activeStroke.points[0], pt];
    } else {
      for (const cev of batch) {
        const pt = extractPoint(cev, rect);
        const prev = activeStroke.points[activeStroke.points.length - 1];
        if (pointDistSq(prev.x, prev.y, pt.x, pt.y) >= 1.5) {
          // Gentle smoothing with previous point for buttery curves
          const sx = prev.x * 0.25 + pt.x * 0.75;
          const sy = prev.y * 0.25 + pt.y * 0.75;
          activeStroke.points.push({ x: sx, y: sy, p: pt.p });
        }
      }
    }
    redrawLive();
  });

  function finishPointer(e) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    if (activeStroke) {
      getStrokes().push(activeStroke);
      redoByQ[currentQId] = [];
      if (hasDualLayer) {
        drawStroke(baseCtx, activeStroke);
      }
      activeStroke = null;
      redrawLive();
      notify();
    }
  }

  canvas.addEventListener("pointerup", finishPointer);
  canvas.addEventListener("pointercancel", finishPointer);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
  }
  window.addEventListener("resize", resize);

  return {
    setQuestion(qId) {
      currentQId = qId;
      activeStroke = null;
      redrawBase();
      redrawLive();
      notify();
    },
    stampQuestion(q) {
      if (!q) return;
      const list = getStrokes();
      // Remove any existing stamp for this question so re-pasting updates cleanly
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].tool === "question-stamp") list.splice(i, 1);
      }
      list.unshift({
        tool: "question-stamp",
        question: q,
        x: 16,
        y: 16
      });
      redoByQ[currentQId] = [];
      redrawBase();
      notify();
    },
    setEnabled(val) {
      enabled = Boolean(val);
      canvas.style.pointerEvents = enabled ? "auto" : "none";
    },
    setTool(nextTool) {
      tool = nextTool;
    },
    setColor(nextColor) {
      color = nextColor;
    },
    setSize(nextSize) {
      size = Number(nextSize) || 3;
    },
    undo() {
      const list = getStrokes();
      if (list.length === 0) return;
      getRedo().push(list.pop());
      redrawBase();
      notify();
    },
    redo() {
      const rList = getRedo();
      if (rList.length === 0) return;
      getStrokes().push(rList.pop());
      redrawBase();
      notify();
    },
    clear() {
      strokesByQ[currentQId] = [];
      redoByQ[currentQId] = [];
      activeStroke = null;
      redrawBase();
      redrawLive();
      notify();
    },
    clearAllQuestions() {
      Object.keys(strokesByQ).forEach((k) => delete strokesByQ[k]);
      Object.keys(redoByQ).forEach((k) => delete redoByQ[k]);
      activeStroke = null;
      redrawBase();
      redrawLive();
      notify();
    },
    exportPng(filename) {
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = canvas.width;
      exportCanvas.height = canvas.height;
      const eCtx = exportCanvas.getContext("2d");
      eCtx.fillStyle = getTheme() === "dark" ? "#161b22" : "#ffffff";
      eCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      if (baseCanvas) eCtx.drawImage(baseCanvas, 0, 0);
      eCtx.drawImage(canvas, 0, 0);
      const link = document.createElement("a");
      link.download = filename || `java-mcq-q${currentQId}-board.png`;
      link.href = exportCanvas.toDataURL("image/png");
      link.click();
    },
    resize,
    redraw() {
      redrawBase();
      redrawLive();
    }
  };
}
