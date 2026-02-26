export function FloatingSectionNav({ sections = [], active, onChange }) {
  return (
    <div className="sticky top-4 z-30 bg-white/80 backdrop-blur-md border border-amber-100 rounded-full px-3 py-2 flex gap-2 overflow-x-auto">
      {sections.map((section) => (
        <button
          key={section}
          onClick={() => onChange(section)}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
            active === section ? 'bg-gold text-white' : 'bg-white text-zinc-600 border border-zinc-200'
          }`}
        >
          {section}
        </button>
      ))}
    </div>
  );
}
