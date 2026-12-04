# Code from Zero

**Free bilingual interactive programming academy | Bezplatná dvojjazyčná interaktivní akademie programování**

[![Open Code from Zero academy / Otevřít akademii](readme-assets/open-academy.svg)](https://michalmachalik.github.io/code-from-zero/)

Learn by doing: short challenges, immediate feedback, real Python execution, XP and unlockable lessons. From the first line of code to advanced computer science and software engineering.

Uč se hraním: krátké výzvy, okamžitá zpětná vazba, skutečný Python, XP a postupné odemykání lekcí. Od úplných základů až po pokročilé počítačové vědy.

## Status / Stav

Beginner course expansion · 27 bilingual lessons · 250 challenges (107 executable Python exercises) · 11-level curriculum.

- 00.01 Computing foundations / Základy informatiky
- 01.01 First Python program / První Python program
- 01.02 Variables / Proměnné
- 01.03–01.12 Operators, types, strings, comparisons, conditions, for/while loops, lists, functions, debugging and final challenge / Operátory, typy, řetězce, porovnávání, podmínky, cykly, seznamy, funkce, ladění a závěrečná výzva
- 01.13–01.23 Input, dictionaries, tuples, sets, slicing, sorting, comprehensions, exceptions, modules, files, JSON, functions, classes and tests / Vstup, slovníky, n-tice, množiny, řezy, řazení, comprehension, výjimky, moduly, soubory, JSON, funkce, třídy a testy
- 01.24–01.26 Calculator, inventory and budget projects / Projekty kalkulačka, sklad a rozpočet
- Multiple choice, fill-in, predict output, executable code exercises; progressive hints with explicit example solution
- Review mistakes after solving them, without duplicate XP; keyboard-friendly Python editor
- Local browser progress, daily streak, XP without duplicate rewards
- No backend or account. Python tasks check actual output, exercise-specific AST requirements, multiple input cases, and (where required) final variable values and independent function return values. This is educational grading, not a proof of correctness or a security boundary.
- Python runs in a Web Worker through pinned Pyodide 314.0.8, loaded from jsDelivr. No code sent to a grading server. First load needs internet.

## Curriculum / Osnova

00 foundations → 01 Python → 02 algorithms and data structures → 03 professional development → 04 databases and backend → 05 web and TypeScript → 06 C#, C++, Rust → 07 systems and security → 08 cloud and architecture → 09 AI and ML → 10 advanced computer science.

Advanced topics branch into specialties. The initial 27 lessons cover foundational computing and beginner Python through practical projects. Later areas remain planned. Existing exercise IDs and earned XP are retained when lessons are expanded.

## Publish / Publikace

In GitHub repository **Settings → Pages**, select **Deploy from a branch → main → /docs → Save**. Expected project URL: https://michalmachalik.github.io/code-from-zero/ (once Pages is enabled). No build is required.

For local development: from the repository root run `python -m http.server 8000 --directory docs` and open http://localhost:8000. Python exercises require a modern browser with WebAssembly and internet connectivity for the runtime.

## Implementation / Implementace

The browser still executes native JavaScript modules on static GitHub Pages. The first strict TypeScript migration moves progress restoration, XP, mastery, unlocking and review-queue logic to [src/progress.ts](src/progress.ts). [docs/progress.js](docs/progress.js) is the generated ES2022 module used by the actual application. Existing progress keys and exercise IDs are unchanged. The remaining rendering code and lesson content are JavaScript; Python exercises continue to run through Pyodide/WebAssembly in a Web Worker.

Development: `npm install --package-lock=false`, `npm run typecheck`, `npm run build:types` after editing TypeScript, `npm run check:types` to verify the committed output, and `npm test`. CI checks the compiler output against the served JavaScript, in addition to Python and browser regressions. TypeScript adds no runtime dependency to the public site.

## Structure / Struktura

- `docs/course.js` — bilingual content, stable exercise IDs, curriculum
- `docs/app.js` — interaction, progress, and grading
- `docs/python-worker.js` — Python execution with time limits
- `docs/python-grader.py` — exercise-specific syntax-tree checks and test cases
- `tests/test_python_grader.py` — regression tests; run `python -m unittest discover -s tests`
- `tests/test_course.py` — validate answers, code solutions and incorrect submissions
- `tests/test_ui.mjs` — simulate the complete bilingual course; run `node tests/test_ui.mjs`
- `tests/test_browser.mjs` — real Chromium and Pyodide browser checks (Playwright)
- `.github/workflows/quality.yml` — automated checks on pushes and pull requests
- `docs/style.css` — responsive visual design
- `docs/index.html` — site entry point
- `docs/terms.html` — terms of use
- `RIGHTS.md` — rights notice

## Rights / Autorská práva

© 2026 MichalMachalik. All rights reserved. Free to study; not open source. See [RIGHTS.md](RIGHTS.md).
