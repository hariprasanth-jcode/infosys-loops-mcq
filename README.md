# Java Loops — Trainee Internal Evaluation App

Interactive web application containing 70 MCQs (output prediction, find-the-missing-line, `switch`/fall-through, pen-and-paper 1D/2D array tracing, `static` methods, and hard-level `String` / `StringBuilder` programs) across Basic, Intermediate, and Advanced levels for trainee discussions and internal evaluation.

## Features
- **Discussion Mode**: Present questions one by one, highlight trainee picks, and reveal answers with a step-by-step dry-run trace table.
- **Evaluation Mode**: Self-test across all 70 questions with level-wise score breakdown.
- **Filters & Keyboard Shortcuts**: Filter by difficulty or loop type; navigate with `←` / `→`, reveal with `R`, and pick options with `1`–`4`.

## Deployment (GitHub Actions + GitHub Pages)
Push to `main` and enable **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` automatically deploys the app to GitHub Pages.
