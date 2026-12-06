(() => {
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    mode: "discussion", // "discussion" | "quiz"
    activeTab: "question", // "question" | "questions"
    levelFilter: "all",
    topicFilter: "all",
    filtered: [...QUESTIONS],
    currentIdx: 0,
    selections: {}, // { [questionId]: optionIndex }
    revealed: {},   // { [questionId]: boolean }
    quizSubmitted: false
  };

  // DOM refs
  const el = {
    btnDiscussion: document.getElementById("btn-discussion-mode"),
    btnQuiz: document.getElementById("btn-quiz-mode"),
    btnQuestionsTab: document.getElementById("btn-questions-tab"),
    btnTheme: document.getElementById("btn-theme"),
    btnReset: document.getElementById("btn-reset"),
    filterLevel: document.getElementById("filter-level"),
    filterTopic: document.getElementById("filter-topic"),
    questionCounter: document.getElementById("question-counter"),
    questionsPanel: document.getElementById("questions-panel"),
    questionsPanelSubtitle: document.getElementById("questions-panel-subtitle"),
    questionsGrid: document.getElementById("questions-grid"),
    questionCard: document.getElementById("question-card"),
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
    btnCopyCode: document.getElementById("btn-copy-code"),
    optionsList: document.getElementById("options-list"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnReveal: document.getElementById("btn-reveal"),
    btnSubmitQuiz: document.getElementById("btn-submit-quiz"),
    expPanel: document.getElementById("explanation-panel"),
    expVerdict: document.getElementById("exp-verdict"),
    expText: document.getElementById("exp-text"),
    traceTable: document.getElementById("trace-table")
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

  function applyFilters() {
    state.filtered = QUESTIONS.filter((q) => {
      const levelOk = state.levelFilter === "all" || q.level === state.levelFilter;
      const topicOk = state.topicFilter === "all" || q.topic === state.topicFilter;
      return levelOk && topicOk;
    });
    state.currentIdx = 0;
    render();
  }

  function renderQuestionsDirectory() {
    if (el.questionCounter) {
      el.questionCounter.textContent =
        state.filtered.length === 0
          ? "0 matching questions"
          : state.activeTab === "questions"
            ? `${state.filtered.length} Questions`
            : `Question ${state.currentIdx + 1} of ${state.filtered.length}`;
    }

    if (el.questionsPanelSubtitle) {
      el.questionsPanelSubtitle.textContent = `Showing ${state.filtered.length} question${state.filtered.length === 1 ? "" : "s"} — click any card to open`;
    }

    el.questionsGrid.innerHTML = "";
    if (state.filtered.length === 0) {
      el.questionsGrid.innerHTML =
        '<p class="q-tile-focus">No questions match the selected filters.</p>';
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

      tile.innerHTML = `
        <div class="q-tile-top">
          <span class="badge badge-num">Q${q.id}</span>
          <span class="badge badge-level ${escapeHtml(q.level)}">${escapeHtml(q.level)}</span>
          <span class="badge badge-topic">${escapeHtml(q.topicLabel)}</span>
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
    let totalCorrect = 0;
    const byLevel = {
      Basic: { ok: 0, total: 0 },
      Intermediate: { ok: 0, total: 0 },
      Advanced: { ok: 0, total: 0 }
    };

    QUESTIONS.forEach((q) => {
      byLevel[q.level].total += 1;
      if (state.selections[q.id] === q.correctIndex) {
        totalCorrect += 1;
        byLevel[q.level].ok += 1;
      }
    });

    el.scoreValue.textContent = `${totalCorrect} / ${QUESTIONS.length}`;
    el.scoreBreakdown.innerHTML = Object.entries(byLevel)
      .map(
        ([lvl, stat]) =>
          `<span class="breakdown-chip"><strong>${lvl}:</strong> ${stat.ok}/${stat.total}</span>`
      )
      .join("");
  }

  function render() {
    if (el.mcqCount) {
      el.mcqCount.textContent = String(QUESTIONS.length);
    }
    renderQuestionsDirectory();

    const showingDirectory = state.activeTab === "questions";
    el.questionsPanel.classList.toggle("hidden", !showingDirectory);
    el.questionCard.classList.toggle("hidden", showingDirectory);
    if (el.shortcutsHint) {
      el.shortcutsHint.classList.toggle("hidden", showingDirectory);
    }
    if (showingDirectory) {
      el.scoreBanner.classList.add("hidden");
      return;
    }

    renderScoreBanner();

    if (state.filtered.length === 0) {
      el.qPrompt.textContent = "No questions match the selected filters.";
      if (el.codeWrapper) el.codeWrapper.classList.add("hidden");
      el.qCode.textContent = "";
      el.optionsList.innerHTML = "";
      el.expPanel.classList.add("hidden");
      return;
    }

    if (el.codeWrapper) el.codeWrapper.classList.remove("hidden");
    const q = state.filtered[state.currentIdx];
    const picked = state.selections[q.id];
    const isRevealed =
      (state.mode === "discussion" && Boolean(state.revealed[q.id])) ||
      (state.mode === "quiz" && state.quizSubmitted);

    el.qNumber.textContent = `Q${q.id}`;
    el.qLevel.textContent = q.level;
    el.qLevel.className = `badge badge-level ${q.level}`;
    el.qTopic.textContent = q.topicLabel;
    el.qFocus.textContent = q.focus;
    el.qPrompt.textContent = q.prompt;

    renderCode(q.code);

    // Options
    el.optionsList.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (isRevealed) {
        if (idx === q.correctIndex) {
          btn.classList.add("correct");
        } else if (picked === idx) {
          btn.classList.add("wrong");
        }
      } else if (picked === idx) {
        btn.classList.add("selected");
      }

      if (state.mode === "quiz" && state.quizSubmitted) {
        btn.disabled = true;
      }

      btn.innerHTML = `<span class="option-key">${LETTERS[idx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => {
        state.selections[q.id] = idx;
        render();
      });
      el.optionsList.appendChild(btn);
    });

    // Buttons
    el.btnPrev.disabled = state.currentIdx === 0;
    el.btnNext.disabled = state.currentIdx >= state.filtered.length - 1;

    if (state.mode === "discussion") {
      el.btnReveal.classList.remove("hidden");
      el.btnSubmitQuiz.classList.add("hidden");
      el.btnReveal.textContent = isRevealed
        ? "Hide Answer & Dry-Run"
        : "Reveal Answer & Dry-Run";
    } else {
      el.btnReveal.classList.add("hidden");
      el.btnSubmitQuiz.classList.toggle("hidden", state.quizSubmitted);
    }

    // Explanation & Trace
    if (isRevealed) {
      el.expPanel.classList.remove("hidden");
      const correctLabel = `${LETTERS[q.correctIndex]}) ${q.options[q.correctIndex]}`;
      if (picked === undefined) {
        el.expVerdict.className = "exp-verdict info";
        el.expVerdict.textContent = `Correct Answer: ${correctLabel}`;
      } else if (picked === q.correctIndex) {
        el.expVerdict.className = "exp-verdict ok";
        el.expVerdict.textContent = `✓ Correct! Answer: ${correctLabel}`;
      } else {
        el.expVerdict.className = "exp-verdict bad";
        el.expVerdict.textContent = `✗ Selected ${LETTERS[picked]}, Correct Answer: ${correctLabel}`;
      }

      el.expText.textContent = q.explanation;

      const thead = el.traceTable.querySelector("thead");
      const tbody = el.traceTable.querySelector("tbody");
      thead.innerHTML = `<tr>${q.traceHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
      tbody.innerHTML = q.traceRows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
        )
        .join("");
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

  function resetAll() {
    state.selections = {};
    state.revealed = {};
    state.quizSubmitted = false;
    state.currentIdx = 0;
    render();
  }

  // Event listeners
  el.btnDiscussion.addEventListener("click", () => setMode("discussion"));
  el.btnQuiz.addEventListener("click", () => setMode("quiz"));
  el.btnQuestionsTab.addEventListener("click", openQuestionsTab);

  el.btnTheme.addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    el.btnTheme.textContent = next === "dark" ? "☀️" : "🌙";
  });

  el.btnReset.addEventListener("click", resetAll);
  el.btnRetake.addEventListener("click", resetAll);

  el.filterLevel.addEventListener("change", (e) => {
    state.levelFilter = e.target.value;
    applyFilters();
  });

  el.filterTopic.addEventListener("change", (e) => {
    state.topicFilter = e.target.value;
    applyFilters();
  });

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
    render();
  });

  el.btnSubmitQuiz.addEventListener("click", () => {
    state.quizSubmitted = true;
    render();
  });

  el.btnCopyCode.addEventListener("click", async () => {
    const q = state.filtered[state.currentIdx];
    if (!q || !navigator.clipboard) return;
    await navigator.clipboard.writeText(q.code);
    el.btnCopyCode.textContent = "Copied!";
    setTimeout(() => {
      el.btnCopyCode.textContent = "Copy Code";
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
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      const q = state.filtered[state.currentIdx];
      if (!q || (state.mode === "quiz" && state.quizSubmitted)) return;
      state.selections[q.id] = Number(e.key) - 1;
      render();
    }
  });

  render();
})();
