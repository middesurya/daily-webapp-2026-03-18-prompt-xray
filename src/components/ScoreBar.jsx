import { useEffect, useState } from 'react';

const LABELS = {
  clarity: { name: 'Clarity', desc: 'How clear and unambiguous is the prompt?' },
  specificity: { name: 'Specificity', desc: 'How precise and detailed are the requirements?' },
  structure: { name: 'Structure', desc: 'Is the prompt well-organized with sections?' },
  context: { name: 'Context', desc: 'Does the prompt provide background and role?' },
  actionability: { name: 'Actionability', desc: 'How easy is it for the AI to act on this?' },
};

function getBarColor(value) {
  if (value >= 75) return '#10b981';
  if (value >= 50) return '#3b82f6';
  if (value >= 35) return '#f59e0b';
  return '#ef4444';
}

export default function ScoreBar({ dimension, value }) {
  const [width, setWidth] = useState(0);
  const label = LABELS[dimension] || { name: dimension, desc: '' };
  const color = getBarColor(value);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="group">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-sm font-semibold text-slate-200">
          {label.name}
        </span>
        <span
          className="text-sm font-mono font-bold"
          style={{ color }}
        >
          {value}
        </span>
      </div>
      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 12px ${color}44`,
          }}
        />
      </div>
      <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {label.desc}
      </p>
    </div>
  );
}
