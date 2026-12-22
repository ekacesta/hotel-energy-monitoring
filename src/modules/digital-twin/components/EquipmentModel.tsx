
import { Box, Cylinder } from "@react-three/drei";

export type EquipmentShapeType =
  | "panel"
  | "pump"
  | "tank"
  | "chiller"
  | "cooling-tower"
  | "hvac"
  | "generator"
  | "meter";

type EquipmentModelProps = {
  shape: EquipmentShapeType;
  color: string;
};

export default function EquipmentModel({
  shape,
  color,
}: EquipmentModelProps) {
  switch (shape) {
    case "panel":
      return (
        <group>
          {/* Main electrical panel */}
          <Box args={[0.65, 1.5, 0.65]}>
            <meshStandardMaterial
              color={color}
              metalness={0.25}
              roughness={0.5}
            />
          </Box>

          {/* Display */}
          <Box
            args={[0.4, 0.08, 0.04]}
            position={[0, 0.35, 0.34]}
          >
            <meshStandardMaterial color="#CBD5E1" />
          </Box>

          {/* Indicator */}
          <Box
            args={[0.12, 0.12, 0.04]}
            position={[0, -0.15, 0.34]}
          >
            <meshStandardMaterial color="#22D3EE" />
          </Box>
        </group>
      );

    case "meter":
      return (
        <group>
          <Box args={[0.5, 0.7, 0.4]}>
            <meshStandardMaterial color={color} />
          </Box>

          <Box
            args={[0.32, 0.22, 0.03]}
            position={[0, 0.1, 0.22]}
          >
            <meshStandardMaterial
              color="#0F172A"
              emissive="#22D3EE"
              emissiveIntensity={0.4}
            />
          </Box>
        </group>
      );

    case "pump":
      return (
        <group>
          <Box
            args={[1.2, 0.18, 0.8]}
            position={[0, -0.45, 0]}
          >
            <meshStandardMaterial color="#475569" />
          </Box>

          <Cylinder
            args={[0.38, 0.38, 0.8, 24]}
            position={[0, 0.05, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <meshStandardMaterial
              color={color}
              metalness={0.4}
              roughness={0.4}
            />
          </Cylinder>

          <Cylinder
            args={[0.2, 0.2, 0.5, 20]}
            position={[0.55, 0.05, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <meshStandardMaterial color="#94A3B8" />
          </Cylinder>
        </group>
      );

    case "tank":
      return (
        <group>
          <Cylinder args={[0.75, 0.75, 2.3, 32]}>
            <meshStandardMaterial
              color={color}
              metalness={0.3}
              roughness={0.45}
            />
          </Cylinder>

          <Cylinder
            args={[0.78, 0.78, 0.12, 32]}
            position={[0, 1.15, 0]}
          >
            <meshStandardMaterial color="#94A3B8" />
          </Cylinder>

          <Cylinder
            args={[0.15, 0.15, 0.3, 16]}
            position={[0, 1.35, 0]}
          >
            <meshStandardMaterial color="#64748B" />
          </Cylinder>
        </group>
      );

    case "chiller":
      return (
        <group>
          <Box args={[2, 1.3, 1.2]}>
            <meshStandardMaterial color={color} />
          </Box>

          {[-0.5, 0.5].map((x) => (
            <group key={x} position={[x, 0.72, 0]}>
              <Cylinder args={[0.32, 0.32, 0.12, 24]}>
                <meshStandardMaterial color="#CBD5E1" />
              </Cylinder>
            </group>
          ))}

          <Box
            args={[1.5, 0.25, 0.05]}
            position={[0, -0.2, 0.62]}
          >
            <meshStandardMaterial color="#0F172A" />
          </Box>
        </group>
      );

    case "cooling-tower":
      return (
        <group>
          <Cylinder args={[0.85, 0.55, 1.6, 24]}>
            <meshStandardMaterial color={color} />
          </Cylinder>

          <Cylinder
            args={[0.45, 0.45, 0.12, 24]}
            position={[0, 0.85, 0]}
          >
            <meshStandardMaterial color="#CBD5E1" />
          </Cylinder>
        </group>
      );

    case "hvac":
      return (
        <group>
          <Box args={[1.5, 0.8, 0.7]}>
            <meshStandardMaterial color={color} />
          </Box>

          {[-0.35, 0, 0.35].map((x) => (
            <Box
              key={x}
              args={[0.08, 0.5, 0.04]}
              position={[x, 0, 0.37]}
            >
              <meshStandardMaterial color="#CBD5E1" />
            </Box>
          ))}
        </group>
      );

    case "generator":
      return (
        <group>
          <Box args={[1.8, 0.9, 1]}>
            <meshStandardMaterial color={color} />
          </Box>

          <Box
            args={[1.5, 0.15, 0.05]}
            position={[0, 0, 0.52]}
          >
            <meshStandardMaterial color="#0F172A" />
          </Box>

          <Cylinder
            args={[0.18, 0.18, 0.3, 16]}
            position={[0.65, 0.55, 0]}
          >
            <meshStandardMaterial color="#64748B" />
          </Cylinder>
        </group>
      );

    default:
      return null;
  }
}
