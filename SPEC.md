# Prompt X-Ray — Daily Build #1

## Idea Source
- **Origin**: Hacker News Show HN (Reprompt – Score your AI coding prompts with NLP) + GitHub Trending (claude-hud, 1040 stars/day; superpowers framework, 4091 stars/day) + the "vibe coding" explosion across X and dev blogs
- **URLs**: https://github.com/reprompt-dev/reprompt, https://github.com/jarrodwatts/claude-hud
- **Why this idea**: With vibe coding going mainstream (Wikipedia page created March 15, 2026, $4.7B market), millions of developers are writing AI prompts daily but have no visual feedback on prompt quality. Reprompt on HN proved interest in prompt scoring, and claude-hud's viral success shows appetite for developer experience visualization tools. Prompt X-Ray combines both: a beautiful, interactive visual analyzer for AI prompts.

## What It Does
Prompt X-Ray lets you paste any AI prompt and instantly see its anatomy visualized as an interactive diagram. It color-codes sections (context, task, constraints, examples, format), scores each component, gives an overall letter grade (A-F), and provides actionable improvement suggestions. Think of it as a "linter for prompts" with a beautiful UI.

## Target User
Developers using AI coding tools (Claude Code, Cursor, Copilot), prompt engineers, AI enthusiasts, and anyone writing prompts for LLMs who wants to improve their prompt quality.

## Core Features (MVP Scope)
1. **Prompt Analyzer** — Paste a prompt, get instant visual breakdown with color-coded sections (must have)
2. **Score Dashboard** — Overall grade (A-F) with individual scores for clarity, specificity, structure, context, and actionability (must have)
3. **Interactive X-Ray View** — Click on any section to see details and improvement suggestions (must have)
4. **Improvement Suggestions** — Actionable tips to make the prompt better (nice to have)
5. **Share Card** — Generate a shareable image/card of your prompt score (nice to have if time allows)

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: None (100% client-side)
- **Database**: None
- **APIs**: None — all analysis is done with client-side heuristic NLP
- **Deploy**: Vercel (static site)

## Success Criteria
- [x] App runs locally with one command (`npm run dev`)
- [x] Core feature works end-to-end (paste prompt → see visual analysis)
- [x] Has at least 3 basic tests
- [x] README with screenshots/demo
- [x] Deployed on Vercel with live URL
- [x] MIT licensed
