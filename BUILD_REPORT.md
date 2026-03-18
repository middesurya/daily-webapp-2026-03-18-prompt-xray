# Build Report — Prompt X-Ray — March 18, 2026

## Metrics
- **Build time**: ~45 minutes (discovery to ship)
- **Lines of code**: ~750 (excluding node_modules)
- **Tests passing**: 7/7
- **Technologies used**: React 18, Vite, Tailwind CSS v4, Vitest
- **Complexity**: Moderate (heuristic NLP + interactive visualization)

## What Went Well
- The heuristic-based analyzer works surprisingly well without any AI API dependency — pattern matching with weighted scoring produces sensible grades
- Tailwind v4 with @tailwindcss/vite plugin is very smooth — no PostCSS config needed
- Vite builds are instant (~100ms) — great for iteration
- The visual anatomy map is engaging and interactive, making prompts tangible
- 100% client-side means zero infrastructure cost and instant deployment

## What Was Hard / Bottlenecks
- Sentence splitting is hard to do perfectly with heuristics — code blocks with periods can confuse the splitter. Resolved by treating it as "good enough" for a POC
- Balancing the scoring algorithm so a genuinely good prompt scores high and a vague one scores low took iteration on weights and thresholds
- Tailwind v4 changed the configuration approach (no more tailwind.config.js) — had to use @theme in CSS instead

## Learnings for Future Builds
- Heuristic NLP is viable for scoring/classification POCs — saves the complexity of AI API integration
- Single-file CSS with @import "tailwindcss" and @theme is the new Tailwind v4 pattern
- Animated SVG circles are great for score visualization — the circumference math is straightforward
- React + Vite + Vercel is the fastest path from zero to deployed for a static webapp

## Idea Quality Assessment
- **Was the idea good?** Yes — prompt engineering is a universal pain point for AI users, and visual feedback is an underserved angle
- **Would someone use this?** Yes, especially developers who write prompts daily. The visual breakdown makes abstract quality concrete
- **What would make it production-ready?** An AI-powered analysis mode (using Claude API for deeper semantic analysis), shareable link generation, prompt history/versioning, and a browser extension for inline prompt analysis
