
import { Box, Text } from "@react-three/drei";
import { useSCADAStore } from "../../../store/useSCADAStore";
import type { Equipment, EquipmentStatus } from "../../../types";
import EquipmentModel, {
  type EquipmentShapeType,
} from "./EquipmentModel";

type Equipment3DProps = {
  selectedEquipmentId: string | null;
  onSelect: (equipmentId: string) => void;
};

type EquipmentPosition = {
  id: string;
  position: [number, number, number];
  shape: EquipmentShapeType;
};

const statusColors: Record<EquipmentStatus, string> = {
  normal: "#22C55E",
  warning: "#F59E0B",
  critical: "#EF4444",
  offline: "#64748B",
};

// Equipment positions in the hotel model
const equipmentPositions: EquipmentPosition[] = [
  {
    id: "MDP-01",
    position: [-5.1, 1.1, -0.35],
    shape: "panel",
  },
  {
    id: "SDP-01",
    position: [-3.7, 1.1, -0.35],
    shape: "panel",
  },
  {
    id: "PM-01",
    position: [-2.3, 1.1, -0.35],
    shape: "meter",
  },
  {
    id: "GEN-01",
    position: [-4.3, 0.65, -3.2],
    shape: "generator",
  },
  {
    id: "CH-01",
    position: [8.2, 0.7, -2],
    shape: "chiller",
  },
  {
    id: "WP-01",
    position: [3.7, 0.9, -1.25],
    shape: "pump",
  },
  {
    id: "WT-01",
    position: [8.5, 1.3, -5],
    shape: "tank",
  },
  {
    id: "CT-01",
    position: [4, 10.5, -2],
    shape: "cooling-tower",
  },
  {
    id: "HVAC-01",
    position: [4, 4.3, -1.2],
    shape: "hvac",
  },
];

// Individual interactive equipment
function EquipmentObject({
  equipment,
  shape,
  position,
  isSelected,
  onSelect,
}: {
  equipment: Equipment;
  shape: EquipmentShapeType;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: () => void;
}) {
  const color = statusColors[equipment.status];

  const labelHeight =
    shape === "tank" || shape === "cooling-tower"
      ? 1.65
      : shape === "panel"
        ? 1.05
        : shape === "meter"
          ? 0.75
          : 1.15;

  const highlightSize: [number, number, number] =
    shape === "panel"
      ? [1.05, 1.9, 1.05]
      : shape === "meter"
        ? [0.9, 1.2, 0.9]
        : shape === "tank"
          ? [1.9, 2.9, 1.9]
          : shape === "chiller"
            ? [2.5, 1.8, 1.7]
            : shape === "generator"
              ? [2.2, 1.3, 1.4]
              : [2, 2.2, 1.5];

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Equipment 3D Model */}
      <EquipmentModel shape={shape} color={color} />

      {/* Selection Highlight */}
      {isSelected && (
        <Box args={highlightSize}>
          <meshBasicMaterial
            color="#22D3EE"
            wireframe
            transparent
            opacity={0.8}
          />
        </Box>
      )}

      {/* Equipment Label */}
      <Text
        position={[0, labelHeight, 0]}
        fontSize={0.2}
        color={isSelected ? "#67E8F9" : "#FFFFFF"}
        anchorX="center"
        anchorY="bottom"
        outlineWidth={0.025}
        outlineColor="#080D1B"
        renderOrder={10}
      >
        {equipment.id}
      </Text>

      {/* Status Indicator */}
      <mesh
        position={[
          shape === "panel" ? 0.42 : 0.7,
          shape === "panel" ? 0.62 : 0.85,
          0.05,
        ]}
      >
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

export default function Equipment3D({
  selectedEquipmentId,
  onSelect,
}: Equipment3DProps) {
  const equipment = useSCADAStore((state) => state.equipment);

  return (
    <group>
      {equipmentPositions.map((config) => {
        const item = equipment.find(
          (device) => device.id === config.id
        );

        if (!item) return null;

        return (
          <EquipmentObject
            key={item.id}
            equipment={item}
            shape={config.shape}
            position={config.position}
            isSelected={selectedEquipmentId === item.id}
            onSelect={() => onSelect(item.id)}
          />
        );
      })}
    </group>
  );
}
