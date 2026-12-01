import React from 'react';
import { BookOpen, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { sound } from '../utils/audio';

interface ConclusionPanelProps {
  currentExperiment: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  onBack: () => void;
}

export default function ConclusionPanel({ currentExperiment, onBack }: ConclusionPanelProps) {
  const handleBack = () => {
    sound.playClick();
    onBack();
  };

  return (
    <div className="w-full h-full bg-[#1e1e1f] text-gray-100 flex flex-col p-6 rounded border-2 border-t-[#3e3e40] border-l-[#3e3e40] border-b-[#0f0f10] border-r-[#0f0f10] shadow-inner select-none font-sans scrollbar-thin overflow-y-auto">
      {/* Title */}
      <div className="flex items-center gap-3 border-b-2 border-b-blue-500 pb-3 mb-5">
        <BookOpen className="text-blue-400 w-7 h-7" />
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-blue-200 animate-fade-in">
          {currentExperiment === 1 
            ? "Experiment Conclusion: Concept of a Closed Circuit" 
            : currentExperiment === 2
              ? "Experiment Conclusion: Concept of a Switch - Circuit"
              : currentExperiment === 3
                ? "Experiment Conclusion: Ohm's Law & Variable Resistance"
                : currentExperiment === 4
                  ? "Experiment Conclusion: Series Connection & Shared Loads"
                  : currentExperiment === 5
                    ? "Experiment Conclusion: Action of a p-n Junction Diode"
                    : currentExperiment === 6
                      ? "Experiment Conclusion: Transistor as a Current Amplifier"
                      : currentExperiment === 7
                        ? "Experiment Conclusion: 'Parking Light' with LDR"
                        : "Experiment Conclusion: Astable Multivibrator"}
        </h2>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 text-sm leading-relaxed mb-6">
        {/* Left Column: Theoretical explanation */}
        <div className="bg-[#2a2a2c] p-4.5 rounded border border-[#3e3e41] shadow-[2px_2px_4px_rgba(0,0,0,0.3)]">
          <h3 className="font-serif font-black text-[#58bbf5] text-base mb-3.5 uppercase tracking-wider">
            {currentExperiment === 1 
              ? "What is an Electrical Circuit?" 
              : currentExperiment === 2
                ? "How does a Slide Switch work?"
                : currentExperiment === 3
                  ? "What is Ohm's Law?"
                  : currentExperiment === 4
                    ? "What is a Series Circuit?"
                    : currentExperiment === 5
                      ? "How does a p-n Junction Diode work?"
                      : currentExperiment === 6
                        ? "How does a Transistor amplify current?"
                        : currentExperiment === 7
                          ? "How does an LDR Automatic Parking Light work?"
                          : "How does an Astable Multivibrator work?"}
          </h3>
          
          {currentExperiment === 1 ? (
            <>
              <p className="mb-3">
                An electrical circuit is a path or loop through which electric current flows. For current to flow and power devices (like our <strong>6V lamp</strong>), it requires three complete parts:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Energy Source:</strong> A voltage driver (the <strong>6V DC supply</strong>) that pushes charges.
                </li>
                <li>
                  <strong className="text-white">Conductors:</strong> Metal wires with low resistance to carry the charges from node to node.
                </li>
                <li>
                  <strong className="text-white">Electrical Load:</strong> A device (the <strong>lamp</strong>) that converts electrical energy into light.
                </li>
              </ul>
            </>
          ) : currentExperiment === 2 ? (
            <>
              <p className="mb-3">
                A <strong>slide switch</strong> is a mechanical control device inserted into a circuit loop to safely connect or disconnect the electrical path without un-plugging cables.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Switch ON (Closed):</strong> Internal metal contacts press together, creating a continuous low-resistance pathway for electric current to flow through the lamp.
                </li>
                <li>
                  <strong className="text-white">Switch OFF (Open):</strong> The internal contacts separate, introducing an air gap that blocks current completely, turning the lamp OFF.
                </li>
              </ul>
            </>
          ) : currentExperiment === 3 ? (
            <>
              <p className="mb-3">
                Defined by Georg Ohm in 1827, <strong>Ohm's Law</strong> mathematically links the three most core components of any electrical circuit:
              </p>
              <div className="bg-[#1c1c1d] py-2 px-4 rounded-xl text-center text-blue-300 font-serif font-bold text-lg mb-4 select-none border border-[#3e3e40]">
                I = V / R
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Current (I):</strong> The rate of electric flow, measured in Amps (A). Indicates current magnitude.
                </li>
                <li>
                  <strong className="text-white">Voltage (V):</strong> Electric potential or "driving force", measured in Volts (V).
                </li>
                <li>
                  <strong className="text-white">Resistance (R):</strong> The frictional opposition to electrical flow, measured in Ohms (Ω).
                </li>
              </ul>
            </>
          ) : currentExperiment === 4 ? (
            <>
              <p className="mb-3">
                In a <strong>series circuit</strong>, electrical components are chained head-to-tail, creating a single continuous loop path:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Same Current Flow:</strong> Since there's only one path, the exact same electric current must flow through each component one after another.
                </li>
                <li>
                  <strong className="text-white">Additive Resistance:</strong> Each bulb's filament adds friction. More lamps mean higher total resistance (R<sub>total</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>), which reduces current and causes them to glow dimmer than a single lamp!
                </li>
                <li>
                  <strong className="text-white">Single-Point Vulnerability:</strong> If any single lamp is removed or burns out, the circuit is broken. Current flow stops everywhere, turning ALL bulbs OFF.
                </li>
              </ul>
            </>
          ) : currentExperiment === 5 ? (
            <>
              <p className="mb-3">
                A <strong>p-n junction diode</strong> is a semiconductor device that allows electric current to flow primarily in only one direction.
              </p>
              <p className="mb-3">
                Depending on how the diode orientation or supply polarity is connected across the circuit:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Forward Biased:</strong> When the arrow symbol points in the direction of conventional current (from + to -), the diode offers very low resistance and conducts current easily. The lamp glows.
                </li>
                <li>
                  <strong className="text-white">Reverse Biased:</strong> When turned 180 degrees (arrow pointing against current flow), the diode offers very high resistance and blocks current. The lamp does not glow.
                </li>
              </ul>
            </>
          ) : currentExperiment === 6 ? (
            <>
              <p className="mb-3">
                A <strong>Transistor</strong> is a three-terminal semiconductor device (Base <strong>B</strong>, Collector <strong>C</strong>, Emitter <strong>E</strong>) that uses a tiny current to control a much larger current:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Base Current (I<sub>B</sub>):</strong> A small current flowing from the base to emitter (gaps 4, 3, 8, 9). Measured by the lamp in gap 8 glowing dimly.
                </li>
                <li>
                  <strong className="text-white">Collector Current (I<sub>C</sub>):</strong> A large current flowing from collector to emitter (gaps 5, 6, 8, 9). Measured by the lamp in gap 5 glowing brightly.
                </li>
                <li>
                  <strong className="text-white">Current Gain (β = I<sub>C</sub> / I<sub>B</sub>):</strong> The transistor multiplies small base fluctuations into large collector currents, acting as a current amplifier.
                </li>
                <li>
                  <strong className="text-white">Cut-Off State:</strong> When the resistor in gap 3 is removed, base current drops to zero (I<sub>B</sub> = 0), stopping collector current completely (I<sub>C</sub> = 0).
                </li>
              </ul>
            </>
          ) : currentExperiment === 7 ? (
            <>
              <p className="mb-3">
                An <strong>LDR (Light Dependent Resistor)</strong> is a light-sensitive sensor whose resistance changes based on ambient light intensity:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Light State (LDR Uncovered):</strong> Ambient light falls on the LDR, keeping its resistance extremely low. Current flows freely into the transistor base, switching it ON and illuminating the 6V parking lamp in gap 5.
                </li>
                <li>
                  <strong className="text-white">Dark State (LDR Covered):</strong> Blocking light increases LDR resistance dramatically. Base current drops to zero, turning off the transistor and causing the 6V lamp to go out smoothly.
                </li>
                <li>
                  <strong className="text-white">Automatic Sensing:</strong> This forms the core mechanism of automatic street lights and parking lights that automatically respond to day/night light transitions.
                </li>
              </ul>
            </>
          ) : (
            <>
              <p className="mb-3">
                An <strong>Astable Multivibrator</strong> is a cross-coupled transistor relaxation oscillator with two quasi-stable states and NO permanent stable state:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 pl-1 mb-4">
                <li>
                  <strong className="text-white">Cross Coupling:</strong> The collector of each transistor (T1 and T2) is cross-connected to the base of the other transistor via capacitors C1 and C2.
                </li>
                <li>
                  <strong className="text-white">RC Charging Time Constant:</strong> The duration for which each lamp glows is determined by T = 0.693 × R × C. Equal capacitors (e.g. 500μF & 500μF) yield symmetrical flashing.
                </li>
                <li>
                  <strong className="text-white">Asymmetrical Flashing:</strong> Swapping one capacitor to 50μF while keeping the other at 500μF causes asymmetric charging, making one lamp stay ON much longer than the other!
                </li>
                <li>
                  <strong className="text-white">Fast Symmetrical Oscillation:</strong> Reducing both capacitors to 50μF significantly decreases the RC time constant, causing rapid symmetrical flashing between both lamps.
                </li>
              </ul>
            </>
          )}

          <div className="mt-4 p-3 bg-blue-550/10 border-l-4 border-l-[#2bb3ff] rounded-r text-xs text-blue-200 leading-normal">
            💡 <strong>Current Flow Convention:</strong> By convention, current flows out of the positive (<span className="text-red-400 font-bold">+</span>) terminal, flows through the red connector wires, lights up the bulb, and returns to the negative (<span className="text-blue-400 font-bold">-</span>) terminal.
          </div>
        </div>

        {/* Right Column: Key Learnings & Open vs Closed Circuits */}
        <div className="flex flex-col gap-4">
          {/* Closed Circuit / Switch ON / Voltage influence */}
          <div className="bg-emerald-950/40 border border-emerald-800 p-4 rounded flex gap-3 shadow-[1px_1px_3px_rgba(0,0,0,0.2)]">
            <CheckCircle2 className="text-emerald-400 w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-emerald-300 text-[15px] mb-1">
                {currentExperiment === 1 
                  ? "Closed Circuit (Continuous Path)" 
                  : currentExperiment === 2
                    ? "Switch ON (Closed Loop)"
                    : currentExperiment === 3
                      ? "Voltage Proportionality (I ∝ V)"
                      : currentExperiment === 4
                        ? "Shared Electrical Load (ON State)"
                        : currentExperiment === 5
                          ? "Forward Biased Diode (Conduction)"
                          : currentExperiment === 6
                            ? "Amplification Mode (I_B > 0 → Large I_C)"
                            : currentExperiment === 7
                              ? "Ambient Light State (LDR Uncovered)"
                              : "Alternating Oscillation State"}
              </h4>
              <p className="text-gray-300 text-xs leading-normal">
                {currentExperiment === 1 ? (
                  "When all gaps are bridged (including Gap 7), the loop is continuous. Electric charges can make a full circuit from the battery, through the lamp, and back. Thus, the lamp glows brightly."
                ) : currentExperiment === 2 ? (
                  "Toggling the slide switch ON brings the internal conductive blades together, closing the circuit gap. Current flows unhindered through the lamp, making it illuminate."
                ) : currentExperiment === 3 ? (
                  "Maintaining a constant 50Ω load while shifting the power supply voltage from 3V to 6V doubles the electrical pressure. This doubles the current (0.06A to 0.12A) and makes the bulb glow significantly brighter."
                ) : currentExperiment === 4 ? (
                  "When all three bulbs in gaps 13, 14, and 15 are in place and switch 17 is put ON, they share the current in a continuous loop. Because the resistance of three bulbs is high, current is low and they glow with a softer, dim intensity."
                ) : currentExperiment === 5 ? (
                  "When the diode arrow points to the right (p-type to positive terminal), it is forward biased. Low junction resistance allows electric current to pass through freely, illuminating the 6V lamp."
                ) : currentExperiment === 6 ? (
                  "Even a tiny base current (through 100Ω or 1kΩ base resistor) allows a much larger collector current to flow, lighting the collector lamp (gap 5) brightly while the base lamp (gap 8) remains dim."
                ) : currentExperiment === 7 ? (
                  "When light falls on the LDR, its resistance is minimal. Current flows smoothly into the transistor base, driving the transistor into saturation and causing the 6V lamp in gap 5 to glow brightly."
                ) : (
                  "When the power supply is switched ON, cross-coupled charging and discharging of capacitors C1 and C2 continuously toggles transistors T1 and T2 between saturation and cutoff, causing the two 6V lamps (gaps 1 and 4) to glow alternately!"
                )}
              </p>
            </div>
          </div>

          {/* Open Circuit / Switch OFF / Resistance influence */}
          <div className="bg-red-950/40 border border-red-900 p-4 rounded flex gap-3 shadow-[1px_1px_3px_rgba(0,0,0,0.2)]">
            <AlertCircle className="text-red-400 w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-300 text-[15px] mb-1">
                {currentExperiment === 1 
                  ? "Open Circuit (Interrupted Path)" 
                  : currentExperiment === 2
                    ? "Switch OFF (Open Circuit)"
                    : currentExperiment === 3
                      ? "Resistance Inversity (I ∝ 1/R)"
                      : currentExperiment === 4
                        ? "Broken Path Dependency (One Fails, All Fail)"
                        : currentExperiment === 5
                          ? "Reverse Biased Diode (Blocking)"
                          : currentExperiment === 6
                            ? "Cut-Off State (I_B = 0 → I_C = 0)"
                            : currentExperiment === 7
                              ? "Dark State (LDR Covered)"
                              : "Variable Capacitance & Timing Effect"}
              </h4>
              <p className="text-gray-300 text-xs leading-normal">
                {currentExperiment === 1 ? (
                  "If any gap is open (such as leaving Gap 7 empty), the conductive path is interrupted. Because air is a fantastic insulator, current cannot jump the gap. The loop is broken, and the lamp remains unlit."
                ) : currentExperiment === 2 ? (
                  "When the slide switch is toggled OFF, an air gap is created inside gap 4. Current stops immediately, causing the lamp to turn off."
                ) : currentExperiment === 3 ? (
                  "Keeping the voltage steady at 6V while swapping the 50Ω resistor for a 100Ω resistor doubles the circuit friction. This cuts the current in half (0.12A to 0.06A), causing the lamp to glow dim."
                ) : currentExperiment === 4 ? (
                  "Removing any lamp (e.g. at Gap 13) creates an physical air gap in the line. Because there is only one bridge, charges cannot leap across, and current instantly drops to zero everywhere. The remaining lamps go dark!"
                ) : currentExperiment === 5 ? (
                  "When turned 180 degrees so the arrow faces the positive supply terminal, the diode is reverse biased. It offers very large resistance, blocking current flow and leaving the lamp dark."
                ) : currentExperiment === 6 ? (
                  "When the base resistor in gap 3 is removed, base current drops to zero. Without base current to trigger the transistor, collector current also stops completely, and both lamps turn OFF."
                ) : currentExperiment === 7 ? (
                  "When you cut off light from the LDR with your palm, LDR resistance skyrockets to mega-ohms. Base current vanishes, turning off the transistor and causing the lamp light to dim out smoothly!"
                ) : (
                  "Changing the capacitance of C1 or C2 directly alters the RC charging time T = 0.693 × R × C. Equal capacitances produce symmetrical flashing, while unequal capacitances (e.g. 50μF vs 500μF) produce asymmetrical glowing durations!"
                )}
              </p>
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-[#121214] p-3.5 rounded border border-[#2a2a2c] flex-1 flex flex-col justify-center text-center text-xs text-gray-400">
            <p className="italic">
              {currentExperiment === 1 
                ? "“This simulator demonstrates that electricity can only do useful work if it is allowed to travel in a continuous, unbroken ring.”"
                : currentExperiment === 2
                  ? "“A switch controls current flow on demand by opening or closing the conductive loop!”"
                  : currentExperiment === 3
                    ? "“Ohm's Law holds true for all resistive circuits; current flow is a direct result of voltage pressure throttled by component resistance!”"
                    : currentExperiment === 4
                      ? "“Series loads divide the voltage and stack up the resistance. A single break anywhere stops the entire system, typical of old Christmas lights!”"
                      : currentExperiment === 5
                        ? "“A p-n junction diode acts as a one-way electrical valve, allowing current to pass easily in forward bias while blocking it completely in reverse bias!”"
                        : currentExperiment === 6
                          ? "“A transistor requires at least a tiny base current to allow a large collector current to flow, serving as the fundamental building block of modern amplification and switching!”"
                          : currentExperiment === 7
                            ? "“An LDR sensor combined with a transistor switch enables light-driven automation, smoothly controlling lamps based on ambient light levels!”"
                            : "“An Astable Multivibrator is a classic relaxation oscillator where cross-connected capacitors and transistors continuously alternate conduction states without a stable rest point!”"}
            </p>
          </div>
        </div>
      </div>

      {/* Button footer row */}
      <div className="mt-auto pt-4 border-t border-t-[#3a3a3c] flex justify-end">
        <button
          onClick={handleBack}
          className="px-6 py-2 bg-[#2f7bf2] hover:bg-[#438eff] text-white font-serif font-bold text-sm uppercase border-t border-l border-[#89b4f7] border-b-2 border-b-[#144ba3] border-r-2 border-r-[#144ba3] rounded-md shadow-[2px_2px_4px_rgba(0,0,0,0.3)] active:translate-y-[1px] active:shadow-none flex items-center gap-2"
        >
          <RotateCcw size={16} />
          <span>Back to Simulator</span>
        </button>
      </div>
    </div>
  );
}
