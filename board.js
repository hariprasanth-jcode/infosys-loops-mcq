/**
 * Lightweight vector canvas controller for iPad (Apple Pencil / touch) and mouse.
 * Stores strokes per question ID so drawings survive resize, rotation, and navigation.
 */
function createBoardController(config) {
  const {
    canvas,
    onStateChange,
    getTheme = () => document.documentElement.getAttribute("data-theme") || "light"
  } = config;

  const ctx = canvas.getContext("2d");
  const strokesByQ = {};
  const redoByQ = {};

  let currentQId = 1;
  let enabled = true;
  let tool = "pen"; // "pen" | "highlighter" | "arrow" | "rect" | "eraser"
  let color = "auto"; // "auto" | hex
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
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    widthCss = rect.width;
    heightCss = rect.height;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function drawArrowHead(x1, y1, x2, y2, headLen) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
  }

  function drawStroke(st) {
    if (!st || !st.points || st.points.length === 0) return;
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
      drawArrowHead(start.x, start.y, end.x, end.y, Math.max(10, st.size * 4));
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

  function redraw() {
    ctx.clearRect(0, 0, widthCss, heightCss);
    const list = getStrokes();
    for (const st of list) {
      drawStroke(st);
    }
    if (activeStroke) {
      drawStroke(activeStroke);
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
      const pts = st.points;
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
        if (distToSegmentSq(x, y, pts[0].x, pts[0].y, pts[pts.length - 1].x, pts[pts.length - 1].y) <= thresholdSq) {
          hit = true;
        }
      } else {
        for (let j = 0; j < pts.length; j++) {
          if (pointDistSq(x, y, pts[j].x, pts[j].y) <= thresholdSq) {
            hit = true;
            break;
          }
          if (j > 0 && distToSegmentSq(x, y, pts[j - 1].x, pts[j - 1].y, pts[j].x, pts[j].y) <= thresholdSq) {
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
      redraw();
      notify();
    }
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      p: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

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

    const pt = getPoint(e);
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
    redraw();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!enabled || activePointerId !== e.pointerId) return;
    e.preventDefault();
    const pt = getPoint(e);

    if (tool === "eraser") {
      eraseNear(pt.x, pt.y);
      return;
    }

    if (!activeStroke) return;
    if (activeStroke.tool === "arrow" || activeStroke.tool === "rect") {
      activeStroke.points = [activeStroke.points[0], pt];
    } else {
      const prev = activeStroke.points[activeStroke.points.length - 1];
      if (pointDistSq(prev.x, prev.y, pt.x, pt.y) >= 2.25) {
        activeStroke.points.push(pt);
      }
    }
    redraw();
  });

  function finishPointer(e) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    if (activeStroke) {
      getStrokes().push(activeStroke);
      redoByQ[currentQId] = [];
      activeStroke = null;
      redraw();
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
      redraw();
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
      redraw();
      notify();
    },
    redo() {
      const rList = getRedo();
      if (rList.length === 0) return;
      getStrokes().push(rList.pop());
      redraw();
      notify();
    },
    clear() {
      strokesByQ[currentQId] = [];
      redoByQ[currentQId] = [];
      activeStroke = null;
      redraw();
      notify();
    },
    clearAllQuestions() {
      Object.keys(strokesByQ).forEach((k) => delete strokesByQ[k]);
      Object.keys(redoByQ).forEach((k) => delete redoByQ[k]);
      activeStroke = null;
      redraw();
      notify();
    },
    exportPng(filename) {
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = canvas.width;
      exportCanvas.height = canvas.height;
      const eCtx = exportCanvas.getContext("2d");
      eCtx.fillStyle = getTheme() === "dark" ? "#161b22" : "#ffffff";
      eCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      eCtx.drawImage(canvas, 0, 0);
      const link = document.createElement("a");
      link.download = filename || `java-mcq-q${currentQId}-board.png`;
      link.href = exportCanvas.toDataURL("image/png");
      link.click();
    },
    resize,
    redraw
  };
}
