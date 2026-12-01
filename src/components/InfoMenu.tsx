import React from 'react';
import { HelpCircle, Sparkles, AlertCircle, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface InfoMenuProps {
  onClose: () => void;
}

export default function InfoMenu({ onClose }: InfoMenuProps) {
  const handleClose = () => {
    sound.playClick();
    onClose();
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#000000]/70 flex items-center justify-center p-4">
      <div 
        className="w-full max-w-md bg-[#1e1e20] border-2 border-[#525254] rounded-md shadow-[5px_5px_15px_rgba(0,0,0,0.8)] overflow-hidden"
        id="info-menu-modal"
      >
        {/* Title Bar styled retro */}
        <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#4c5564] border-b border-b-[#2c333e]">
          <span className="font-serif font-bold text-yellow-300 text-xs tracking-wider uppercase flex items-center gap-1.5">
            <HelpCircle size={14} className="text-yellow-300" />
            Simulator Guide & Help
          </span>
          <button
            onClick={handleClose}
            className="text-gray-300 hover:text-white hover:bg-gray-700/50 p-0.5 rounded"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 text-gray-200 text-xs sm:text-sm leading-relaxed space-y-4">
          <div>
            <h4 className="font-serif font-black text-yellow-400 text-xs mb-1 uppercase tracking-wide">
              How to Operate:
            </h4>
            <p className="text-gray-300 text-[11px] sm:text-xs">
              Welcome to the Closed Circuit Experiment! This module guides you in constructing and testing a complete DC loop.
            </p>
          </div>

          <div className="space-y-3 font-medium bg-[#131315] p-3 rounded border border-[#2d2d30]">
            <div className="flex gap-2">
              <Sparkles className="text-yellow-400 w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-200 font-bold text-[11px]">Two Interaction Methods:</p>
                <p className="text-gray-400 text-[10px] mt-0.5">
                  1. <strong>Drag & Drop:</strong> Drag any component from the dock on the left and drop it into a matching highlighted gap socket on the board.<br />
                  2. <strong>Simple Click-to-Place:</strong> Click a component in the dock to select it, then click any highlighted gap to place it!
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <AlertCircle className="text-blue-400 w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-200 font-bold text-[11px]">Simulation Mode Controls:</p>
                <p className="text-gray-400 text-[10px] mt-0.5">
                  After placing the Battery, Lamp, and shorting wires, click <strong>SIMULATE</strong>. Turn the DC power supply switch <strong>ON</strong>. Observes how leaving Gap 7 open fails to glow the lamp, while filling it completes the loops and triggers the glow!
                </p>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-gray-500 text-center italic border-t border-[#3a3a3c] pt-3">
            Closed Circuit Simulator v1.0.0 &bull; Built for Interactive Physics Lab
          </div>
        </div>

        {/* Action button */}
        <div className="bg-[#121214] py-2 px-3 border-t border-[#2a2a2c] flex justify-end">
          <button
            onClick={handleClose}
            className="px-4 py-1.5 bg-[#2f7bf2] hover:bg-[#438eff] text-white font-serif font-bold text-xs uppercase border-t border-l border-[#89b4f7] border-b-2 border-b-[#144ba3] border-r-2 border-r-[#144ba3] rounded"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
