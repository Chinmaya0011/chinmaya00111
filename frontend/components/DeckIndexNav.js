/**
 * Interactive left-column index and scrubbed progress bar paired with `usePinnedDeck`.
 * Shown on desktop (lg+) where the overlapping card deck is pinned.
 */
export default function DeckIndexNav({ label, items, onSelect }) {
  if (!Array.isArray(items) || items.length < 2) return null;

  return (
    <div data-gsap-header className="hidden lg:block space-y-3 pt-5 border-t border-[#1E2736]">
      <div className="flex items-center justify-between text-[11px] font-terminal uppercase tracking-wider text-[#8B98AA]">
        <span>{label}</span>
        <span>Scroll or Select</span>
      </div>

      <div className="h-0.5 w-full bg-[#1E2736] rounded-full overflow-hidden">
        <div
          data-deck-progress
          className="h-full bg-[#7CB8E8] origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div className="space-y-2 pt-1">
        {items.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            data-deck-tab
            onClick={() => onSelect(idx)}
            className="w-full text-left px-4 py-3 rounded-lg border border-[#1E2736] bg-[#11161F]/70 hover:border-[#7CB8E8]/45 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span data-tab-num className="font-mono text-xs font-bold text-[#8B98AA] shrink-0">
                {item.num}
              </span>
              <span className="font-sans text-sm font-semibold text-[#EEF2F6] truncate">
                {item.title}
              </span>
            </div>
            {item.meta && (
              <span className="text-[11px] font-terminal text-[#8B98AA] shrink-0">
                {item.meta}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
