(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY_FLAGS = "java_mcq_flags_v1";
  const STORAGE_KEY_THEME = "java_mcq_theme_v1";

  function loadFlags() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY_FLAGS) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveFlags(flagSet) {
    try {
      localStorage.setItem(STORAGE_KEY_FLAGS, JSON.stringify([...flagSet]));
    } catch {
      // Ignore storage quota errors
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const state = {
    mode: "discussion", // "discussion" | "quiz"
    activeTab: "question", // "question" | "questions"
    levelFilter: "all",
    topicFilter: "all",
    sessionLimit: "all", // "all" | "10" | "15" | "25" | "flagged"
    shuffleOptions: false,
    optionMaps: {}, // { [questionId]: [origIdx0, origIdx1, origIdx2, origIdx3] }
    filtered: [...QUESTIONS],
    currentIdx: 0,
    selections: {}, // { [questionId]: originalOptionIndex }
    revealed: {},   // { [questionId]: boolean }
    traceStep: {},  // { [questionId]: number of visible trace rows (table) }
    jvmStep: {},    // { [questionId]: 1-based step index in JVM_TRACES }
    traceView: "jvm", // "jvm" | "table"
    playSpeed: 750,
    playTimerId: null,
    boardOpen: false,
    boardFullscreen: false,
    boardSplit: true,
    codeAnnotating: false,
    flagged: loadFlags(),
    quizSubmitted: false,
    timerSeconds: 0,
    timerId: null
  };

  const el = {
    btnDiscussion: document.getElementById("btn-discussion-mode"),
    btnQuiz: document.getElementById("btn-quiz-mode"),
    btnQuestionsTab: document.getElementById("btn-questions-tab"),
    tabQCount: document.getElementById("tab-q-count"),
    btnTheme: document.getElementById("btn-theme"),
    iconTheme: document.getElementById("icon-theme"),
    btnToggleBoard: document.getElementById("btn-toggle-board"),
    btnReset: document.getElementById("btn-reset"),
    quizTimer: document.getElementById("quiz-timer"),
    timerDisplay: document.getElementById("timer-display"),
    progressFill: document.getElementById("progress-fill"),
    filterLevel: document.getElementById("filter-level"),
    filterTopic: document.getElementById("filter-topic"),
    filterLimit: document.getElementById("filter-limit"),
    btnShuffleQuestions: document.getElementById("btn-shuffle-questions"),
    btnShuffleOptions: document.getElementById("btn-shuffle-options"),
    questionCounter: document.getElementById("question-counter"),
    questionsPanel: document.getElementById("questions-panel"),
    questionsPanelSubtitle: document.getElementById("questions-panel-subtitle"),
    questionsGrid: document.getElementById("questions-grid"),
    workspace: document.getElementById("question-workspace"),
    shortcutsHint: document.querySelector(".shortcuts-hint"),
    scoreBanner: document.getElementById("score-banner"),
    scoreValue: document.getElementById("score-value"),
    scoreBreakdown: document.getElementById("score-breakdown"),
    btnRetake: document.getElementById("btn-retake"),
    qNumber: document.getElementById("q-number"),
    qLevel: document.getElementById("q-level"),
    qTopic: document.getElementById("q-topic"),
    qFocus: document.getElementById("q-focus"),
    qPrompt: document.getElementById("q-prompt"),
    qCode: document.getElementById("q-code"),
    codeWrapper: document.querySelector(".code-wrapper"),
    mcqCount: document.getElementById("mcq-count"),
    btnFlag: document.getElementById("btn-flag"),
    btnCodeAnnotate: document.getElementById("btn-code-annotate"),
    btnCodeClear: document.getElementById("btn-code-clear"),
    codeInkCanvas: document.getElementById("code-ink-canvas"),
    btnCopyCode: document.getElementById("btn-copy-code"),
    optionsList: document.getElementById("options-list"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnReveal: document.getElementById("btn-reveal"),
    btnSubmitQuiz: document.getElementById("btn-submit-quiz"),
    answeredStatus: document.getElementById("answered-status"),
    expPanel: document.getElementById("explanation-panel"),
    expVerdict: document.getElementById("exp-verdict"),
    expText: document.getElementById("exp-text"),
    tracePanel: document.getElementById("trace-panel"),
    jvmEventBadge: document.getElementById("jvm-event-badge"),
    busLoader: document.getElementById("bus-loader"),
    busMethod: document.getElementById("bus-method"),
    busStack: document.getElementById("bus-stack"),
    busEngine: document.getElementById("bus-engine"),
    busHeap: document.getElementById("bus-heap"),
    busPc: document.getElementById("bus-pc"),
    jvmArchCanvas: document.getElementById("jvm-arch-canvas"),
    jvmArrowsSvg: document.getElementById("jvm-arrows-svg"),
    jvmMethodArea: document.getElementById("jvm-method-area"),
    jvmPcVal: document.getElementById("jvm-pc-val"),
    traceTable: document.getElementById("trace-table"),
    btnViewJvm: document.getElementById("btn-view-jvm"),
    btnViewTable: document.getElementById("btn-view-table"),
    jvmStage: document.getElementById("jvm-stage"),
    tableStage: document.getElementById("table-stage"),
    jvmStack: document.getElementById("jvm-stack"),
    jvmHeap: document.getElementById("jvm-heap"),
    jvmScp: document.getElementById("jvm-scp"),
    jvmConsoleOut: document.getElementById("jvm-console-out"),
    btnPlayJvm: document.getElementById("btn-play-jvm"),
    btnStepRestart: document.getElementById("btn-step-restart"),
    btnStepPrev: document.getElementById("btn-step-prev"),
    btnStepNext: document.getElementById("btn-step-next"),
    btnStepAll: document.getElementById("btn-step-all"),
    selectSpeed: document.getElementById("select-speed"),
    stepIndicator: document.getElementById("step-indicator"),
    boardPanel: document.getElementById("board-panel"),
    boardQBadge: document.getElementById("board-q-badge"),
    btnBoardPrev: document.getElementById("btn-board-prev"),
    btnBoardNext: document.getElementById("btn-board-next"),
    selectBoardPaper: document.getElementById("select-board-paper"),
    btnBoardPasteQ: document.getElementById("btn-board-paste-q"),
    btnBoardSplit: document.getElementById("btn-board-split"),
    btnBoardUndo: document.getElementById("btn-board-undo"),
    btnBoardRedo: document.getElementById("btn-board-redo"),
    btnBoardClear: document.getElementById("btn-board-clear"),
    btnBoardSave: document.getElementById("btn-board-save"),
    btnBoardExpand: document.getElementById("btn-board-expand"),
    btnBoardClose: document.getElementById("btn-board-close"),
    boardBody: document.getElementById("board-body"),
    boardRefPane: document.getElementById("board-ref-pane"),
    boardRefTitle: document.getElementById("board-ref-title"),
    boardRefPrompt: document.getElementById("board-ref-prompt"),
    boardRefCode: document.getElementById("board-ref-code"),
    boardRefOpts: document.getElementById("board-ref-opts"),
    btnBoardCopyQ: document.getElementById("btn-board-copy-q"),
    boardCanvasWrap: document.getElementById("board-canvas-wrap"),
    boardCanvasBase: document.getElementById("board-canvas-base"),
    boardCanvas: document.getElementById("board-canvas")
  };

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightJavaLine(line) {
    const missingMatch = line.match(/^(\s*)(\/\/.*MISSING LINE.*)$/);
    if (missingMatch) {
      return `${escapeHtml(missingMatch[1])}<span class="tok-missing">${escapeHtml(missingMatch[2])}</span>`;
    }
    const tokens = [];
    let out = escapeHtml(line);
    out = out.replace(/("[^"]*"|'[^']*')/g, (m) => {
      tokens.push(`<span class="tok-str">${m}</span>`);
      return `__TOK_${tokens.length - 1}__`;
    });
    out = out.replace(
      /\b(import|public|class|static|final|void|for|while|do|if|else|switch|case|default|break|continue|new|return|true|false|instanceof)\b/g,
      '<span class="tok-kw">$1</span>'
    );
    out = out.replace(
      /\b(int|double|char|boolean|Integer|Object|String|StringBuilder|Character|ArrayList|LinkedList|ArrayDeque|HashSet|HashMap|Collections|ListIterator|Iterator|Map|Entry|List|Set|Employee|ConcurrentModificationException|IllegalStateException|NullPointerException|Tester|Math|length|System|out|println|print)\b/g,
      '<span class="tok-type">$1</span>'
    );
    out = out.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
    out = out.replace(/__TOK_(\d+)__/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function renderCode(code, activeLine) {
    const lines = code.split("\n");
    el.qCode.innerHTML = lines
      .map((line, idx) => {
        const lineNo = idx + 1;
        const num = String(lineNo).padStart(2, " ");
        const activeCls = activeLine === lineNo ? " exec-active" : "";
        return `<span class="code-line${activeCls}"><span class="line-num">${num}</span>${highlightJavaLine(line)}</span>`;
      })
      .join("");
  }

  function getOptionOrder(q) {
    if (!state.shuffleOptions) {
      return [0, 1, 2, 3];
    }
    if (!state.optionMaps[q.id]) {
      state.optionMaps[q.id] = shuffleArray([0, 1, 2, 3]);
    }
    return state.optionMaps[q.id];
  }

  function applyFilters(shouldShuffle = false) {
    stopAutoPlay();
    let list = QUESTIONS.filter((q) => {
      const levelOk = state.levelFilter === "all" || q.level === state.levelFilter;
      const topicOk = state.topicFilter === "all" || q.topic === state.topicFilter;
      const flagOk = state.sessionLimit !== "flagged" || state.flagged.has(q.id);
      return levelOk && topicOk && flagOk;
    });

    if (shouldShuffle) {
      list = shuffleArray(list);
    }

    const numericLimit = Number(state.sessionLimit);
    if (Number.isInteger(numericLimit) && numericLimit > 0) {
      list = list.slice(0, numericLimit);
    }

    state.filtered = list;
    state.currentIdx = 0;
    render();
  }

  function formatTime(totalSec) {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function syncTimer() {
    const shouldRun = state.mode === "quiz" && !state.quizSubmitted;
    el.quizTimer.classList.toggle("hidden", state.mode !== "quiz");
    el.timerDisplay.textContent = formatTime(state.timerSeconds);

    if (shouldRun && !state.timerId) {
      state.timerId = setInterval(() => {
        state.timerSeconds += 1;
        el.timerDisplay.textContent = formatTime(state.timerSeconds);
      }, 1000);
    } else if (!shouldRun && state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function renderProgressBar() {
    if (state.filtered.length === 0) {
      el.progressFill.style.width = "0%";
      return;
    }
    const pct =
      state.mode === "quiz"
        ? (state.filtered.filter((q) => state.selections[q.id] !== undefined).length /
            state.filtered.length) *
          100
        : ((state.currentIdx + 1) / state.filtered.length) * 100;
    el.progressFill.style.width = `${Math.round(pct)}%`;
  }

  function renderQuestionsDirectory() {
    if (el.tabQCount) {
      el.tabQCount.textContent = String(state.filtered.length);
    }
    if (el.questionCounter) {
      el.questionCounter.textContent =
        state.filtered.length === 0
          ? "0 / 0"
          : state.activeTab === "questions"
            ? `${state.filtered.length} Questions`
            : `${state.currentIdx + 1} / ${state.filtered.length}`;
    }
    if (el.questionsPanelSubtitle) {
      el.questionsPanelSubtitle.textContent = `Showing ${state.filtered.length} question${state.filtered.length === 1 ? "" : "s"} — click any card to open`;
    }

    el.questionsGrid.innerHTML = "";
    if (state.filtered.length === 0) {
      el.questionsGrid.innerHTML =
        '<p class="muted-text">No questions match the selected filters.</p>';
      return;
    }

    state.filtered.forEach((q, idx) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "q-tile";
      if (idx === state.currentIdx) tile.classList.add("active");

      const picked = state.selections[q.id];
      const showResult =
        (state.mode === "discussion" && state.revealed[q.id]) ||
        (state.mode === "quiz" && state.quizSubmitted);

      if (showResult && picked !== undefined) {
        tile.classList.add(picked === q.correctIndex ? "correct" : "wrong");
      } else if (picked !== undefined) {
        tile.classList.add("answered");
      }

      const flagMark = state.flagged.has(q.id)
        ? '<span class="q-tile-flag">Flagged</span>'
        : "";

      tile.innerHTML = `
        <div class="q-tile-top">
          <span class="tag tag-id">Q${q.id}</span>
          <span class="tag tag-level ${escapeHtml(q.level)}">${escapeHtml(q.level)}</span>
          <span class="tag tag-topic">${escapeHtml(q.topicLabel)}</span>
          ${flagMark}
        </div>
        <div class="q-tile-focus">${escapeHtml(q.focus)}</div>
      `;

      tile.addEventListener("click", () => {
        state.currentIdx = idx;
        state.activeTab = "question";
        updateNavTabs();
        render();
      });
      el.questionsGrid.appendChild(tile);
    });
  }

  function renderScoreBanner() {
    if (state.mode !== "quiz" || !state.quizSubmitted) {
      el.scoreBanner.classList.add("hidden");
      return;
    }

    el.scoreBanner.classList.remove("hidden");
    const scope = state.filtered.length > 0 ? state.filtered : QUESTIONS;
    let totalCorrect = 0;
    const byLevel = {
      Basic: { ok: 0, total: 0 },
      Intermediate: { ok: 0, total: 0 },
      Advanced: { ok: 0, total: 0 }
    };

    scope.forEach((q) => {
      byLevel[q.level].total += 1;
      if (state.selections[q.id] === q.correctIndex) {
        totalCorrect += 1;
        byLevel[q.level].ok += 1;
      }
    });

    el.scoreValue.textContent = `${totalCorrect} / ${scope.length}`;
    el.scoreBreakdown.innerHTML = Object.entries(byLevel)
      .filter(([, stat]) => stat.total > 0)
      .map(
        ([lvl, stat]) =>
          `<span class="breakdown-chip"><strong>${lvl}:</strong> ${stat.ok}/${stat.total}</span>`
      )
      .join("");
  }

  function stopAutoPlay() {
    if (state.playTimerId) {
      clearInterval(state.playTimerId);
      state.playTimerId = null;
    }
    if (el.btnPlayJvm) {
      el.btnPlayJvm.textContent = "Play";
      el.btnPlayJvm.classList.remove("playing");
    }
  }

  function startAutoPlay(q) {
    stopAutoPlay();
    const trace = typeof JVM_TRACES !== "undefined" ? JVM_TRACES[q.id] : null;
    if (!trace || !trace.steps.length) return;

    if ((state.jvmStep[q.id] || 1) >= trace.steps.length) {
      state.jvmStep[q.id] = 1;
      renderTrace(q);
    }

    el.btnPlayJvm.textContent = "Pause";
    el.btnPlayJvm.classList.add("playing");

    state.playTimerId = setInterval(() => {
      const curQ = state.filtered[state.currentIdx];
      if (!curQ || curQ.id !== q.id) {
        stopAutoPlay();
        return;
      }
      const maxSteps = trace.steps.length;
      const curStep = state.jvmStep[q.id] || 1;
      if (curStep >= maxSteps) {
        stopAutoPlay();
        return;
      }
      state.jvmStep[q.id] = curStep + 1;
      renderTrace(q);
    }, state.playSpeed);
  }

  function drawJvmArrows() {
    if (!el.jvmArrowsSvg || !el.jvmArchCanvas) return;
    el.jvmArrowsSvg.innerHTML = "";
    const canvasRect = el.jvmArchCanvas.getBoundingClientRect();
    if (canvasRect.width < 10 || canvasRect.height < 10) return;

    const defs = `
      <defs>
        <marker id="arrow-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" style="color: var(--primary);" />
        </marker>
        <marker id="arrow-scp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" style="color: var(--warn);" />
        </marker>
      </defs>`;
    el.jvmArrowsSvg.innerHTML = defs;

    const varNodes = el.jvmStack.querySelectorAll(".var-row[data-addr]");
    varNodes.forEach((vNode) => {
      const addr = vNode.getAttribute("data-addr");
      const target =
        el.jvmHeap.querySelector(`[data-addr="${addr}"]`) ||
        el.jvmScp.querySelector(`[data-addr="${addr}"]`);
      if (!target) return;

      const vRect = vNode.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      const x1 = vRect.right - canvasRect.left;
      const y1 = vRect.top + vRect.height / 2 - canvasRect.top;
      const x2 = tRect.left - canvasRect.left;
      const y2 = tRect.top + Math.min(20, tRect.height / 2) - canvasRect.top;
      const dx = Math.max(28, (x2 - x1) * 0.45);

      const isScp = target.classList.contains("scp-chip");
      const isHot = vNode.classList.contains("var-changed");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
      path.setAttribute(
        "class",
        `ref-path${isScp ? " ref-path-scp" : ""}${isHot ? " ref-path-hot" : ""}`
      );
      path.setAttribute("marker-end", `url(#${isScp ? "arrow-scp" : "arrow-primary"})`);
      el.jvmArrowsSvg.appendChild(path);
    });
  }

  function renderJvmStage(q) {
    const trace = typeof JVM_TRACES !== "undefined" ? JVM_TRACES[q.id] : null;
    if (!trace || !trace.steps.length) {
      el.jvmMethodArea.innerHTML = '<div class="heap-empty">Tester.class</div>';
      el.jvmStack.innerHTML = '<div class="heap-empty">No JVM trace available.</div>';
      el.jvmHeap.innerHTML = "";
      el.jvmScp.innerHTML = "";
      el.jvmConsoleOut.textContent = "—";
      renderCode(q.code, null);
      return;
    }

    const totalSteps = trace.steps.length;
    if (state.jvmStep[q.id] === undefined) {
      state.jvmStep[q.id] = state.mode === "quiz" ? totalSteps : 1;
    }
    const stepNum = Math.min(Math.max(1, state.jvmStep[q.id]), totalSteps);
    state.jvmStep[q.id] = stepNum;

    const step = trace.steps[stepNum - 1];
    const prevStep = stepNum > 1 ? trace.steps[stepNum - 2] : null;

    el.stepIndicator.textContent = `${stepNum} / ${totalSteps}`;
    el.btnStepPrev.disabled = stepNum <= 1;
    el.btnStepRestart.disabled = stepNum <= 1;
    el.btnStepNext.disabled = stepNum >= totalSteps;
    el.btnStepAll.disabled = stepNum >= totalSteps;

    renderCode(q.code, step.finished ? null : step.line);

    const activeFrame = step.frames.length ? step.frames[step.frames.length - 1] : null;
    const activeMethod = activeFrame ? activeFrame.method : null;

    // Method Area & PC Register
    const methods = trace.methods && trace.methods.length ? trace.methods : ["main(String[])"];
    const classMatch = q.code.match(/\bpublic\s+class\s+(\w+)/);
    const className = classMatch ? classMatch[1] : "Tester";
    el.jvmMethodArea.innerHTML = `
      <div class="class-badge">Class: ${escapeHtml(className)}</div>
      ${methods
        .map((sig) => {
          const mName = sig.split("(")[0];
          const isActive = activeMethod === mName;
          return `<div class="method-item ${isActive ? "method-active" : ""}"><span>${escapeHtml(sig)}</span>${isActive ? "<span>ACTIVE</span>" : ""}</div>`;
        })
        .join("")}
    `;
    el.jvmPcVal.textContent = step.finished ? "Halted" : `Line ${step.line}`;
    el.busPc.textContent = step.finished ? "End" : `L${step.line}`;

    // Map heap address -> list of variable names referencing it
    const addrRefs = {};
    step.frames.forEach((fr) => {
      fr.vars.forEach((v) => {
        if (v.addr) {
          if (!addrRefs[v.addr]) addrRefs[v.addr] = [];
          addrRefs[v.addr].push(`${fr.method}.${v.name}`);
        }
      });
    });

    let anyVarChanged = false;
    let framePushed = Boolean(prevStep && step.frames.length > prevStep.frames.length);
    let framePopped = Boolean(prevStep && step.frames.length < prevStep.frames.length);

    // Stack Area
    if (step.frames.length === 0) {
      el.jvmStack.innerHTML =
        '<div class="heap-empty">main() returned — all stack frames popped.</div>';
    } else {
      el.jvmStack.innerHTML = step.frames
        .map((fr, fIdx) => {
          const prevFrame =
            prevStep && prevStep.frames[fIdx] && prevStep.frames[fIdx].method === fr.method
              ? prevStep.frames[fIdx]
              : null;
          const prevVars = {};
          if (prevFrame) {
            prevFrame.vars.forEach((pv) => {
              prevVars[pv.name] = { sig: pv.addr ? `${pv.addr}:${pv.text}` : pv.text, text: pv.text, addr: pv.addr };
            });
          }

          const varsHtml = fr.vars.length
            ? fr.vars
                .map((v) => {
                  const curSig = v.addr ? `${v.addr}:${v.text}` : v.text;
                  const prevEntry = prevVars[v.name];
                  const changed = !prevFrame || !prevEntry || prevEntry.sig !== curSig;
                  if (changed) anyVarChanged = true;

                  const deltaHtml =
                    prevEntry && prevEntry.sig !== curSig
                      ? `<span class="var-delta">${escapeHtml(prevEntry.addr ? "@" + prevEntry.addr : prevEntry.text)} →</span>`
                      : "";

                  const valMarkup = v.addr
                    ? `<span class="addr-badge">@${escapeHtml(v.addr)}</span>`
                    : `<span class="var-val">${escapeHtml(v.text)}</span>`;
                  return `
                    <div class="var-row ${changed ? "var-changed" : ""}" ${v.addr ? `data-addr="${escapeHtml(v.addr)}"` : ""}>
                      <span><span class="var-type">${escapeHtml(v.type)}</span><span class="var-name">${escapeHtml(v.name)}</span></span>
                      <span>${deltaHtml}${valMarkup}</span>
                    </div>`;
                })
                .join("")
            : '<div class="heap-empty">No local variables in scope yet</div>';

          const isTop = fIdx === step.frames.length - 1;
          return `
            <div class="stack-frame ${isTop ? "top-frame" : ""}">
              <div class="frame-head">
                <span>${escapeHtml(fr.method)}()</span>
                <span class="frame-line">PC: line ${fr.line}</span>
              </div>
              <div class="var-list">${varsHtml}</div>
            </div>`;
        })
        .join("");
    }

    // Separate Object Heap vs String Constant Pool (SCP)
    const prevHeapMap = {};
    if (prevStep) {
      prevStep.heap.forEach((ph) => {
        prevHeapMap[ph.addr] = ph;
      });
    }

    const scpLive = step.heap.filter((h) => h.kind === "string" && h.pool === "scp");
    const objectHeap = step.heap.filter((h) => !(h.kind === "string" && h.pool === "scp"));

    let anyHeapMutated = false;

    if (objectHeap.length === 0) {
      el.jvmHeap.innerHTML =
        '<div class="heap-empty">No runtime heap objects (arrays / new Strings).</div>';
    } else {
      el.jvmHeap.innerHTML = objectHeap
        .map((h) => {
          const prevH = prevHeapMap[h.addr];
          if (!prevH) anyHeapMutated = true;
          const refs = addrRefs[h.addr] ? addrRefs[h.addr].join(", ") : "GC eligible";
          let bodyHtml = "";

          if (h.kind === "array") {
            const cells = (h.items || [])
              .map((val, idx) => {
                const mutated = prevH && prevH.items && prevH.items[idx] !== val;
                if (mutated) anyHeapMutated = true;
                return `
                  <div class="heap-cell ${mutated ? "cell-mutated" : ""}">
                    <span class="cell-idx">[${idx}]</span>
                    <span class="cell-val">${escapeHtml(val)}</span>
                  </div>`;
              })
              .join("");
            bodyHtml = `<div class="heap-arr">${cells}</div>`;
          } else if (h.kind === "2d-array") {
            const rowsHtml = (h.rows || [])
              .map((row, rIdx) => {
                const tds = row
                  .map((cell, cIdx) => {
                    const mutated =
                      prevH &&
                      prevH.rows &&
                      prevH.rows[rIdx] &&
                      prevH.rows[rIdx][cIdx] !== cell;
                    if (mutated) anyHeapMutated = true;
                    return `<td class="${mutated ? "cell-mutated" : ""}">${escapeHtml(cell)}</td>`;
                  })
                  .join("");
                return `<tr>${tds}</tr>`;
              })
              .join("");
            bodyHtml = `<table class="heap-matrix"><tbody>${rowsHtml}</tbody></table>`;
          } else if (h.kind === "string") {
            bodyHtml = `<div class="heap-str-val">"${escapeHtml(h.value || "")}"</div>`;
          }

          return `
            <div class="heap-obj" data-addr="${escapeHtml(h.addr)}">
              <div class="heap-obj-head">
                <span><span class="addr-badge">@${escapeHtml(h.addr)}</span> <span class="heap-type">${escapeHtml(h.kind === "string" ? "String (heap)" : h.type || h.kind)}</span></span>
                <span class="heap-refs">← ${escapeHtml(refs)}</span>
              </div>
              ${bodyHtml}
            </div>`;
        })
        .join("");
    }

    // String Constant Pool (SCP)
    const liveScpVals = new Set(scpLive.map((h) => h.value));
    const idleLiterals = (trace.scpLiterals || []).filter((lit) => !liveScpVals.has(lit));

    if (scpLive.length === 0 && idleLiterals.length === 0) {
      el.jvmScp.innerHTML = '<div class="heap-empty">No String literals in constant pool.</div>';
    } else {
      const liveChips = scpLive
        .map((h) => {
          const refs = addrRefs[h.addr] ? addrRefs[h.addr].join(", ") : "pooled";
          return `
            <div class="scp-chip scp-linked" data-addr="${escapeHtml(h.addr)}">
              <span class="addr-badge">@${escapeHtml(h.addr)}</span>
              <span class="heap-str-val">"${escapeHtml(h.value)}"</span>
              <span class="heap-refs">← ${escapeHtml(refs)}</span>
            </div>`;
        })
        .join("");

      const idleChips = idleLiterals
        .map(
          (lit) =>
            `<div class="scp-chip scp-idle"><span class="heap-str-val">"${escapeHtml(lit)}"</span><span class="subbox-sub">literal</span></div>`
        )
        .join("");

      el.jvmScp.innerHTML = liveChips + idleChips;
    }

    // Execution Bus & Activity Badge
    const printedNow = prevStep && step.out !== prevStep.out;
    el.busLoader.classList.toggle("bus-active", stepNum === 1);
    el.busMethod.classList.toggle("bus-active", Boolean(activeMethod));
    el.busStack.classList.toggle("bus-active", framePushed || framePopped || anyVarChanged);
    el.busEngine.classList.toggle("bus-active", !step.finished);
    el.busHeap.classList.toggle("bus-active", anyHeapMutated || step.heap.length > 0);

    let eventText = `Line ${step.line} · ${activeMethod ? activeMethod + "()" : "Done"}`;
    if (step.finished) eventText = "Execution complete · main() popped";
    else if (framePushed) eventText = `Call ${activeMethod}() pushed onto Stack`;
    else if (framePopped) eventText = `Returned to ${activeMethod}()`;
    else if (printedNow) eventText = "Console output written";
    else if (anyHeapMutated) eventText = "Heap memory updated";
    else if (anyVarChanged) eventText = "Stack variable updated";
    el.jvmEventBadge.textContent = eventText;

    const outText = step.out ? step.out.replace(/\n$/, "") : "";
    const infNote =
      trace.truncated && stepNum === totalSteps
        ? q.topic === "collections"
          ? "  [trace capped after 45 steps]"
          : "  [∞ infinite loop]"
        : "";
    el.jvmConsoleOut.textContent = (outText || "—") + infNote;

    requestAnimationFrame(drawJvmArrows);
  }

  function renderTableStage(q) {
    renderCode(q.code, null);
    const totalRows = q.traceRows.length;
    if (state.traceStep[q.id] === undefined) {
      state.traceStep[q.id] = state.mode === "quiz" ? totalRows : 1;
    }
    const visibleCount = Math.min(Math.max(1, state.traceStep[q.id]), totalRows);
    state.traceStep[q.id] = visibleCount;

    el.stepIndicator.textContent = `Step ${visibleCount} / ${totalRows}`;
    el.btnStepPrev.disabled = visibleCount <= 1;
    el.btnStepRestart.disabled = visibleCount <= 1;
    el.btnStepNext.disabled = visibleCount >= totalRows;
    el.btnStepAll.disabled = visibleCount >= totalRows;

    const thead = el.traceTable.querySelector("thead");
    const tbody = el.traceTable.querySelector("tbody");
    thead.innerHTML = `<tr>${q.traceHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
    tbody.innerHTML = q.traceRows
      .slice(0, visibleCount)
      .map((row, idx) => {
        const isCurrent = idx === visibleCount - 1 && visibleCount < totalRows;
        return `<tr class="${isCurrent ? "step-current" : ""}">${row
          .map((cell) => `<td>${escapeHtml(cell)}</td>`)
          .join("")}</tr>`;
      })
      .join("");
  }

  function renderTrace(q) {
    const isJvm = state.traceView === "jvm";
    el.jvmStage.classList.toggle("hidden", !isJvm);
    el.tableStage.classList.toggle("hidden", isJvm);
    el.btnPlayJvm.classList.toggle("hidden", !isJvm);
    el.selectSpeed.classList.toggle("hidden", !isJvm);

    el.btnViewJvm.classList.toggle("active", isJvm);
    el.btnViewTable.classList.toggle("active", !isJvm);
    el.btnViewJvm.setAttribute("aria-selected", String(isJvm));
    el.btnViewTable.setAttribute("aria-selected", String(!isJvm));

    if (isJvm) {
      renderJvmStage(q);
    } else {
      stopAutoPlay();
      renderTableStage(q);
    }
  }

  function render() {
    if (el.mcqCount) {
      el.mcqCount.textContent = String(QUESTIONS.length);
    }
    syncTimer();
    renderProgressBar();
    renderQuestionsDirectory();

    const showingDirectory = state.activeTab === "questions";
    el.questionsPanel.classList.toggle("hidden", !showingDirectory);
    el.workspace.classList.toggle("hidden", showingDirectory);
    if (el.shortcutsHint) {
      el.shortcutsHint.classList.toggle("hidden", showingDirectory);
    }
    if (showingDirectory) {
      el.scoreBanner.classList.add("hidden");
      el.tracePanel.classList.add("hidden");
      el.boardPanel.classList.add("hidden");
      return;
    }

    renderScoreBanner();

    if (state.filtered.length === 0) {
      el.qNumber.textContent = "—";
      el.qLevel.textContent = "";
      el.qLevel.className = "tag tag-level";
      el.qTopic.textContent = "";
      el.qFocus.textContent = "";
      el.qPrompt.textContent = "No questions match the selected filters.";
      el.codeWrapper.classList.add("hidden");
      el.qCode.textContent = "";
      el.optionsList.innerHTML = "";
      el.expPanel.classList.add("hidden");
      el.tracePanel.classList.add("hidden");
      el.boardPanel.classList.add("hidden");
      el.btnPrev.disabled = true;
      el.btnNext.disabled = true;
      el.btnReveal.classList.add("hidden");
      el.btnSubmitQuiz.classList.add("hidden");
      el.btnFlag.classList.add("hidden");
      el.answeredStatus.textContent = "";
      return;
    }

    el.codeWrapper.classList.remove("hidden");
    el.btnFlag.classList.remove("hidden");

    const q = state.filtered[state.currentIdx];
    const picked = state.selections[q.id];
    const order = getOptionOrder(q);
    const isRevealed =
      (state.mode === "discussion" && Boolean(state.revealed[q.id])) ||
      (state.mode === "quiz" && state.quizSubmitted);

    el.qNumber.textContent = `Q${q.id}`;
    el.qLevel.textContent = q.level;
    el.qLevel.className = `tag tag-level ${q.level}`;
    el.qTopic.textContent = q.topicLabel;
    el.qFocus.textContent = q.focus;
    el.qPrompt.textContent = q.prompt;

    // Sync Editor Board & Code Annotation Canvas with current question
    el.boardPanel.classList.toggle("hidden", !state.boardOpen);
    el.boardPanel.classList.toggle("board-fullscreen", state.boardOpen && state.boardFullscreen);
    if (el.boardBody && el.boardRefPane && el.btnBoardSplit) {
      el.boardBody.classList.toggle("no-split", !state.boardSplit);
      el.boardRefPane.classList.toggle("hidden", !state.boardSplit);
      el.btnBoardSplit.setAttribute("aria-pressed", String(state.boardSplit));
    }
    if (el.boardRefTitle) el.boardRefTitle.textContent = `Q${q.id} · ${q.level} · ${q.topicLabel}`;
    if (el.boardRefPrompt) el.boardRefPrompt.textContent = q.prompt;
    if (el.boardRefCode) {
      el.boardRefCode.innerHTML = q.code
        .split("\n")
        .map((line, idx) => `<span class="code-line"><span class="line-num">${String(idx + 1).padStart(2, " ")}</span>${highlightJavaLine(line)}</span>`)
        .join("");
    }
    if (el.boardRefOpts) {
      el.boardRefOpts.innerHTML = order
        .map((origIdx, dIdx) => `<div class="board-ref-opt"><strong>${LETTERS[dIdx]})</strong> ${escapeHtml(q.options[origIdx])}</div>`)
        .join("");
    }
    if (el.btnToggleBoard) {
      el.btnToggleBoard.setAttribute("aria-pressed", String(state.boardOpen));
    }
    if (el.boardQBadge) {
      el.boardQBadge.textContent = `Q${q.id}`;
    }
    if (el.btnBoardPrev) el.btnBoardPrev.disabled = state.currentIdx === 0;
    if (el.btnBoardNext) el.btnBoardNext.disabled = state.currentIdx >= state.filtered.length - 1;
    if (mainBoard) {
      mainBoard.setQuestion(q.id);
      if (state.boardOpen) {
        requestAnimationFrame(() => mainBoard.resize());
      }
    }
    if (codeBoard) {
      codeBoard.setQuestion(q.id);
      requestAnimationFrame(() => codeBoard.resize());
    }

    const isFlagged = state.flagged.has(q.id);
    el.btnFlag.setAttribute("aria-pressed", String(isFlagged));
    el.btnFlag.querySelector("span").textContent = isFlagged ? "Flagged" : "Flag";

    renderCode(q.code, null);

    // Options (respecting optional shuffle)
    el.optionsList.innerHTML = "";
    let displayCorrectLetter = "";
    let displayPickedLetter = "";

    order.forEach((origIdx, displayIdx) => {
      const optText = q.options[origIdx];
      if (origIdx === q.correctIndex) displayCorrectLetter = LETTERS[displayIdx];
      if (origIdx === picked) displayPickedLetter = LETTERS[displayIdx];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (isRevealed) {
        if (origIdx === q.correctIndex) {
          btn.classList.add("correct");
        } else if (picked === origIdx) {
          btn.classList.add("wrong");
        }
      } else if (picked === origIdx) {
        btn.classList.add("selected");
      }

      if (state.mode === "quiz" && state.quizSubmitted) {
        btn.disabled = true;
      }

      btn.innerHTML = `<span class="option-key">${LETTERS[displayIdx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => {
        state.selections[q.id] = origIdx;
        render();
      });
      el.optionsList.appendChild(btn);
    });

    el.btnPrev.disabled = state.currentIdx === 0;
    el.btnNext.disabled = state.currentIdx >= state.filtered.length - 1;

    const answeredInSession = state.filtered.filter(
      (item) => state.selections[item.id] !== undefined
    ).length;

    if (state.mode === "discussion") {
      el.btnReveal.classList.remove("hidden");
      el.btnSubmitQuiz.classList.add("hidden");
      el.btnReveal.textContent = isRevealed ? "Hide Trace" : "Check & Trace";
      el.answeredStatus.textContent =
        picked !== undefined ? `Selected: ${displayPickedLetter}` : "Pick an option or reveal trace";
    } else {
      el.btnReveal.classList.add("hidden");
      el.btnSubmitQuiz.classList.toggle("hidden", state.quizSubmitted);
      el.answeredStatus.textContent = `${answeredInSession} of ${state.filtered.length} answered`;
    }

    if (isRevealed) {
      el.expPanel.classList.remove("hidden");
      el.tracePanel.classList.remove("hidden");
      const correctLabel = `${displayCorrectLetter}) ${q.options[q.correctIndex]}`;
      if (picked === undefined) {
        el.expVerdict.className = "exp-verdict info";
        el.expVerdict.textContent = `Answer: ${correctLabel}`;
      } else if (picked === q.correctIndex) {
        el.expVerdict.className = "exp-verdict ok";
        el.expVerdict.textContent = `Correct (${correctLabel})`;
      } else {
        el.expVerdict.className = "exp-verdict bad";
        el.expVerdict.textContent = `Selected ${displayPickedLetter}, Correct: ${correctLabel}`;
      }

      el.expText.textContent = q.explanation;
      renderTrace(q);
    } else {
      stopAutoPlay();
      el.expPanel.classList.add("hidden");
      el.tracePanel.classList.add("hidden");
    }
  }

  function updateNavTabs() {
    const isQuestions = state.activeTab === "questions";
    const isDiscussion = !isQuestions && state.mode === "discussion";
    const isQuiz = !isQuestions && state.mode === "quiz";

    el.btnDiscussion.classList.toggle("active", isDiscussion);
    el.btnQuiz.classList.toggle("active", isQuiz);
    el.btnQuestionsTab.classList.toggle("active", isQuestions);

    el.btnDiscussion.setAttribute("aria-selected", String(isDiscussion));
    el.btnQuiz.setAttribute("aria-selected", String(isQuiz));
    el.btnQuestionsTab.setAttribute("aria-selected", String(isQuestions));
  }

  function setMode(newMode) {
    stopAutoPlay();
    state.mode = newMode;
    state.activeTab = "question";
    updateNavTabs();
    render();
  }

  function openQuestionsTab() {
    stopAutoPlay();
    state.activeTab = "questions";
    updateNavTabs();
    render();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // Ignore storage errors
    }
    if (el.iconTheme) {
      el.iconTheme.innerHTML =
        theme === "dark"
          ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    if (typeof mainBoard !== "undefined" && mainBoard) mainBoard.redraw();
  }

  // Initialize Editor Board & Code Annotation Canvas controllers
  const mainBoard =
    typeof createBoardController === "function" && el.boardCanvas
      ? createBoardController({
          canvas: el.boardCanvas,
          baseCanvas: el.boardCanvasBase,
          onStateChange: ({ canUndo, canRedo }) => {
            if (el.btnBoardUndo) el.btnBoardUndo.disabled = !canUndo;
            if (el.btnBoardRedo) el.btnBoardRedo.disabled = !canRedo;
          }
        })
      : null;

  const codeBoard =
    typeof createBoardController === "function" && el.codeInkCanvas
      ? createBoardController({
          canvas: el.codeInkCanvas,
          getTheme: () => "dark",
          onStateChange: ({ count }) => {
            if (el.btnCodeClear) {
              el.btnCodeClear.classList.toggle("hidden", !state.codeAnnotating && count === 0);
            }
          }
        })
      : null;

  if (codeBoard) {
    codeBoard.setEnabled(false);
    codeBoard.setColor("#fbbf24");
    codeBoard.setSize(2.5);
  }

  function resetAll() {
    stopAutoPlay();
    state.selections = {};
    state.revealed = {};
    state.traceStep = {};
    state.jvmStep = {};
    state.optionMaps = {};
    state.quizSubmitted = false;
    state.timerSeconds = 0;
    state.currentIdx = 0;
    if (mainBoard) mainBoard.clearAllQuestions();
    if (codeBoard) codeBoard.clearAllQuestions();
    render();
  }

  function toggleFlag() {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    if (state.flagged.has(q.id)) {
      state.flagged.delete(q.id);
    } else {
      state.flagged.add(q.id);
    }
    saveFlags(state.flagged);
    if (state.sessionLimit === "flagged") {
      applyFilters(false);
    } else {
      render();
    }
  }

  // Event listeners
  el.btnDiscussion.addEventListener("click", () => setMode("discussion"));
  el.btnQuiz.addEventListener("click", () => setMode("quiz"));
  el.btnQuestionsTab.addEventListener("click", openQuestionsTab);

  el.btnTheme.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  el.btnReset.addEventListener("click", resetAll);
  el.btnRetake.addEventListener("click", resetAll);

  el.filterLevel.addEventListener("change", (e) => {
    state.levelFilter = e.target.value;
    applyFilters(false);
  });

  el.filterTopic.addEventListener("change", (e) => {
    state.topicFilter = e.target.value;
    applyFilters(false);
  });

  el.filterLimit.addEventListener("change", (e) => {
    state.sessionLimit = e.target.value;
    applyFilters(false);
  });

  el.btnShuffleQuestions.addEventListener("click", () => {
    applyFilters(true);
  });

  el.btnShuffleOptions.addEventListener("click", () => {
    state.shuffleOptions = !state.shuffleOptions;
    state.optionMaps = {};
    el.btnShuffleOptions.setAttribute("aria-pressed", String(state.shuffleOptions));
    el.btnShuffleOptions.textContent = state.shuffleOptions
      ? "Shuffle Options: On"
      : "Shuffle Options: Off";
    render();
  });

  el.btnFlag.addEventListener("click", toggleFlag);

  el.btnPrev.addEventListener("click", () => {
    if (state.currentIdx > 0) {
      stopAutoPlay();
      state.currentIdx -= 1;
      render();
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (state.currentIdx < state.filtered.length - 1) {
      stopAutoPlay();
      state.currentIdx += 1;
      render();
    }
  });

  el.btnReveal.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    stopAutoPlay();
    state.revealed[q.id] = !state.revealed[q.id];
    if (state.revealed[q.id]) {
      state.traceStep[q.id] = 1;
      state.jvmStep[q.id] = 1;
    }
    render();
    if (state.revealed[q.id] && state.traceView === "jvm") {
      startAutoPlay(q);
    }
  });

  window.addEventListener("resize", () => {
    if (!el.tracePanel.classList.contains("hidden") && state.traceView === "jvm") {
      drawJvmArrows();
    }
  });

  el.btnViewJvm.addEventListener("click", () => {
    state.traceView = "jvm";
    const q = state.filtered[state.currentIdx];
    if (q) renderTrace(q);
  });

  el.btnViewTable.addEventListener("click", () => {
    state.traceView = "table";
    const q = state.filtered[state.currentIdx];
    if (q) renderTrace(q);
  });

  el.btnPlayJvm.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    if (state.playTimerId) {
      stopAutoPlay();
    } else {
      startAutoPlay(q);
    }
  });

  el.selectSpeed.addEventListener("change", (e) => {
    state.playSpeed = Number(e.target.value) || 750;
    if (state.playTimerId) {
      const q = state.filtered[state.currentIdx];
      if (q) startAutoPlay(q);
    }
  });

  el.btnStepRestart.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    stopAutoPlay();
    if (state.traceView === "jvm") {
      state.jvmStep[q.id] = 1;
    } else {
      state.traceStep[q.id] = 1;
    }
    renderTrace(q);
  });

  el.btnStepPrev.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    stopAutoPlay();
    if (state.traceView === "jvm") {
      state.jvmStep[q.id] = Math.max(1, (state.jvmStep[q.id] || 1) - 1);
    } else {
      state.traceStep[q.id] = Math.max(1, (state.traceStep[q.id] || 1) - 1);
    }
    renderTrace(q);
  });

  el.btnStepNext.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    stopAutoPlay();
    if (state.traceView === "jvm") {
      const trace = typeof JVM_TRACES !== "undefined" ? JVM_TRACES[q.id] : null;
      const maxSteps = trace ? trace.steps.length : 1;
      state.jvmStep[q.id] = Math.min(maxSteps, (state.jvmStep[q.id] || 1) + 1);
    } else {
      state.traceStep[q.id] = Math.min(q.traceRows.length, (state.traceStep[q.id] || 1) + 1);
    }
    renderTrace(q);
  });

  el.btnStepAll.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    stopAutoPlay();
    if (state.traceView === "jvm") {
      const trace = typeof JVM_TRACES !== "undefined" ? JVM_TRACES[q.id] : null;
      state.jvmStep[q.id] = trace ? trace.steps.length : 1;
    } else {
      state.traceStep[q.id] = q.traceRows.length;
    }
    renderTrace(q);
  });

  el.btnSubmitQuiz.addEventListener("click", () => {
    state.quizSubmitted = true;
    render();
  });

  el.btnCopyCode.addEventListener("click", async () => {
    const q = state.filtered[state.currentIdx];
    if (!q || !navigator.clipboard) return;
    await navigator.clipboard.writeText(q.code);
    el.btnCopyCode.textContent = "Copied";
    setTimeout(() => {
      el.btnCopyCode.textContent = "Copy";
    }, 1200);
  });

  // Editor Board & Code Annotation Events
  function toggleBoardOpen() {
    if (state.activeTab === "questions") {
      state.activeTab = "question";
      updateNavTabs();
    }
    state.boardOpen = !state.boardOpen;
    if (!state.boardOpen) {
      state.boardFullscreen = false;
    }
    render();
    if (state.boardOpen && !state.boardFullscreen) {
      el.boardPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  if (el.btnToggleBoard) {
    el.btnToggleBoard.addEventListener("click", toggleBoardOpen);
  }
  if (el.btnBoardClose) {
    el.btnBoardClose.addEventListener("click", () => {
      state.boardOpen = false;
      state.boardFullscreen = false;
      render();
    });
  }
  if (el.btnBoardExpand) {
    el.btnBoardExpand.addEventListener("click", () => {
      state.boardFullscreen = !state.boardFullscreen;
      el.btnBoardExpand.setAttribute("aria-pressed", String(state.boardFullscreen));
      el.btnBoardExpand.textContent = state.boardFullscreen ? "Exit Full" : "Expand";
      render();
    });
  }
  if (el.btnBoardPrev) {
    el.btnBoardPrev.addEventListener("click", () => el.btnPrev.click());
  }
  if (el.btnBoardNext) {
    el.btnBoardNext.addEventListener("click", () => el.btnNext.click());
  }
  if (el.selectBoardPaper) {
    el.selectBoardPaper.addEventListener("change", (e) => {
      el.boardCanvasWrap.className = `board-canvas-wrap paper-${e.target.value}`;
    });
  }

  if (el.boardPanel) {
    el.boardPanel.querySelectorAll(".board-tool").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.boardPanel.querySelectorAll(".board-tool").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (mainBoard) mainBoard.setTool(btn.dataset.tool);
      });
    });

    el.boardPanel.querySelectorAll(".swatch").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.boardPanel.querySelectorAll(".swatch").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (mainBoard) mainBoard.setColor(btn.dataset.color);
      });
    });

    el.boardPanel.querySelectorAll(".board-size").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.boardPanel.querySelectorAll(".board-size").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (mainBoard) mainBoard.setSize(btn.dataset.size);
      });
    });
  }

  if (el.btnBoardPasteQ) {
    el.btnBoardPasteQ.addEventListener("click", () => {
      const q = state.filtered[state.currentIdx];
      if (!q || !mainBoard) return;
      const order = getOptionOrder(q);
      const orderedOptions = order.map((origIdx) => q.options[origIdx]);
      mainBoard.stampQuestion({
        id: q.id,
        level: q.level,
        prompt: q.prompt,
        code: q.code,
        options: orderedOptions
      });
    });
  }
  if (el.btnBoardSplit) {
    el.btnBoardSplit.addEventListener("click", () => {
      state.boardSplit = !state.boardSplit;
      render();
    });
  }
  if (el.btnBoardCopyQ) {
    el.btnBoardCopyQ.addEventListener("click", async () => {
      const q = state.filtered[state.currentIdx];
      if (!q || !navigator.clipboard) return;
      const order = getOptionOrder(q);
      const optsTxt = order.map((origIdx, dIdx) => `${LETTERS[dIdx]}) ${q.options[origIdx]}`).join("\n");
      const fullTxt = `Q${q.id} (${q.level}): ${q.prompt}\n\n${q.code}\n\n${optsTxt}`;
      await navigator.clipboard.writeText(fullTxt);
      el.btnBoardCopyQ.textContent = "Copied";
      setTimeout(() => {
        el.btnBoardCopyQ.textContent = "Copy Q";
      }, 1200);
    });
  }
  if (el.btnBoardUndo) el.btnBoardUndo.addEventListener("click", () => mainBoard && mainBoard.undo());
  if (el.btnBoardRedo) el.btnBoardRedo.addEventListener("click", () => mainBoard && mainBoard.redo());
  if (el.btnBoardClear) el.btnBoardClear.addEventListener("click", () => mainBoard && mainBoard.clear());
  if (el.btnBoardSave) {
    el.btnBoardSave.addEventListener("click", () => {
      const q = state.filtered[state.currentIdx];
      if (mainBoard) mainBoard.exportPng(q ? `java-mcq-q${q.id}-board.png` : "java-mcq-board.png");
    });
  }

  if (el.btnCodeAnnotate) {
    el.btnCodeAnnotate.addEventListener("click", () => {
      state.codeAnnotating = !state.codeAnnotating;
      el.btnCodeAnnotate.setAttribute("aria-pressed", String(state.codeAnnotating));
      el.btnCodeAnnotate.textContent = state.codeAnnotating ? "Done Drawing" : "Annotate";
      el.codeInkCanvas.classList.toggle("annotating", state.codeAnnotating);
      if (el.btnCodeClear) {
        el.btnCodeClear.classList.toggle("hidden", !state.codeAnnotating);
      }
      if (codeBoard) {
        codeBoard.setEnabled(state.codeAnnotating);
        codeBoard.resize();
      }
    });
  }
  if (el.btnCodeClear) {
    el.btnCodeClear.addEventListener("click", () => {
      if (codeBoard) codeBoard.clear();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (
      state.activeTab === "questions" ||
      ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      return;
    }
    if (e.key === "Escape" && state.boardFullscreen) {
      state.boardFullscreen = false;
      el.btnBoardExpand.setAttribute("aria-pressed", "false");
      el.btnBoardExpand.textContent = "Expand";
      render();
      return;
    }
    if (e.key === "ArrowLeft") {
      el.btnPrev.click();
    } else if (e.key === "ArrowRight") {
      el.btnNext.click();
    } else if (e.key.toLowerCase() === "r" && state.mode === "discussion") {
      el.btnReveal.click();
    } else if (e.key.toLowerCase() === "b") {
      toggleBoardOpen();
    } else if (e.key.toLowerCase() === "s") {
      const q = state.filtered[state.currentIdx];
      if (q && (state.revealed[q.id] || (state.mode === "quiz" && state.quizSubmitted))) {
        el.btnStepNext.click();
      }
    } else if (e.key.toLowerCase() === "f") {
      toggleFlag();
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      const q = state.filtered[state.currentIdx];
      if (!q || (state.mode === "quiz" && state.quizSubmitted)) return;
      const order = getOptionOrder(q);
      const origIdx = order[Number(e.key) - 1];
      if (origIdx !== undefined) {
        state.selections[q.id] = origIdx;
        render();
      }
    }
  });

  // Initialize theme from saved preference (default: light)
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else {
      applyTheme("light");
    }
  } catch {
    applyTheme("light");
  }

  render();
})();
