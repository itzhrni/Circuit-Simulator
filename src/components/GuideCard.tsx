import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SimulationState, GapId } from '../types';
import { sound } from '../utils/audio';

interface GuideCardProps {
  state: SimulationState;
  isMuted: boolean;
  isGap7Closed: boolean;
  onMuteToggle: (muted: boolean) => void;
  onActionClick: (action: 'MANUAL' | 'AUTO_SETUP' | 'SIMULATE' | 'RESTART' | 'CONCLUSION') => void;
  currentExperiment: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  isSwitchOn: boolean;
  voltage?: 3 | 6;
  resistorOhm?: 50 | 100 | null;
  seriesLampsCount?: number;
  diodeOrientation?: 'FORWARD' | 'REVERSE';
  batteryPolarity?: 'NORMAL' | 'REVERSED';
  baseResistorValue?: '100' | '1K' | '10K';
  onChangeBaseResistorValue?: (val: '100' | '1K' | '10K') => void;
  isLdrCovered?: boolean;
  onToggleLdrCovered?: () => void;
  c1Capacitance?: '1000' | '500' | '50';
  c2Capacitance?: '1000' | '500' | '50';
  onChangeC1Capacitance?: (val: '1000' | '500' | '50') => void;
  onChangeC2Capacitance?: (val: '1000' | '500' | '50') => void;
}

export default function GuideCard({
  state,
  isMuted,
  isGap7Closed,
  onMuteToggle,
  onActionClick,
  currentExperiment,
  isSwitchOn,
  voltage = 3,
  resistorOhm = null,
  seriesLampsCount = 0,
  diodeOrientation = 'FORWARD',
  batteryPolarity = 'NORMAL',
  baseResistorValue = '100',
  onChangeBaseResistorValue,
  isLdrCovered = false,
  onToggleLdrCovered,
  c1Capacitance = '500',
  c2Capacitance = '500',
  onChangeC1Capacitance,
  onChangeC2Capacitance,
}: GuideCardProps) {

  const handleMute = () => {
    onMuteToggle(!isMuted);
    sound.playClick();
  };

  const handleButton = (action: 'MANUAL' | 'AUTO_SETUP' | 'SIMULATE' | 'RESTART' | 'CONCLUSION') => {
    sound.playClick();
    onActionClick(action);
  };

  // Render guide content dynamically with exact UI and wording as images
  const renderGuideContent = () => {
    switch (state) {
      case SimulationState.INITIAL:
        return (
          <div className="text-center font-sans py-2 text-slate-800 space-y-3">
            <p className="font-bold text-sm text-slate-900 leading-snug">
              Circuit and components are ready.
            </p>
            <p className="text-xs text-slate-700 leading-normal">
              Click on any one of the buttons below to start the experiment.
            </p>
          </div>
        );

      case SimulationState.MANUAL_SETUP:
        if (currentExperiment === 1) {
          return (
            <div className="font-sans text-[12px] text-slate-700 leading-relaxed space-y-2 text-left">
              <p className="font-bold text-xs text-slate-900 text-center mb-1">Manual Board Assembly:</p>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Connect wires in gaps <strong className="text-blue-700 font-bold">2, 3, 4, 6, 8</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">2.</span>
                <span>Place bulb in gap <strong className="text-amber-700 font-bold">5</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">3.</span>
                <span>Place battery supply in gap <strong className="text-emerald-700 font-bold">1</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-red-50 p-1.5 rounded border border-red-200">
                <span className="font-bold text-red-600 shrink-0">4.</span>
                <span>Place wire in gap <strong className="text-red-600 font-bold">7</strong> to close circuit!</span>
              </div>
            </div>
          );
        } else if (currentExperiment === 2) {
          return (
            <div className="font-sans text-[12px] text-slate-700 leading-relaxed space-y-2 text-left">
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Connect wires in gaps <strong className="text-blue-700 font-bold">2, 3, 6, 7, 8</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">2.</span>
                <span>Connect lamp in gap <strong className="text-amber-700 font-bold">5</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">3.</span>
                <span>Connect Switch in gap <strong className="text-emerald-700 font-bold">4</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-blue-600 shrink-0">4.</span>
                <span>Connect 6V DC supply in gap <strong className="text-blue-600 font-bold">1</strong></span>
              </div>
            </div>
          );
        } else if (currentExperiment === 3) {
          return (
            <div className="font-sans text-[12px] text-slate-700 leading-relaxed space-y-2 text-left">
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Connect wires in gaps <strong className="text-blue-700 font-bold">2, 3, 4, 6, 8</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">2.</span>
                <span>Attach lamp in gap <strong className="text-amber-700 font-bold">5</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-orange-700 shrink-0">3.</span>
                <span>Connect <strong className="text-orange-700 font-bold">50Ω resistor</strong> in gap <strong className="font-bold">7</strong></span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-bold text-blue-600 shrink-0">4.</span>
                <span>Connect DC supply in gap <strong className="text-blue-600 font-bold">1</strong></span>
              </div>
            </div>
          );
        } else if (currentExperiment === 4) {
          return (
            <div className="font-sans text-[12px] text-slate-700 leading-relaxed space-y-1.5 text-left overflow-y-auto max-h-[145px]">
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0 text-[11px]">1.</span>
                <span className="text-[11px]">Connect wires in gaps <strong className="text-blue-700 font-bold">2,3,4,12,16,18,8</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0 text-[11px]">2.</span>
                <span className="text-[11px]">Connect lamps in gaps <strong className="text-amber-700 font-bold">13, 14, 15</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0 text-[11px]">3.</span>
                <span className="text-[11px]">Connect slide Switch in gap <strong className="text-emerald-700 font-bold">17</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-blue-600 shrink-0 text-[11px]">4.</span>
                <span className="text-[11px]">Connect 6V DC supply in gap <strong className="text-blue-600 font-bold">1</strong></span>
              </div>
            </div>
          );
        } else if (currentExperiment === 5) {
          return (
            <div className="font-sans text-[11px] text-slate-700 leading-relaxed space-y-1 text-left">
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Connect shorting wires in gaps <strong className="text-blue-700 font-bold">2, 3, 6, 7, 8</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">2.</span>
                <span>Connect lamp in gap <strong className="text-amber-700 font-bold">5</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-red-600 shrink-0">3.</span>
                <span>Connect diode in gap <strong className="text-red-600 font-bold">4</strong> (arrow pointing right)</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">4.</span>
                <span>Connect 6V DC supply in gap <strong className="text-emerald-700 font-bold">1</strong></span>
              </div>
            </div>
          );
        } else if (currentExperiment === 6) {
          return (
            <div className="font-sans text-[11px] text-slate-700 leading-relaxed space-y-1 text-left">
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Connect shorting wire in gap nos. <strong className="text-blue-700 font-bold">4, 7</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">2.</span>
                <span>Connect lamp in gap nos. <strong className="text-amber-700 font-bold">5, 8</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-indigo-700 shrink-0">3.</span>
                <span>Connect transistor in gap no. <strong className="text-indigo-700 font-bold">6</strong> (E towards gap 7)</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-orange-700 shrink-0">4.</span>
                <span>Connect resistor 100 ohms in gap no. <strong className="text-orange-700 font-bold">3</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">5.</span>
                <span>Connect 6V DC supply in gap no. <strong className="text-emerald-700 font-bold">1</strong></span>
              </div>
            </div>
          );
        } else if (currentExperiment === 7) {
          // Experiment 7: Parking Light with LDR
          return (
            <div className="font-sans text-[11px] text-slate-700 leading-relaxed space-y-1 text-left overflow-y-auto max-h-[150px]">
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Place mask sheet <strong className="text-blue-700 font-bold">MASK-3</strong> on motherboard</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">2.</span>
                <span>Connect shorting wires in gaps <strong className="text-blue-700 font-bold">2, 4, 7</strong></span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">3.</span>
                <span>Connect <strong className="text-amber-700 font-bold">LDR</strong> in gap 3 & <strong className="text-amber-700 font-bold">10K resistor</strong> in gap 1</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-indigo-700 shrink-0">4.</span>
                <span>Connect <strong className="text-indigo-700 font-bold">100Ω resistor</strong> in gap 8 & transistor in gap 6</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">5.</span>
                <span>Connect <strong className="text-emerald-700 font-bold">6V lamp</strong> in gap 5 & 6V DC supply</span>
              </div>
            </div>
          );
        } else {
          // Experiment 8 (32): Astable Multivibrator
          return (
            <div className="font-sans text-[11px] text-slate-700 leading-relaxed space-y-1 text-left overflow-y-auto max-h-[150px]">
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-blue-700 shrink-0">1.</span>
                <span>Place mask sheet <strong className="text-blue-700 font-bold">MASK-5</strong> on motherboard.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-indigo-700 shrink-0">2.</span>
                <span>Connect transistors in gap <strong className="font-bold text-indigo-700">8</strong> (emitter to 12) & gap <strong className="font-bold text-indigo-700">11</strong> (emitter to 13).</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-amber-700 shrink-0">3.</span>
                <span>Connect 6V lamps in gap <strong className="text-amber-700 font-bold">1</strong> and gap <strong className="text-amber-700 font-bold">4</strong>.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-orange-700 shrink-0">4.</span>
                <span>Connect 4.7K resistors in gaps <strong className="text-orange-700 font-bold">2</strong> & <strong className="text-orange-700 font-bold">3</strong>.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-cyan-700 shrink-0">5.</span>
                <span>Connect capacitors in gaps <strong className="text-cyan-700 font-bold">5</strong> & <strong className="text-cyan-700 font-bold">7</strong> and cross wire in gap <strong className="text-cyan-700 font-bold">6</strong>.</span>
              </div>
              <div className="flex items-start gap-1.5 bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-emerald-700 shrink-0">6.</span>
                <span>Connect shorting pins in gaps <strong className="font-bold">9, 10, 12, 13</strong> & 6V DC supply.</span>
              </div>
            </div>
          );
        }

      case SimulationState.CONSTRUCTED:
        return (
          <div className="text-center font-sans py-2 text-slate-800 space-y-2 animate-fade-in">
            <p className="font-bold text-sm text-emerald-700 leading-snug">
              Circuit setup complete!
            </p>
            <p className="text-xs text-slate-700 leading-normal">
              Click on "SIMULATE" below to run the experiment.
            </p>
          </div>
        );

      case SimulationState.SIMULATING_OFF:
      case SimulationState.SIMULATING_ON:
        if (currentExperiment === 1) {
          if (isGap7Closed) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-3">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is complete.
                </p>
                <p className="font-bold text-sm text-slate-900">
                  lamp glows.
                </p>
                <p className="font-bold text-xs text-slate-800 pt-1">
                  Switch the power supply "OFF"
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-3">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is "incomplete" or "Open".
                </p>
                <p className="font-bold text-sm text-slate-900">
                  Hence the lamp does not glow.
                </p>
                <p className="font-bold text-xs text-slate-800 pt-1">
                  Switch the power supply "OFF".
                </p>
              </div>
            );
          }
        } else if (currentExperiment === 2) {
          if (state === SimulationState.SIMULATING_OFF) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is set up.
                </p>
                <p className="text-xs text-slate-800">
                  Switch the power supply <strong className="text-red-600 font-bold">"ON"</strong> to activate circuit.
                </p>
              </div>
            );
          } else if (isSwitchOn) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Switch is ON (Circuit Complete).
                </p>
                <p className="font-bold text-sm text-slate-900">
                  The lamp glows!
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  Toggle switch OFF or turn power supply "OFF".
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Switch is "OFF" (Circuit Open).
                </p>
                <p className="font-bold text-sm text-slate-900">
                  Hence the lamp does not glow.
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  Click the slide switch in gap 4 to turn it ON.
                </p>
              </div>
            );
          }
        } else if (currentExperiment === 3) {
          if (resistorOhm === 50) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  50Ω Resistor connected ({voltage}V).
                </p>
                <p className="font-bold text-sm text-slate-900">
                  {voltage === 3 ? "Lamp glows dimly." : "Lamp glows brightly!"}
                </p>
                <p className="text-xs text-slate-700">
                  Toggle power supply OFF to swap for 100Ω resistor.
                </p>
              </div>
            );
          } else if (resistorOhm === 100) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  100Ω Resistor connected ({voltage}V).
                </p>
                <p className="font-bold text-sm text-slate-900">
                  Brightness decreased (higher resistance!).
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Resistor missing at Gap 7.
                </p>
                <p className="text-xs text-slate-700">
                  Place a resistor in Gap 7 to complete circuit.
                </p>
              </div>
            );
          }
        } else if (currentExperiment === 4) {
          return (
            <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
              <p className="font-bold text-sm text-slate-900">
                Series Circuit ({seriesLampsCount} Lamp{seriesLampsCount !== 1 ? 's' : ''}).
              </p>
              <p className="font-bold text-sm text-slate-900">
                {isSwitchOn ? (seriesLampsCount > 1 ? "Lamps glow dimly in series." : "Lamp glows brightly!") : "Switch is OFF."}
              </p>
            </div>
          );
        } else if (currentExperiment === 5) {
          const isConducting = (diodeOrientation === 'FORWARD' && batteryPolarity === 'NORMAL') || (diodeOrientation === 'REVERSE' && batteryPolarity === 'REVERSED');
          if (state === SimulationState.SIMULATING_OFF) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is set up.
                </p>
                <p className="text-xs text-slate-800">
                  Switch the power supply <strong className="text-red-600 font-bold">"ON"</strong> to activate the circuit.
                </p>
              </div>
            );
          } else if (isConducting) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  The lamp glows.
                </p>
                <p className="text-xs text-slate-800 leading-snug">
                  A forward biased diode offers low resistance and hence conducts current.
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  Change diode orientation or switch power supply "OFF".
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  The lamp does not glow.
                </p>
                <p className="text-xs text-slate-800 leading-snug">
                  The diode is reverse biased now and hence offers high resistance.
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  Click on "Reverse" / "Forward" near the diode to orient it.
                </p>
              </div>
            );
          }
        } else if (currentExperiment === 6) {
          // Experiment 6: Transistor as a Current Amplifier
          if (state === SimulationState.SIMULATING_OFF) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is set up with Mask-3.
                </p>
                <p className="text-xs text-slate-800">
                  Switch power supply <strong className="text-red-600 font-bold">"ON"</strong> to activate circuit.
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                {isGap7Closed ? (
                  <>
                    <p className="font-bold text-sm text-slate-900">
                      Lamp in gap 5 glows brightly!
                    </p>
                    <p className="font-bold text-sm text-slate-900">
                      {baseResistorValue === '100' ? "Lamp in gap 8 glows dimly." : baseResistorValue === '1K' ? "Lamp in gap 8 glows very dimly." : "Lamp in gap 8 is OFF."}
                    </p>
                    <p className="text-xs text-slate-700 leading-snug">
                      Small base current ({baseResistorValue === '100' ? "100Ω" : baseResistorValue === '1K' ? "1kΩ" : "10kΩ"}) enables a large collector current.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-sm text-slate-900">
                      Resistor removed (Gap 3 open).
                    </p>
                    <p className="font-bold text-sm text-slate-900">
                      Both lamps are OFF!
                    </p>
                    <p className="text-xs text-slate-700 leading-snug">
                      Without base current, collector current cannot flow.
                    </p>
                  </>
                )}
              </div>
            );
          }
        } else if (currentExperiment === 7) {
          // Experiment 7: Parking Light with LDR
          if (state === SimulationState.SIMULATING_OFF) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Circuit is set up with Mask-3.
                </p>
                <p className="text-xs text-slate-800">
                  Switch power supply <strong className="text-red-600 font-bold">"ON"</strong> to activate circuit.
                </p>
              </div>
            );
          } else {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                {!isLdrCovered ? (
                  <>
                    <p className="font-bold text-sm text-slate-900">
                      Observe that the 6V lamp in gap 5 glows brightly.
                    </p>
                    <p className="text-xs text-slate-700 leading-snug">
                      Cut off the light falling on the LDR closing it with your palm or by clicking 'Cover LDR'.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        onToggleLdrCovered?.();
                      }}
                      className="mt-2 py-1.5 px-3 bg-amber-600 hover:bg-amber-500 active:scale-95 text-white font-bold text-xs uppercase rounded shadow transition-all"
                    >
                      Cover LDR
                    </button>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-sm text-amber-800 font-bold">
                      Observe that the lamp goes out slowly.
                    </p>
                    <p className="text-xs text-slate-700 leading-snug">
                      Light cut off from LDR -&gt; high resistance -&gt; zero base current -&gt; transistor off.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        onToggleLdrCovered?.();
                      }}
                      className="mt-2 py-1.5 px-3 bg-slate-700 hover:bg-slate-600 active:scale-95 text-white font-bold text-xs uppercase rounded shadow transition-all"
                    >
                      Uncover LDR
                    </button>
                  </>
                )}
              </div>
            );
          }
        } else {
          // Experiment 8 (32): Astable Multivibrator
          if (state === SimulationState.SIMULATING_OFF) {
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-slate-900">
                  Astable Multivibrator circuit set up with MASK-5.
                </p>
                <p className="text-xs text-slate-800">
                  Switch power supply <strong className="text-red-600 font-bold">"ON"</strong> to start multivibrator oscillation.
                </p>
              </div>
            );
          } else {
            const isSymmetrical = c1Capacitance === c2Capacitance;
            return (
              <div className="text-center font-sans py-1 leading-relaxed text-slate-900 space-y-2">
                <p className="font-bold text-sm text-amber-800">
                  Observe that lamps in gap 1 & gap 4 glow alternately!
                </p>
                <p className="text-xs text-slate-700 leading-snug">
                  {isSymmetrical 
                    ? `Symmetrical flashing (${c1Capacitance}μF & ${c2Capacitance}μF). Both lamps stay ON for equal durations.`
                    : `Asymmetrical flashing (${c1Capacitance}μF & ${c2Capacitance}μF). The lamp with higher capacitance stays ON longer!`}
                </p>
              </div>
            );
          }
        }

      case SimulationState.CONCLUSION:
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full select-none" id="guide-card-container">
      {/* Retro authentic Guide Card matching Images */}
      <div className="bg-white border-2 border-[#808080] shadow-md p-3 flex flex-col justify-between min-h-[170px]">
        {/* Card Header: GUIDE in Purple Serif */}
        <div className="text-center border-b border-slate-200 pb-1 mb-2">
          <h2 className="text-base font-bold font-serif text-[#400080] tracking-widest uppercase">
            GUIDE
          </h2>
        </div>

        {/* Card Body */}
        <div className="flex-1 flex flex-col justify-between px-1">
          {renderGuideContent()}

          {/* Base Resistance Selector for Experiment 6 */}
          {currentExperiment === 6 && (
            <div className="mt-2 pt-2 border-t border-slate-200 flex flex-col items-center gap-1.5 bg-slate-50 p-2 rounded-lg border border-slate-200">
              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wide">
                Base Resistor (Gap 3):
              </span>
              <div className="flex items-center gap-1.5 w-full justify-center">
                <button
                  type="button"
                  onClick={() => onChangeBaseResistorValue?.('100')}
                  className={`flex-1 py-1 px-1.5 text-[10px] font-bold rounded transition-all ${
                    baseResistorValue === '100'
                      ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-400'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  100 Ω
                </button>
                <button
                  type="button"
                  onClick={() => onChangeBaseResistorValue?.('1K')}
                  className={`flex-1 py-1 px-1.5 text-[10px] font-bold rounded transition-all ${
                    baseResistorValue === '1K'
                      ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-400'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  1000 Ω
                </button>
                <button
                  type="button"
                  onClick={() => onChangeBaseResistorValue?.('10K')}
                  className={`flex-1 py-1 px-1.5 text-[10px] font-bold rounded transition-all ${
                    baseResistorValue === '10K'
                      ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-400'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  10k Ω
                </button>
              </div>
            </div>
          )}

          {/* Capacitance Selectors for Experiment 8 */}
          {currentExperiment === 8 && (
            <div className="mt-2 pt-2 border-t border-slate-200 flex flex-col gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wide">
                  Capacitor C1 (Gap 5):
                </span>
                <div className="flex items-center gap-1 w-full">
                  {(['500', '50', '1000'] as const).map(val => (
                    <button
                      key={`c1-${val}`}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        onChangeC1Capacitance?.(val);
                      }}
                      className={`flex-1 py-1 px-1 text-[10px] font-bold rounded transition-all ${
                        c1Capacitance === val
                          ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                      }`}
                    >
                      {val} MFD
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-slate-200 pt-1.5">
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wide">
                  Capacitor C2 (Gap 7):
                </span>
                <div className="flex items-center gap-1 w-full">
                  {(['500', '50', '1000'] as const).map(val => (
                    <button
                      key={`c2-${val}`}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        onChangeC2Capacitance?.(val);
                      }}
                      className={`flex-1 py-1 px-1 text-[10px] font-bold rounded transition-all ${
                        c2Capacitance === val
                          ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                      }`}
                    >
                      {val} MFD
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mute Audio checkbox */}
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium text-xs">
              <input
                type="checkbox"
                checked={isMuted}
                onChange={handleMute}
                className="w-4 h-4 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
              />
              <span>Mute Audio</span>
            </label>
            {isMuted ? (
              <VolumeX className="text-slate-400 w-4 h-4" />
            ) : (
              <Volume2 className="text-blue-600 w-4 h-4 animate-pulse" id="volume-indicator-icon" />
            )}
          </div>
        </div>
      </div>

      {/* Blue action buttons as in Images 1, 2, and 3 */}
      <div className="flex flex-col gap-2">
        {state === SimulationState.INITIAL && (
          <div className="flex items-center justify-center gap-3 font-sans" id="initial-controls-row">
            <button
              onClick={() => handleButton('MANUAL')}
              className="flex-1 py-2 px-3 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              MANUAL
            </button>
            <button
              onClick={() => handleButton('AUTO_SETUP')}
              className="flex-1 py-2 px-3 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              AUTO SETUP
            </button>
          </div>
        )}

        {state === SimulationState.MANUAL_SETUP && (
          <div className="flex items-center justify-center gap-2 font-sans" id="manual-controls-row">
            <button
              disabled
              className="flex-1 py-2 px-2 bg-[#2b68e8] opacity-50 cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              SIMULATE
            </button>
            <button
              onClick={() => handleButton('RESTART')}
              className="flex-1 py-2 px-2 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              RESTART
            </button>
          </div>
        )}

        {state === SimulationState.CONSTRUCTED && (
          <div className="flex items-center justify-center gap-2 font-sans" id="constructed-controls-row">
            <button
              onClick={() => handleButton('SIMULATE')}
              className="flex-1 py-2 px-3 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all animate-pulse"
            >
              SIMULATE
            </button>
            <button
              onClick={() => handleButton('RESTART')}
              className="flex-1 py-2 px-3 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              RESTART
            </button>
          </div>
        )}

        {(state === SimulationState.SIMULATING_OFF || state === SimulationState.SIMULATING_ON) && (
          <div className="flex items-center justify-center gap-2 font-sans" id="simulating-controls-row">
            <button
              onClick={() => handleButton('RESTART')}
              className="flex-1 py-2 px-2 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              RESTART
            </button>
            <button
              onClick={() => handleButton('CONCLUSION')}
              className="flex-1 py-2 px-2 bg-[#2b68e8] hover:bg-[#1a50c8] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              CONCLUSION
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
