import React from 'react';
import { Menu, ChevronsLeft, ChevronsRight, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface HeaderControlsProps {
  onMenuToggle: () => void;
  onRewind: () => void;
  onFastForward: () => void;
  onExit: () => void;
  title?: string;
}

export default function HeaderControls({
  onMenuToggle,
  onRewind,
  onFastForward,
  onExit,
  title = "Concept of a Closed - Circuit",
}: HeaderControlsProps) {

  const handleAction = (callback: () => void) => {
    sound.playClick();
    callback();
  };

  return (
    <header className="w-full flex items-center justify-between gap-2 px-1 select-none">
      {/* Recessed Beveled Title Box as in Images */}
      <div className="flex-1 max-w-[420px] bg-[#3a3d42] border-2 border-t-[#25272a] border-l-[#25272a] border-b-[#52565c] border-r-[#52565c] py-2 px-6 shadow-inner flex items-center justify-center">
        <h1 className="text-base sm:text-lg font-bold text-[#00d2ff] tracking-wide font-sans text-center truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {title}
        </h1>
      </div>

      {/* Retro Teal Button Toolbar Box with Yellow Action Icons */}
      <div className="bg-[#008080] border-2 border-t-[#00a8a8] border-l-[#00a8a8] border-b-[#005050] border-r-[#005050] p-1.5 flex items-center gap-1.5 shadow-md">
        {/* Menu / Guide button */}
        <button
          onClick={() => handleAction(onMenuToggle)}
          title="App Guide / Info"
          className="flex items-center justify-center w-9 h-8 bg-[#008080] hover:bg-[#009696] active:bg-[#006666] border border-[#00a8a8] text-[#ffff00] font-bold active:scale-95 transition-all"
        >
          <Menu size={20} strokeWidth={3} />
        </button>

        {/* Rewind / Reset button */}
        <button
          onClick={() => handleAction(onRewind)}
          title="Revert / Restart"
          className="flex items-center justify-center w-9 h-8 bg-[#008080] hover:bg-[#009696] active:bg-[#006666] border border-[#00a8a8] text-[#ffff00] font-bold active:scale-95 transition-all"
        >
          <ChevronsLeft size={22} strokeWidth={3} />
        </button>

        {/* Auto Setup / Solved button */}
        <button
          onClick={() => handleAction(onFastForward)}
          title="Auto Setup Board"
          className="flex items-center justify-center w-9 h-8 bg-[#008080] hover:bg-[#009696] active:bg-[#006666] border border-[#00a8a8] text-[#ffff00] font-bold active:scale-95 transition-all"
        >
          <ChevronsRight size={22} strokeWidth={3} />
        </button>

        {/* Exit / Close button */}
        <button
          onClick={() => handleAction(onExit)}
          title="Reset & Exit to Menu"
          className="flex items-center justify-center w-9 h-8 bg-[#008080] hover:bg-[#009696] active:bg-[#006666] border border-[#00a8a8] text-[#ffff00] font-bold active:scale-95 transition-all"
        >
          <X size={20} strokeWidth={3.5} />
        </button>
      </div>
    </header>
  );
}

