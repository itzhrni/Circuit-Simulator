import React, { useState, useEffect } from 'react';
import { ComponentType, GapId, SimulationState } from '../types';
import { sound } from '../utils/audio';
import PowerSupply from './PowerSupply';

interface CircuitBoardProps {
  state: SimulationState;
  gaps: Record<GapId, ComponentType | null>;
  onPlaceComponent: (gapId: GapId, type: ComponentType) => void;
  onRemoveComponent: (gapId: GapId) => void;
  currentExperiment: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  isSwitchOn: boolean;
  onToggleSwitch: () => void;
  voltage: 3 | 6;
  onChangeVoltage: (volts: 3 | 6) => void;
  diodeOrientation?: 'FORWARD' | 'REVERSE';
  onSelectDiodeOrientation?: (orientation: 'FORWARD' | 'REVERSE') => void;
  batteryPolarity?: 'NORMAL' | 'REVERSED';
  onToggleBatteryPolarity?: () => void;
  baseResistorValue?: '100' | '1K' | '10K';
  onChangeBaseResistorValue?: (val: '100' | '1K' | '10K') => void;
  isLdrCovered?: boolean;
  onToggleLdrCovered?: () => void;
  c1Capacitance?: '1000' | '500' | '50';
  c2Capacitance?: '1000' | '500' | '50';
  onChangeC1Capacitance?: (val: '1000' | '500' | '50') => void;
  onChangeC2Capacitance?: (val: '1000' | '500' | '50') => void;
}

export default function CircuitBoard({
  state,
  gaps,
  onPlaceComponent,
  onRemoveComponent,
  currentExperiment,
  isSwitchOn,
  onToggleSwitch,
  voltage,
  onChangeVoltage,
  diodeOrientation = 'FORWARD',
  onSelectDiodeOrientation,
  batteryPolarity = 'NORMAL',
  onToggleBatteryPolarity,
  baseResistorValue = '100',
  onChangeBaseResistorValue,
  isLdrCovered = false,
  onToggleLdrCovered,
  c1Capacitance = '500',
  c2Capacitance = '500',
  onChangeC1Capacitance,
  onChangeC2Capacitance,
}: CircuitBoardProps) {
  // Dragging states
  const [draggedType, setDraggedType] = useState<ComponentType | null>(null);
  const [draggedFromGapId, setDraggedFromGapId] = useState<GapId | null>(null);
  const [hoveredGapId, setHoveredGapId] = useState<GapId | null>(null);

  // Manual placement click select state
  const [selectedShelfType, setSelectedShelfType] = useState<ComponentType | null>(null);

  // Hover state for showing "Remove" tag
  const [hoveredPlacedGapId, setHoveredPlacedGapId] = useState<GapId | null>(null);

  // Astable Multivibrator timing state
  const [multivibratorPhase, setMultivibratorPhase] = useState<0 | 1>(0);

  useEffect(() => {
    if (currentExperiment === 8 && state === SimulationState.SIMULATING_ON) {
      const t1 = (c1Capacitance === '1000' ? 1000 : c1Capacitance === '500' ? 500 : 120);
      const t2 = (c2Capacitance === '1000' ? 1000 : c2Capacitance === '500' ? 500 : 120);

      const timer = setTimeout(() => {
        setMultivibratorPhase(prev => (prev === 0 ? 1 : 0));
      }, multivibratorPhase === 0 ? t1 : t2);

      return () => clearTimeout(timer);
    }
  }, [currentExperiment, state, multivibratorPhase, c1Capacitance, c2Capacitance]);

  const isWhiteBreadboard = currentExperiment === 1 || currentExperiment === 2 || currentExperiment === 3 || currentExperiment === 4 || currentExperiment === 5 || currentExperiment === 6 || currentExperiment === 7 || currentExperiment === 8;

  // Shelf availability checks to dynamically support multi-item experiments
  const isLampShelfDisabled = currentExperiment === 4
    ? (gaps[13] !== null && gaps[14] !== null && gaps[15] !== null)
    : currentExperiment === 6
      ? (gaps[5] !== null && gaps[8] !== null)
      : currentExperiment === 8
        ? (gaps[1] !== null && gaps[4] !== null)
        : gaps[5] !== null;

  const isBatteryShelfDisabled = gaps[1] !== null;

  const isRes50ShelfDisabled = gaps[7] !== null;

  const isRes100ShelfDisabled = currentExperiment === 6
    ? gaps[3] !== null
    : currentExperiment === 7
      ? gaps[8] !== null
      : gaps[7] !== null;

  // Gap definition positions (dynamic based on mask/experiment)
  const gapCenters: Partial<Record<GapId, { x: number; y: number; label: string; labelX: number; labelY: number; allowed: ComponentType[] }>> = currentExperiment === 4 ? {
    1: { x: 140, y: 430, label: '1', labelX: 116, labelY: 430, allowed: [ComponentType.BATTERY] },
    2: { x: 140, y: 310, label: '2', labelX: 116, labelY: 310, allowed: [ComponentType.WIRE] },
    3: { x: 140, y: 170, label: '3', labelX: 116, labelY: 170, allowed: [ComponentType.WIRE] },
    4: { x: 180, y: 100, label: '4', labelX: 180, labelY: 64, allowed: [ComponentType.WIRE] },
    17: { x: 250, y: 100, label: '17', labelX: 250, labelY: 64, allowed: [ComponentType.SWITCH] },
    12: { x: 320, y: 100, label: '12', labelX: 320, labelY: 64, allowed: [ComponentType.WIRE] },
    13: { x: 360, y: 170, label: '13', labelX: 384, labelY: 170, allowed: [ComponentType.LAMP, ComponentType.WIRE] },
    14: { x: 360, y: 310, label: '14', labelX: 384, labelY: 310, allowed: [ComponentType.LAMP, ComponentType.WIRE] },
    15: { x: 360, y: 430, label: '15', labelX: 384, labelY: 430, allowed: [ComponentType.LAMP, ComponentType.WIRE] },
    16: { x: 320, y: 500, label: '16', labelX: 320, labelY: 544, allowed: [ComponentType.WIRE] },
    18: { x: 250, y: 500, label: '18', labelX: 250, labelY: 544, allowed: [ComponentType.WIRE] },
    8: { x: 180, y: 500, label: '8', labelX: 180, labelY: 544, allowed: [ComponentType.WIRE] },
  } : (currentExperiment === 6 || currentExperiment === 7) ? {
    1: { x: 140, y: 430, label: '1', labelX: 116, labelY: 430, allowed: currentExperiment === 7 ? [ComponentType.RESISTOR_10K] : [ComponentType.BATTERY] },
    2: { x: 140, y: 310, label: '2', labelX: 116, labelY: 310, allowed: [ComponentType.WIRE] },
    3: { x: 140, y: 210, label: '3', labelX: 116, labelY: 210, allowed: currentExperiment === 7 ? [ComponentType.LDR] : [ComponentType.RESISTOR_100, ComponentType.RESISTOR_1K, ComponentType.RESISTOR_10K] },
    4: { x: 140, y: 130, label: '4', labelX: 116, labelY: 130, allowed: [ComponentType.WIRE] },
    5: { x: 360, y: 150, label: '5', labelX: 384, labelY: 150, allowed: [ComponentType.LAMP] },
    6: { x: 360, y: 260, label: '6', labelX: 384, labelY: 260, allowed: [ComponentType.TRANSISTOR] },
    7: { x: 360, y: 430, label: '7', labelX: 384, labelY: 430, allowed: [ComponentType.WIRE] },
    8: { x: 250, y: 260, label: '8', labelX: 250, labelY: 204, allowed: currentExperiment === 7 ? [ComponentType.RESISTOR_100] : [ComponentType.LAMP] },
  } : currentExperiment === 8 ? {
    1: { x: 140, y: 150, label: '1', labelX: 114, labelY: 150, allowed: [ComponentType.LAMP] },
    2: { x: 200, y: 150, label: '2', labelX: 172, labelY: 200, allowed: [ComponentType.RESISTOR_4_7K] },
    3: { x: 300, y: 150, label: '3', labelX: 328, labelY: 200, allowed: [ComponentType.RESISTOR_4_7K] },
    4: { x: 360, y: 150, label: '4', labelX: 386, labelY: 150, allowed: [ComponentType.LAMP] },
    5: { x: 160, y: 260, label: '5', labelX: 160, labelY: 234, allowed: [ComponentType.CAPACITOR] },
    6: { x: 250, y: 300, label: '6', labelX: 250, labelY: 234, allowed: [ComponentType.CROSS_WIRE] },
    7: { x: 340, y: 260, label: '7', labelX: 340, labelY: 234, allowed: [ComponentType.CAPACITOR] },
    8: { x: 150, y: 340, label: '8', labelX: 116, labelY: 340, allowed: [ComponentType.TRANSISTOR] },
    9: { x: 200, y: 340, label: '9', labelX: 200, labelY: 372, allowed: [ComponentType.WIRE] },
    10: { x: 300, y: 340, label: '10', labelX: 300, labelY: 372, allowed: [ComponentType.WIRE] },
    11: { x: 350, y: 340, label: '11', labelX: 384, labelY: 340, allowed: [ComponentType.TRANSISTOR] },
    12: { x: 140, y: 440, label: '12', labelX: 116, labelY: 440, allowed: [ComponentType.WIRE] },
    13: { x: 360, y: 440, label: '13', labelX: 384, labelY: 440, allowed: [ComponentType.WIRE] },
  } : isWhiteBreadboard ? {
    1: { x: 140, y: 430, label: '1', labelX: 116, labelY: 430, allowed: [ComponentType.BATTERY] },
    2: { x: 140, y: 310, label: '2', labelX: 116, labelY: 310, allowed: [ComponentType.WIRE] },
    3: { x: 140, y: 170, label: '3', labelX: 116, labelY: 170, allowed: [ComponentType.WIRE] },
    4: { x: 250, y: 100, label: '4', labelX: 250, labelY: 64, allowed: currentExperiment === 2 ? [ComponentType.SWITCH] : currentExperiment === 5 ? [ComponentType.DIODE] : [ComponentType.WIRE] },
    5: { x: 360, y: 170, label: '5', labelX: 384, labelY: 170, allowed: [ComponentType.LAMP] },
    6: { x: 360, y: 310, label: '6', labelX: 384, labelY: 310, allowed: [ComponentType.WIRE] },
    7: { x: 360, y: 430, label: '7', labelX: 384, labelY: 430, allowed: currentExperiment === 3 ? [ComponentType.RESISTOR_50, ComponentType.RESISTOR_100] : [ComponentType.WIRE] },
    8: { x: 250, y: 500, label: '8', labelX: 250, labelY: 544, allowed: [ComponentType.WIRE] },
  } : {
    1: { x: 120, y: 440, label: '1', labelX: 85, labelY: 440, allowed: [ComponentType.BATTERY] },
    2: { x: 120, y: 320, label: '2', labelX: 85, labelY: 320, allowed: [ComponentType.WIRE] },
    3: { x: 120, y: 170, label: '3', labelX: 85, labelY: 170, allowed: [ComponentType.WIRE] },
    4: { x: 250, y: 100, label: '4', labelX: 250, labelY: 68, allowed: [ComponentType.WIRE] },
    5: { x: 380, y: 170, label: '5', labelX: 415, labelY: 170, allowed: [ComponentType.LAMP] },
    6: { x: 380, y: 320, label: '6', labelX: 415, labelY: 320, allowed: [ComponentType.WIRE] },
    7: { x: 380, y: 440, label: '7', labelX: 415, labelY: 440, allowed: [ComponentType.WIRE] },
    8: { x: 250, y: 510, label: '8', labelX: 250, labelY: 542, allowed: [ComponentType.WIRE] },
  };

  // Check if current simulation state restricts editing
  const isWritable = state === SimulationState.INITIAL || state === SimulationState.MANUAL_SETUP;
  const isSimulation = state === SimulationState.SIMULATING_OFF || state === SimulationState.SIMULATING_ON;

  const handleShelfClick = (type: ComponentType) => {
    if (!isWritable && state !== SimulationState.SIMULATING_ON && state !== SimulationState.SIMULATING_OFF) return;
    sound.playClick();
    if (selectedShelfType === type) {
      setSelectedShelfType(null);
    } else {
      setSelectedShelfType(type);
    }
  };

  // Drag-and-drop start from shelf OR from a placed gap
  const handleDragStart = (e: React.DragEvent, type: ComponentType, fromGapId?: GapId) => {
    if (!isWritable && !isSimulation) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', type);
    e.dataTransfer.setData('componentType', type);
    if (fromGapId !== undefined) {
      e.dataTransfer.setData('fromGapId', String(fromGapId));
      setDraggedFromGapId(fromGapId);
    } else {
      setDraggedFromGapId(null);
    }
    e.dataTransfer.effectAllowed = 'copyMove';
    setDraggedType(type);
    setSelectedShelfType(null);
  };

  // Drag over target gap
  const handleDragOver = (e: React.DragEvent, gapId?: GapId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (gapId !== undefined && gapCenters[gapId]) {
      if (draggedType && gapCenters[gapId]!.allowed.includes(draggedType)) {
        setHoveredGapId(gapId);
      }
    }
  };

  // Drop onto a specific gap
  const handleDrop = (e: React.DragEvent, gapId: GapId) => {
    e.preventDefault();
    e.stopPropagation();
    const type = 
      (e.dataTransfer.getData('componentType') as ComponentType) || 
      (e.dataTransfer.getData('text/plain') as ComponentType) || 
      draggedType;
    const fromGapStr = e.dataTransfer.getData('fromGapId');
    const sourceGap = fromGapStr ? (Number(fromGapStr) as GapId) : draggedFromGapId;

    if (sourceGap !== null && sourceGap !== gapId) {
      onRemoveComponent(sourceGap);
    }

    setDraggedType(null);
    setDraggedFromGapId(null);
    setHoveredGapId(null);

    if (type && gapCenters[gapId] && gapCenters[gapId]!.allowed.includes(type)) {
      sound.playClick();
      onPlaceComponent(gapId, type);
    } else {
      sound.playError();
    }
  };

  // Drop anywhere outside gaps (e.g. onto board background or dock to detach component)
  const handleContainerDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const fromGapStr = e.dataTransfer.getData('fromGapId');
    const sourceGap = fromGapStr ? (Number(fromGapStr) as GapId) : draggedFromGapId;
    if (sourceGap !== null) {
      sound.playClick();
      onRemoveComponent(sourceGap);
    }
    setDraggedType(null);
    setDraggedFromGapId(null);
    setHoveredGapId(null);
  };

  // Click place (alternative to drag and drop)
  const handleGapClick = (gapId: GapId) => {
    // If a component is placed, allow click to remove/toggle it
    if (gaps[gapId]) {
      if (gaps[gapId] === ComponentType.SWITCH && (isSimulation || state === SimulationState.CONSTRUCTED)) {
        sound.playSwitch();
        onToggleSwitch();
        return;
      }

      if (isSimulation || isWritable) {
        sound.playClick();
        onRemoveComponent(gapId);
        setHoveredPlacedGapId(null);
      }
      return;
    }

    // Attempt to place active selected shelf item
    if (selectedShelfType) {
      if (gapCenters[gapId] && gapCenters[gapId]!.allowed.includes(selectedShelfType)) {
        onPlaceComponent(gapId, selectedShelfType);
        setSelectedShelfType(null);
      } else {
        sound.playError();
      }
    }
  };

  // Shelf Drag items renders matching exact schematic image icons (Image 1)
  const renderWireShelfIcon = () => (
    <svg className="w-9 h-14" viewBox="0 0 40 70">
      <line x1="20" y1="12" x2="20" y2="58" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      <circle cx="20" cy="12" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="12" r="3.5" fill="#000000" />
      <circle cx="20" cy="58" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="58" r="3.5" fill="#000000" />
    </svg>
  );

  const renderLampShelfIcon = () => (
    <svg className="w-9 h-14" viewBox="0 0 40 70">
      <line x1="20" y1="12" x2="20" y2="58" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      <circle cx="20" cy="12" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="12" r="3.5" fill="#000000" />
      <circle cx="20" cy="58" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="58" r="3.5" fill="#000000" />
      {/* Circle with X */}
      <circle cx="20" cy="35" r="10" fill="#000000" stroke="#dc2626" strokeWidth="2.5" />
      <line x1="14" y1="29" x2="26" y2="41" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="29" x2="14" y2="41" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );

  const renderBatteryShelfIcon = () => (
    <svg className="w-9 h-14" viewBox="0 0 40 70">
      <line x1="20" y1="12" x2="20" y2="58" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      <circle cx="20" cy="12" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="12" r="3.5" fill="#000000" />
      <circle cx="20" cy="58" r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
      <circle cx="20" cy="58" r="3.5" fill="#000000" />
      {/* Battery Cell Symbol */}
      <text x="8" y="32" fill={isWhiteBreadboard ? "#1e293b" : "#ffffff"} fontSize="9" fontWeight="900" fontFamily="sans-serif">+</text>
      <text x="8" y="44" fill={isWhiteBreadboard ? "#1e293b" : "#ffffff"} fontSize="11" fontWeight="900" fontFamily="sans-serif">-</text>
      <line x1="14" y1="31" x2="26" y2="31" stroke="#dc2626" strokeWidth="3" />
      <line x1="16" y1="39" x2="24" y2="39" stroke="#dc2626" strokeWidth="5" />
    </svg>
  );

  const renderDiodeShelfIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 60 60">
      <line x1="8" y1="30" x2="52" y2="30" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
      <polygon points="22,18 38,30 22,42" fill="#e11d48" stroke="#f43f5e" strokeWidth="1.5" />
      <line x1="38" y1="18" x2="38" y2="42" stroke="#e11d48" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );

  const renderSwitchShelfIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 60 60">
      <rect x="10" y="24" width="40" height="12" fill="#e2e8f0" stroke="#16a34a" strokeWidth="1.5" rx="6" />
      <circle cx="20" cy="30" r="3" fill="#16a34a" />
      <circle cx="40" cy="30" r="3" fill="#16a34a" />
      <line x1="20" y1="30" x2="36" y2="21" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );

  const renderResistorShelfIcon = (ohms: number) => (
    <svg className="w-12 h-12" viewBox="0 0 60 60">
      <line x1="10" y1="30" x2="20" y2="30" stroke="#166534" strokeWidth="2.5" />
      <line x1="40" y1="30" x2="50" y2="30" stroke="#166534" strokeWidth="2.5" />
      <rect x="20" y="21" width="20" height="18" fill="#f8fafc" stroke="#166534" strokeWidth="1.8" rx="3" />
      {ohms === 50 ? (
        <>
          <rect x="23" y="22" width="2.2" height="16" fill="#22c55e" />
          <rect x="28" y="22" width="2.2" height="16" fill="#0f172a" />
          <rect x="33" y="22" width="2.2" height="16" fill="#0f172a" />
        </>
      ) : ohms === 100 ? (
        <>
          <rect x="23" y="22" width="2.2" height="16" fill="#78350f" />
          <rect x="28" y="22" width="2.2" height="16" fill="#0f172a" />
          <rect x="33" y="22" width="2.2" height="16" fill="#78350f" />
        </>
      ) : ohms === 1000 ? (
        <>
          <rect x="23" y="22" width="2.2" height="16" fill="#78350f" />
          <rect x="28" y="22" width="2.2" height="16" fill="#0f172a" />
          <rect x="33" y="22" width="2.2" height="16" fill="#dc2626" />
        </>
      ) : (
        <>
          <rect x="23" y="22" width="2.2" height="16" fill="#78350f" />
          <rect x="28" y="22" width="2.2" height="16" fill="#0f172a" />
          <rect x="33" y="22" width="2.2" height="16" fill="#ea580c" />
        </>
      )}
      <text x="30" y="47" fill="#1e293b" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
        {ohms >= 1000 ? `${ohms / 1000}kΩ` : `${ohms}Ω`}
      </text>
    </svg>
  );

  const renderTransistorShelfIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 60 60">
      <circle cx="30" cy="30" r="18" fill="#0f172a" stroke="#818cf8" strokeWidth="2" />
      <line x1="12" y1="30" x2="22" y2="30" stroke="#818cf8" strokeWidth="2.5" />
      <line x1="22" y1="20" x2="22" y2="40" stroke="#818cf8" strokeWidth="3" />
      <line x1="22" y1="24" x2="38" y2="16" stroke="#818cf8" strokeWidth="2.5" />
      <line x1="22" y1="36" x2="38" y2="44" stroke="#818cf8" strokeWidth="2.5" />
      <polygon points="38,44 30,41 33,35" fill="#818cf8" />
      <text x="30" y="56" fill="#818cf8" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
        NPN
      </text>
    </svg>
  );

  // Dynamic board parameters
  const isExp6CollectorGlowing = currentExperiment === 6 && state === SimulationState.SIMULATING_ON && (
    gaps[1] === ComponentType.BATTERY &&
    gaps[2] === ComponentType.WIRE &&
    gaps[4] === ComponentType.WIRE &&
    gaps[5] === ComponentType.LAMP &&
    gaps[6] === ComponentType.TRANSISTOR &&
    gaps[7] === ComponentType.WIRE &&
    gaps[8] === ComponentType.LAMP &&
    gaps[3] !== null
  );

  const isExp7Active = currentExperiment === 7 && state === SimulationState.SIMULATING_ON && (
    gaps[1] === ComponentType.RESISTOR_10K &&
    gaps[2] === ComponentType.WIRE &&
    gaps[3] === ComponentType.LDR &&
    gaps[4] === ComponentType.WIRE &&
    gaps[5] === ComponentType.LAMP &&
    gaps[6] === ComponentType.TRANSISTOR &&
    gaps[7] === ComponentType.WIRE &&
    gaps[8] === ComponentType.RESISTOR_100
  );

  const isGlowing = currentExperiment === 5
    ? state === SimulationState.SIMULATING_ON && (gaps[5] === ComponentType.LAMP && gaps[7] === ComponentType.WIRE && gaps[1] === ComponentType.BATTERY && gaps[2] === ComponentType.WIRE && gaps[3] === ComponentType.WIRE && gaps[4] === ComponentType.DIODE && ((diodeOrientation === 'FORWARD' && batteryPolarity === 'NORMAL') || (diodeOrientation === 'REVERSE' && batteryPolarity === 'REVERSED')) && gaps[6] === ComponentType.WIRE && gaps[8] === ComponentType.WIRE)
    : currentExperiment === 6
      ? isExp6CollectorGlowing
      : currentExperiment === 7
        ? isExp7Active
        : currentExperiment === 8
          ? state === SimulationState.SIMULATING_ON && !!(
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
            )
          : state === SimulationState.SIMULATING_ON && (
              currentExperiment === 1 
                ? (gaps[5] === ComponentType.LAMP && gaps[7] === ComponentType.WIRE && gaps[1] === ComponentType.BATTERY && gaps[2] === ComponentType.WIRE && gaps[3] === ComponentType.WIRE && gaps[4] === ComponentType.WIRE && gaps[6] === ComponentType.WIRE && gaps[8] === ComponentType.WIRE)
                : currentExperiment === 2
                  ? (gaps[5] === ComponentType.LAMP && gaps[7] === ComponentType.WIRE && gaps[1] === ComponentType.BATTERY && gaps[2] === ComponentType.WIRE && gaps[3] === ComponentType.WIRE && gaps[4] === ComponentType.SWITCH && isSwitchOn && gaps[6] === ComponentType.WIRE && gaps[8] === ComponentType.WIRE)
                  : currentExperiment === 3
                    ? (gaps[5] === ComponentType.LAMP && (gaps[7] === ComponentType.RESISTOR_50 || gaps[7] === ComponentType.RESISTOR_100) && gaps[1] === ComponentType.BATTERY && gaps[2] === ComponentType.WIRE && gaps[3] === ComponentType.WIRE && gaps[4] === ComponentType.WIRE && gaps[6] === ComponentType.WIRE && gaps[8] === ComponentType.WIRE)
                    : (gaps[1] === ComponentType.BATTERY && gaps[2] === ComponentType.WIRE && gaps[3] === ComponentType.WIRE && gaps[4] === ComponentType.WIRE && gaps[12] === ComponentType.WIRE && gaps[16] === ComponentType.WIRE && gaps[18] === ComponentType.WIRE && gaps[8] === ComponentType.WIRE && gaps[17] === ComponentType.SWITCH && isSwitchOn && gaps[13] !== null && gaps[14] !== null && gaps[15] !== null)
            );

  // Enable real component mode for all experiments during simulation state
  const isRealComponentMode = state === SimulationState.SIMULATING_OFF || state === SimulationState.SIMULATING_ON;

  const getGlowIntensity = (): 'NONE' | 'BRIGHT' | 'DIM' | 'VERY_DIM' => {
    if (!isGlowing) return 'NONE';
    if (currentExperiment === 1 || currentExperiment === 2 || currentExperiment === 5) return 'BRIGHT';
    
    if (currentExperiment === 4) {
      const lampCount = (gaps[13] === ComponentType.LAMP ? 1 : 0) +
                        (gaps[14] === ComponentType.LAMP ? 1 : 0) +
                        (gaps[15] === ComponentType.LAMP ? 1 : 0);
      if (lampCount === 1) return 'BRIGHT';
      if (lampCount === 2) return 'DIM';
      if (lampCount === 3) return 'VERY_DIM';
      return 'NONE';
    }

    // Experiment 3: Ohm's Law
    const is50 = gaps[7] === ComponentType.RESISTOR_50;
    if (voltage === 6) {
      return is50 ? 'BRIGHT' : 'DIM'; // 6V / 50Ω is bright; 6V / 100Ω is dim (decreased significantly)
    } else {
      return is50 ? 'DIM' : 'VERY_DIM'; // 3V / 50Ω is dim; 3V / 100Ω is very dim
    }
  };

  const intensity = getGlowIntensity();
  let glowColor = isWhiteBreadboard ? "#f59e0b" : "#fbbf24"; // Warm amber/golden glow for filament bulb across all experiments
  let glowOpacity0 = "0.95";
  let glowOpacity35 = "0.55";
  let glowOpacity70 = "0.15";

  if (currentExperiment === 3 || currentExperiment === 4 || currentExperiment === 5) {
    glowColor = isWhiteBreadboard ? "#f59e0b" : "#fbbf24"; // Warm amber/golden glow
    if (intensity === 'BRIGHT') {
      glowOpacity0 = isWhiteBreadboard ? "1" : "0.98";
      glowOpacity35 = isWhiteBreadboard ? "0.85" : "0.75";
      glowOpacity70 = isWhiteBreadboard ? "0.45" : "0.35";
    } else if (intensity === 'DIM') {
      glowOpacity0 = isWhiteBreadboard ? "0.82" : "0.65";
      glowOpacity35 = isWhiteBreadboard ? "0.52" : "0.35";
      glowOpacity70 = isWhiteBreadboard ? "0.22" : "0.12";
    } else { // VERY_DIM
      glowOpacity0 = isWhiteBreadboard ? "0.60" : "0.35";
      glowOpacity35 = isWhiteBreadboard ? "0.32" : "0.15";
      glowOpacity70 = isWhiteBreadboard ? "0.10" : "0.03";
    }
  }

  const isLightWorkbench = isWhiteBreadboard;

  return (
    <div className={`flex-1 flex overflow-hidden rounded-3xl relative border transition-colors duration-300 ${
      isLightWorkbench
        ? 'bg-slate-100 border-slate-300 shadow-[0_8px_30px_rgba(15,23,42,0.12)]'
        : 'bg-black border-neutral-800 shadow-[0_8px_30px_rgba(0,0,0,0.8)]'
    }`}>
      
      {/* Grid Background from the dynamic layout */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isLightWorkbench
            ? 'radial-gradient(#cbd5e1 1.2px, transparent 1.2px)'
            : 'radial-gradient(#262626 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      {/* 1. Component Dock / Shelf (Left column 90px) styled cleanly */}
      <div 
        className={`w-[90px] shrink-0 border-r backdrop-blur-sm p-3 flex flex-col items-center gap-3 select-none z-10 overflow-y-auto max-h-full overflow-x-hidden ${
          isLightWorkbench
            ? 'border-slate-200 bg-white/95'
            : 'border-neutral-800 bg-neutral-900/90'
        }`}
        id="component-shelf"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleContainerDrop}
      >
        <span className={`text-[9px] font-sans tracking-[0.2em] font-bold pb-2.5 border-b w-full text-center uppercase ${
          isLightWorkbench ? 'text-slate-500 border-slate-200' : 'text-neutral-400 border-neutral-800'
        }`}>
          Dock
        </span>

        {/* Shorting wire Shelf item */}
        <div
          draggable={isWritable || isSimulation}
          onDragStart={(e) => handleDragStart(e, ComponentType.WIRE)}
          onClick={() => handleShelfClick(ComponentType.WIRE)}
          className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
            isLightWorkbench
              ? 'bg-slate-50 hover:bg-amber-50/40'
              : 'bg-neutral-950 hover:bg-neutral-900'
          } ${
            selectedShelfType === ComponentType.WIRE
              ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
              : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
          } ${(!isWritable && !isSimulation) ? 'opacity-35 cursor-not-allowed' : ''}`}
          title="Drag and drop or click-to-select the Shorting Wire"
        >
          {renderWireShelfIcon()}
          <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
            Wire
          </span>
        </div>

        {/* Lamp Shelf item */}
        <div
          draggable={isWritable || (currentExperiment === 4 && isSimulation)}
          onDragStart={(e) => handleDragStart(e, ComponentType.LAMP)}
          onClick={() => handleShelfClick(ComponentType.LAMP)}
          className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
            isLightWorkbench
              ? 'bg-slate-50 hover:bg-amber-50/40'
              : 'bg-neutral-950 hover:bg-neutral-900'
          } ${
            isLampShelfDisabled ? 'opacity-30 pointer-events-none' : ''
          } ${
            selectedShelfType === ComponentType.LAMP
              ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
              : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
          } ${
            (!isWritable && !(currentExperiment === 4 && isSimulation)) ? 'opacity-35 cursor-not-allowed' : ''
          }`}
          title={isLampShelfDisabled ? "Bulb already placed" : "Drag and drop or click-to-select the Lamp"}
        >
          {renderLampShelfIcon()}
          <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
            Lamp
          </span>
        </div>

        {/* Battery Shelf item */}
        <div
          draggable={isWritable}
          onDragStart={(e) => handleDragStart(e, ComponentType.BATTERY)}
          onClick={() => handleShelfClick(ComponentType.BATTERY)}
          className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
            isLightWorkbench
              ? 'bg-slate-50 hover:bg-amber-50/40'
              : 'bg-neutral-950 hover:bg-neutral-900'
          } ${
            isBatteryShelfDisabled ? 'opacity-30 pointer-events-none' : ''
          } ${
            selectedShelfType === ComponentType.BATTERY
              ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
              : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
          } ${
            !isWritable ? 'opacity-35 cursor-not-allowed' : ''
          }`}
          title={isBatteryShelfDisabled ? "Power Supply already placed" : "Drag and drop or click-to-select the Power Supply"}
        >
          {renderBatteryShelfIcon()}
          <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
            Supply
          </span>
        </div>

        {/* Slide Switch Shelf item (in Experiments 2 & 4) */}
        {(currentExperiment === 2 || currentExperiment === 4) && (() => {
          const isSwitchPlaced = currentExperiment === 4 ? gaps[17] !== null : gaps[4] !== null;
          return (
            <div
              draggable={isWritable}
              onDragStart={(e) => handleDragStart(e, ComponentType.SWITCH)}
              onClick={() => handleShelfClick(ComponentType.SWITCH)}
              className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
                isLightWorkbench
                  ? 'bg-slate-50 hover:bg-amber-50/40'
                  : 'bg-neutral-950 hover:bg-neutral-900'
              } ${
                isSwitchPlaced ? 'opacity-30 pointer-events-none' : ''
              } ${
                selectedShelfType === ComponentType.SWITCH
                  ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                  : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
              } ${
                !isWritable ? 'opacity-35 cursor-not-allowed' : ''
              }`}
              title={isSwitchPlaced ? "Switch already placed" : "Drag and drop or click-to-select the Slide Switch"}
            >
              {renderSwitchShelfIcon()}
              <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
                Switch
              </span>
            </div>
          );
        })()}

        {/* Diode Shelf item (only in Experiment 5) */}
        {currentExperiment === 5 && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.DIODE)}
            onClick={() => handleShelfClick(ComponentType.DIODE)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              gaps[4] ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.DIODE
                ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title={gaps[4] ? "Diode already placed" : "Drag and drop or click-to-select the Diode"}
          >
            {renderDiodeShelfIcon()}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              Diode
            </span>
          </div>
        )}

        {/* Resistor 50 Shelf item (only in Experiment 3) */}
        {currentExperiment === 3 && (
          <div
            draggable={isWritable || (currentExperiment === 3 && isSimulation)}
            onDragStart={(e) => handleDragStart(e, ComponentType.RESISTOR_50)}
            onClick={() => handleShelfClick(ComponentType.RESISTOR_50)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              isRes50ShelfDisabled ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.RESISTOR_50
                ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              (!isWritable && !(currentExperiment === 3 && isSimulation)) ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title={isRes50ShelfDisabled ? "Resistor already placed" : "Drag and drop or click-to-select the 50Ω Resistor"}
          >
            {renderResistorShelfIcon(50)}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              50Ω Res
            </span>
          </div>
        )}

        {/* Resistor 100 Shelf item (in Experiment 3, 6, 7) */}
        {(currentExperiment === 3 || currentExperiment === 6 || currentExperiment === 7) && (
          <div
            draggable={isWritable || (currentExperiment === 3 && isSimulation)}
            onDragStart={(e) => handleDragStart(e, ComponentType.RESISTOR_100)}
            onClick={() => handleShelfClick(ComponentType.RESISTOR_100)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              isRes100ShelfDisabled ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.RESISTOR_100
                ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              (!isWritable && !(currentExperiment === 3 && isSimulation)) ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title={isRes100ShelfDisabled ? "Resistor already placed" : "Drag and drop or click-to-select the 100Ω Resistor"}
          >
            {renderResistorShelfIcon(100)}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              100Ω Res
            </span>
          </div>
        )}

        {/* Resistor 1000 (1k) Shelf item (in Experiment 6 & 3) */}
        {(currentExperiment === 6 || currentExperiment === 3) && (
          <div
            draggable={isWritable}
            onDragStart={(e) => {
              onChangeBaseResistorValue?.('1K');
              handleDragStart(e, ComponentType.RESISTOR_1K);
            }}
            onClick={() => {
              onChangeBaseResistorValue?.('1K');
              handleShelfClick(ComponentType.RESISTOR_1K);
            }}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              (currentExperiment === 6 ? gaps[3] !== null : gaps[7] !== null) ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.RESISTOR_1K
                ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop or click-to-select the 1000Ω (1kΩ) Resistor"
          >
            {renderResistorShelfIcon(1000)}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              1000Ω Res
            </span>
          </div>
        )}

        {/* Resistor 10k Shelf item (in Experiment 6, 3, 7) */}
        {(currentExperiment === 6 || currentExperiment === 3 || currentExperiment === 7) && (
          <div
            draggable={isWritable}
            onDragStart={(e) => {
              onChangeBaseResistorValue?.('10K');
              handleDragStart(e, ComponentType.RESISTOR_10K);
            }}
            onClick={() => {
              onChangeBaseResistorValue?.('10K');
              handleShelfClick(ComponentType.RESISTOR_10K);
            }}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              (currentExperiment === 7 ? gaps[1] !== null : currentExperiment === 6 ? gaps[3] !== null : gaps[7] !== null) ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.RESISTOR_10K
                ? `border-amber-500 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop or click-to-select the 10,000Ω (10kΩ) Resistor"
          >
            {renderResistorShelfIcon(10000)}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              10kΩ Res
            </span>
          </div>
        )}

        {/* Transistor Shelf item (in Experiment 6, 7 & 8) */}
        {(currentExperiment === 6 || currentExperiment === 7 || currentExperiment === 8) && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.TRANSISTOR)}
            onClick={() => handleShelfClick(ComponentType.TRANSISTOR)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-indigo-500 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-indigo-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              currentExperiment === 8 ? (gaps[8] !== null && gaps[11] !== null ? 'opacity-30 pointer-events-none' : '') : (gaps[6] !== null ? 'opacity-30 pointer-events-none' : '')
            } ${
              selectedShelfType === ComponentType.TRANSISTOR
                ? `border-indigo-500 ${isLightWorkbench ? 'bg-indigo-50' : 'bg-neutral-900'} ring-4 ring-indigo-500/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title={currentExperiment === 8 ? "Drag and drop NPN Transistor to gap 8 or 11" : gaps[6] !== null ? "Transistor already placed" : "Drag and drop or click-to-select NPN Transistor"}
          >
            {renderTransistorShelfIcon()}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              Transistor
            </span>
          </div>
        )}

        {/* 4.7K Resistor Shelf item (only in Experiment 8) */}
        {currentExperiment === 8 && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.RESISTOR_4_7K)}
            onClick={() => handleShelfClick(ComponentType.RESISTOR_4_7K)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing ${isLightWorkbench ? 'bg-slate-50 border border-slate-200 hover:bg-white' : 'bg-neutral-950 border border-neutral-800 hover:bg-neutral-900'} shadow-sm hover:border-amber-500 transition-all duration-200 relative ${
              gaps[2] !== null && gaps[3] !== null ? 'opacity-30 pointer-events-none' : ''
            } ${selectedShelfType === ComponentType.RESISTOR_4_7K ? (isLightWorkbench ? 'border-amber-500 bg-amber-50 ring-4 ring-amber-500/20 scale-105' : 'border-amber-500 bg-neutral-900 ring-4 ring-amber-500/20 scale-105') : ''} ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop 4.7K Resistor to gap 2 or 3"
          >
            {renderResistorShelfIcon(4700)}
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              4.7kΩ Res
            </span>
          </div>
        )}

        {/* Capacitor Shelf item (only in Experiment 8) */}
        {currentExperiment === 8 && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.CAPACITOR)}
            onClick={() => handleShelfClick(ComponentType.CAPACITOR)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing ${isLightWorkbench ? 'bg-slate-50 border border-slate-200 hover:bg-white' : 'bg-neutral-950 border border-neutral-800 hover:bg-neutral-900'} shadow-sm hover:border-cyan-500 transition-all duration-200 relative ${
              gaps[5] !== null && gaps[7] !== null ? 'opacity-30 pointer-events-none' : ''
            } ${selectedShelfType === ComponentType.CAPACITOR ? (isLightWorkbench ? 'border-cyan-500 bg-cyan-50 ring-4 ring-cyan-500/20 scale-105' : 'border-cyan-500 bg-neutral-900 ring-4 ring-cyan-500/20 scale-105') : ''} ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop Capacitor to gap 5 or 7"
          >
            <svg className="w-8 h-8" viewBox="0 0 32 32">
              <rect x="8" y="10" width="16" height="12" rx="3" fill="#0891b2" stroke="#06b6d4" strokeWidth="1.5" />
              <line x1="16" y1="2" x2="16" y2="10" stroke="#0891b2" strokeWidth="2" />
              <line x1="16" y1="22" x2="16" y2="30" stroke="#0891b2" strokeWidth="2" />
              <text x="16" y="18" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">C</text>
            </svg>
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              Capacitor
            </span>
          </div>
        )}

        {/* Cross Wire Shelf item (only in Experiment 8) */}
        {currentExperiment === 8 && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.CROSS_WIRE)}
            onClick={() => handleShelfClick(ComponentType.CROSS_WIRE)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing ${isLightWorkbench ? 'bg-slate-50 border border-slate-200 hover:bg-white' : 'bg-neutral-950 border border-neutral-800 hover:bg-neutral-900'} shadow-sm hover:border-emerald-500 transition-all duration-200 relative ${
              gaps[6] !== null ? 'opacity-30 pointer-events-none' : ''
            } ${selectedShelfType === ComponentType.CROSS_WIRE ? (isLightWorkbench ? 'border-emerald-500 bg-emerald-50 ring-4 ring-emerald-500/20 scale-105' : 'border-emerald-500 bg-neutral-900 ring-4 ring-emerald-500/20 scale-105') : ''} ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop Cross-Connecting Strip to gap 6"
          >
            <svg className="w-8 h-8" viewBox="0 0 32 32">
              <line x1="6" y1="6" x2="26" y2="26" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
              <line x1="26" y1="6" x2="6" y2="26" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              Cross Wire
            </span>
          </div>
        )}

        {/* LDR Shelf item (only in Experiment 7) */}
        {currentExperiment === 7 && (
          <div
            draggable={isWritable}
            onDragStart={(e) => handleDragStart(e, ComponentType.LDR)}
            onClick={() => handleShelfClick(ComponentType.LDR)}
            className={`group flex flex-col items-center p-2 rounded-2xl cursor-grab active:cursor-grabbing border shadow-sm hover:border-amber-400 transition-all duration-200 relative ${
              isLightWorkbench
                ? 'bg-slate-50 hover:bg-amber-50/40'
                : 'bg-neutral-950 hover:bg-neutral-900'
            } ${
              gaps[3] !== null ? 'opacity-30 pointer-events-none' : ''
            } ${
              selectedShelfType === ComponentType.LDR
                ? `border-amber-400 ${isLightWorkbench ? 'bg-amber-50' : 'bg-neutral-900'} ring-4 ring-amber-400/20 scale-105`
                : isLightWorkbench ? 'border-slate-200' : 'border-neutral-800'
            } ${
              !isWritable ? 'opacity-35 cursor-not-allowed' : ''
            }`}
            title="Drag and drop or click-to-select the LDR (Light Dependent Resistor)"
          >
            <svg className="w-8 h-8" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="12" fill="#fef08a" stroke="#d97706" strokeWidth="2" />
              <path
                d="M 10 11 H 22 V 14 H 10 V 17 H 22 V 20 H 10"
                fill="none"
                stroke="#b45309"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line x1="4" y1="4" x2="10" y2="10" stroke="#ea580c" strokeWidth="1.5" />
              <line x1="8" y1="2" x2="14" y2="8" stroke="#ea580c" strokeWidth="1.5" />
            </svg>
            <span className={`text-[9px] font-bold mt-1 text-center font-sans tracking-tight ${isLightWorkbench ? 'text-slate-700' : 'text-neutral-200'}`}>
              LDR Sensor
            </span>
          </div>
        )}

        {selectedShelfType && (
          <div className={`mt-auto p-2 border rounded-xl text-[9px] font-medium text-center leading-tight ${
            isLightWorkbench
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-amber-950/40 border-amber-800/60 text-amber-300'
          }`}>
            Tap a gap on board!
          </div>
        )}
      </div>

      {/* 2. Visual Circuit Board Area */}
      <div 
        className="flex-1 min-h-[420px] relative flex justify-center items-center p-4 z-10"
        id="circuit-board-svg-container"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleContainerDrop}
      >
        <svg
          className="w-full h-full max-w-[500px] aspect-[500/600] select-none pointer-events-auto"
          viewBox="0 0 500 600"
        >
          {/* DEFINITIONS FOR GRADIENTS AND GLOWS */}
          <defs>
            {/* Power supply chassis metal gradient */}
            <linearGradient id="powerSupplyMetalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Glowing Lamp radial glow with gorgeous dynamic halo */}
            <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={glowColor} stopOpacity={glowOpacity0} />
              <stop offset="35%" stopColor={glowColor} stopOpacity={glowOpacity35} />
              <stop offset="70%" stopColor={glowColor} stopOpacity={glowOpacity70} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            {/* Current glowing line filter */}
            <filter id="currentGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 2.5 WHITE SOLDERLESS BREADBOARD BASE (Experiments 1 & 2) */}
          {isWhiteBreadboard && (() => {
            const railYRows = [100, 120, 140, 160, 200, 220, 240, 260, 340, 360, 380, 400, 440, 460, 480, 500];
            const mainYRows = Array.from({ length: 21 }, (_, i) => 100 + i * 20);
            const leftCols = [
              { label: 'a', x: 140 },
              { label: 'b', x: 160 },
              { label: 'c', x: 180 },
              { label: 'd', x: 200 },
              { label: 'e', x: 220 },
            ];
            const rightCols = [
              { label: 'f', x: 280 },
              { label: 'g', x: 300 },
              { label: 'h', x: 320 },
              { label: 'i', x: 340 },
              { label: 'j', x: 360 },
            ];
            const rowLabels = [
              { num: '1', y: 103 },
              { num: '5', y: 183 },
              { num: '10', y: 283 },
              { num: '15', y: 383 },
              { num: '20', y: 483 },
            ];

            return (
              <g id="white-breadboard-base">
                {/* Interlocking Side Tabs (authentic solderless breadboard notch/tabs) */}
                <rect x="34" y="130" width="8" height="28" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.2" />
                <rect x="34" y="440" width="8" height="28" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.2" />
                <rect x="458" y="130" width="8" height="28" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.2" />
                <rect x="458" y="440" width="8" height="28" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.2" />

                {/* Outer Molded White ABS Breadboard Body */}
                <rect
                  x="40"
                  y="34"
                  width="420"
                  height="532"
                  rx="18"
                  fill="#f8fafc"
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                  filter="drop-shadow(0px 10px 18px rgba(15, 23, 42, 0.14))"
                />
                {/* Inner Crisp White Deck */}
                <rect
                  x="48"
                  y="42"
                  width="404"
                  height="516"
                  rx="14"
                  fill="#ffffff"
                  stroke="#e2e8f0"
                  strokeWidth="1.5"
                />

                {/* Left Power Rail Strip */}
                <rect x="56" y="66" width="42" height="468" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="63" y1="96" x2="63" y2="504" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
                <line x1="91" y1="96" x2="91" y2="504" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                <text x="70" y="84" fill="#2563eb" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">-</text>
                <text x="84" y="84" fill="#dc2626" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">+</text>
                <text x="70" y="523" fill="#2563eb" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">-</text>
                <text x="84" y="523" fill="#dc2626" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">+</text>
                {railYRows.map((ry) => (
                  <g key={`lrail-${ry}`}>
                    <rect x={70 - 3} y={ry - 3} width="6" height="6" rx="1" fill="#cbd5e1" />
                    <rect x={70 - 2} y={ry - 2} width="4" height="4" rx="0.8" fill="#1e293b" />
                    <rect x={84 - 3} y={ry - 3} width="6" height="6" rx="1" fill="#cbd5e1" />
                    <rect x={84 - 2} y={ry - 2} width="4" height="4" rx="0.8" fill="#1e293b" />
                  </g>
                ))}

                {/* Right Power Rail Strip */}
                <rect x="402" y="66" width="42" height="468" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="409" y1="96" x2="409" y2="504" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                <line x1="437" y1="96" x2="437" y2="504" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
                <text x="416" y="84" fill="#dc2626" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">+</text>
                <text x="430" y="84" fill="#2563eb" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">-</text>
                <text x="416" y="523" fill="#dc2626" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">+</text>
                <text x="430" y="523" fill="#2563eb" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">-</text>
                {railYRows.map((ry) => (
                  <g key={`rrail-${ry}`}>
                    <rect x={416 - 3} y={ry - 3} width="6" height="6" rx="1" fill="#cbd5e1" />
                    <rect x={416 - 2} y={ry - 2} width="4" height="4" rx="0.8" fill="#1e293b" />
                    <rect x={430 - 3} y={ry - 3} width="6" height="6" rx="1" fill="#cbd5e1" />
                    <rect x={430 - 2} y={ry - 2} width="4" height="4" rx="0.8" fill="#1e293b" />
                  </g>
                ))}

                {/* Center DIP IC Ravine / Channel */}
                <rect x="236" y="88" width="28" height="424" rx="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
                <line x1="250" y1="94" x2="250" y2="506" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,4" />

                {/* Subtle Row Numbers Inside Center Channel */}
                {rowLabels.map((rl) => (
                  <text key={`rowlbl-${rl.num}`} x="250" y={rl.y} fill="#64748b" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    {rl.num}
                  </text>
                ))}

                {/* Column Silkscreen Headers (a-e, f-j) */}
                {[...leftCols, ...rightCols].map((col) => (
                  <g key={`colhdr-${col.label}`}>
                    <text x={col.x} y="82" fill="#64748b" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                      {col.label}
                    </text>
                    <text x={col.x} y="524" fill="#64748b" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                      {col.label}
                    </text>
                  </g>
                ))}

                {/* Main Breadboard Terminal Hole Matrix (21 rows x 10 cols) */}
                {mainYRows.map((ry) => (
                  <g key={`row-${ry}`}>
                    {[...leftCols, ...rightCols].map((col) => (
                      <g key={`hole-${col.label}-${ry}`}>
                        <rect x={col.x - 3.4} y={ry - 3.4} width="6.8" height="6.8" rx="1.2" fill="#cbd5e1" />
                        <rect x={col.x - 2.2} y={ry - 2.2} width="4.4" height="4.4" rx="0.8" fill="#1e293b" />
                      </g>
                    ))}
                  </g>
                ))}
              </g>
            );
          })()}

          {/* 3. COPPER CIRCUIT TRACES WITH DOUBLE STROKE FOR OUTLINES */}
          <g id="circuit-traces" fill="none">
            {/* Outer Bronze/Copper Contour / Border (Thicker backstroke) */}
            {isWhiteBreadboard ? (
              <g>
                {/* Internal Breadboard Conductive Row Highlights */}
                {(currentExperiment === 6 || currentExperiment === 7) ? (
                  <>
                    {/* Top VCC row (left a-e & right f-j) */}
                    <rect x="132" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    {/* Middle Base Branch row (y=260: left a-e & right f-h) */}
                    <rect x="132" y="254" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="254" width="56" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    {/* Bottom GND row (left a-e & right f-j) */}
                    <rect x="132" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                  </>
                ) : currentExperiment === 8 ? (
                  <>
                    {/* Top VCC row (left a-e & right f-j) */}
                    <rect x="132" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    {/* T-Cluster 6 (c-e on y=260) & T-Cluster 7 (f-h on y=260) */}
                    <rect x="172" y="254" width="56" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="254" width="56" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    {/* Base Jumper Strips on y=340 (b-c & h-i) */}
                    <rect x="152" y="334" width="36" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="312" y="334" width="36" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    {/* Bottom GND row (left a-e & right f-j) */}
                    <rect x="132" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                  </>
                ) : currentExperiment !== 4 ? (
                  <>
                    <rect x="132" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="94" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="132" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="494" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="272" y="394" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" />
                    <rect x="272" y="454" width="96" height="12" rx="6" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" />
                  </>
                ) : (
                  <>
                    {/* Exp 4 Top & Bottom 3-gap row connection pills between gap pins */}
                    <rect x="134" y="94" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="194" y="94" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="274" y="94" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="334" y="94" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="134" y="494" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="194" y="494" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="274" y="494" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                    <rect x="334" y="494" width="32" height="12" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" strokeWidth="1" />
                  </>
                )}

                {/* Pre-wired Insulated Breadboard Jumper Tracks (Outer Sleeve) */}
                <g stroke="#b45309" strokeWidth="7" strokeLinecap="round">
                  {(currentExperiment === 6 || currentExperiment === 7) ? (
                    <>
                      <line x1="220" y1="100" x2="280" y2="100" />
                      <line x1="140" y1="160" x2="140" y2="180" />
                      <line x1="140" y1="240" x2="140" y2="280" />
                      <line x1="140" y1="340" x2="140" y2="400" />
                      <line x1="140" y1="460" x2="140" y2="500" />
                      <line x1="360" y1="100" x2="360" y2="120" />
                      <line x1="360" y1="180" x2="360" y2="220" />
                      <line x1="360" y1="300" x2="360" y2="400" />
                      <line x1="360" y1="460" x2="360" y2="500" />
                      <line x1="220" y1="500" x2="280" y2="500" />
                    </>
                  ) : currentExperiment === 8 ? (
                    <>
                      <line x1="220" y1="100" x2="280" y2="100" />
                      <line x1="140" y1="100" x2="140" y2="120" />
                      <line x1="200" y1="100" x2="200" y2="120" />
                      <line x1="300" y1="100" x2="300" y2="120" />
                      <line x1="360" y1="100" x2="360" y2="120" />
                      <line x1="140" y1="180" x2="140" y2="300" />
                      <line x1="200" y1="180" x2="200" y2="260" />
                      <line x1="300" y1="180" x2="300" y2="260" />
                      <line x1="360" y1="180" x2="360" y2="300" />
                      <line x1="160" y1="340" x2="180" y2="340" />
                      <line x1="320" y1="340" x2="340" y2="340" />
                      <line x1="140" y1="380" x2="140" y2="420" />
                      <line x1="360" y1="380" x2="360" y2="420" />
                      <line x1="140" y1="460" x2="140" y2="500" />
                      <line x1="360" y1="460" x2="360" y2="500" />
                      <line x1="220" y1="500" x2="280" y2="500" />
                    </>
                  ) : (
                    <>
                      <line x1="140" y1="100" x2="140" y2="140" />
                      <line x1="140" y1="200" x2="140" y2="280" />
                      <line x1="140" y1="340" x2="140" y2="400" />
                      <line x1="140" y1="460" x2="140" y2="500" />
                      <line x1="360" y1="100" x2="360" y2="140" />
                      <line x1="360" y1="200" x2="360" y2="280" />
                      <line x1="360" y1="340" x2="360" y2="400" />
                      <line x1="360" y1="460" x2="360" y2="500" />
                      {currentExperiment === 4 && (
                        <>
                          <line x1="140" y1="100" x2="160" y2="100" />
                          <line x1="200" y1="100" x2="220" y2="100" />
                          <line x1="280" y1="100" x2="300" y2="100" />
                          <line x1="340" y1="100" x2="360" y2="100" />
                          <line x1="140" y1="500" x2="160" y2="500" />
                          <line x1="200" y1="500" x2="220" y2="500" />
                          <line x1="280" y1="500" x2="300" y2="500" />
                          <line x1="340" y1="500" x2="360" y2="500" />
                        </>
                      )}
                    </>
                  )}
                </g>
              </g>
            ) : (
              <g stroke="#ca8a04" strokeWidth="18" strokeLinecap="round">
                {/* Left Column Track segments between terminals */}
                <line x1="120" y1="100" x2="120" y2="135" />
                <line x1="120" y1="205" x2="120" y2="285" />
                <line x1="120" y1="355" x2="120" y2="405" />
                <line x1="120" y1="475" x2="120" y2="510" />

                {/* Top Row Track segments between terminals */}
                <line x1="120" y1="100" x2="210" y2="100" />
                <line x1="290" y1="100" x2="380" y2="100" />

                {/* Right Column Track segments between terminals */}
                <line x1="380" y1="100" x2="380" y2="135" />
                <line x1="380" y1="205" x2="380" y2="285" />
                <line x1="380" y1="355" x2="380" y2="405" />
                <line x1="380" y1="475" x2="380" y2="510" />

                {/* Bottom Row Track segments between terminals */}
                <line x1="120" y1="510" x2="210" y2="510" />
                <line x1="290" y1="510" x2="380" y2="510" />

                {/* Gap 7 Double Horizontal Lateral Buses (extending left and right) */}
                <line x1="290" y1="405" x2="470" y2="405" />
                <line x1="290" y1="475" x2="470" y2="475" />
              </g>
            )}

            {/* Rich Inner Core Gold/Yellow Fill */}
            {isWhiteBreadboard ? (
              <g stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round">
                {(currentExperiment === 6 || currentExperiment === 7) ? (
                  <>
                    <line x1="220" y1="100" x2="280" y2="100" />
                    <line x1="140" y1="160" x2="140" y2="180" />
                    <line x1="140" y1="240" x2="140" y2="280" />
                    <line x1="140" y1="340" x2="140" y2="400" />
                    <line x1="140" y1="460" x2="140" y2="500" />
                    <line x1="360" y1="100" x2="360" y2="120" />
                    <line x1="360" y1="180" x2="360" y2="220" />
                    <line x1="360" y1="300" x2="360" y2="400" />
                    <line x1="360" y1="460" x2="360" y2="500" />
                    <line x1="220" y1="500" x2="280" y2="500" />
                  </>
                ) : currentExperiment === 8 ? (
                  <>
                    <line x1="220" y1="100" x2="280" y2="100" />
                    <line x1="140" y1="100" x2="140" y2="120" />
                    <line x1="200" y1="100" x2="200" y2="120" />
                    <line x1="300" y1="100" x2="300" y2="120" />
                    <line x1="360" y1="100" x2="360" y2="120" />
                    <line x1="140" y1="180" x2="140" y2="300" />
                    <line x1="200" y1="180" x2="200" y2="260" />
                    <line x1="300" y1="180" x2="300" y2="260" />
                    <line x1="360" y1="180" x2="360" y2="300" />
                    <line x1="160" y1="340" x2="180" y2="340" />
                    <line x1="320" y1="340" x2="340" y2="340" />
                    <line x1="140" y1="380" x2="140" y2="420" />
                    <line x1="360" y1="380" x2="360" y2="420" />
                    <line x1="140" y1="460" x2="140" y2="500" />
                    <line x1="360" y1="460" x2="360" y2="500" />
                    <line x1="220" y1="500" x2="280" y2="500" />
                  </>
                ) : (
                  <>
                    <line x1="140" y1="100" x2="140" y2="140" />
                    <line x1="140" y1="200" x2="140" y2="280" />
                    <line x1="140" y1="340" x2="140" y2="400" />
                    <line x1="140" y1="460" x2="140" y2="500" />
                    <line x1="360" y1="100" x2="360" y2="140" />
                    <line x1="360" y1="200" x2="360" y2="280" />
                    <line x1="360" y1="340" x2="360" y2="400" />
                    <line x1="360" y1="460" x2="360" y2="500" />
                    {currentExperiment === 4 && (
                      <>
                        <line x1="140" y1="100" x2="160" y2="100" />
                        <line x1="200" y1="100" x2="220" y2="100" />
                        <line x1="280" y1="100" x2="300" y2="100" />
                        <line x1="340" y1="100" x2="360" y2="100" />
                        <line x1="140" y1="500" x2="160" y2="500" />
                        <line x1="200" y1="500" x2="220" y2="500" />
                        <line x1="280" y1="500" x2="300" y2="500" />
                        <line x1="340" y1="500" x2="360" y2="500" />
                      </>
                    )}
                  </>
                )}
              </g>
            ) : (
              <g stroke="#eab308" strokeWidth="12" strokeLinecap="round">
                <line x1="120" y1="100" x2="120" y2="135" />
                <line x1="120" y1="205" x2="120" y2="285" />
                <line x1="120" y1="355" x2="120" y2="405" />
                <line x1="120" y1="475" x2="120" y2="510" />

                <line x1="120" y1="100" x2="210" y2="100" />
                <line x1="290" y1="100" x2="380" y2="100" />

                <line x1="380" y1="100" x2="380" y2="135" />
                <line x1="380" y1="205" x2="380" y2="285" />
                <line x1="380" y1="355" x2="380" y2="405" />
                <line x1="380" y1="475" x2="380" y2="510" />

                <line x1="120" y1="510" x2="210" y2="510" />
                <line x1="290" y1="510" x2="380" y2="510" />

                <line x1="290" y1="405" x2="470" y2="405" />
                <line x1="290" y1="475" x2="470" y2="475" />
              </g>
            )}
          </g>

          {/* 4. PASSIVE STATIC TERMINAL SCREW JUNCTION HOLES (Gold ring pads with dark centers) */}
          <g id="junctions-screw-loops">
            {isWhiteBreadboard ? (
              <>
                {/* Breadboard Pin Ferrules at Row Corners */}
                {[
                  { cx: 140, cy: 100 },
                  { cx: 360, cy: 100 },
                  { cx: 140, cy: 500 },
                  { cx: 360, cy: 500 },
                  ...(currentExperiment === 6 || currentExperiment === 7 ? [{ cx: 140, cy: 260 }] : []),
                  ...(currentExperiment === 8 ? [
                    { cx: 200, cy: 100 }, { cx: 300, cy: 100 },
                    { cx: 140, cy: 260 }, { cx: 200, cy: 260 }, { cx: 300, cy: 260 }, { cx: 360, cy: 260 },
                  ] : []),
                ].map((pt, i) => (
                  <g key={`bb-corner-${i}`}>
                    <circle cx={pt.cx} cy={pt.cy} r="5.5" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" />
                    <circle cx={pt.cx} cy={pt.cy} r="2.2" fill="#0f172a" />
                  </g>
                ))}
              </>
            ) : (
              <>
                <circle cx="120" cy="100" r="9" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
                <circle cx="380" cy="100" r="9" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
                <circle cx="120" cy="510" r="9" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
                <circle cx="380" cy="510" r="9" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />

                <circle cx="120" cy="100" r="3.5" fill="#000000" />
                <circle cx="380" cy="100" r="3.5" fill="#000000" />
                <circle cx="120" cy="510" r="3.5" fill="#000000" />
                <circle cx="380" cy="510" r="3.5" fill="#000000" />
              </>
            )}
          </g>

          {/* LABELS FOR NODES */}
          <g fill={isWhiteBreadboard ? "#0f172a" : "#ffffff"} fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
            {Object.entries(gapCenters).map(([id, gap]) => {
              if (!gap) return null;
              return (
                <g key={id}>
                  {isWhiteBreadboard && (
                    <circle
                      cx={gap.labelX === gap.x ? gap.labelX : gap.labelX < gap.x ? gap.labelX - 4 : gap.labelX + 4}
                      cy={gap.labelY}
                      r="10"
                      fill="#f1f5f9"
                      stroke="#cbd5e1"
                      strokeWidth="1.2"
                    />
                  )}
                  <text 
                    x={isWhiteBreadboard ? (gap.labelX === gap.x ? gap.labelX : gap.labelX < gap.x ? gap.labelX - 4 : gap.labelX + 4) : gap.labelX} 
                    y={gap.labelY} 
                    fontSize={isWhiteBreadboard ? "11.5" : "14"}
                    textAnchor={isWhiteBreadboard ? "middle" : (gap.labelX === gap.x ? "middle" : gap.labelX < gap.x ? "end" : "start")}
                    alignmentBaseline="middle"
                  >
                    {gap.label}
                  </text>
                </g>
              );
            })}
          </g>

          {/* CURRENT ANIMATION (Glowing golden current stream) */}
          {isGlowing && (
            <g id="current-glow-lines" stroke={isWhiteBreadboard ? "#f59e0b" : "#fbbf24"} strokeWidth="4.5" strokeLinecap="round" filter="url(#currentGlow)">
              {isWhiteBreadboard ? (
                (currentExperiment === 6 || currentExperiment === 7) ? (
                  <>
                    {/* Base Current Flow */}
                    <path
                      d="M 140 430 L 140 260 L 320 260 L 360 300 L 360 500 L 140 500 Z"
                      fill="none"
                      strokeDasharray="14, 12"
                      strokeDashoffset="0"
                      className="animate-[dash_2.5s_linear_infinite]"
                    />
                    {/* Collector Current Flow */}
                    <path
                      d="M 140 430 L 140 100 L 360 100 L 360 220 L 360 300 L 360 500 L 140 500 Z"
                      fill="none"
                      strokeDasharray="14, 12"
                      strokeDashoffset="0"
                      className="animate-[dash_2.5s_linear_infinite]"
                    />
                  </>
                ) : currentExperiment === 8 ? (
                  <>
                    {multivibratorPhase === 0 ? (
                      <path
                        d="M 140 100 L 140 500 M 200 100 L 200 260 L 140 260"
                        fill="none"
                        strokeDasharray="14, 12"
                        strokeDashoffset="0"
                        className="animate-[dash_2.5s_linear_infinite]"
                      />
                    ) : (
                      <path
                        d="M 140 100 L 360 100 L 360 500 L 140 500 M 300 100 L 300 260 L 360 260"
                        fill="none"
                        strokeDasharray="14, 12"
                        strokeDashoffset="0"
                        className="animate-[dash_2.5s_linear_infinite]"
                      />
                    )}
                  </>
                ) : (
                  <path
                    d="M 140 430 L 140 100 L 360 100 L 360 500 L 140 500 Z"
                    fill="none"
                    strokeDasharray="14, 12"
                    strokeDashoffset="0"
                    className="animate-[dash_2.5s_linear_infinite]"
                  />
                )
              ) : (
                <path
                  d="M 120 440 L 120 100 L 380 100 L 380 510 L 120 510 Z"
                  fill="none"
                  strokeDasharray="14, 12"
                  strokeDashoffset="0"
                  className="animate-[dash_2.5s_linear_infinite]"
                />
              )}
              <style>{`
                @keyframes dash {
                  to {
                    stroke-dashoffset: -120px;
                  }
                }
              `}</style>
            </g>
          )}

          {/* 5. DYNAMIC COMPONENT SOCKETS / GAPS */}
          {Object.entries(gapCenters).map(([idStr, gap]) => {
            const id = Number(idStr) as GapId;
            const isPlaced = !!gaps[id];
            const isTargeted = hoveredGapId === id;
            const isShelfSelectPossible = selectedShelfType && gap.allowed.includes(selectedShelfType);
            const isHorizontal = (currentExperiment === 6 || currentExperiment === 7) 
              ? id === 8 
              : currentExperiment === 8
                ? (id === 5 || id === 6 || id === 7 || id === 9 || id === 10)
                : (id === 4 || id === 8 || id === 12 || id === 16 || id === 17 || id === 18);

            // Define terminal positions
            let x1 = gap.x;
            let y1 = gap.y - 30;
            let x2 = gap.x;
            let y2 = gap.y + 30;
            
            if (currentExperiment === 8) {
              if (id === 1) { x1 = 140; y1 = 120; x2 = 140; y2 = 180; }
              else if (id === 2) { x1 = 200; y1 = 120; x2 = 200; y2 = 180; }
              else if (id === 3) { x1 = 300; y1 = 120; x2 = 300; y2 = 180; }
              else if (id === 4) { x1 = 360; y1 = 120; x2 = 360; y2 = 180; }
              else if (id === 5) { x1 = 140; y1 = 260; x2 = 180; y2 = 260; }
              else if (id === 6) { x1 = 220; y1 = 260; x2 = 280; y2 = 340; }
              else if (id === 7) { x1 = 320; y1 = 260; x2 = 360; y2 = 260; }
              else if (id === 8) { x1 = 140; y1 = 300; x2 = 160; y2 = 340; }
              else if (id === 9) { x1 = 180; y1 = 340; x2 = 220; y2 = 340; }
              else if (id === 10) { x1 = 280; y1 = 340; x2 = 320; y2 = 340; }
              else if (id === 11) { x1 = 340; y1 = 340; x2 = 360; y2 = 300; }
              else if (id === 12) { x1 = 140; y1 = 420; x2 = 140; y2 = 460; }
              else if (id === 13) { x1 = 360; y1 = 420; x2 = 360; y2 = 460; }
            } else if (isHorizontal) {
              const halfSpan = isWhiteBreadboard
                ? (currentExperiment === 4 && id !== 17 && id !== 18 ? 20 : 30)
                : 25;
              x1 = gap.x - halfSpan;
              y1 = gap.y;
              x2 = gap.x + halfSpan;
              y2 = gap.y;
            }

            return (
              <g
                key={id}
                onDragOver={(e) => handleDragOver(e, id)}
                onDragLeave={() => setHoveredGapId(null)}
                onDrop={(e) => handleDrop(e, id)}
                onClick={() => handleGapClick(id)}
                className="cursor-pointer"
              >
                {/* Capsule slot outline - Green pill shaped container */}
                {(id !== 1 || currentExperiment === 7 || currentExperiment === 8) && (
                  <rect
                    x={
                      currentExperiment === 8
                        ? (id === 8 ? 122 : id === 11 ? 330 : id === 6 ? 208 : Math.min(x1, x2) - (x1 === x2 ? 16 : 8))
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6
                          ? 302
                          : isHorizontal
                            ? x1 - 8
                            : x1 - 16
                    }
                    y={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 288 : id === 6 ? 248 : Math.min(y1, y2) - (y1 === y2 ? 16 : 8))
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6
                          ? 204
                          : isHorizontal
                            ? y1 - 16
                            : y1 - 8
                    }
                    width={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 48 : id === 6 ? 84 : Math.abs(x2 - x1) + (x1 === x2 ? 32 : 16))
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6
                          ? 78
                          : isHorizontal
                            ? (x2 - x1) + 16
                            : 32
                    }
                    height={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 104 : id === 6 ? 104 : Math.abs(y2 - y1) + (y1 === y2 ? 32 : 16))
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6
                          ? 112
                          : isHorizontal
                            ? 32
                            : (y2 - y1) + 16
                    }
                    rx={(currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 18 : 14}
                    ry={(currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 18 : 14}
                    fill={
                      isPlaced
                        ? (isWhiteBreadboard ? "rgba(220, 252, 231, 0.72)" : "rgba(240, 253, 244, 0.45)")
                        : (isWhiteBreadboard && (isTargeted || isShelfSelectPossible))
                          ? "rgba(240, 253, 244, 0.65)"
                          : "transparent"
                    }
                    pointerEvents="all"
                    stroke={
                      isPlaced
                        ? "#16a34a"
                        : (isTargeted || isShelfSelectPossible)
                          ? "#16a34a"
                          : isWhiteBreadboard
                            ? "rgba(148, 163, 184, 0.55)"
                            : "transparent"
                    }
                    strokeWidth={isPlaced ? "2.2" : "1.5"}
                    strokeDasharray={isPlaced ? "none" : "3, 3"}
                    className="transition-all duration-300"
                  />
                )}

                {/* If Slot 1 (Battery) is empty, draw a dashed dropped bounding zone */}
                {id === 1 && currentExperiment !== 7 && currentExperiment !== 8 && !isPlaced && (
                  <rect
                    x={gap.x - 22}
                    y={gap.y - 45}
                    width="44"
                    height="90"
                    rx="8"
                    fill={isWhiteBreadboard ? "rgba(15, 23, 42, 0.04)" : "rgba(255, 255, 255, 0.05)"}
                    pointerEvents="all"
                    stroke={isTargeted || isShelfSelectPossible ? "#16a34a" : isWhiteBreadboard ? "#94a3b8" : "transparent"}
                    strokeWidth="1.5"
                    strokeDasharray="3, 3"
                  />
                )}

                {/* Terminal circles at endpoints (Gold ring terminals with dark center hole, or metallic breadboard pins for white breadboard) */}
                {currentExperiment === 8 && (id === 8 || id === 11) ? (
                  <>
                    {/* Collector Terminal */}
                    <circle cx={id === 8 ? 140 : 360} cy="300" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx={id === 8 ? 140 : 360} cy="300" r="2.6" fill="#0f172a" />
                    {/* Base Terminal */}
                    <circle cx={id === 8 ? 160 : 340} cy="340" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx={id === 8 ? 160 : 340} cy="340" r="2.6" fill="#0f172a" />
                    {/* Emitter Terminal */}
                    <circle cx={id === 8 ? 140 : 360} cy="380" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx={id === 8 ? 140 : 360} cy="380" r="2.6" fill="#0f172a" />
                  </>
                ) : currentExperiment === 8 && id === 6 ? (
                  <>
                    {[
                      { cx: 220, cy: 260 },
                      { cx: 280, cy: 260 },
                      { cx: 220, cy: 340 },
                      { cx: 280, cy: 340 },
                    ].map((pt, idx) => (
                      <g key={`cw-pin-${idx}`}>
                        <circle cx={pt.cx} cy={pt.cy} r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                        <circle cx={pt.cx} cy={pt.cy} r="2.6" fill="#0f172a" />
                      </g>
                    ))}
                  </>
                ) : (currentExperiment === 6 || currentExperiment === 7) && id === 6 ? (
                  <>
                    {/* Collector Terminal (360, 220) */}
                    <circle cx="360" cy="220" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx="360" cy="220" r="2.6" fill="#0f172a" />

                    {/* Emitter Terminal (360, 300) */}
                    <circle cx="360" cy="300" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx="360" cy="300" r="2.6" fill="#0f172a" />

                    {/* Base Terminal (320, 260) */}
                    <circle cx="320" cy="260" r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx="320" cy="260" r="2.6" fill="#0f172a" />
                  </>
                ) : isWhiteBreadboard ? (
                  <>
                    {/* Breadboard Socket Pin 1 */}
                    <circle cx={x1} cy={y1} r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx={x1} cy={y1} r="2.6" fill="#0f172a" />

                    {/* Breadboard Socket Pin 2 */}
                    <circle cx={x2} cy={y2} r="6.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
                    <circle cx={x2} cy={y2} r="2.6" fill="#0f172a" />
                  </>
                ) : (
                  <>
                    {/* Terminal 1 */}
                    <circle cx={x1} cy={y1} r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
                    <circle cx={x1} cy={y1} r="3" fill="#000000" />

                    {/* Terminal 2 */}
                    <circle cx={x2} cy={y2} r="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
                    <circle cx={x2} cy={y2} r="3" fill="#000000" />
                  </>
                )}

                {/* Metallic Silver Binding Posts during simulation mode */}
                {isRealComponentMode && !((currentExperiment === 6 || currentExperiment === 7) && id === 6) && !(currentExperiment === 8 && (id === 6 || id === 8 || id === 11)) && (
                  <>
                    <circle cx={x1} cy={y1} r="7.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
                    <circle cx={x1} cy={y1} r="2.5" fill="#1e293b" />
                    <circle cx={x2} cy={y2} r="7.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
                    <circle cx={x2} cy={y2} r="2.5" fill="#1e293b" />
                  </>
                )}

                {/* Empty highlight pulsing target ring */}
                {!isPlaced && (isWritable || (isSimulation && (id === 7 || id === 13 || id === 14 || id === 15))) && (isTargeted || isShelfSelectPossible) && (
                  <rect
                    x={
                      currentExperiment === 8
                        ? (id === 8 ? 118 : id === 11 ? 326 : id === 6 ? 204 : isHorizontal ? x1 - 10 : gap.x - 21)
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 298 : isHorizontal ? x1 - 10 : gap.x - 21
                    }
                    y={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 284 : id === 6 ? 244 : isHorizontal ? gap.y - 21 : y1 - 12)
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 200 : isHorizontal ? gap.y - 21 : gap.y - 56
                    }
                    width={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 56 : id === 6 ? 92 : isHorizontal ? (x2 - x1) + 20 : 42)
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 86 : isHorizontal ? (x2 - x1) + 20 : 42
                    }
                    height={
                      currentExperiment === 8
                        ? (id === 8 || id === 11 ? 112 : id === 6 ? 112 : isHorizontal ? 42 : (y2 - y1) + 24)
                        : (currentExperiment === 6 || currentExperiment === 7) && id === 6 ? 120 : isHorizontal ? 42 : 112
                    }
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2.5"
                    strokeDasharray="4, 2"
                    className="animate-pulse"
                    rx="20"
                    ry="20"
                  />
                )}

                {/* PLACED COMPONENT INTERACTION overlays & graphics */}
                {isPlaced && (
                  <g
                    draggable={isWritable || isSimulation}
                    onDragStart={(e) => handleDragStart(e, gaps[id]!, id)}
                    onMouseEnter={() => (isWritable || isSimulation) && setHoveredPlacedGapId(id)}
                    onMouseLeave={() => setHoveredPlacedGapId(null)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    {/* 1. Wire placed at vertical gap */}
                    {gaps[id] === ComponentType.WIRE && !isHorizontal && (
                      isRealComponentMode ? (
                        // ACTUAL PHYSICAL COMPONENT MODE (EXP 1 RUNNING): Thin Red Wire
                        <g>
                          <path
                            d={`M ${gap.x} ${y1} Q ${gap.x + 5} ${gap.y} ${gap.x} ${y2}`}
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </g>
                      ) : (
                        // SCHEMATIC WIRE MODE (Image 2)
                        <g>
                          <line x1={gap.x} y1={y1} x2={gap.x} y2={y2} stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
                        </g>
                      )
                    )}

                    {/* 2. Wire placed at horizontal gap */}
                    {gaps[id] === ComponentType.WIRE && isHorizontal && (
                      isRealComponentMode ? (
                        // ACTUAL PHYSICAL COMPONENT MODE (EXP 1 RUNNING): Thin Red Wire
                        <g>
                          <path
                            d={`M ${x1} ${gap.y} Q ${gap.x} ${gap.y - 5} ${x2} ${gap.y}`}
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </g>
                      ) : (
                        // SCHEMATIC WIRE MODE (Image 2)
                        <g>
                          <line x1={x1} y1={gap.y} x2={x2} y2={gap.y} stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
                        </g>
                      )
                    )}

                    {/* 2.5 Switch placed at any gap */}
                    {gaps[id] === ComponentType.SWITCH && (
                      <g className="cursor-pointer">
                        {/* Conductor connector lines from terminals */}
                        <line x1={x1 + 4} y1={gap.y} x2={gap.x - 20} y2={gap.y} stroke="#d97706" strokeWidth="3.5" />
                        <line x1={x2 - 4} y1={gap.y} x2={gap.x + 20} y2={gap.y} stroke="#d97706" strokeWidth="3.5" />

                        {/* Slide switch body background */}
                        <rect
                          x={gap.x - 22}
                          y={gap.y - 14}
                          width="44"
                          height="28"
                          rx="6"
                          fill="#f8fafc"
                          stroke={isSwitchOn ? "#10b981" : "#d97706"}
                          strokeWidth="2.5"
                        />

                        {/* Slide Switch toggle lever handle */}
                        <rect
                          x={isSwitchOn ? gap.x + 1 : gap.x - 17}
                          y={gap.y - 11}
                          width="16"
                          height="22"
                          rx="4"
                          fill={isSwitchOn ? "#10b981" : "#ef4444"}
                          stroke={isSwitchOn ? "#047857" : "#b91c1c"}
                          strokeWidth="1.5"
                        />

                        {/* Grip stripes inside the toggle handle */}
                        <line x1={isSwitchOn ? gap.x + 5 : gap.x - 13} y1={gap.y - 6} x2={isSwitchOn ? gap.x + 5 : gap.x - 13} y2={gap.y + 6} stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1={isSwitchOn ? gap.x + 9 : gap.x - 9} y1={gap.y - 6} x2={isSwitchOn ? gap.x + 9 : gap.x - 9} y2={gap.y + 6} stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1={isSwitchOn ? gap.x + 13 : gap.x - 5} y1={gap.y - 6} x2={isSwitchOn ? gap.x + 13 : gap.x - 5} y2={gap.y + 6} stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

                        {/* On/Off indicators inside body */}
                        <text x={gap.x - 12} y={gap.y + 3} fill="#94a3b8" fontSize="6.5" fontWeight="black" textAnchor="middle" fontFamily="sans-serif">O</text>
                        <text x={gap.x + 12} y={gap.y + 3} fill="#94a3b8" fontSize="6.5" fontWeight="black" textAnchor="middle" fontFamily="sans-serif">I</text>

                        {/* SWITCH text label underneath */}
                        <text
                          x={gap.x}
                          y={gap.y + 24}
                          fill={isWhiteBreadboard ? "#059669" : "#10b981"}
                          fontSize="8"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                          textAnchor="middle"
                        >
                          SWITCH {isSwitchOn ? "ON" : "OFF"}
                        </text>

                        {/* Click indicator/tap tooltip helper if simulating or constructed */}
                        {(isSimulation || state === SimulationState.CONSTRUCTED) && (
                          <g transform={`translate(${gap.x}, ${gap.y - 20})`}>
                            <rect x="-26" y="-7" width="52" height="11" fill="rgba(15, 23, 42, 0.82)" rx="35" />
                            <text x="0" y="1" fill="#ffffff" fontSize="5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">CLICK TO FLIP</text>
                          </g>
                        )}
                      </g>
                    )}

                    {/* 2.6 Diode placed at any gap (Gap 4 in Experiment 2) */}
                    {gaps[id] === ComponentType.DIODE && (
                      <g className="cursor-pointer" onClick={() => {
                        sound.playSwitch();
                        onSelectDiodeOrientation?.(diodeOrientation === 'FORWARD' ? 'REVERSE' : 'FORWARD');
                      }}>
                        {/* Conductor connector line across the gap */}
                        <line x1={x1} y1={gap.y} x2={x2} y2={gap.y} stroke="#dc2626" strokeWidth={isRealComponentMode ? "4" : "7"} strokeLinecap="round" />

                        {/* Diode symbol representation */}
                        {diodeOrientation === 'FORWARD' ? (
                          // Forward Orientation: Arrow points right
                          <g id="diode-symbol-forward">
                            {/* Triangle pointing right */}
                            <polygon points={`${gap.x - 14},${gap.y - 12} ${gap.x + 10},${gap.y} ${gap.x - 14},${gap.y + 12}`} fill="#dc2626" stroke={isWhiteBreadboard ? "#991b1b" : "#ffffff"} strokeWidth="1.5" />
                            {/* Cathode bar at tip */}
                            <line x1={gap.x + 10} y1={gap.y - 12} x2={gap.x + 10} y2={gap.y + 12} stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
                            {/* Anode (+) on left, Cathode (-) on right labels */}
                            <text x={gap.x - 22} y={gap.y - 14} fill={isWhiteBreadboard ? "#e11d48" : "#f43f5e"} fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">+</text>
                            <text x={gap.x + 18} y={gap.y - 14} fill={isWhiteBreadboard ? "#0284c7" : "#38bdf8"} fontSize="13" fontWeight="extrabold" fontFamily="sans-serif">-</text>
                          </g>
                        ) : (
                          // Reverse Orientation: Arrow points left
                          <g id="diode-symbol-reverse">
                            {/* Triangle pointing left */}
                            <polygon points={`${gap.x + 14},${gap.y - 12} ${gap.x - 10},${gap.y} ${gap.x + 14},${gap.y + 12}`} fill="#dc2626" stroke={isWhiteBreadboard ? "#991b1b" : "#ffffff"} strokeWidth="1.5" />
                            {/* Cathode bar at tip */}
                            <line x1={gap.x - 10} y1={gap.y - 12} x2={gap.x - 10} y2={gap.y + 12} stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
                            {/* Cathode (-) on left, Anode (+) on right labels */}
                            <text x={gap.x - 22} y={gap.y - 14} fill={isWhiteBreadboard ? "#0284c7" : "#38bdf8"} fontSize="13" fontWeight="extrabold" fontFamily="sans-serif">-</text>
                            <text x={gap.x + 18} y={gap.y - 14} fill={isWhiteBreadboard ? "#e11d48" : "#f43f5e"} fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">+</text>
                          </g>
                        )}

                        {/* Gap Label & State indicator text above gap 4 */}
                        <text
                          x={gap.x}
                          y={gap.y - 20}
                          fill={diodeOrientation === 'FORWARD' ? (isWhiteBreadboard ? "#0284c7" : "#38bdf8") : (isWhiteBreadboard ? "#e11d48" : "#f43f5e")}
                          fontSize="9.5"
                          fontWeight="extrabold"
                          fontFamily="sans-serif"
                          textAnchor="middle"
                        >
                          4 {diodeOrientation === 'FORWARD' ? "Forward" : "Reverse"}
                        </text>

                        {/* Interactive Orientation Selection Popover Dropdown (Matches Images 4 & 5) */}
                        <g transform={`translate(${gap.x}, ${gap.y + 20})`} className="cursor-pointer">
                          <rect x="-42" y="0" width="84" height="20" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5" />
                          <text
                            x="-20"
                            y="13"
                            fill={diodeOrientation === 'FORWARD' ? "#38bdf8" : "#94a3b8"}
                            fontSize="8"
                            fontWeight={diodeOrientation === 'FORWARD' ? "bold" : "normal"}
                            textAnchor="middle"
                            fontFamily="sans-serif"
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playSwitch();
                              onSelectDiodeOrientation?.('FORWARD');
                            }}
                          >
                            Forward
                          </text>
                          <text x="0" y="13" fill="#475569" fontSize="9" textAnchor="middle">|</text>
                          <text
                            x="20"
                            y="13"
                            fill={diodeOrientation === 'REVERSE' ? "#f43f5e" : "#94a3b8"}
                            fontSize="8"
                            fontWeight={diodeOrientation === 'REVERSE' ? "bold" : "normal"}
                            textAnchor="middle"
                            fontFamily="sans-serif"
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playSwitch();
                              onSelectDiodeOrientation?.('REVERSE');
                            }}
                          >
                            Reverse
                          </text>
                        </g>
                      </g>
                    )}

                    {/* 3. Lamp placed at any gap */}
                    {gaps[id] === ComponentType.LAMP && (() => {
                      const isThisLampGlowing = currentExperiment === 5 
                        ? (id === 5 ? isGlowing : false)
                        : currentExperiment === 6
                          ? (id === 5 
                              ? isExp6CollectorGlowing 
                              : id === 8 
                                ? (isExp6CollectorGlowing && baseResistorValue !== '10K') 
                                : false)
                          : currentExperiment === 7
                            ? (isGlowing && !isLdrCovered)
                            : currentExperiment === 8
                              ? (isGlowing && (id === 1 ? multivibratorPhase === 0 : id === 4 ? multivibratorPhase === 1 : false))
                              : isGlowing;

                      const lampGlowRadius = currentExperiment === 6 && id === 8
                        ? (baseResistorValue === '100' ? 24 : baseResistorValue === '1K' ? 15 : 0)
                        : 35;
                      
                      return isRealComponentMode ? (
                        // ACTUAL PHYSICAL COMPONENT MODE (EXP 1 RUNNING): Screw-Base Glass Bulb Assembly with tungsten filament
                        <g>
                          {/* Conductor connector lines to brass socket */}
                          {isHorizontal ? (
                            <>
                              <line x1={x1 + 4} y1={gap.y} x2={gap.x - 10} y2={gap.y + 8} stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
                              <line x1={x2 - 4} y1={gap.y} x2={gap.x + 10} y2={gap.y + 8} stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
                            </>
                          ) : (
                            <>
                              <line x1={gap.x} y1={y1 + 4} x2={gap.x} y2={gap.y - 24} stroke="#d97706" strokeWidth="3.5" />
                              <line x1={gap.x} y1={y2 - 4} x2={gap.x} y2={gap.y + 24} stroke="#d97706" strokeWidth="3.5" />
                            </>
                          )}

                          {/* Radial Lamp glow aura if glowing */}
                          {(isThisLampGlowing || (currentExperiment === 7 && isGlowing)) && (() => {
                            const isIntensityScaled = currentExperiment === 3 || currentExperiment === 4;
                            const exp3RayOpacity = isIntensityScaled
                              ? (intensity === 'BRIGHT' ? 0.95 : intensity === 'DIM' ? 0.68 : 0.45)
                              : 0.9;
                            const bulbOpacity = (currentExperiment === 6 && id === 8 && baseResistorValue === '1K') ? (isWhiteBreadboard ? 0.72 : 0.45) : 1;
                            const glowRadius = (currentExperiment === 6 && id === 8 && baseResistorValue === '1K')
                              ? 34
                              : isIntensityScaled
                                ? (intensity === 'BRIGHT' ? 52 : intensity === 'DIM' ? 40 : 30)
                                : 50;
                            return (
                              <g style={currentExperiment === 7 ? { transition: 'opacity 1.2s ease-in-out', opacity: isThisLampGlowing ? 1 : 0 } : undefined} opacity={bulbOpacity}>
                                <circle cx={gap.x} cy={gap.y - 6} r={glowRadius} fill="url(#lampGlow)" className="animate-pulse" />
                                {/* Light Rays */}
                                <g stroke={isWhiteBreadboard ? "#f59e0b" : "#fef08a"} strokeWidth={isWhiteBreadboard ? "2" : "1.5"} strokeLinecap="round" opacity={currentExperiment === 6 && id === 8 && baseResistorValue === '1K' ? (isWhiteBreadboard ? 0.55 : 0.4) : exp3RayOpacity}>
                                  <line x1={gap.x - 26} y1={gap.y - 6} x2={gap.x - 36} y2={gap.y - 6} />
                                  <line x1={gap.x + 26} y1={gap.y - 6} x2={gap.x + 36} y2={gap.y - 6} />
                                  <line x1={gap.x} y1={gap.y - 32} x2={gap.x} y2={gap.y - 42} />
                                  <line x1={gap.x - 18} y1={gap.y - 24} x2={gap.x - 26} y2={gap.y - 32} />
                                  <line x1={gap.x + 18} y1={gap.y - 24} x2={gap.x + 26} y2={gap.y - 32} />
                                </g>
                              </g>
                            );
                          })()}

                          {/* Brass Screw Socket Collar */}
                          <rect x={gap.x - 12} y={gap.y + 12} width="24" height="14" fill="#ca8a04" stroke="#854d0e" strokeWidth="1.5" rx="2" />
                          <line x1={gap.x - 12} y1={gap.y + 16} x2={gap.x + 12} y2={gap.y + 16} stroke="#854d0e" strokeWidth="1.2" />
                          <line x1={gap.x - 12} y1={gap.y + 20} x2={gap.x + 12} y2={gap.y + 20} stroke="#854d0e" strokeWidth="1.2" />

                          {/* Metallic Base Contact */}
                          <rect x={gap.x - 8} y={gap.y + 2} width="16" height="10" fill="#94a3b8" stroke="#475569" strokeWidth="1" rx="1" />

                          {/* Glass Bulb Dome */}
                          <circle
                            cx={gap.x}
                            cy={gap.y - 6}
                            r="18"
                            fill={isThisLampGlowing ? (currentExperiment === 6 && id === 8 && baseResistorValue === '1K' ? (isWhiteBreadboard ? "rgba(253, 224, 71, 0.52)" : "rgba(254, 240, 138, 0.3)") : isWhiteBreadboard ? ((currentExperiment === 3 || currentExperiment === 4) && intensity === 'VERY_DIM' ? "rgba(254, 240, 138, 0.52)" : (currentExperiment === 3 || currentExperiment === 4) && intensity === 'DIM' ? "rgba(253, 224, 71, 0.68)" : "rgba(250, 204, 21, 0.85)") : "rgba(254, 240, 138, 0.6)") : "rgba(241, 245, 249, 0.75)"}
                            stroke={isThisLampGlowing ? "#f59e0b" : "#94a3b8"}
                            strokeWidth="2"
                            style={currentExperiment === 7 ? { transition: 'fill 1.2s ease-in-out, stroke 1.2s ease-in-out' } : undefined}
                          />
                          {/* Specular Glass Highlight */}
                          <path
                            d={`M ${gap.x - 12} ${gap.y - 12} A 14 14 0 0 1 ${gap.x - 2} ${gap.y - 20}`}
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            opacity="0.9"
                          />

                          {/* Filament Support Wire Posts */}
                          <line x1={gap.x - 5} y1={gap.y + 2} x2={gap.x - 4} y2={gap.y - 6} stroke={isThisLampGlowing ? "#f59e0b" : "#64748b"} strokeWidth="1.2" style={currentExperiment === 7 ? { transition: 'stroke 1.2s ease-in-out' } : undefined} />
                          <line x1={gap.x + 5} y1={gap.y + 2} x2={gap.x + 4} y2={gap.y - 6} stroke={isThisLampGlowing ? "#f59e0b" : "#64748b"} strokeWidth="1.2" style={currentExperiment === 7 ? { transition: 'stroke 1.2s ease-in-out' } : undefined} />

                          {/* Tungsten Coiled Filament */}
                          <path
                            d={`M ${gap.x - 4} ${gap.y - 6} Q ${gap.x - 2} ${gap.y - 12} ${gap.x} ${gap.y - 6} Q ${gap.x + 2} ${gap.y - 12} ${gap.x + 4} ${gap.y - 6}`}
                            fill="none"
                            stroke={isThisLampGlowing ? (isWhiteBreadboard ? "#ea580c" : "#ffffff") : "#475569"}
                            strokeWidth={isThisLampGlowing ? "2.2" : "1.5"}
                            strokeLinecap="round"
                            style={currentExperiment === 7 ? { transition: 'stroke 1.2s ease-in-out' } : undefined}
                          />

                          <text
                            x={gap.x}
                            y={gap.y + 34}
                            fill="#b45309"
                            fontSize="8"
                            fontWeight="extrabold"
                            fontFamily="sans-serif"
                            textAnchor="middle"
                          >
                            INCANDESCENT BULB
                          </text>
                        </g>
                      ) : (
                        // SCHEMATIC LAMP MODE (Image 2 & 3)
                        <g>
                          <line x1={isHorizontal ? x1 : gap.x} y1={isHorizontal ? gap.y : y1} x2={isHorizontal ? x2 : gap.x} y2={isHorizontal ? gap.y : y2} stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
                          
                          {(isThisLampGlowing || (currentExperiment === 7 && isGlowing)) && (
                            <circle
                              cx={gap.x}
                              cy={gap.y}
                              r={lampGlowRadius}
                              fill="url(#lampGlow)"
                              className="animate-pulse"
                              style={currentExperiment === 7 ? { transition: 'opacity 1.2s ease-in-out', opacity: isThisLampGlowing ? 1 : 0 } : undefined}
                            />
                          )}

                          <circle
                            cx={gap.x}
                            cy={gap.y}
                            r="12"
                            fill={isWhiteBreadboard ? "#ffffff" : "#000000"}
                            stroke={isThisLampGlowing ? glowColor : "#dc2626"}
                            strokeWidth="2.5"
                            style={currentExperiment === 7 ? { transition: 'stroke 1.2s ease-in-out' } : undefined}
                          />
                          
                          <g stroke={isThisLampGlowing ? glowColor : "#dc2626"} strokeWidth="2.5" strokeLinecap="round" style={currentExperiment === 7 ? { transition: 'stroke 1.2s ease-in-out' } : undefined}>
                            <line x1={gap.x - 7} y1={gap.y - 7} x2={gap.x + 7} y2={gap.y + 7} />
                            <line x1={gap.x + 7} y1={gap.y - 7} x2={gap.x - 7} y2={gap.y + 7} />
                          </g>
                        </g>
                      );
                    })()}

                    {/* 4. Battery placed at any gap */}
                    {gaps[id] === ComponentType.BATTERY && (
                      isRealComponentMode ? (
                        // ACTUAL PHYSICAL COMPONENT MODE (EXP 1 RUNNING): 3D 6V Heavy-Duty Battery
                        <g>
                          {/* Board Terminal Lead Wires */}
                          <line x1={gap.x} y1={y1 + 4} x2={gap.x - 12} y2={gap.y - 28} stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                          <line x1={gap.x} y1={y2 - 4} x2={gap.x + 12} y2={gap.y + 28} stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />

                          {/* 3D Battery Box Drop Shadow */}
                          <rect x={gap.x - 26} y={gap.y - 28} width="52" height="56" rx="6" fill="#0f172a" opacity="0.3" transform="translate(2, 2)" />

                          {/* Main 3D Battery Casing */}
                          <rect x={gap.x - 26} y={gap.y - 28} width="52" height="56" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                          
                          {/* Top Metallic Cap Strip */}
                          <rect x={gap.x - 26} y={gap.y - 28} width="52" height="12" rx="4" fill="#334155" />

                          {/* Gold/Yellow Brand Stripe */}
                          <rect x={gap.x - 26} y={gap.y - 8} width="52" height="18" fill="#f59e0b" />
                          <text x={gap.x} y={gap.y + 4} fill="#0f172a" fontSize="7.5" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">
                            6V POWER CELL
                          </text>

                          {/* Positive Terminal Knob (Red) */}
                          <circle cx={gap.x - 12} cy={gap.y - 20} r="5" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.2" />
                          <text x={gap.x - 12} y={gap.y - 17} fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">+</text>

                          {/* Negative Terminal Knob (Blue) */}
                          <circle cx={gap.x + 12} cy={gap.y - 20} r="5" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.2" />
                          <text x={gap.x + 12} y={gap.y - 17} fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">-</text>

                          {/* Battery Bottom Feet */}
                          <rect x={gap.x - 20} y={gap.y + 24} width="10" height="4" fill="#475569" rx="1" />
                          <rect x={gap.x + 10} y={gap.y + 24} width="10" height="4" fill="#475569" rx="1" />
                        </g>
                      ) : (
                        // SCHEMATIC BATTERY MODE (Image 2)
                        <g>
                          <line x1={gap.x} y1={y1} x2={gap.x} y2={y2} stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
                          <line x1={gap.x - 14} y1={gap.y - 5} x2={gap.x + 14} y2={gap.y - 5} stroke="#dc2626" strokeWidth="3" />
                          <line x1={gap.x - 8} y1={gap.y + 5} x2={gap.x + 8} y2={gap.y + 5} stroke="#dc2626" strokeWidth="5" />
                          <text x={gap.x - 18} y={gap.y - 3} fill={isWhiteBreadboard ? "#0f172a" : "#ffffff"} fontSize="10" fontWeight="bold" fontFamily="sans-serif">+</text>
                          <text x={gap.x - 18} y={gap.y + 9} fill={isWhiteBreadboard ? "#0f172a" : "#ffffff"} fontSize="11" fontWeight="bold" fontFamily="sans-serif">-</text>
                        </g>
                      )

                    )}

                    {/* 5. Resistor placed at any gap */}
                    {(gaps[id] === ComponentType.RESISTOR_50 || gaps[id] === ComponentType.RESISTOR_100 || gaps[id] === ComponentType.RESISTOR_1K || gaps[id] === ComponentType.RESISTOR_10K) && (
                      <g>
                        {isHorizontal ? (
                          <>
                            {/* Conductor connection lines */}
                            <line x1={x1 + 4} y1={gap.y} x2={gap.x - 18} y2={gap.y} stroke="#d97706" strokeWidth="3" />
                            <line x1={x2 - 4} y1={gap.y} x2={gap.x + 18} y2={gap.y} stroke="#d97706" strokeWidth="3" />

                            {/* Ceramic Resistor Body */}
                            <rect
                              x={gap.x - 18}
                              y={gap.y - 12}
                              width="36"
                              height="24"
                              rx="4"
                              fill="#f8fafc"
                              stroke="#d97706"
                              strokeWidth="2.2"
                            />

                            {/* Traditional Color Bands */}
                            {gaps[id] === ComponentType.RESISTOR_50 ? (
                              <>
                                <rect x={gap.x - 10} y={gap.y - 11} width="3" height="22" fill="#22c55e" />
                                <rect x={gap.x - 3} y={gap.y - 11} width="3" height="22" fill="#0f172a" />
                                <rect x={gap.x + 4} y={gap.y - 11} width="3" height="22" fill="#0f172a" />
                              </>
                            ) : (currentExperiment === 6 && id === 3 && baseResistorValue === '1K') || gaps[id] === ComponentType.RESISTOR_1K ? (
                              <>
                                <rect x={gap.x - 10} y={gap.y - 11} width="3" height="22" fill="#78350f" />
                                <rect x={gap.x - 3} y={gap.y - 11} width="3" height="22" fill="#0f172a" />
                                <rect x={gap.x + 4} y={gap.y - 11} width="3" height="22" fill="#dc2626" />
                              </>
                            ) : (currentExperiment === 6 && id === 3 && baseResistorValue === '10K') || gaps[id] === ComponentType.RESISTOR_10K ? (
                              <>
                                <rect x={gap.x - 10} y={gap.y - 11} width="3" height="22" fill="#78350f" />
                                <rect x={gap.x - 3} y={gap.y - 11} width="3" height="22" fill="#0f172a" />
                                <rect x={gap.x + 4} y={gap.y - 11} width="3" height="22" fill="#ea580c" />
                              </>
                            ) : (
                              <>
                                <rect x={gap.x - 10} y={gap.y - 11} width="3" height="22" fill="#78350f" />
                                <rect x={gap.x - 3} y={gap.y - 11} width="3" height="22" fill="#0f172a" />
                                <rect x={gap.x + 4} y={gap.y - 11} width="3" height="22" fill="#78350f" />
                              </>
                            )}
                          </>
                        ) : (
                          <>
                            {/* Conductor connection lines */}
                            <line x1={gap.x} y1={y1 + 4} x2={gap.x} y2={gap.y - 18} stroke="#d97706" strokeWidth="3" />
                            <line x1={gap.x} y1={y2 - 4} x2={gap.x} y2={gap.y + 18} stroke="#d97706" strokeWidth="3" />

                            {/* Ceramic Resistor Body */}
                            <rect
                              x={gap.x - 12}
                              y={gap.y - 18}
                              width="24"
                              height="36"
                              rx="4"
                              fill="#f8fafc"
                              stroke="#d97706"
                              strokeWidth="2.2"
                            />

                            {/* Traditional Color Bands */}
                            {gaps[id] === ComponentType.RESISTOR_50 ? (
                              <>
                                <rect x={gap.x - 11} y={gap.y - 10} width="22" height="3" fill="#22c55e" />
                                <rect x={gap.x - 11} y={gap.y - 3} width="22" height="3" fill="#0f172a" />
                                <rect x={gap.x - 11} y={gap.y + 4} width="22" height="3" fill="#0f172a" />
                              </>
                            ) : (currentExperiment === 6 && id === 3 && baseResistorValue === '1K') || gaps[id] === ComponentType.RESISTOR_1K ? (
                              <>
                                <rect x={gap.x - 11} y={gap.y - 10} width="22" height="3" fill="#78350f" />
                                <rect x={gap.x - 11} y={gap.y - 3} width="22" height="3" fill="#0f172a" />
                                <rect x={gap.x - 11} y={gap.y + 4} width="22" height="3" fill="#dc2626" />
                              </>
                            ) : (currentExperiment === 6 && id === 3 && baseResistorValue === '10K') || gaps[id] === ComponentType.RESISTOR_10K ? (
                              <>
                                <rect x={gap.x - 11} y={gap.y - 10} width="22" height="3" fill="#78350f" />
                                <rect x={gap.x - 11} y={gap.y - 3} width="22" height="3" fill="#0f172a" />
                                <rect x={gap.x - 11} y={gap.y + 4} width="22" height="3" fill="#ea580c" />
                              </>
                            ) : (
                              <>
                                <rect x={gap.x - 11} y={gap.y - 10} width="22" height="3" fill="#78350f" />
                                <rect x={gap.x - 11} y={gap.y - 3} width="22" height="3" fill="#0f172a" />
                                <rect x={gap.x - 11} y={gap.y + 4} width="22" height="3" fill="#78350f" />
                              </>
                            )}
                          </>
                        )}

                        {/* OHM numeric identifier */}
                        <text
                          x={gap.x}
                          y={currentExperiment === 6 && id === 3 && isWhiteBreadboard ? gap.y + 26 : gap.y + 28}
                          fill="#b45309"
                          fontSize="9.5"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                          textAnchor="middle"
                        >
                          {currentExperiment === 6 && id === 3 
                            ? `${baseResistorValue === '100' ? '100' : baseResistorValue === '1K' ? '1000' : '10,000'}Ω` 
                            : gaps[id] === ComponentType.RESISTOR_50 
                              ? "50Ω" 
                              : gaps[id] === ComponentType.RESISTOR_1K 
                                ? "1000Ω" 
                                : gaps[id] === ComponentType.RESISTOR_10K 
                                  ? "10,000Ω" 
                                  : "100Ω"}
                        </text>

                        {/* Interactive resistor value switcher for Experiment 6 */}
                        {currentExperiment === 6 && id === 3 && (
                          <g transform={`translate(${isWhiteBreadboard ? gap.x + 18 : gap.x}, ${isWhiteBreadboard ? gap.y + 32 : gap.y + 30})`} className="cursor-pointer">
                            <rect x="-50" y="0" width="100" height="18" rx="4" fill="#0f172a" stroke="#d97706" strokeWidth="1.2" />
                            <text
                              x="-33"
                              y="12"
                              fill={baseResistorValue === '100' ? "#fef08a" : "#94a3b8"}
                              fontSize="7.5"
                              fontWeight={baseResistorValue === '100' ? "bold" : "normal"}
                              textAnchor="middle"
                              fontFamily="sans-serif"
                              onClick={(e) => {
                                e.stopPropagation();
                                sound.playSwitch();
                                onChangeBaseResistorValue?.('100');
                              }}
                            >
                              100Ω
                            </text>
                            <text x="-16" y="12" fill="#475569" fontSize="8" textAnchor="middle">|</text>
                            <text
                              x="0"
                              y="12"
                              fill={baseResistorValue === '1K' ? "#fef08a" : "#94a3b8"}
                              fontSize="7.5"
                              fontWeight={baseResistorValue === '1K' ? "bold" : "normal"}
                              textAnchor="middle"
                              fontFamily="sans-serif"
                              onClick={(e) => {
                                e.stopPropagation();
                                sound.playSwitch();
                                onChangeBaseResistorValue?.('1K');
                              }}
                            >
                              1000Ω
                            </text>
                            <text x="16" y="12" fill="#475569" fontSize="8" textAnchor="middle">|</text>
                            <text
                              x="33"
                              y="12"
                              fill={baseResistorValue === '10K' ? "#fef08a" : "#94a3b8"}
                              fontSize="7.5"
                              fontWeight={baseResistorValue === '10K' ? "bold" : "normal"}
                              textAnchor="middle"
                              fontFamily="sans-serif"
                              onClick={(e) => {
                                e.stopPropagation();
                                sound.playSwitch();
                                onChangeBaseResistorValue?.('10K');
                              }}
                            >
                              10kΩ
                            </text>
                          </g>
                        )}
                      </g>
                    )}

                    {/* 7. LDR (Light Dependent Resistor) placed at any gap */}
                    {gaps[id] === ComponentType.LDR && (
                      <g className="cursor-pointer" onClick={() => {
                        sound.playSwitch();
                        onToggleLdrCovered?.();
                      }}>
                        {/* Conductor connector lines */}
                        <line x1={gap.x} y1={y1 + 4} x2={gap.x} y2={gap.y - 18} stroke="#d97706" strokeWidth="3" />
                        <line x1={gap.x} y1={y2 - 4} x2={gap.x} y2={gap.y + 18} stroke="#d97706" strokeWidth="3" />

                        {/* Round LDR sensor disc */}
                        <circle cx={gap.x} cy={gap.y} r="18" fill="#fef08a" stroke="#d97706" strokeWidth="2.5" />
                        
                        {/* Zig-zag photosensitive cadmium sulfide track */}
                        <path
                          d={`M ${gap.x - 10} ${gap.y - 10} H ${gap.x + 10} V ${gap.y - 5} H ${gap.x - 10} V ${gap.y} H ${gap.x + 10} V ${gap.y + 5} H ${gap.x - 10} V ${gap.y + 10} H ${gap.x + 10}`}
                          fill="none"
                          stroke="#b45309"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Incoming light arrows when uncovered */}
                        {!isLdrCovered ? (
                          <g stroke="#ea580c" strokeWidth="1.5" fill="#ea580c">
                            <line x1={gap.x - 22} y1={gap.y - 20} x2={gap.x - 12} y2={gap.y - 10} />
                            <polygon points={`${gap.x - 12},${gap.y - 10} ${gap.x - 18},${gap.y - 10} ${gap.x - 12},${gap.y - 16}`} />
                            <line x1={gap.x - 16} y1={gap.y - 24} x2={gap.x - 6} y2={gap.y - 14} />
                            <polygon points={`${gap.x - 6},${gap.y - 14} ${gap.x - 12},${gap.y - 14} ${gap.x - 6},${gap.y - 20}`} />
                          </g>
                        ) : (
                          /* Dark Palm/Hand Cover Overlay when LDR is covered */
                          <g id="ldr-covered-palm-overlay" transform={`translate(${gap.x}, ${gap.y})`}>
                            <circle cx="0" cy="0" r="22" fill="rgba(15, 23, 42, 0.92)" stroke="#ea580c" strokeWidth="2" />
                            <text x="0" y="-4" fill="#fef08a" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">COVERED</text>
                            <text x="0" y="6" fill="#ffffff" fontSize="6.5" textAnchor="middle" fontFamily="sans-serif">✋ Palm</text>
                          </g>
                        )}

                        {/* LDR Component Label */}
                        <text
                          x={isWhiteBreadboard ? gap.x + 24 : gap.x}
                          y={isWhiteBreadboard ? gap.y + 4 : gap.y + 28}
                          fill="#b45309"
                          fontSize="9.5"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                          textAnchor={isWhiteBreadboard ? "start" : "middle"}
                        >
                          LDR {isLdrCovered ? "(DARK)" : "(LIGHT)"}
                        </text>
                      </g>
                    )}

                    {/* 8. 4.7K Resistor placed at any gap */}
                    {gaps[id] === ComponentType.RESISTOR_4_7K && (
                      <g>
                        {isHorizontal ? (
                          <>
                            <line x1={x1 + 4} y1={gap.y} x2={gap.x - 14} y2={gap.y} stroke="#d97706" strokeWidth="3" />
                            <line x1={x2 - 4} y1={gap.y} x2={gap.x + 14} y2={gap.y} stroke="#d97706" strokeWidth="3" />
                            <rect x={gap.x - 14} y={gap.y - 12} width="28" height="24" rx="4" fill="#f8fafc" stroke="#d97706" strokeWidth="2.2" />
                            <rect x={gap.x - 8} y={gap.y - 11} width="3" height="22" fill="#eab308" />
                            <rect x={gap.x - 2} y={gap.y - 11} width="3" height="22" fill="#8b5cf6" />
                            <rect x={gap.x + 4} y={gap.y - 11} width="3" height="22" fill="#dc2626" />
                            <text x={gap.x} y={gap.y + 24} fill="#b45309" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                              4.7kΩ
                            </text>
                          </>
                        ) : (
                          <>
                            <line x1={gap.x} y1={y1 + 4} x2={gap.x} y2={gap.y - 18} stroke="#d97706" strokeWidth="3" />
                            <line x1={gap.x} y1={y2 - 4} x2={gap.x} y2={gap.y + 18} stroke="#d97706" strokeWidth="3" />
                            <rect x={gap.x - 12} y={gap.y - 18} width="24" height="36" rx="4" fill="#f8fafc" stroke="#d97706" strokeWidth="2.2" />
                            <rect x={gap.x - 11} y={gap.y - 10} width="22" height="3" fill="#eab308" />
                            <rect x={gap.x - 11} y={gap.y - 3} width="22" height="3" fill="#8b5cf6" />
                            <rect x={gap.x - 11} y={gap.y + 4} width="22" height="3" fill="#dc2626" />
                            <text x={gap.x} y={gap.y + 28} fill="#b45309" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                              4.7kΩ
                            </text>
                          </>
                        )}
                      </g>
                    )}

                    {/* 9. Capacitor placed at gap 5 (C1) or 7 (C2) */}
                    {gaps[id] === ComponentType.CAPACITOR && (
                      <g className="cursor-pointer" onClick={(e) => {
                        e.stopPropagation();
                        sound.playSwitch();
                        if (id === 5 && onChangeC1Capacitance) {
                          const nextVal = c1Capacitance === '500' ? '50' : c1Capacitance === '50' ? '1000' : '500';
                          onChangeC1Capacitance(nextVal);
                        } else if (id === 7 && onChangeC2Capacitance) {
                          const nextVal = c2Capacitance === '500' ? '50' : c2Capacitance === '50' ? '1000' : '500';
                          onChangeC2Capacitance(nextVal);
                        }
                      }}>
                        {isHorizontal ? (
                          <>
                            <line x1={x1} y1={gap.y} x2={gap.x - 13} y2={gap.y} stroke="#0891b2" strokeWidth="3" />
                            <line x1={x2} y1={gap.y} x2={gap.x + 13} y2={gap.y} stroke="#0891b2" strokeWidth="3" />
                            <rect x={gap.x - 13} y={gap.y - 12} width="26" height="24" rx="5" fill="#155e75" stroke="#06b6d4" strokeWidth="2" />
                            <rect x={gap.x - 8} y={gap.y - 12} width="16" height="4" fill="#22d3ee" />
                            <text x={gap.x} y={gap.y + 3} fill="#ffffff" fontSize="7.5" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
                              {id === 5 ? `${c1Capacitance}μF` : `${c2Capacitance}μF`}
                            </text>
                            <text x={gap.x} y={gap.y + 24} fill="#0e7490" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                              {id === 5 ? 'C1' : 'C2'} (Click)
                            </text>
                          </>
                        ) : (
                          <>
                            <line x1={gap.x} y1={y1 + 4} x2={gap.x} y2={gap.y - 18} stroke="#0891b2" strokeWidth="3" />
                            <line x1={gap.x} y1={y2 - 4} x2={gap.x} y2={gap.y + 18} stroke="#0891b2" strokeWidth="3" />
                            <rect x={gap.x - 14} y={gap.y - 18} width="28" height="36" rx="6" fill="#155e75" stroke="#06b6d4" strokeWidth="2" />
                            <rect x={gap.x - 14} y={gap.y - 10} width="6" height="20" fill="#22d3ee" />
                            <text x={gap.x + 2} y={gap.y + 4} fill="#ffffff" fontSize="9" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
                              {id === 5 ? `${c1Capacitance}μF` : `${c2Capacitance}μF`}
                            </text>
                            <text x={gap.x} y={gap.y + 28} fill="#0e7490" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                              {id === 5 ? 'C1' : 'C2'} (Click)
                            </text>
                          </>
                        )}
                      </g>
                    )}

                    {/* 10. Cross Wire placed at gap 6 */}
                    {gaps[id] === ComponentType.CROSS_WIRE && (
                      <g>
                        {/* Diagonal insulated jumper wires across the breadboard center ravine */}
                        <line x1="220" y1="260" x2="280" y2="340" stroke="#dc2626" strokeWidth="4.2" strokeLinecap="round" />
                        {/* Bridge arc over the intersection at (250, 300) */}
                        <path d="M 280 260 L 254 295 A 7 7 0 0 1 246 305 L 220 340" fill="none" stroke="#16a34a" strokeWidth="4.2" strokeLinecap="round" />
                        <text x="250" y="334" fill="#059669" fontSize="8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
                          CROSS WIRE
                        </text>
                      </g>
                    )}

                    {/* 11. Transistor placed at Gap 8, 11 or 6 */}
                    {gaps[id] === ComponentType.TRANSISTOR && (
                      <g>
                        {id === 8 ? (
                          <g>
                            <circle cx="146" cy="340" r="17" fill="rgba(15, 23, 42, 0.9)" stroke="#ef4444" strokeWidth="2.5" />
                            <line x1="160" y1="340" x2="152" y2="340" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="152" y1="328" x2="152" y2="352" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                            <line x1="140" y1="300" x2="152" y2="333" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="140" y1="380" x2="152" y2="347" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <polygon points="148,358 142,374 152,366" fill="#ef4444" />
                            <text x="150" y="308" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">C</text>
                            <text x="165" y="331" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">B</text>
                            <text x="150" y="378" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">E</text>
                            <text x="142" y="343" fill="#fef08a" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">NPN</text>
                          </g>
                        ) : id === 11 && currentExperiment === 8 ? (
                          <g>
                            <circle cx="354" cy="340" r="17" fill="rgba(15, 23, 42, 0.9)" stroke="#ef4444" strokeWidth="2.5" />
                            <line x1="340" y1="340" x2="348" y2="340" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="348" y1="328" x2="348" y2="352" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                            <line x1="360" y1="300" x2="348" y2="333" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="360" y1="380" x2="348" y2="347" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <polygon points="352,358 358,374 348,366" fill="#ef4444" />
                            <text x="350" y="308" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">C</text>
                            <text x="335" y="331" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">B</text>
                            <text x="350" y="378" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">E</text>
                            <text x="358" y="343" fill="#fef08a" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">NPN</text>
                          </g>
                        ) : (currentExperiment === 6 || currentExperiment === 7) ? (
                          <g>
                            <circle cx="344" cy="260" r="19" fill="rgba(15, 23, 42, 0.9)" stroke="#ef4444" strokeWidth="2.5" />
                            <line x1="320" y1="260" x2="337" y2="260" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="337" y1="248" x2="337" y2="272" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
                            <line x1="360" y1="220" x2="337" y2="253" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <line x1="360" y1="300" x2="337" y2="267" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                            <polygon points="342,277 354,288 342,286" fill="#ef4444" />
                            <text x="311" y="253" fill="#0f172a" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">B</text>
                            <text x="372" y="224" fill="#0f172a" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">C</text>
                            <text x="372" y="304" fill="#0f172a" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">E</text>
                            <text x="348" y="250" fill="#fef08a" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">NPN</text>
                          </g>
                        ) : (
                          <g>
                            <circle cx="362" cy="270" r="20" fill="rgba(15, 23, 42, 0.85)" stroke="#ef4444" strokeWidth="2.5" />
                            <line x1="330" y1="270" x2="355" y2="270" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                            <line x1="355" y1="258" x2="355" y2="282" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
                            <line x1="380" y1="230" x2="355" y2="263" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                            <line x1="380" y1="310" x2="355" y2="277" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                            <polygon points="360,287 372,298 360,296" fill="#ef4444" />
                            <text x="318" y="274" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">B</text>
                            <text x="396" y="234" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">C</text>
                            <text x="396" y="314" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif" textAnchor="start">E</text>
                            <text x="362" y="244" fill="#fef08a" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">NPN</text>
                          </g>
                        )}
                      </g>
                    )}

                    {/* Action Hover popup button to detach/remove component */}
                    {hoveredPlacedGapId === id && (
                      <g transform={`translate(${gap.x}, ${gap.y})`} className="z-30 pointer-events-none">
                        <rect
                          x="-45"
                          y={id === 4 ? "24" : "-46"}
                          width="90"
                          height="20"
                          fill="#1e293b"
                          rx="6"
                          filter="drop-shadow(1px 2px 4px rgba(0,0,0,0.15))"
                        />
                        <text
                          x="0"
                          y={id === 4 ? "37" : "-33"}
                          fill="#ffffff"
                          fontSize="9"
                          fontWeight="bold"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          Click to Detach
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* Simple label hover tooltip */}
                {isTargeted && (
                  <g transform={`translate(${gap.x}, ${gap.y})`} className="pointer-events-none">
                    <rect x="25" y="-12" width="60" height="24" fill="#1e293b" rx="6" />
                    <text x="55" y="3.5" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                      Gap No. {id}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* 6. SIMULATE POWER SUPPLY OVERLAY BINDING LEADS */}
          {isSimulation && (
            (currentExperiment === 6 || currentExperiment === 7 || currentExperiment === 8) ? (
              <g id="exp-6-7-8-power-supply-unit">
                {/* Red Lead (+) from Red Socket (55, 335) -> Node VCC (140, 100) */}
                <path
                  d="M 55 335 H 22 Q 15 335 15 328 V 107 Q 15 100 22 100 H 140"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Terminal connector crimp on Node VCC */}
                <circle cx={140} cy={100} r="5.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
                <circle cx={140} cy={100} r="2" fill="#ffffff" />

                {/* Purple Lead (-) from Purple Socket (55, 385) -> Node GND (140, 500) */}
                <path
                  d="M 55 385 H 22 Q 15 385 15 392 V 493 Q 15 500 22 500 H 140"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Terminal connector crimp on Node GND */}
                <circle cx={140} cy={500} r="5.5" fill="#7c3aed" stroke="#4c1d95" strokeWidth="1.5" />
                <circle cx={140} cy={500} r="2" fill="#ffffff" />

                {/* Power Supply Box Body (Silver/Dark metallic panel on the left) */}
                <g transform="translate(10, 240)">
                  {/* Outer Chassis drop shadow & rounded rect */}
                  <rect
                    x="0"
                    y="0"
                    width="90"
                    height="180"
                    rx="14"
                    fill="url(#powerSupplyMetalGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                    filter="drop-shadow(2px 6px 12px rgba(0,0,0,0.4))"
                  />
                  {/* Inner Metallic Bezel */}
                  <rect
                    x="4"
                    y="4"
                    width="82"
                    height="172"
                    rx="10"
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />

                  {/* Header Label: Power Supply / 6V DC */}
                  <text x="45" y="24" fill="#f1f5f9" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Power Supply
                  </text>
                  <text x="45" y="37" fill="#f97316" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    6V DC
                  </text>
                  <line x1="12" y1="44" x2="78" y2="44" stroke="#334155" strokeWidth="1" />

                  {/* Rocker ON / OFF Power Switch Button */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => {
                      sound.playSwitch();
                      if (state === SimulationState.SIMULATING_OFF) {
                        window.dispatchEvent(new CustomEvent('set-sim-state', { detail: SimulationState.SIMULATING_ON }));
                      } else {
                        window.dispatchEvent(new CustomEvent('set-sim-state', { detail: SimulationState.SIMULATING_OFF }));
                      }
                    }}
                  >
                    {/* Switch Housing Outer Frame */}
                    <rect
                      x="18"
                      y="52"
                      width="54"
                      height="32"
                      rx="16"
                      fill={state === SimulationState.SIMULATING_ON ? "#15803d" : "#1e293b"}
                      stroke={state === SimulationState.SIMULATING_ON ? "#22c55e" : "#475569"}
                      strokeWidth="1.8"
                    />
                    {/* Switch Knob Sliding Button */}
                    <circle
                      cx={state === SimulationState.SIMULATING_ON ? "56" : "34"}
                      cy="68"
                      r="12"
                      fill="#ffffff"
                      filter="drop-shadow(1px 2px 3px rgba(0,0,0,0.3))"
                      style={{ transition: 'cx 0.2s ease-in-out' }}
                    />
                    {/* Switch Label: ON / OFF */}
                    <text
                      x={state === SimulationState.SIMULATING_ON ? "34" : "54"}
                      y="71"
                      fill="#ffffff"
                      fontSize="8.5"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {state === SimulationState.SIMULATING_ON ? "ON" : "OFF"}
                    </text>

                    {/* LED Power Indicator Light */}
                    <circle
                      cx="45"
                      cy="92"
                      r="4.5"
                      fill={state === SimulationState.SIMULATING_ON ? "#22c55e" : "#475569"}
                      stroke={state === SimulationState.SIMULATING_ON ? "#86efac" : "#1e293b"}
                      strokeWidth="1"
                      className={state === SimulationState.SIMULATING_ON ? "animate-pulse" : ""}
                    />
                  </g>

                  {/* Red Terminal (+) Socket */}
                  <g transform="translate(45, 115)">
                    <circle cx="0" cy="0" r="11" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
                    <circle cx="0" cy="0" r="4" fill="#000000" />
                    <text x="16" y="3.5" fill="#f87171" fontSize="11" fontWeight="bold" textAnchor="start" fontFamily="sans-serif">+</text>
                  </g>

                  {/* Purple Terminal (-) Socket */}
                  <g transform="translate(45, 145)">
                    <circle cx="0" cy="0" r="11" fill="#7c3aed" stroke="#5b21b6" strokeWidth="2" />
                    <circle cx="0" cy="0" r="4" fill="#000000" />
                    <text x="16" y="3.5" fill="#c084fc" fontSize="11" fontWeight="bold" textAnchor="start" fontFamily="sans-serif">-</text>
                  </g>
                </g>
              </g>
            ) : (gaps[1] === ComponentType.BATTERY || gaps[15] === ComponentType.BATTERY) ? (
              (() => {
                let redLeadDestX = 142;
                let redLeadDestY = 560;
                let blueLeadDestX = 142;
                let blueLeadDestY = 581;

                if (currentExperiment === 3) {
                  if (voltage === 3) {
                    redLeadDestX = 217;
                    redLeadDestY = 557;
                    blueLeadDestX = 227;
                    blueLeadDestY = 557;
                  } else {
                    redLeadDestX = 251;
                    redLeadDestY = 557;
                    blueLeadDestX = 261;
                    blueLeadDestY = 557;
                  }
                }

                const leadStartX = isWhiteBreadboard ? 140 : 120;
                const leadTopY = isWhiteBreadboard ? 400 : 405;
                const leadBottomY = isWhiteBreadboard ? 460 : 475;

                return (
                  <g id="power-supply-chassis-leads" opacity="0.85">
                    {/* Positive red lead wire connection */}
                    <path d={`M ${leadStartX} ${leadTopY} Q 150 460 ${redLeadDestX} ${redLeadDestY}`} fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
                    {/* Negative blue lead wire connection */}
                    <path d={`M ${leadStartX} ${leadBottomY} Q 160 514 ${blueLeadDestX} ${blueLeadDestY}`} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                  </g>
                );
              })()
            ) : null
          )}
        </svg>
 
         {/* Dynamic flat-glass Power Supply overlay for standard battery-slotted experiments */}
         {isSimulation && currentExperiment !== 6 && currentExperiment !== 7 && gaps[1] === ComponentType.BATTERY && (
           <PowerSupply
             isOn={state === SimulationState.SIMULATING_ON}
             onToggle={() => {
               if (state === SimulationState.SIMULATING_OFF) {
                 onPlaceComponent(1, ComponentType.BATTERY);
                 window.dispatchEvent(new CustomEvent('set-sim-state', { detail: SimulationState.SIMULATING_ON }));
               } else {
                 window.dispatchEvent(new CustomEvent('set-sim-state', { detail: SimulationState.SIMULATING_OFF }));
               }
             }}
             currentExperiment={currentExperiment}
             voltage={voltage}
             onChangeVoltage={onChangeVoltage}
           />
         )}
      </div>

    </div>
  );
}
