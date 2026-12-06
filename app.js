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
    traceStep: {},  // { [questionId]: number of visible trace rows }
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
    traceTable: document.getElementById("trace-table"),
    btnStepPrev: document.getElementById("btn-step-prev"),
    btnStepNext: document.getElementById("btn-step-next"),
    btnStepAll: document.getElementById("btn-step-all"),
    stepIndicator: document.getElementById("step-indicator")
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
      /\b(public|class|static|final|void|for|while|do|if|else|switch|case|default|break|continue|new|return|true|false)\b/g,
      '<span class="tok-kw">$1</span>'
    );
    out = out.replace(
      /\b(int|double|char|boolean|String|StringBuilder|Character|Tester|Math|length|System|out|println|print)\b/g,
      '<span class="tok-type">$1</span>'
    );
    out = out.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
    out = out.replace(/__TOK_(\d+)__/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function renderCode(code) {
    const lines = code.split("\n");
    el.qCode.innerHTML = lines
      .map((line, idx) => {
        const num = String(idx + 1).padStart(2, " ");
        return `<span class="code-line"><span class="line-num">${num}</span>${highlightJavaLine(line)}</span>`;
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

  function renderTrace(q) {
    const totalRows = q.traceRows.length;
    if (state.traceStep[q.id] === undefined) {
      state.traceStep[q.id] = state.mode === "quiz" ? totalRows : 1;
    }
    const visibleCount = Math.min(Math.max(1, state.traceStep[q.id]), totalRows);
    state.traceStep[q.id] = visibleCount;

    el.stepIndicator.textContent = `Step ${visibleCount} / ${totalRows}`;
    el.btnStepPrev.disabled = visibleCount <= 1;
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

    const isFlagged = state.flagged.has(q.id);
    el.btnFlag.setAttribute("aria-pressed", String(isFlagged));
    el.btnFlag.querySelector("span").textContent = isFlagged ? "Flagged" : "Flag";

    renderCode(q.code);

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
      el.expPanel.classList.add("hidden");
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
    state.mode = newMode;
    state.activeTab = "question";
    updateNavTabs();
    render();
  }

  function openQuestionsTab() {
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
  }

  function resetAll() {
    state.selections = {};
    state.revealed = {};
    state.traceStep = {};
    state.optionMaps = {};
    state.quizSubmitted = false;
    state.timerSeconds = 0;
    state.currentIdx = 0;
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
      state.currentIdx -= 1;
      render();
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (state.currentIdx < state.filtered.length - 1) {
      state.currentIdx += 1;
      render();
    }
  });

  el.btnReveal.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    state.revealed[q.id] = !state.revealed[q.id];
    if (state.revealed[q.id] && state.traceStep[q.id] === undefined) {
      state.traceStep[q.id] = 1;
    }
    render();
  });

  el.btnStepPrev.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    state.traceStep[q.id] = Math.max(1, (state.traceStep[q.id] || 1) - 1);
    renderTrace(q);
  });

  el.btnStepNext.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    state.traceStep[q.id] = Math.min(q.traceRows.length, (state.traceStep[q.id] || 1) + 1);
    renderTrace(q);
  });

  el.btnStepAll.addEventListener("click", () => {
    const q = state.filtered[state.currentIdx];
    if (!q) return;
    state.traceStep[q.id] = q.traceRows.length;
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

  document.addEventListener("keydown", (e) => {
    if (
      state.activeTab === "questions" ||
      ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      return;
    }
    if (e.key === "ArrowLeft") {
      el.btnPrev.click();
    } else if (e.key === "ArrowRight") {
      el.btnNext.click();
    } else if (e.key.toLowerCase() === "r" && state.mode === "discussion") {
      el.btnReveal.click();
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
