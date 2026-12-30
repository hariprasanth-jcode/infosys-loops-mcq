# Java Loops — Trainee Internal Evaluation App

Interactive web application containing 160 MCQs (output prediction, find-the-missing-line, `switch`/fall-through, pen-and-paper 1D/2D array tracing, `static` methods, hard-level `String` programs, and Java Collections — `ArrayList`, `LinkedList`, `ArrayDeque`, `HashSet`, and `HashMap` including time-complexity & iterator/concurrency edge cases) across Basic, Intermediate, and Advanced levels for trainee discussions and internal evaluation.

## Features
- **Animated JVM Internals**: Step-by-step & Play/Pause animation of JVM **Method Area**, **Stack Area**, **Object Heap**, and **String Constant Pool (SCP)** with animated pointer arrows and live `System.out` output.
- **iPad Editor Board & Code Annotator**: Apple Pencil / touch-ready whiteboard (`Pen`, `Highlight`, `Arrow`, `Box`, `Eraser`, `Dots`/`Grid`/`Ruled`/`Blank` paper, `Undo`/`Redo`, `Expand` fullscreen, `PNG` export) plus direct ink annotation over `Tester.java`, saved per question.
- **Discussion Mode**: Clean split-pane workspace with interactive trace stepper, question flagging, and order/option shuffling.
- **Evaluation Mode**: Timed self-test across custom or full 160-question sessions with level-wise score breakdown.
- **Questions Tab**: Filterable directory view of all 160 questions.
- **Filters & Keyboard Shortcuts**: Filter by difficulty or loop type; navigate with `←` / `→`, reveal with `R`, and pick options with `1`–`4`.

## Deployment (GitHub Actions + GitHub Pages)
Push to `main` and enable **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` automatically deploys the app to GitHub Pages.
