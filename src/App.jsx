import { useState, useCallback } from 'react';
import { analyzePrompt } from './lib/analyzer';
import GradeCircle from './components/GradeCircle';
import ScoreBar from './components/ScoreBar';
import SectionMap from './components/SectionMap';
import Suggestions from './components/Suggestions';
import Stats from './components/Stats';

const EXAMPLE_PROMPTS = [
  {
    label: 'Weak prompt',
    text: 'Write me some code for a website.',
  },
  {
    label: 'Medium prompt',
    text: 'You are a frontend developer. Create a responsive landing page for a SaaS product using React and Tailwind CSS. Include a hero section, features grid, and a pricing table. Make it look professional.',
  },
  {
    label: 'Strong prompt',
    text: `You are a senior full-stack engineer with expertise in React, TypeScript, and Node.js.

Task: Create a REST API endpoint for user authentication that supports login and registration.

Requirements:
1. Use Express.js with TypeScript
2. Implement JWT-based authentication with refresh tokens
3. Hash passwords using bcrypt with a cost factor of 12
4. Validate input using Zod schemas
5. Return proper HTTP status codes (201 for creation, 401 for unauthorized)

Constraints:
- Do not use any ORM; write raw SQL queries for PostgreSQL
- Keep the response time under 200ms
- Follow REST naming conventions

Output format: Provide the code in a single TypeScript file with inline comments explaining each section. Include example curl commands to test each endpoint.

Example response structure:
\`\`\`json
{ "token": "jwt...", "refreshToken": "...", "expiresIn": 3600 }
\`\`\``,
  },
];

function App() {
  const [promptText, setPromptText] = useState('');
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = useCallback(() => {
    if (!promptText.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    // Simulate brief analysis time for visual feedback
    setTimeout(() => {
      const analysis = analyzePrompt(promptText);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 800);
  }, [promptText]);

  const handleExample = (text) => {
    setPromptText(text);
    setResult(null);
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/[0.06] backdrop-blur-sm bg-white/[0.02] sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg shadow-lg shadow-indigo-500/20">
              🔬
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">Prompt X-Ray</h1>
              <p className="text-[11px] text-slate-500">Visualize your AI prompt anatomy</p>
            </div>
          </div>
          <a
            href="https://github.com/middesurya/daily-webapp-2026-03-18-prompt-xray"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Input Section */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
              See inside your prompt
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              Paste any AI prompt below and get an instant visual breakdown of its anatomy,
              quality scores, and actionable improvement suggestions.
            </p>
          </div>

          {/* Example buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            <span className="text-xs text-slate-600 self-center mr-1">Try:</span>
            {EXAMPLE_PROMPTS.map((ex) => (
              <button
                key={ex.label}
                onClick={() => handleExample(ex.text)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all"
              >
                {ex.label}
              </button>
            ))}
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Paste your AI prompt here..."
              rows={8}
              className="w-full p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-slate-200 text-sm leading-relaxed resize-y focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 placeholder:text-slate-600 font-mono transition-all"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <span className="text-xs text-slate-600 font-mono">
                {promptText.length > 0 ? `${promptText.split(/\s+/).filter(Boolean).length} words` : ''}
              </span>
              <button
                onClick={handleAnalyze}
                disabled={!promptText.trim() || isAnalyzing}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:hover:scale-100 transition-all flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    🔬 X-Ray
                    <span className="text-[10px] opacity-60">(⌘↵)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scan line animation */}
        {isAnalyzing && (
          <div className="relative h-1 rounded-full bg-white/5 overflow-hidden mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-full animate-pulse" />
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-8 animate-fade-in-up">
            {/* Top row: Grade + Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Grade circle */}
              <div className="flex justify-center items-center p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <GradeCircle
                  grade={result.grade}
                  score={result.overall}
                  gradeColor={result.gradeColor}
                />
              </div>

              {/* Score bars */}
              <div className="md:col-span-2 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-4">
                <h3 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-4">
                  Dimension Scores
                </h3>
                {Object.entries(result.scores).map(([dim, val]) => (
                  <ScoreBar key={dim} dimension={dim} value={val} />
                ))}
              </div>
            </div>

            {/* Stats */}
            <Stats stats={result.stats} />

            {/* Section Map */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <SectionMap sections={result.sections} sentences={result.sentences} />
            </div>

            {/* Suggestions */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <Suggestions suggestions={result.suggestions} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span>
            Built autonomously with Claude Code — Daily Webapp Build #1
          </span>
          <span>
            March 18, 2026 · MIT License · No data sent to any server
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
