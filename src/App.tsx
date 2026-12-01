import React, { useState, useEffect } from 'react';
import HeaderControls from './components/HeaderControls';
import GuideCard from './components/GuideCard';
import CircuitBoard from './components/CircuitBoard';
import ConclusionPanel from './components/ConclusionPanel';
import InfoMenu from './components/InfoMenu';
import HomeView from './components/HomeView';
import { SimulationState, GapId, ComponentType } from './types';
import { sound } from './utils/audio';

export default function App() {
  // Helper to get fresh gaps map
  const getInitialGaps = (): Record<GapId, ComponentType | null> => {
    const init: Partial<Record<GapId, ComponentType | null>> = {};
    for (let i = 1; i <= 18; i++) {
      init[i as GapId] = null;
    }
    return init as Record<GapId, ComponentType | null>;
  };

  // 1. Core states
  const [currentExperiment, setCurrentExperiment] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | null>(null);
  const [simulationState, setSimulationState] = useState<SimulationState>(SimulationState.INITIAL);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [isSwitchOn, setIsSwitchOn] = useState<boolean>(false);
  const [voltage, setVoltage] = useState<3 | 6>(3);
  const [diodeOrientation, setDiodeOrientation] = useState<'FORWARD' | 'REVERSE'>('FORWARD');
  const [batteryPolarity, setBatteryPolarity] = useState<'NORMAL' | 'REVERSED'>('NORMAL');
  const [baseResistorValue, setBaseResistorValue] = useState<'100' | '1K' | '10K'>('100');
  const [isLdrCovered, setIsLdrCovered] = useState<boolean>(false);
  const [c1Capacitance, setC1Capacitance] = useState<'1000' | '500' | '50'>('500');
  const [c2Capacitance, setC2Capacitance] = useState<'1000' | '500' | '50'>('500');

  // Gaps state (GapId -> placed component type)
  const [gaps, setGaps] = useState<Record<GapId, ComponentType | null>>(getInitialGaps());

  // Track if sound mute is synced
  useEffect(() => {
    sound.setMute(isMuted);
  }, [isMuted]);

  // Hook up custom simulation state events from nested controllers (like power supply toggle)
  useEffect(() => {
    const handleSimState = (e: Event) => {
      const destinationState = (e as CustomEvent).detail as SimulationState;
      setSimulationState(destinationState);

      // Manage humming sound based on destination state and circuit completion
      if (destinationState === SimulationState.SIMULATING_ON) {
        if (checkIsLoopUnbroken()) {
          sound.startHum();
        }
      } else {
        sound.stopHum();
      }
    };

    window.addEventListener('set-sim-state', handleSimState);
    return () => window.removeEventListener('set-sim-state', handleSimState);
  }, [gaps, currentExperiment, isSwitchOn]);

  // Helper check to verify if the electric loop is fully complete
  const checkIsLoopUnbroken = () => {
    if (currentExperiment === 1) {
      // A loop is closed if battery (1), lamp (5), and wires (2,3,4,6,7,8) are all present!
      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.WIRE &&
        gaps[4] === ComponentType.WIRE &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.WIRE &&
        gaps[7] === ComponentType.WIRE &&
        gaps[8] === ComponentType.WIRE
      );
    } else if (currentExperiment === 2) {
      // Experiment 2: Switch Circuit
      // Closed if battery (1), lamp (5), wires 2,3,6,7,8, SWITCH in 4 is present AND Switch is toggled ON.
      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.WIRE &&
        gaps[4] === ComponentType.SWITCH &&
        isSwitchOn &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.WIRE &&
        gaps[7] === ComponentType.WIRE &&
        gaps[8] === ComponentType.WIRE
      );
    } else if (currentExperiment === 3) {
      // Experiment 3: Ohm's Law and Variable Loads
      // Closed if battery (1), lamp (5), wires 2, 3, 4, 6, 8, AND either 50 Ohm or 100 Ohm resistor in 7.
      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.WIRE &&
        gaps[4] === ComponentType.WIRE &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.WIRE &&
        (gaps[7] === ComponentType.RESISTOR_50 || gaps[7] === ComponentType.RESISTOR_100) &&
        gaps[8] === ComponentType.WIRE
      );
    } else if (currentExperiment === 4) {
      // Experiment 4: Series Lamps
      // Closed if battery (1), wires (2,3,4,12,16,18,8), switch (17) is ON, and gaps 13,14,15 are non-empty
      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.WIRE &&
        gaps[4] === ComponentType.WIRE &&
        gaps[12] === ComponentType.WIRE &&
        gaps[16] === ComponentType.WIRE &&
        gaps[18] === ComponentType.WIRE &&
        gaps[8] === ComponentType.WIRE &&
        gaps[17] === ComponentType.SWITCH &&
        isSwitchOn &&
        gaps[13] !== null &&
        gaps[14] !== null &&
        gaps[15] !== null
      );
    } else if (currentExperiment === 5) {
      // Experiment 5: Basic action of a p-n junction diode
      // Closed if battery (1), lamp (5), wires 2,3,6,7,8, DIODE in 4 is present
      // AND diode orientation & battery polarity match for forward conduction!
      const isConducting = 
        (diodeOrientation === 'FORWARD' && batteryPolarity === 'NORMAL') ||
        (diodeOrientation === 'REVERSE' && batteryPolarity === 'REVERSED');

      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.WIRE &&
        gaps[4] === ComponentType.DIODE &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.WIRE &&
        gaps[7] === ComponentType.WIRE &&
        gaps[8] === ComponentType.WIRE &&
        isConducting
      );
    } else if (currentExperiment === 6) {
      // Experiment 6: Transistor as a Current Amplifier
      // Loop complete if battery(1), wire(2), resistor(3), wire(4), lamp(5), transistor(6), wire(7), lamp(8) are placed
      return !!(
        gaps[1] === ComponentType.BATTERY &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] !== null &&
        gaps[4] === ComponentType.WIRE &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.TRANSISTOR &&
        gaps[7] === ComponentType.WIRE &&
        gaps[8] === ComponentType.LAMP
      );
    } else if (currentExperiment === 7) {
      // Experiment 7: Parking Light with LDR
      return !!(
        gaps[1] === ComponentType.RESISTOR_10K &&
        gaps[2] === ComponentType.WIRE &&
        gaps[3] === ComponentType.LDR &&
        gaps[4] === ComponentType.WIRE &&
        gaps[5] === ComponentType.LAMP &&
        gaps[6] === ComponentType.TRANSISTOR &&
        gaps[7] === ComponentType.WIRE &&
        gaps[8] === ComponentType.RESISTOR_100
      );
    } else if (currentExperiment === 8) {
      // Experiment 8 (32): Astable Multivibrator
      return !!(
        gaps[1] === ComponentType.LAMP &&
        gaps[2] === ComponentType.RESISTOR_4_7K &&
        gaps[3] === ComponentType.RESISTOR_4_7K &&
        gaps[4] === ComponentType.LAMP &&
        gaps[5] === ComponentType.CAPACITOR &&
        gaps[6] === ComponentType.CROSS_WIRE &&
        gaps[7] === ComponentType.CAPACITOR &&
        gaps[8] === ComponentType.TRANSISTOR &&
        gaps[9] === ComponentType.WIRE &&
        gaps[10] === ComponentType.WIRE &&
        gaps[11] === ComponentType.TRANSISTOR &&
        gaps[12] === ComponentType.WIRE &&
        gaps[13] === ComponentType.WIRE
      );
    }
    return false;
  };

  // Keep hum state updated when gaps change during simulation mode (e.g. adding wire 7 dynamically)
  useEffect(() => {
    if (simulationState === SimulationState.SIMULATING_ON) {
      if (checkIsLoopUnbroken()) {
        sound.startHum();
      } else {
        sound.stopHum();
      }
    } else {
      sound.stopHum();
    }
  }, [gaps, simulationState, isSwitchOn, currentExperiment, diodeOrientation, batteryPolarity]);

  // Check if manual setup requirement is fulfilled and can auto-promote to CONSTRUCTED state
  const checkAutoPromoteState = (currentGaps: Record<GapId, ComponentType | null>) => {
    if (currentExperiment === 1) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.WIRE &&
        currentGaps[4] === ComponentType.WIRE &&
        currentGaps[6] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.WIRE;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 2) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.WIRE &&
        currentGaps[4] === ComponentType.SWITCH &&
        currentGaps[6] === ComponentType.WIRE &&
        currentGaps[7] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.WIRE;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 3) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.WIRE &&
        currentGaps[4] === ComponentType.WIRE &&
        currentGaps[6] === ComponentType.WIRE &&
        (currentGaps[7] === ComponentType.RESISTOR_50 || currentGaps[7] === ComponentType.RESISTOR_100) &&
        currentGaps[8] === ComponentType.WIRE;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 4) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.WIRE &&
        currentGaps[4] === ComponentType.WIRE &&
        currentGaps[12] === ComponentType.WIRE &&
        currentGaps[16] === ComponentType.WIRE &&
        currentGaps[18] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.WIRE &&
        currentGaps[17] === ComponentType.SWITCH &&
        currentGaps[13] === ComponentType.LAMP &&
        currentGaps[14] === ComponentType.LAMP &&
        currentGaps[15] === ComponentType.LAMP;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 5) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.WIRE &&
        currentGaps[4] === ComponentType.DIODE &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[6] === ComponentType.WIRE &&
        currentGaps[7] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.WIRE;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 6) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.BATTERY &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] !== null &&
        currentGaps[4] === ComponentType.WIRE &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[6] === ComponentType.TRANSISTOR &&
        currentGaps[7] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.LAMP;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 7) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.RESISTOR_10K &&
        currentGaps[2] === ComponentType.WIRE &&
        currentGaps[3] === ComponentType.LDR &&
        currentGaps[4] === ComponentType.WIRE &&
        currentGaps[5] === ComponentType.LAMP &&
        currentGaps[6] === ComponentType.TRANSISTOR &&
        currentGaps[7] === ComponentType.WIRE &&
        currentGaps[8] === ComponentType.RESISTOR_100;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    } else if (currentExperiment === 8) {
      const requiredPlaced = 
        currentGaps[1] === ComponentType.LAMP &&
        currentGaps[2] === ComponentType.RESISTOR_4_7K &&
        currentGaps[3] === ComponentType.RESISTOR_4_7K &&
        currentGaps[4] === ComponentType.LAMP &&
        currentGaps[5] === ComponentType.CAPACITOR &&
        currentGaps[6] === ComponentType.CROSS_WIRE &&
        currentGaps[7] === ComponentType.CAPACITOR &&
        currentGaps[8] === ComponentType.TRANSISTOR &&
        currentGaps[9] === ComponentType.WIRE &&
        currentGaps[10] === ComponentType.WIRE &&
        currentGaps[11] === ComponentType.TRANSISTOR &&
        currentGaps[12] === ComponentType.WIRE &&
        currentGaps[13] === ComponentType.WIRE;

      if (requiredPlaced && (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL)) {
        setSimulationState(SimulationState.CONSTRUCTED);
        sound.playSuccess();
      }
    }
  };

  // 2. Click actions
  const placeComponent = (gapId: GapId, type: ComponentType) => {
    sound.playClick();
    if (type === ComponentType.RESISTOR_1K) {
      setBaseResistorValue('1K');
    } else if (type === ComponentType.RESISTOR_10K) {
      setBaseResistorValue('10K');
    } else if (type === ComponentType.RESISTOR_100) {
      setBaseResistorValue('100');
    }
    const updatedGaps = { ...gaps, [gapId]: type };
    setGaps(updatedGaps);
    checkAutoPromoteState(updatedGaps);
  };

  const removeComponent = (gapId: GapId) => {
    sound.playClick();
    const updatedGaps = { ...gaps, [gapId]: null };
    setGaps(updatedGaps);

    if (gapId === 4 || (currentExperiment === 4 && gapId === 17)) {
      setIsSwitchOn(false);
    }

    // If we break a required connection in CONSTRUCTED state, demote back to manual setup
    if (simulationState === SimulationState.CONSTRUCTED) {
      setSimulationState(SimulationState.MANUAL_SETUP);
    }
  };

  // Toolbar Actions
  const handleRewind = () => {
    if (simulationState === SimulationState.MANUAL_SETUP || simulationState === SimulationState.INITIAL) {
      setGaps(getInitialGaps());
      setIsSwitchOn(false);
      setSimulationState(SimulationState.INITIAL);
    } else if (simulationState === SimulationState.CONSTRUCTED || simulationState === SimulationState.SIMULATING_OFF || simulationState === SimulationState.SIMULATING_ON) {
      // Revert simulation to setup state but preserve elements already positioned
      setSimulationState(SimulationState.MANUAL_SETUP);
      sound.stopHum();
    }
  };

  const handleFastForward = () => {
    if (currentExperiment === 1) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.WIRE;
      solved[4] = ComponentType.WIRE;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.WIRE;
      solved[7] = null; // Gap 7 remains open by default
      solved[8] = ComponentType.WIRE;
      setGaps(solved);
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 2) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.WIRE;
      solved[4] = ComponentType.SWITCH;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.WIRE;
      solved[7] = ComponentType.WIRE;
      solved[8] = ComponentType.WIRE;
      setGaps(solved);
      setIsSwitchOn(false);
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 3) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.WIRE;
      solved[4] = ComponentType.WIRE;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.WIRE;
      solved[7] = ComponentType.RESISTOR_50; // default starts with 50 Ohm resistor
      solved[8] = ComponentType.WIRE;
      setGaps(solved);
      setVoltage(3); // Start with 3V supply as instructed in step 4
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 4) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.WIRE;
      solved[4] = ComponentType.WIRE;
      solved[12] = ComponentType.WIRE;
      solved[16] = ComponentType.WIRE;
      solved[18] = ComponentType.WIRE;
      solved[8] = ComponentType.WIRE;
      solved[17] = ComponentType.SWITCH;
      solved[13] = ComponentType.LAMP;
      solved[14] = ComponentType.LAMP;
      solved[15] = ComponentType.LAMP;
      setGaps(solved);
      setIsSwitchOn(false);
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 5) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.WIRE;
      solved[4] = ComponentType.DIODE;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.WIRE;
      solved[7] = ComponentType.WIRE;
      solved[8] = ComponentType.WIRE;
      setGaps(solved);
      setDiodeOrientation('FORWARD');
      setBatteryPolarity('NORMAL');
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 6) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.BATTERY;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.RESISTOR_100;
      solved[4] = ComponentType.WIRE;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.TRANSISTOR;
      solved[7] = ComponentType.WIRE;
      solved[8] = ComponentType.LAMP;
      setGaps(solved);
      setBaseResistorValue('100');
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 7) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.RESISTOR_10K;
      solved[2] = ComponentType.WIRE;
      solved[3] = ComponentType.LDR;
      solved[4] = ComponentType.WIRE;
      solved[5] = ComponentType.LAMP;
      solved[6] = ComponentType.TRANSISTOR;
      solved[7] = ComponentType.WIRE;
      solved[8] = ComponentType.RESISTOR_100;
      setGaps(solved);
      setIsLdrCovered(false);
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    } else if (currentExperiment === 8) {
      const solved = getInitialGaps();
      solved[1] = ComponentType.LAMP;
      solved[2] = ComponentType.RESISTOR_4_7K;
      solved[3] = ComponentType.RESISTOR_4_7K;
      solved[4] = ComponentType.LAMP;
      solved[5] = ComponentType.CAPACITOR;
      solved[6] = ComponentType.CROSS_WIRE;
      solved[7] = ComponentType.CAPACITOR;
      solved[8] = ComponentType.TRANSISTOR;
      solved[9] = ComponentType.WIRE;
      solved[10] = ComponentType.WIRE;
      solved[11] = ComponentType.TRANSISTOR;
      solved[12] = ComponentType.WIRE;
      solved[13] = ComponentType.WIRE;
      setGaps(solved);
      setC1Capacitance('500');
      setC2Capacitance('500');
      setSimulationState(SimulationState.CONSTRUCTED);
      sound.playSuccess();
    }
  };

  const handleExit = () => {
    // Clear everything and return to landing state
    setGaps(getInitialGaps());
    setIsSwitchOn(false);
    setIsLdrCovered(false);
    setSimulationState(SimulationState.INITIAL);
    setCurrentExperiment(null); // return to home menu
    sound.stopHum();
  };

  // Guide Bottom Buttons Trigger actions
  const handleGuideAction = (action: 'MANUAL' | 'AUTO_SETUP' | 'SIMULATE' | 'RESTART' | 'CONCLUSION') => {
    switch (action) {
      case 'MANUAL':
        setSimulationState(SimulationState.MANUAL_SETUP);
        break;
      case 'AUTO_SETUP':
        handleFastForward();
        break;
      case 'SIMULATE':
        setSimulationState(SimulationState.SIMULATING_OFF);
        break;
      case 'RESTART':
        handleRewind();
        break;
      case 'CONCLUSION':
        setSimulationState(SimulationState.CONCLUSION);
        break;
    }
  };

  // Calculate glows
  const isCurrentlyGlowing = simulationState === SimulationState.SIMULATING_ON && checkIsLoopUnbroken();

  return (
    <div 
      className={`min-h-screen w-full bg-[#343437] flex flex-col items-center justify-center p-3 sm:p-5 select-none transition-all duration-1000 ${
        isCurrentlyGlowing 
          ? 'shadow-[inset_0_0_120px_rgba(234,179,8,0.15)] bg-[#3a3730]' 
          : ''
      }`}
      id="app-root-container"
    >
      {/* Outer retro steel mainframe frame panel */}
      <div className="w-full max-w-[960px] bg-[#434346] border-4 border-t-[#666669] border-l-[#666669] border-b-[#202022] border-r-[#202022] rounded-lg shadow-[8px_8px_20px_rgba(0,0,0,0.65)] p-4 flex flex-col gap-4 relative overflow-hidden">
        
        {/* Main Header bar row */}
        <HeaderControls
          onMenuToggle={() => setShowInfo(true)}
          onRewind={currentExperiment ? handleRewind : () => {}}
          onFastForward={currentExperiment ? handleFastForward : () => {}}
          onExit={handleExit}
          title={
            currentExperiment === 1
              ? "Concept of a Closed - Circuit"
              : currentExperiment === 2
                ? "Basic action of a p-n junction diode"
                : currentExperiment === 3
                  ? "Ohm's Law & Resistance"
                  : currentExperiment === 4
                    ? "Lamps in Series Connection"
                    : currentExperiment === 5
                      ? "p-n Junction Diode Characteristics"
                      : currentExperiment === 6
                        ? "Transistor as a Current Amplifier"
                        : currentExperiment === 7
                          ? "'Parking Light' with LDR"
                          : currentExperiment === 8
                            ? "Astable Multivibrator"
                            : "Closed - Circuit Physics Simulator"
          }
        />

        {/* Core Layout split */}
        {currentExperiment === null ? (
          <div className="min-h-[500px] flex items-center justify-center bg-[#525255] rounded-md border border-[#3e3e40] shadow-inner py-6">
            <HomeView onSelectExperiment={(id) => {
              setCurrentExperiment(id);
              setSimulationState(SimulationState.INITIAL);
              setGaps(getInitialGaps());
              setIsSwitchOn(false);
              setIsLdrCovered(false);
              setDiodeOrientation('FORWARD');
              setBatteryPolarity('NORMAL');
              setBaseResistorValue('100');
              setC1Capacitance('500');
              setC2Capacitance('500');
              setVoltage(id === 3 ? 3 : 6);
            }} />
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-5 min-h-[500px]">
            {simulationState === SimulationState.CONCLUSION ? (
              <div className="col-span-12 h-full">
                <ConclusionPanel 
                  currentExperiment={currentExperiment}
                  onBack={() => setSimulationState(SimulationState.SIMULATING_OFF)} 
                />
              </div>
            ) : (
              <>
                {/* Left Column (GUIDE and action levers) */}
                <div className="col-span-12 md:col-span-4 flex flex-col justify-between bg-[#525255] p-4.5 rounded-md border border-[#3e3e40] shadow-inner">
                  <GuideCard
                    state={simulationState}
                    isMuted={isMuted}
                    isGap7Closed={
                      currentExperiment === 7
                        ? (gaps[3] === ComponentType.LDR && gaps[6] === ComponentType.TRANSISTOR)
                        : currentExperiment === 6
                          ? (gaps[3] !== null && gaps[6] === ComponentType.TRANSISTOR)
                          : currentExperiment === 5
                            ? (gaps[4] === ComponentType.DIODE)
                            : currentExperiment === 4
                              ? (gaps[13] !== null && gaps[14] !== null && gaps[15] !== null)
                              : (gaps[7] === ComponentType.WIRE || gaps[7] === ComponentType.RESISTOR_50 || gaps[7] === ComponentType.RESISTOR_100)
                    }
                    onMuteToggle={(muted) => setIsMuted(muted)}
                    onActionClick={handleGuideAction}
                    currentExperiment={currentExperiment}
                    isSwitchOn={isSwitchOn}
                    voltage={voltage}
                    resistorOhm={gaps[7] === ComponentType.RESISTOR_50 ? 50 : gaps[7] === ComponentType.RESISTOR_100 ? 100 : null}
                    baseResistorValue={baseResistorValue}
                    onChangeBaseResistorValue={setBaseResistorValue}
                    seriesLampsCount={
                      (gaps[13] === ComponentType.LAMP ? 1 : 0) +
                      (gaps[14] === ComponentType.LAMP ? 1 : 0) +
                      (gaps[15] === ComponentType.LAMP ? 1 : 0)
                    }
                    diodeOrientation={diodeOrientation}
                    batteryPolarity={batteryPolarity}
                    isLdrCovered={isLdrCovered}
                    onToggleLdrCovered={() => setIsLdrCovered(!isLdrCovered)}
                    c1Capacitance={c1Capacitance}
                    c2Capacitance={c2Capacitance}
                    onChangeC1Capacitance={setC1Capacitance}
                    onChangeC2Capacitance={setC2Capacitance}
                  />
                </div>

                {/* Right Column (Visual Circuit Terminal Board) */}
                <div className="col-span-12 md:col-span-8 flex flex-col">
                  <CircuitBoard
                    state={simulationState}
                    gaps={gaps}
                    onPlaceComponent={placeComponent}
                    onRemoveComponent={removeComponent}
                    currentExperiment={currentExperiment}
                    isSwitchOn={isSwitchOn}
                    onToggleSwitch={() => setIsSwitchOn(!isSwitchOn)}
                    voltage={voltage}
                    onChangeVoltage={setVoltage}
                    diodeOrientation={diodeOrientation}
                    onSelectDiodeOrientation={(orientation) => setDiodeOrientation(orientation)}
                    batteryPolarity={batteryPolarity}
                    onToggleBatteryPolarity={() => setBatteryPolarity(batteryPolarity === 'NORMAL' ? 'REVERSED' : 'NORMAL')}
                    baseResistorValue={baseResistorValue}
                    onChangeBaseResistorValue={setBaseResistorValue}
                    isLdrCovered={isLdrCovered}
                    onToggleLdrCovered={() => setIsLdrCovered(!isLdrCovered)}
                    c1Capacitance={c1Capacitance}
                    c2Capacitance={c2Capacitance}
                    onChangeC1Capacitance={setC1Capacitance}
                    onChangeC2Capacitance={setC2Capacitance}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Info Slideout Guide overlay */}
        {showInfo && <InfoMenu onClose={() => setShowInfo(false)} />}
      </div>
    </div>
  );
}
