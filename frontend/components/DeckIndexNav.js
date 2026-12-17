/**
 * Interactive left-column index and scrubbed progress bar paired with `usePinnedDeck`.
 * Shown on desktop (lg+) where the overlapping card deck is pinned.
 */
export default function DeckIndexNav({ label, items, onSelect }) {
  if (!Array.isArray(items) || items.length < 2) return null;

  return (
    <div data-gsap-header className="hidden lg:block space-y-3 pt-5 border-t border-[#E7E5E0]">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#5C5B56]">
        <span>{label}</span>
        <span>Scroll or Select</span>
      </div>

      <div className="h-0.5 w-full bg-[#E7E5E0] rounded-full overflow-hidden">
        <div
          data-deck-progress
          className="h-full bg-[#365CF5] origin-left"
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
            className="w-full text-left px-4 py-3 rounded-xl border border-[#E7E5E0] bg-white/60 hover:border-[#365CF5]/45 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span data-tab-num className="font-mono text-xs font-bold text-[#5C5B56] shrink-0">
                {item.num}
              </span>
              <span className="font-sans text-sm font-semibold text-[#171717] truncate">
                {item.title}
              </span>
            </div>
            {item.meta && (
              <span className="text-[11px] font-mono text-[#5C5B56] shrink-0">
                {item.meta}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
