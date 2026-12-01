import React from 'react';
import { sound } from '../utils/audio';

interface PowerSupplyProps {
  isOn: boolean;
  onToggle: () => void;
  currentExperiment: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  voltage: 3 | 6;
  onChangeVoltage: (volts: 3 | 6) => void;
}

export default function PowerSupply({
  isOn,
  onToggle,
  currentExperiment,
  voltage,
  onChangeVoltage,
}: PowerSupplyProps) {
  const handleToggle = () => {
    sound.playSwitch();
    onToggle();
  };

  const handleVoltageSelect = (v: 3 | 6) => {
    if (voltage !== v) {
      sound.playClick();
      onChangeVoltage(v);
    }
  };

  const isVoltageSelectable = currentExperiment === 3;

  return (
    <div
      className={`absolute bottom-[24px] left-[105px] z-10 ${
        isVoltageSelectable ? 'w-[165px]' : 'w-[140px]'
      } bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-3 shadow-[0_12px_24px_rgba(0,0,0,0.2)] select-none text-center font-sans font-bold transition-all duration-300`}
      id="dc-power-supply-panel"
    >
      {/* Title */}
      <div className="text-[10px] text-slate-200 tracking-[0.1em] font-sans font-bold mb-2 uppercase border-b border-slate-800/80 pb-1.5 flex justify-between items-center">
        <span>DC Supply</span>
        <span className="text-[9px] text-orange-400 font-mono font-bold uppercase">
          {voltage}V DC
        </span>
      </div>

      {/* Main control section */}
      <div className="flex justify-between items-center px-0.5 gap-1.5">
        {/* LED & Switch Column */}
        <div className="flex flex-col items-center gap-1.5 flex-1 justify-center">
          {/* LED Indicator */}
          <div className="flex flex-col items-center">
            <span className="text-[7px] text-slate-500 font-bold tracking-wider uppercase mb-0.5">Status</span>
            <div
              className={`w-2 h-2 rounded-full ring-2 transition-all duration-300 ${
                isOn
                  ? 'bg-emerald-400 ring-emerald-500/20 shadow-[0_0_8px_#34d399]'
                  : 'bg-slate-700 ring-slate-800'
              }`}
            />
          </div>

          {/* Toggle Switch */}
          <button
            onClick={handleToggle}
            className={`relative w-11 h-5 rounded-full transition-colors duration-200 cursor-pointer p-0.5 border border-slate-800 ${
              isOn ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-800'
            }`}
          >
            {/* Slide control knob */}
            <div
              className={`w-3.5 h-3.5 bg-white rounded-full shadow-md transition-transform duration-200 ${
                isOn ? 'translate-x-[22px]' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Binding Terminal Jacks Column */}
        {isVoltageSelectable ? (
          <div className="flex gap-2 items-center justify-around shrink-0 ml-1 border-l border-slate-800/80 pl-2">
            {/* 3V Sockets Area */}
            <div 
              onClick={() => handleVoltageSelect(3)}
              className={`flex flex-col items-center p-1 rounded-lg border transition-all duration-200 cursor-pointer ${
                voltage === 3 
                  ? 'bg-slate-800/50 border-orange-500/50 ring-2 ring-orange-500/20' 
                  : 'bg-transparent border-transparent hover:bg-slate-800/30'
              }`}
              title="Click to plug wires into 3V DC outputs"
            >
              <span className="text-[7px] text-slate-400 font-bold mb-1">3V</span>
              <div className="flex gap-1">
                {/* Red Positive Socket */}
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-rose-600 flex items-center justify-center shadow-inner relative">
                  {voltage === 3 && (
                    <div className="w-[18px] h-[4px] bg-red-400/80 absolute rounded-full animate-ping pointer-events-none" />
                  )}
                  <div className="w-1 h-1 rounded-full bg-slate-950" />
                </div>
                {/* Black Negative Socket */}
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 border border-indigo-600 flex items-center justify-center shadow-inner">
                  <div className="w-1 h-1 rounded-full bg-slate-950" />
                </div>
              </div>
              <span className="text-[6.5px] text-slate-500 mt-1 uppercase scale-90 font-mono">Select</span>
            </div>

            {/* 6V Sockets Area */}
            <div 
              onClick={() => handleVoltageSelect(6)}
              className={`flex flex-col items-center p-1 rounded-lg border transition-all duration-200 cursor-pointer ${
                voltage === 6 
                  ? 'bg-slate-800/50 border-orange-500/50 ring-2 ring-orange-500/20' 
                  : 'bg-transparent border-transparent hover:bg-slate-800/30'
              }`}
              title="Click to plug wires into 6V DC outputs"
            >
              <span className="text-[7px] text-slate-400 font-bold mb-1">6V</span>
              <div className="flex gap-1">
                {/* Red Positive Socket */}
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-rose-600 flex items-center justify-center shadow-inner relative">
                  {voltage === 6 && (
                    <div className="w-[18px] h-[4px] bg-red-400/80 absolute rounded-full animate-ping pointer-events-none" />
                  )}
                  <div className="w-1 h-1 rounded-full bg-slate-950" />
                </div>
                {/* Black Negative Socket */}
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 border border-indigo-600 flex items-center justify-center shadow-inner">
                  <div className="w-1 h-1 rounded-full bg-slate-950" />
                </div>
              </div>
              <span className="text-[6.5px] text-slate-500 mt-1 uppercase scale-90 font-mono">Select</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1 items-center justify-around mr-0.5 shrink-0 ml-1 border-l border-slate-800/80 pl-2">
            {/* Positive red jack */}
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-rose-500 border border-rose-600 flex items-center justify-center shadow-inner">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
              </div>
              <span className="text-[8px] text-rose-400 font-bold mt-0.5 scale-90">+</span>
            </div>

            {/* Negative blue jack */}
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 border border-indigo-600 flex items-center justify-center shadow-inner">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
              </div>
              <span className="text-[8px] text-indigo-400 font-bold mt-0.5 scale-90">-</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
