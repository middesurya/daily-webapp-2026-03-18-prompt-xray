export default function Stats({ stats }) {
  const items = [
    { label: 'Words', value: stats.wordCount, icon: '📝' },
    { label: 'Characters', value: stats.charCount, icon: '🔤' },
    { label: 'Sentences', value: stats.sentenceCount, icon: '📄' },
    { label: 'Sections', value: `${stats.sectionCount}/5`, icon: '🧩' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
        >
          <span className="text-lg">{item.icon}</span>
          <span className="text-lg font-bold text-slate-200 font-mono mt-1">
            {item.value}
          </span>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
