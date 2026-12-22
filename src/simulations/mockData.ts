
import type {
  Equipment,
  EnergySummary,
  ElectricalMetrics,
  Alarm,
} from "../types";

// ==========================================
// INITIAL EQUIPMENT DATA
// ==========================================

export const initialEquipment: Equipment[] = [
  {
    id: "MDP-01",
    name: "Main Distribution Panel",
    type: "mdp",
    location: "Electrical Room",
    status: "normal",
    telemetry: {
      voltage: 380,
      current: 125,
      power: 82.3,
      energy: 12450,
      frequency: 50,
      powerFactor: 0.95,
    },
  },
  {
    id: "SDP-01",
    name: "Sub Distribution Panel",
    type: "sdp",
    location: "Floor 1",
    status: "normal",
    telemetry: {
      voltage: 380,
      current: 85,
      power: 54.2,
      energy: 8320,
      frequency: 50,
      powerFactor: 0.94,
    },
  },
  {
    id: "PM-01",
    name: "Power Meter",
    type: "power-meter",
    location: "Electrical Room",
    status: "normal",
    telemetry: {
      voltage: 380,
      current: 42,
      power: 27.6,
      energy: 5240,
      frequency: 50,
      powerFactor: 0.96,
    },
  },
  {
    id: "GEN-01",
    name: "Generator Set",
    type: "generator",
    location: "Generator Room",
    status: "normal",
    telemetry: {
      voltage: 380,
      current: 0,
      power: 0,
      frequency: 50,
    },
  },
  {
    id: "CH-01",
    name: "Chiller 01",
    type: "chiller",
    location: "Chiller Room",
    status: "normal",
    telemetry: {
      power: 85.4,
      temperature: 7.2,
      pressure: 4.5,
    },
  },
  {
    id: "WP-01",
    name: "Water Pump 01",
    type: "water-pump",
    location: "Pump Room",
    status: "normal",
    telemetry: {
      power: 12.5,
      flow: 45,
      pressure: 3.2,
      frequency: 50,
    },
  },
  {
    id: "WT-01",
    name: "Water Storage Tank",
    type: "water-tank",
    location: "Water Tank Area",
    status: "normal",
    telemetry: {
      waterLevel: 85,
      volume: 85,
    },
  },
  {
    id: "CT-01",
    name: "Cooling Tower",
    type: "cooling-tower",
    location: "Rooftop",
    status: "normal",
    telemetry: {
      temperature: 32,
      power: 18.5,
    },
  },
  {
    id: "HVAC-01",
    name: "HVAC System",
    type: "hvac",
    location: "Floor 2",
    status: "normal",
    telemetry: {
      temperature: 22,
      power: 35,
    },
  },
];

// ==========================================
// INITIAL ENERGY SUMMARY
// ==========================================

export const initialEnergySummary: EnergySummary = {
  totalConsumption: 12845,
  powerDemand: 284.6,
  dailyConsumption: 1245,
  monthlyConsumption: 28450,
};

// ==========================================
// INITIAL ELECTRICAL METRICS
// ==========================================

export const initialElectricalMetrics: ElectricalMetrics = {
  voltage: 380,
  current: 125,
  powerFactor: 0.95,
  frequency: 50,
};

// ==========================================
// INITIAL ALARMS
// ==========================================

export const initialAlarms: Alarm[] = [];

// ==========================================
// INITIAL HISTORICAL DATA
// ==========================================

export const initialHistory = Array.from(
  { length: 12 },
  (_, index) => ({
    timestamp: Date.now() - (11 - index) * 5 * 60 * 1000,
    power: 250 + Math.random() * 40,
    energy: initialEnergySummary.totalConsumption + index * 2,
  })
);
