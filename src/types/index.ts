
// ==========================================
// EQUIPMENT TYPES
// ==========================================

export type EquipmentStatus =
  | "normal"
  | "warning"
  | "critical"
  | "offline";

export type EquipmentType =
  | "mdp"
  | "sdp"
  | "power-meter"
  | "generator"
  | "chiller"
  | "water-pump"
  | "water-tank"
  | "cooling-tower"
  | "hvac";

export interface Equipment {
  id: string;
  name: string;
  type: EquipmentType;
  location: string;
  status: EquipmentStatus;
  telemetry: Telemetry;
}


export interface Telemetry {
  voltage?: number;
  current?: number;
  power?: number;
  energy?: number;
  frequency?: number;
  powerFactor?: number;

  temperature?: number;
  pressure?: number;
  flow?: number;

  waterLevel?: number;
  volume?: number;
}


// ==========================================
// ENERGY TYPES
// ==========================================

export interface EnergySummary {
  totalConsumption: number;
  powerDemand: number;
  dailyConsumption: number;
  monthlyConsumption: number;
}

export interface ElectricalMetrics {
  voltage: number;
  current: number;
  powerFactor: number;
  frequency: number;
}

// ==========================================
// ALARM TYPES
// ==========================================

export type AlarmSeverity =
  | "critical"
  | "major"
  | "minor"
  | "warning";

export interface Alarm {
  id: string;
  equipmentId: string;
  equipmentName: string;
  message: string;
  severity: AlarmSeverity;
  timestamp: number;
  acknowledged: boolean;
}
export type AlarmEventStatus = "active" | "cleared";

export interface AlarmHistory extends Alarm {
  eventId: string;
  eventStatus: AlarmEventStatus;
  clearedAt?: number;
}

// ==========================================
// HISTORICAL DATA
// ==========================================

export interface EnergyHistory {
  timestamp: number;
  power: number;
  energy: number;
}

export interface EquipmentHistory {
  timestamp: number;
  equipmentId: string;
  equipmentName: string;
  telemetry: Telemetry;
  status: EquipmentStatus;
}

// ==========================================
// SIMULATION TYPES
// ==========================================

export type FaultType =
  | "high-energy"
  | "chiller-temperature"
  | "pump-failure"
  | "low-water-level"
  | "abnormal-current"
  | "equipment-offline";

export interface SimulationConfig {
  isRunning: boolean;
  speed: number;
}
