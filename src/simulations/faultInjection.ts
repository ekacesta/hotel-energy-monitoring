
import type { Equipment, FaultType } from "../types";
import { evaluateEquipmentStatus } from "./simulation";

// ==========================================
// FAULT INJECTION
// ==========================================

export function applyFaultInjection(
  equipment: Equipment[],
  activeFaults: FaultType[],
  offlineEquipmentId: string | null = null
): Equipment[] {
  return equipment.map((item) => {
    const telemetry = { ...item.telemetry };

    // Always calculate the baseline status from telemetry.
    // Do not inherit an old abnormal status.
    let status = evaluateEquipmentStatus({
      ...item,
      telemetry,
    });

    // 1. HIGH ENERGY CONSUMPTION
    if (
      activeFaults.includes("high-energy") &&
      item.id === "MDP-01"
    ) {
      telemetry.power = Number(
        ((telemetry.power ?? 0) * 1.8).toFixed(1)
      );

      status = "warning";
    }

    // 2. CHILLER HIGH TEMPERATURE
    if (
      activeFaults.includes("chiller-temperature") &&
      item.type === "chiller"
    ) {
      telemetry.temperature = 13.5;
      status = "critical";
    }

    // 3. WATER PUMP FAILURE
    if (
      activeFaults.includes("pump-failure") &&
      item.type === "water-pump"
    ) {
      telemetry.flow = 0;
      telemetry.pressure = 0;
      telemetry.power = 0;
      status = "critical";
    }

    // 4. LOW WATER TANK LEVEL
    if (
      activeFaults.includes("low-water-level") &&
      item.type === "water-tank"
    ) {
      telemetry.waterLevel = 15;
      telemetry.volume = 15;
      status = "critical";
    }

    // 5. ABNORMAL ELECTRICAL CURRENT
    if (
      activeFaults.includes("abnormal-current") &&
      item.id === "MDP-01"
    ) {
      telemetry.current = 210;
      status = "critical";
    }

    // 6. EQUIPMENT OFFLINE
    if (
      activeFaults.includes("equipment-offline") &&
      item.id === offlineEquipmentId
    ) {
      telemetry.voltage = 0;
      telemetry.current = 0;
      telemetry.power = 0;
      telemetry.frequency = 0;
      status = "offline";
    }

    return {
      ...item,
      telemetry,
      status,
    };
  });
}
