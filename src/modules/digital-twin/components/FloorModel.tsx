
import { Box } from "@react-three/drei";

type PartProps = {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  transparent?: boolean;
  opacity?: number;
};

type FloorSlabProps = {
  y: number;
};

export function Part({
  position,
  size,
  color = "#D6C6AE",
  transparent = false,
  opacity = 1,
}: PartProps) {
  return (
    <Box
      args={size}
      position={position}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.75}
        transparent={transparent}
        opacity={opacity}
      />
    </Box>
  );
}

export function Glass({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number, number];
}) {
  return (
    <Part
      position={position}
      size={size}
      color="#78CFE0"
      transparent
      opacity={0.3}
    />
  );
}

export function FloorSlab({ y }: FloorSlabProps) {
  return (
    <group>
      <Part
        position={[0, y, 0]}
        size={[12, 0.2, 9]}
        color="#C9B69A"
      />

      <Part
        position={[0, y - 0.12, 4.52]}
        size={[12, 0.12, 0.12]}
        color="#8D7253"
      />
    </group>
  );
}
