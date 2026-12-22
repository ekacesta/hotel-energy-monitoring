
import type {
  Equipment,
  EquipmentStatus,
} from "../types";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function randomChange(value: number, variation: number): number {
  return value + (Math.random() - 0.5) * variation;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

// ==========================================
// EQUIPMENT STATUS EVALUATION
// ==========================================

export function evaluateEquipmentStatus(
  equipment: Equipment
): EquipmentStatus {
  const { type, telemetry } = equipment;

  switch (type) {
    case "mdp":
    case "sdp":
    case "power-meter":
      if (
        (telemetry.current ?? 0) > 180 ||
        Math.abs((telemetry.voltage ?? 380) - 380) > 20
      ) {
        return "critical";
      }

      if (
        (telemetry.current ?? 0) > 150 ||
        Math.abs((telemetry.voltage ?? 380) - 380) > 10
      ) {
        return "warning";
      }

      return "normal";

    case "chiller":
      if ((telemetry.temperature ?? 0) > 11) return "critical";
      if ((telemetry.temperature ?? 0) > 9) return "warning";
      return "normal";

    case "water-pump":
      if ((telemetry.flow ?? 0) < 20) return "critical";

      if (
        (telemetry.flow ?? 0) < 35 ||
        (telemetry.pressure ?? 0) < 2
      ) {
        return "warning";
      }

      return "normal";

    case "water-tank":
      if ((telemetry.waterLevel ?? 0) < 20) return "critical";
      if ((telemetry.waterLevel ?? 0) < 40) return "warning";
      return "normal";

    case "cooling-tower":
      if ((telemetry.temperature ?? 0) > 43) return "critical";
      if ((telemetry.temperature ?? 0) > 38) return "warning";
      return "normal";

    case "hvac":
      if ((telemetry.temperature ?? 0) > 30) return "critical";
      if ((telemetry.temperature ?? 0) > 26) return "warning";
      return "normal";

    case "generator": {
      // Zero output means generator is in standby.
      if (
        (telemetry.voltage ?? 0) === 0 &&
        (telemetry.frequency ?? 0) === 0
      ) {
        return "normal";
      }

      if (
        Math.abs((telemetry.voltage ?? 380) - 380) > 20 ||
        Math.abs((telemetry.frequency ?? 50) - 50) > 1
      ) {
        return "critical";
      }

      if (
        Math.abs((telemetry.voltage ?? 380) - 380) > 10 ||
        Math.abs((telemetry.frequency ?? 50) - 50) > 0.5
      ) {
        return "warning";
      }

      return "normal";
    }

    default:
      return "normal";
  }
}

// ==========================================
// TELEMETRY SIMULATION
// ==========================================

export function updateEquipmentTelemetry(
  equipment: Equipment[],
  generatorRunning = false
): Equipment[] {
  return equipment.map((item) => {
    if (item.status === "offline") {
      return item;
    }

    const telemetry = { ...item.telemetry };

    switch (item.type) {
      case "mdp":
      case "sdp":
      case "power-meter":
        telemetry.voltage = Number(
          clamp(randomChange(telemetry.voltage ?? 380, 3), 340, 420).toFixed(1)
        );

        telemetry.current = Number(
          clamp(randomChange(telemetry.current ?? 50, 5), 0, 250).toFixed(1)
        );

        telemetry.power = Number(
          clamp(randomChange(telemetry.power ?? 30, 4), 0, 200).toFixed(1)
        );

        telemetry.frequency = Number(
          clamp(randomChange(telemetry.frequency ?? 50, 0.1), 49, 51).toFixed(2)
        );

        telemetry.powerFactor = Number(
          clamp(randomChange(telemetry.powerFactor ?? 0.95, 0.02), 0.9, 0.98).toFixed(2)
        );
        break;

      case "chiller":
        telemetry.temperature = Number(
          clamp(randomChange(telemetry.temperature ?? 7, 0.4), 5, 15).toFixed(1)
        );

        telemetry.pressure = Number(
          clamp(randomChange(telemetry.pressure ?? 4.5, 0.2), 1, 8).toFixed(2)
        );

        telemetry.power = Number(
          clamp(randomChange(telemetry.power ?? 85, 2), 0, 150).toFixed(1)
        );
        break;

      case "water-pump":
        telemetry.flow = Number(
          clamp(randomChange(telemetry.flow ?? 45, 3), 0, 100).toFixed(1)
        );

        telemetry.pressure = Number(
          clamp(randomChange(telemetry.pressure ?? 3.2, 0.15), 0, 8).toFixed(2)
        );

        telemetry.frequency = Number(
          clamp(randomChange(telemetry.frequency ?? 50, 0.2), 0, 60).toFixed(2)
        );

        telemetry.power = Number(
          clamp(randomChange(telemetry.power ?? 12.5, 1), 0, 30).toFixed(1)
        );
        break;

      case "water-tank": {
        const waterLevel = Number(
          clamp(randomChange(telemetry.waterLevel ?? 85, 0.8), 0, 100).toFixed(1)
        );

        const tankCapacity = 100;

        telemetry.waterLevel = waterLevel;
        telemetry.volume = Number(
          ((waterLevel / 100) * tankCapacity).toFixed(1)
        );
        break;
      }

      case "cooling-tower":
        telemetry.temperature = Number(
          clamp(randomChange(telemetry.temperature ?? 32, 0.5), 20, 50).toFixed(1)
        );

        telemetry.power = Number(
          clamp(randomChange(telemetry.power ?? 18.5, 1), 0, 40).toFixed(1)
        );
        break;

      case "hvac":
        telemetry.temperature = Number(
          clamp(randomChange(telemetry.temperature ?? 22, 0.3), 15, 35).toFixed(1)
        );

        telemetry.power = Number(
          clamp(randomChange(telemetry.power ?? 35, 1.5), 0, 80).toFixed(1)
        );
        break;

      case "generator":
        if (generatorRunning) {
          telemetry.voltage = Number(
            clamp(randomChange(380, 1), 370, 390).toFixed(1)
          );

          telemetry.frequency = Number(
            clamp(randomChange(50, 0.08), 49.5, 50.5).toFixed(2)
          );

          telemetry.power = Number(
            clamp(randomChange(75, 5), 50, 100).toFixed(1)
          );
        } else {
          telemetry.voltage = 0;
          telemetry.frequency = 0;
          telemetry.power = 0;
        }
        break;
    }

    const updatedEquipment: Equipment = {
      ...item,
      telemetry,
    };

    return {
      ...updatedEquipment,
      status: evaluateEquipmentStatus(updatedEquipment),
    };
  });
}
