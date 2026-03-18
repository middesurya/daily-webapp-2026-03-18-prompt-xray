const PRIORITY_STYLES = {
  high: { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', badge: '#ef4444', label: 'High' },
  medium: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', badge: '#f59e0b', label: 'Med' },
  low: { bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.3)', badge: '#3b82f6', label: 'Low' },
};

export default function Suggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
        <span className="text-2xl">✨</span>
        <p className="text-emerald-400 font-semibold mt-2">Great prompt! No major improvements needed.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm uppercase tracking-widest text-slate-500 font-semibold">
        Improvement Suggestions
      </h3>
      {suggestions.map((s, i) => {
        const style = PRIORITY_STYLES[s.priority];
        return (
          <div
            key={i}
            className="flex items-start gap-3 p-4 rounded-xl animate-fade-in-up"
            style={{
              backgroundColor: style.bg,
              border: `1px solid ${style.border}`,
              animationDelay: `${i * 100}ms`,
              opacity: 0,
            }}
          >
            <span
              className="shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mt-0.5"
              style={{ backgroundColor: style.badge + '22', color: style.badge }}
            >
              {style.label}
            </span>
            <p className="text-sm text-slate-300 leading-relaxed">{s.text}</p>
          </div>
        );
      })}
    </div>
  );
}
