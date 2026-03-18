import { useEffect, useState } from 'react';

export default function GradeCircle({ grade, score, gradeColor }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    let frame;
    let start = null;
    const duration = 1200;

    function animate(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(score * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="10"
          />
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke={gradeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 90 90)"
            style={{ transition: 'stroke-dashoffset 0.1s ease-out', filter: `drop-shadow(0 0 8px ${gradeColor}55)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-5xl font-black tracking-tight"
            style={{ color: gradeColor }}
          >
            {grade}
          </span>
          <span className="text-sm text-slate-400 font-mono mt-1">
            {animatedScore}/100
          </span>
        </div>
      </div>
      <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
        Overall Grade
      </span>
    </div>
  );
}
