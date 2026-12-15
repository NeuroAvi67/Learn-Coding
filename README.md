# CODEVERSE — Gamified Programming Learning Universe

CODEVERSE is an interactive programming education platform built with React, TypeScript, Vite, and Tailwind CSS. It transforms learning across 10 programming languages into a structured RPG progression experience featuring live browser-based code execution, conceptual quizzes, chapter boss battles, a skill tree, and an engineering project lab.

## Features

- **10 Programming Worlds**: Python, JavaScript, C, C++, Java, HTML, CSS, SQL, TypeScript, and Rust—each with an 8-level progression roadmap (`Level 1 — Initiate` through `Level 8 — Grandmaster`).
- **9-Part Interactive Learning Engine**: Every lesson covers concept explanation, real-world relevance, analogy, syntax breakdown, runnable examples, interactive coding exercise, diagnostic quiz, practical challenge, and completion assessment.
- **Browser-Based Execution Sandboxes**:
  - **JavaScript**: Isolated Web Worker runtime with console capture and loop timeout safety.
  - **TypeScript**: In-browser Sucrase transpilation + isolated Web Worker execution.
  - **Python**: Pyodide WebAssembly Python 3 runtime (with transparent offline reporting if CDN is unreachable).
  - **HTML & CSS**: Live sandboxed `<iframe>` renderer with real `querySelectorAll` and `getComputedStyle` verification.
  - **SQL**: In-browser relational SQL query engine (`SELECT`, `WHERE`, `JOIN`, `GROUP BY`, `ORDER BY`, `LIMIT`, aggregates) over realistic investigation tables.
  - **C, C++, Java, Rust**: Honest Static Syntax & AST Structure Verifier documenting native local compilation commands (`gcc`, `g++`, `javac`, `rustc`) without fabricating execution.
- **Gamification & Progression**: Automatic XP (`+20` Lesson, `+30` Quiz, `+50` Challenge, `+150` Boss, `+250` Project), 8 global ranks, streaks, coins, achievements, daily missions, weekly quests, daily challenges, and skill trees.
- **Persistent Local Storage**: Automatically saves progress to `localStorage` with JSON export/import and confirmed reset. Ready for future cloud-sync adapter integration.

## Local Development

```bash
npm install
npm run dev
```

Run type checking and production build:

```bash
npm run lint
npm run build
```

## Deploying to GitHub Pages (`NeuroAvi67/Learn-Coding`)

This repository is preconfigured for static GitHub Pages hosting (`base: './'` in `vite.config.ts`) and includes `.github/workflows/deploy.yml`:

1. Create an empty repository named **`Learn-Coding`** under **`NeuroAvi67`** on GitHub (`https://github.com/NeuroAvi67/Learn-Coding`).
2. Push this project to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Deploy CODEVERSE"
   git remote add origin https://github.com/NeuroAvi67/Learn-Coding.git
   git push -u origin main
   ```
3. Open **https://github.com/NeuroAvi67/Learn-Coding/settings/pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Once the workflow finishes under the **Actions** tab, the site will be live at:
   `https://neuroavi67.github.io/Learn-Coding/`
