
import { useEffect } from "react";
import { useSCADAStore } from "../store/useSCADAStore";

export default function SimulationRunner() {
  const isRunning = useSCADAStore(
    (state) => state.simulation.isRunning
  );

  const speed = useSCADAStore(
    (state) => state.simulation.speed
  );

  const tick = useSCADAStore(
    (state) => state.tick
  );

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      tick();
    }, 3000 / speed);

    return () => clearInterval(interval);
  }, [isRunning, speed, tick]);

  return null;
}
