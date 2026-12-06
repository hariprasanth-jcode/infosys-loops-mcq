# Java Loops — Trainee Internal Evaluation App

Interactive web application containing 70 MCQs (output prediction, find-the-missing-line, `switch`/fall-through, pen-and-paper 1D/2D array tracing, `static` methods, and hard-level `String` programs) across Basic, Intermediate, and Advanced levels for trainee discussions and internal evaluation.

## Features
- **Animated JVM Internals**: Step-by-step & Play/Pause animation of JVM **Stack Area** (call frames & local variables), **Heap Memory** (1D/2D arrays & String objects with address references), active code line highlighting, and live `System.out` console output.
- **Discussion Mode**: Clean split-pane workspace with interactive trace stepper, question flagging, and order/option shuffling.
- **Evaluation Mode**: Timed self-test across custom or full 70-question sessions with level-wise score breakdown.
- **Questions Tab**: Filterable directory view of all 70 questions.
- **Filters & Keyboard Shortcuts**: Filter by difficulty or loop type; navigate with `←` / `→`, reveal with `R`, and pick options with `1`–`4`.

## Deployment (GitHub Actions + GitHub Pages)
Push to `main` and enable **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` automatically deploys the app to GitHub Pages.
