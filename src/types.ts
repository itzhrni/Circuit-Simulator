export enum SimulationState {
  INITIAL = 'INITIAL',               // Showing "MANUAL" and "AUTO SETUP"
  MANUAL_SETUP = 'MANUAL_SETUP',     // User manually dragging/placing components
  CONSTRUCTED = 'CONSTRUCTED',       // Circuit completed successfully, showing "SIMULATE"
  SIMULATING_OFF = 'SIMULATING_OFF', // Simulation active, power supply is OFF
  SIMULATING_ON = 'SIMULATING_ON',   // Simulation active, power supply is ON. Lamp glows if Gap 7 closed.
  CONCLUSION = 'CONCLUSION'         // Summary & explanation modal
}

export type GapId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18;

export enum ComponentType {
  WIRE = 'WIRE',       // Red shorting wire
  LAMP = 'LAMP',       // Light bulb
  BATTERY = 'BATTERY',  // 6V DC Supply
  SWITCH = 'SWITCH',    // Slide switch
  DIODE = 'DIODE',      // p-n Junction Diode
  RESISTOR_50 = 'RESISTOR_50',   // 50 Ohms Resistor in gap 7
  RESISTOR_100 = 'RESISTOR_100', // 100 Ohms Resistor
  RESISTOR_1K = 'RESISTOR_1K',   // 1 kΩ Resistor
  RESISTOR_10K = 'RESISTOR_10K', // 10 kΩ Resistor
  RESISTOR_4_7K = 'RESISTOR_4_7K', // 4.7 kΩ Resistor
  CAPACITOR = 'CAPACITOR',       // Electrolytic Capacitor
  CROSS_WIRE = 'CROSS_WIRE',     // Cross-connecting wire strip
  TRANSISTOR = 'TRANSISTOR',     // NPN Transistor
  LDR = 'LDR'                    // Light Dependent Resistor
}

export interface Component {
  id: string;
  type: ComponentType;
  label: string;
}

export interface CircuitGap {
  id: GapId;
  label: string;
  allowedTypes: ComponentType[];
  placedType: ComponentType | null;
  xOriginal: number; // For visualization positions
  yOriginal: number;
}
