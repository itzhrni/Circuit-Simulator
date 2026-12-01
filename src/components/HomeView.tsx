import React from 'react';
import { Play, Sparkles, Sliders, Layers, Flame, Zap, Cpu } from 'lucide-react';
import { sound } from '../utils/audio';

interface HomeViewProps {
  onSelectExperiment: (id: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8) => void;
}

export default function HomeView({ onSelectExperiment }: HomeViewProps) {
  const handleSelect = (id: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8) => {
    sound.playSuccess();
    onSelectExperiment(id);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-4 sm:p-6 text-slate-800" id="home-view-container">
      {/* Visual Tech Main Header */}
      <div className="text-center mb-8 max-w-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 font-bold text-[10px] uppercase tracking-wider mb-3 shadow-sm">
          <Sparkles size={11} className="animate-pulse" />
          Interactive Science Lab
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase drop-shadow">
          Motherboard Physics Lab
        </h2>
        <p className="text-sm text-slate-300 mt-2 font-medium">
          Align masks, position electronic components on the motherboard sockets, and observe instant current flow.
        </p>
      </div>

      {/* Grid of Experiments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-[1400px] mb-4">
        {/* Card for Experiment 1 */}
        <div 
          onClick={() => handleSelect(1)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-indigo-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-1-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
              <Layers size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 01
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            Closed-Circuit & Loop Path
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Learn about circuit continuity, loops, and conductor paths. Manually insert shorting pins, a DC battery, and a light bulb to complete a closed loop, then simulate its action.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 5 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-indigo-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 2 */}
        <div 
          onClick={() => handleSelect(2)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-2-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
              <Sliders size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 02
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
            Slide Switch Control Circuit
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Discover how toggling a slide switch at Gap 4 allows or forbids current flow, controlling appliances. Position the switch, test its action repeatedly, and verify results.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 5 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 3 */}
        <div 
          onClick={() => handleSelect(3)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-amber-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-3-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-amber-50 border border-amber-100 rounded-lg flex items-center justify-center text-amber-600 transition-colors group-hover:bg-amber-600 group-hover:text-white">
              <Flame size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 03
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
            Voltage, Resistance & Ohm's Law
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Study how voltage levels (3V/6V) and resistance loads (50Ω/100Ω) affect electrical currents. Swap components dynamically and observe glow intensity change inside the lamp loop.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 8 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 4 */}
        <div 
          onClick={() => handleSelect(4)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-rose-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-4-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-rose-50 border border-rose-100 rounded-lg flex items-center justify-center text-rose-600 transition-colors group-hover:bg-rose-505 group-hover:text-white">
              <Zap size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 04
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
            Series Lamps & Circuit Resistance
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Configure a series circuit using Mask-2 across multiple sockets. Connect 3 lamps with wire links and a switch to investigate how resistance piles up and how path cuts shut off all lamps.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 10 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-rose-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 5 */}
        <div 
          onClick={() => handleSelect(5)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-violet-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-5-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-violet-50 border border-violet-100 rounded-lg flex items-center justify-center text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white">
              <Sparkles size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 05
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
            Basic action of a p-n junction diode
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Study forward and reverse biasing of a p-n junction diode. Connect wires in gaps 2, 3, 6, 7, 8, lamp in gap 5, diode in gap 4, and 6V DC supply. Toggle diode orientation to test conduction.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 8 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-violet-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 6 */}
        <div 
          onClick={() => handleSelect(6)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-cyan-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-6-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-cyan-50 border border-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 transition-colors group-hover:bg-cyan-600 group-hover:text-white">
              <Cpu size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 06
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
            Transistor as a Current Amplifier
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Use Mask-3 to connect an NPN transistor, base resistor (100Ω, 1kΩ, 10kΩ), base lamp (Gap 8), collector lamp (Gap 5), and 6V DC supply. Observe how small base current controls large collector current.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 10 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-cyan-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 7 */}
        <div 
          onClick={() => handleSelect(7)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-amber-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-7-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-amber-50 border border-amber-100 rounded-lg flex items-center justify-center text-amber-600 transition-colors group-hover:bg-amber-600 group-hover:text-white">
              <Sparkles size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 28
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
            'Parking Light' with LDR
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Use Mask-3 to build an automatic light-sensing parking light with an LDR sensor, transistor, 100Ω and 10kΩ resistors, and 6V lamp. Cover the LDR sensor to observe the lamp turn off smoothly.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 8 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>

        {/* Card for Experiment 32 */}
        <div 
          onClick={() => handleSelect(8)}
          className="group relative flex flex-col bg-white border border-slate-200 hover:border-indigo-400 rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          id="exp-32-card"
        >
          {/* Top Badge/Header decoration */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
              <Cpu size={16} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Experiment 32
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            Astable Multivibrator
          </h3>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed flex-grow">
            Use Mask-5 to assemble an Astable Multivibrator circuit with two NPN transistors, 4.7kΩ resistors, and dual capacitors. Dynamically adjust capacitance (1000 MFD, 500 MFD, 50 MFD) to observe symmetrical and asymmetrical alternating lamp flashing.
          </p>

          <div className="border-t border-slate-100 mt-5 pt-3 flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Time: 12 mins</span>
            <span className="flex items-center gap-1 text-[10px] text-indigo-600 font-bold group-hover:translate-x-1 transition-transform">
              Start Lab <Play size={9} strokeWidth={3} className="fill-current" />
            </span>
          </div>
        </div>
      </div>

      <div className="text-[11px] text-slate-400 text-center font-medium mt-4 max-w-sm">
        💡 Align either circuit layout schema completely to resolve the simulation deck.
      </div>
    </div>
  );
}
