import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

export interface ScreenDefinition {
  id: number;
  shortLabel: string;
  title: string;
}

interface BottomNavBarProps {
  screens: ScreenDefinition[];
  currentIndex: number;
  onSelectScreen: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  screens,
  currentIndex,
  onSelectScreen,
  onPrev,
  onNext,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = screens[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === screens.length - 1;

  return (
    <div className="relative z-40 shrink-0 border-t border-[#8E7A65]/25 bg-[#F7ECE4]/92 backdrop-blur-md px-3 py-1.5">
      {/* Compact Chapter Quick-Jump Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            role="menu"
            aria-label="Invitation screens"
            className="absolute bottom-full left-3 right-3 mb-2 z-40 rounded-2xl border border-[#8E7A65]/35 bg-[#FAF2EB]/98 shadow-xl p-2 grid grid-cols-2 gap-1 max-h-[260px] overflow-y-auto"
          >
            {screens.map((screen, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectScreen(idx);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors min-h-[40px] cursor-pointer ${
                    active
                      ? 'bg-[#2A241F] text-[#F7ECE4] font-semibold'
                      : 'text-[#4E4137] hover:bg-[#EAD8CA]/60'
                  }`}
                >
                  <span className="tabular-nums opacity-70">{idx + 1}.</span>
                  <span className="truncate">{screen.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Previous screen"
          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs uppercase tracking-[0.12em] font-medium text-[#3B3129] hover:bg-[#EAD8CA]/60 disabled:opacity-30 disabled:pointer-events-none transition-colors min-h-[44px] min-w-[68px] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>Prev</span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Select invitation section"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#3B3129] hover:bg-[#EAD8CA]/60 transition-colors min-h-[44px] max-w-[170px] cursor-pointer"
        >
          <span className="tabular-nums text-[11px] text-[#7A6652] font-semibold shrink-0">
            {currentIndex + 1}/{screens.length}
          </span>
          <span aria-hidden="true" className="text-[#8E7A65]">
            ·
          </span>
          <span className="truncate font-medium">{current.shortLabel}</span>
          {menuOpen ? (
            <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#6D5B4E]" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 shrink-0 text-[#6D5B4E]" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          aria-label="Next screen"
          className="inline-flex items-center justify-end gap-1 px-2.5 py-2 rounded-lg text-xs uppercase tracking-[0.12em] font-medium text-[#3B3129] hover:bg-[#EAD8CA]/60 disabled:opacity-30 disabled:pointer-events-none transition-colors min-h-[44px] min-w-[68px] cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};
