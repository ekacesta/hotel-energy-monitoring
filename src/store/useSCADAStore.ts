
import { create } from "zustand";

import type {
  Equipment,
  EnergySummary,
  ElectricalMetrics,
  Alarm,
  AlarmHistory,
  AlarmSeverity,
  EnergyHistory,
  EquipmentHistory,
  SimulationConfig,
  FaultType,
} from "../types";

import {
  initialEquipment,
  initialEnergySummary,
  initialElectricalMetrics,
  initialAlarms,
  initialHistory,
} from "../simulations/mockData";

import { updateEquipmentTelemetry } from "../simulations/simulation";
import { applyFaultInjection } from "../simulations/faultInjection";

// ==========================================
// HELPER: INITIALIZE EQUIPMENT
// ==========================================

function initializeEquipment(): Equipment[] {
  return initialEquipment.map((item) => {
    if (item.type !== "generator") {
      return {
        ...item,
        telemetry: { ...item.telemetry },
      };
    }

    return {
      ...item,
      telemetry: {
        ...item.telemetry,
        voltage: 0,
        frequency: 0,
        power: 0,
      },
      status: "normal",
    };
  });
}

// ==========================================
// STORE INTERFACE
// ==========================================

interface SCADAState {
  // Application data
  equipment: Equipment[];
  simulationEquipment: Equipment[];
  energySummary: EnergySummary;
  electricalMetrics: ElectricalMetrics;
  alarms: Alarm[];
  alarmHistory: AlarmHistory[];
  history: EnergyHistory[];
  equipmentHistory: EquipmentHistory[];

  // Generator control
  generatorRunning: boolean;
  setGeneratorRunning: (running: boolean) => void;

  // Simulation configuration
  simulation: SimulationConfig;

  // Fault injection
  activeFaults: FaultType[];
  offlineEquipmentId: string | null;
  toggleFault: (fault: FaultType) => void;
  setOfflineEquipmentId: (equipmentId: string | null) => void;

  // Simulation actions
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  setSimulationSpeed: (speed: number) => void;
  tick: () => void;
}

// ==========================================
// HELPER: GENERATE ACTIVE ALARMS
// ==========================================

function generateAlarms(
  equipment: Equipment[],
  previousAlarms: Alarm[]
): Alarm[] {
  return equipment
    .filter((item) => item.status !== "normal")
    .map((item) => {
      const alarmId = `${item.id}-${item.status}`;

      const existingAlarm = previousAlarms.find(
        (alarm) => alarm.id === alarmId
      );

      const severity: AlarmSeverity =
        item.status === "critical"
          ? "critical"
          : item.status === "offline"
            ? "major"
            : "warning";

      return {
        id: alarmId,
        equipmentId: item.id,
        equipmentName: item.name,
        message: `${item.name} is ${item.status}`,
        severity,
        timestamp: existingAlarm?.timestamp ?? Date.now(),
        acknowledged: existingAlarm?.acknowledged ?? false,
      };
    });
}

// ==========================================
// HELPER: UPDATE ALARM HISTORY
// ==========================================

function updateAlarmHistory(
  previousHistory: AlarmHistory[],
  previousAlarms: Alarm[],
  currentAlarms: Alarm[]
): AlarmHistory[] {
  const now = Date.now();

  // 1. Mark previously active alarms as cleared.
  const updatedHistory = previousHistory.map((event) => {
    if (event.eventStatus !== "active") {
      return event;
    }

    const stillActive = currentAlarms.some(
      (alarm) => alarm.id === event.id
    );

    if (stillActive) {
      return event;
    }

    return {
      ...event,
      eventStatus: "cleared" as const,
      clearedAt: now,
    };
  });

  // 2. Record newly activated alarms.
  const newEvents: AlarmHistory[] = currentAlarms
    .filter(
      (alarm) =>
        !previousAlarms.some(
          (previousAlarm) => previousAlarm.id === alarm.id
        )
    )
    .map((alarm) => ({
      ...alarm,
      eventId: `${alarm.id}-${alarm.timestamp}`,
      eventStatus: "active" as const,
    }));

  // Keep the latest 500 alarm events.
  return [...updatedHistory, ...newEvents].slice(-500);
}

// ==========================================
// HELPER: APPLY CURRENT FAULTS
// ==========================================

function getEquipmentWithFaults(
  equipment: Equipment[],
  activeFaults: FaultType[],
  offlineEquipmentId: string | null
): Equipment[] {
  return applyFaultInjection(
    equipment,
    activeFaults,
    offlineEquipmentId
  );
}

// ==========================================
// INITIAL STATE
// ==========================================

const initialEquipmentState = initializeEquipment();

export const useSCADAStore = create<SCADAState>((set) => ({
  equipment: initialEquipmentState,
  simulationEquipment: initialEquipmentState,

  energySummary: { ...initialEnergySummary },
  electricalMetrics: { ...initialElectricalMetrics },
  alarms: [...initialAlarms],
  alarmHistory: [],
  history: [...initialHistory],
  equipmentHistory: [],

  generatorRunning: false,

  simulation: {
    isRunning: false,
    speed: 1,
  },

  activeFaults: [],
  offlineEquipmentId: null,

  // ========================================
  // GENERATOR CONTROL
  // ========================================

  setGeneratorRunning: (running) => {
    set((state) => {
      // Do not start a generator that is being injected as offline.
      if (
        running &&
        state.activeFaults.includes("equipment-offline") &&
        state.offlineEquipmentId === "GEN-01"
      ) {
        return state;
      }

      const updatedSimulationEquipment =
        state.simulationEquipment.map((item) => {
          if (item.type !== "generator") {
            return item;
          }

          return {
            ...item,
            telemetry: {
              ...item.telemetry,
              voltage: running ? 380 : 0,
              frequency: running ? 50 : 0,
              power: running ? 75 : 0,
            },
            status: "normal" as const,
          };
        });

      const updatedEquipment = getEquipmentWithFaults(
        updatedSimulationEquipment,
        state.activeFaults,
        state.offlineEquipmentId
      );

      const updatedAlarms = generateAlarms(
        updatedEquipment,
        state.alarms
      );

      return {
        generatorRunning: running,
        simulationEquipment: updatedSimulationEquipment,
        equipment: updatedEquipment,
        alarms: updatedAlarms,
        alarmHistory: updateAlarmHistory(
          state.alarmHistory,
          state.alarms,
          updatedAlarms
        ),
      };
    });
  },

  // ========================================
  // FAULT INJECTION CONTROL
  // ========================================

  toggleFault: (fault) => {
    set((state) => {
      const isActive = state.activeFaults.includes(fault);

      const updatedFaults = isActive
        ? state.activeFaults.filter((item) => item !== fault)
        : [...state.activeFaults, fault];

      const updatedEquipment = getEquipmentWithFaults(
        state.simulationEquipment,
        updatedFaults,
        state.offlineEquipmentId
      );

      const updatedAlarms = generateAlarms(
        updatedEquipment,
        state.alarms
      );

      return {
        activeFaults: updatedFaults,
        equipment: updatedEquipment,
        alarms: updatedAlarms,
        alarmHistory: updateAlarmHistory(
          state.alarmHistory,
          state.alarms,
          updatedAlarms
        ),
      };
    });
  },

  setOfflineEquipmentId: (equipmentId) => {
    set((state) => {
      const updatedEquipment = getEquipmentWithFaults(
        state.simulationEquipment,
        state.activeFaults,
        equipmentId
      );

      const updatedAlarms = generateAlarms(
        updatedEquipment,
        state.alarms
      );

      return {
        offlineEquipmentId: equipmentId,
        equipment: updatedEquipment,
        alarms: updatedAlarms,
        alarmHistory: updateAlarmHistory(
          state.alarmHistory,
          state.alarms,
          updatedAlarms
        ),
      };
    });
  },

  // ========================================
  // START SIMULATION
  // ========================================

  startSimulation: () => {
    set((state) => ({
      simulation: {
        ...state.simulation,
        isRunning: true,
      },
    }));
  },

  // ========================================
  // PAUSE SIMULATION
  // ========================================

  pauseSimulation: () => {
    set((state) => ({
      simulation: {
        ...state.simulation,
        isRunning: false,
      },
    }));
  },

  // ========================================
  // SET SIMULATION SPEED
  // ========================================

  setSimulationSpeed: (speed) => {
    set((state) => ({
      simulation: {
        ...state.simulation,
        speed: Math.max(0.5, Math.min(speed, 5)),
      },
    }));
  },

  // ========================================
  // RESET SIMULATION
  // ========================================

  resetSimulation: () => {
    const resetEquipment = initializeEquipment();

    set({
      equipment: resetEquipment,
      simulationEquipment: resetEquipment,

      energySummary: { ...initialEnergySummary },
      electricalMetrics: { ...initialElectricalMetrics },

      alarms: [...initialAlarms],
      alarmHistory: [],

      history: [...initialHistory],
      equipmentHistory: [],

      generatorRunning: false,

      activeFaults: [],
      offlineEquipmentId: null,

      simulation: {
        isRunning: false,
        speed: 1,
      },
    });
  },

  // ========================================
  // UPDATE SIMULATION DATA
  // ========================================

  tick: () => {
    set((state) => {
      if (!state.simulation.isRunning) {
        return state;
      }

      // 1. Update normal telemetry from baseline data.
      const simulatedEquipment = updateEquipmentTelemetry(
        state.simulationEquipment,
        state.generatorRunning
      );

      // 2. Apply active faults.
      const faultedEquipment = getEquipmentWithFaults(
        simulatedEquipment,
        state.activeFaults,
        state.offlineEquipmentId
      );

      // 3. Calculate elapsed simulation time.
      const elapsedHours =
        (3 * state.simulation.speed) / 3600;

      // 4. Accumulate energy for electrical equipment.
      const equipmentWithUpdatedEnergy = faultedEquipment.map(
        (item) => {
          if (
            !["mdp", "sdp", "power-meter"].includes(item.type) ||
            item.status === "offline"
          ) {
            return item;
          }

          const energyIncrement =
            (item.telemetry.power ?? 0) * elapsedHours;

          return {
            ...item,
            telemetry: {
              ...item.telemetry,
              energy: Number(
                (
                  (item.telemetry.energy ?? 0) + energyIncrement
                ).toFixed(4)
              ),
            },
          };
        }
      );

      // 5. Keep baseline energy synchronized.
      const updatedSimulationEquipment = simulatedEquipment.map(
        (item) => {
          const updatedItem = equipmentWithUpdatedEnergy.find(
            (equipmentItem) => equipmentItem.id === item.id
          );

          return {
            ...item,
            telemetry: {
              ...item.telemetry,
              energy:
                updatedItem?.telemetry.energy ??
                item.telemetry.energy,
            },
          };
        }
      );

      // 6. Calculate total hotel power demand.
      const operationalLoads = equipmentWithUpdatedEnergy
        .filter((item) =>
          [
            "chiller",
            "water-pump",
            "cooling-tower",
            "hvac",
          ].includes(item.type)
        )
        .reduce(
          (total, item) =>
            total + (item.telemetry.power ?? 0),
          0
        );

      // Assumed hotel base load: 130 kW.
      // High energy fault increases overall demand by 50%.
      const normalPowerDemand = 130 + operationalLoads;

      const powerDemand = Number(
        (
          normalPowerDemand *
          (state.activeFaults.includes("high-energy") ? 1.5 : 1)
        ).toFixed(2)
      );

      // 7. Integrate total energy consumption.
      const energyIncrement =
        powerDemand * elapsedHours;

      const updatedEnergySummary: EnergySummary = {
        totalConsumption: Number(
          (
            state.energySummary.totalConsumption +
            energyIncrement
          ).toFixed(3)
        ),

        powerDemand,

        dailyConsumption: Number(
          (
            state.energySummary.dailyConsumption +
            energyIncrement
          ).toFixed(3)
        ),

        monthlyConsumption: Number(
          (
            state.energySummary.monthlyConsumption +
            energyIncrement
          ).toFixed(3)
        ),
      };

      // 8. Read electrical parameters from MDP.
      const mdp = equipmentWithUpdatedEnergy.find(
        (item) => item.id === "MDP-01"
      );

      const updatedElectricalMetrics: ElectricalMetrics = {
        voltage: mdp?.telemetry.voltage ?? 380,
        current: mdp?.telemetry.current ?? 0,
        powerFactor: mdp?.telemetry.powerFactor ?? 0.95,
        frequency: mdp?.telemetry.frequency ?? 50,
      };

      // 9. Generate active alarms.
      const updatedAlarms = generateAlarms(
        equipmentWithUpdatedEnergy,
        state.alarms
      );

      // 10. Update alarm history.
      const updatedAlarmHistory = updateAlarmHistory(
        state.alarmHistory,
        state.alarms,
        updatedAlarms
      );

      // 11. Append energy historical data.
      const timestamp = Date.now();

      const newHistoryPoint: EnergyHistory = {
        timestamp,
        power: powerDemand,
        energy: updatedEnergySummary.totalConsumption,
      };

      const updatedHistory = [
        ...state.history,
        newHistoryPoint,
      ].slice(-100);

      // 12. Append equipment historical data.
      const newEquipmentHistory: EquipmentHistory[] =
        equipmentWithUpdatedEnergy.map((item) => ({
          timestamp,
          equipmentId: item.id,
          equipmentName: item.name,
          telemetry: { ...item.telemetry },
          status: item.status,
        }));

      const updatedEquipmentHistory = [
        ...state.equipmentHistory,
        ...newEquipmentHistory,
      ].slice(-1000);

      // 13. Return updated centralized state.
      return {
        equipment: equipmentWithUpdatedEnergy,
        simulationEquipment: updatedSimulationEquipment,
        energySummary: updatedEnergySummary,
        electricalMetrics: updatedElectricalMetrics,
        alarms: updatedAlarms,
        alarmHistory: updatedAlarmHistory,
        history: updatedHistory,
        equipmentHistory: updatedEquipmentHistory,
      };
    });
  },
}));
