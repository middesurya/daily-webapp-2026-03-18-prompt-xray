import { useState } from 'react';

export default function SectionMap({ sections, sentences }) {
  const [hoveredType, setHoveredType] = useState(null);

  return (
    <div className="space-y-6">
      {/* Visual prompt map */}
      <div>
        <h3 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3">
          Prompt Anatomy
        </h3>
        <div className="flex flex-wrap gap-1.5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          {sentences.map((s, i) => (
            <div
              key={i}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredType(s.type)}
              onMouseLeave={() => setHoveredType(null)}
            >
              <div
                className="h-8 rounded-md flex items-center justify-center text-xs px-2 transition-all duration-200"
                style={{
                  backgroundColor: hoveredType === s.type
                    ? sections.find(sec => sec.type === s.type)?.color + '33'
                    : sections.find(sec => sec.type === s.type)?.color + '18',
                  borderLeft: `3px solid ${sections.find(sec => sec.type === s.type)?.color}`,
                  minWidth: Math.min(Math.max(s.text.length * 2, 40), 200),
                  opacity: hoveredType && hoveredType !== s.type ? 0.35 : 1,
                }}
              >
                <span className="truncate text-slate-300 text-[11px]">
                  {s.text.slice(0, 30)}{s.text.length > 30 ? '...' : ''}
                </span>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-0 mb-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 max-w-xs whitespace-normal shadow-xl">
                <span className="font-semibold" style={{ color: sections.find(sec => sec.type === s.type)?.color }}>
                  {sections.find(sec => sec.type === s.type)?.icon}{' '}
                  {sections.find(sec => sec.type === s.type)?.label}
                </span>
                <br />
                {s.text.slice(0, 120)}{s.text.length > 120 ? '...' : ''}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section legend */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {sections.map((sec) => (
          <div
            key={sec.type}
            className="flex items-center gap-2 p-2.5 rounded-lg transition-all cursor-default"
            style={{
              backgroundColor: hoveredType === sec.type
                ? sec.color + '18' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${hoveredType === sec.type ? sec.color + '44' : 'rgba(255,255,255,0.05)'}`,
            }}
            onMouseEnter={() => setHoveredType(sec.type)}
            onMouseLeave={() => setHoveredType(null)}
          >
            <span className="text-base">{sec.icon}</span>
            <div>
              <div className="text-xs font-semibold" style={{ color: sec.color }}>
                {sec.label}
              </div>
              <div className="text-[10px] text-slate-500">
                {sec.count} segment{sec.count !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
