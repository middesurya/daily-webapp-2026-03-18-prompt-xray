# Prompt X-Ray 🔬

![Daily Webapp](https://img.shields.io/badge/Daily_Webapp-Build_%231-blue)
![Built with Claude](https://img.shields.io/badge/Built_with-Claude_Code-orange)
![Deploy](https://img.shields.io/badge/Deployed_on-Vercel-black)
![License](https://img.shields.io/badge/License-MIT-green)
![Tests](https://img.shields.io/badge/Tests-7%20passing-brightgreen)

> Visualize the anatomy of any AI prompt. Get instant scores, color-coded section breakdowns, and actionable improvement suggestions — all 100% client-side.

**🔗 Live Demo**: https://prompt-xray-xi.vercel.app
**💡 Idea Source**: Inspired by [Reprompt on HN](https://github.com/reprompt-dev/reprompt) + [claude-hud trending #1 on GitHub](https://github.com/jarrodwatts/claude-hud) + the vibe coding explosion of March 2026

## What It Does

Paste any AI prompt and instantly see:

- **Visual Anatomy Map** — Color-coded breakdown into 5 section types: Context, Task, Constraints, Examples, and Format
- **5 Dimension Scores** — Clarity, Specificity, Structure, Context, and Actionability (0-100 each)
- **Overall Letter Grade** — A+ through F with animated gauge
- **Smart Suggestions** — Prioritized tips to make your prompt better
- **Prompt Stats** — Word count, character count, sentence count, section coverage

No data leaves your browser. Zero API calls. Runs entirely client-side with heuristic NLP.

## Run Locally

```bash
git clone https://github.com/middesurya/daily-webapp-2026-03-18-prompt-xray.git
cd daily-webapp-2026-03-18-prompt-xray
npm install
npm run dev
```

Open http://localhost:5173 and paste a prompt.

## Run Tests

```bash
npx vitest run
```

7 tests covering: empty input handling, analysis object structure, vague vs. detailed scoring, context detection, example detection, suggestion generation, and grade scaling.

## Tech Stack

- **React 18** + **Vite** — fast dev and builds
- **Tailwind CSS v4** — utility-first styling
- **Vitest** — unit testing
- **Heuristic NLP** — pattern matching and scoring (no AI API dependency)
- **Vercel** — static deployment

## How the Analyzer Works

The prompt analyzer uses pattern-based heuristics to classify each sentence:

1. **Sentence Splitting** — Breaks the prompt into sentences
2. **Classification** — Each sentence is scored against regex patterns for 5 categories (context, task, constraint, example, format)
3. **Scoring** — 5 dimensions are scored (0-100) based on the presence and quality of components
4. **Grading** — Weighted average produces an overall score mapped to a letter grade
5. **Suggestions** — Missing sections and low scores trigger targeted improvement tips

## Project Structure

```
src/
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
├── index.css               # Tailwind + custom animations
├── lib/
│   ├── analyzer.js         # Core prompt analysis engine
│   └── analyzer.test.js    # Tests
└── components/
    ├── GradeCircle.jsx     # Animated grade ring
    ├── ScoreBar.jsx        # Dimension score bars
    ├── SectionMap.jsx      # Interactive prompt anatomy map
    ├── Stats.jsx           # Quick stats grid
    └── Suggestions.jsx     # Improvement suggestions
```

## License

MIT — see [LICENSE](./LICENSE)

---

*Daily Webapp Build #1 — March 18, 2026. Scraped, selected, built, and shipped autonomously with Claude Code.*
