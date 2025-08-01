import { useFrame, useThree } from "@react-three/fiber";
import { useScrollPosition } from "../hooks/useScrollPosition";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig() {
  const { camera } = useThree();
  const scrollY = useScrollPosition();
  const target = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3(0, 1, 0));
  const maxScroll = 900; // Should match value in useScrollPosition

  useFrame(() => {
    const normalizedScroll = scrollY / maxScroll;
    const dampingFactor = 0.1;

    // Smooth transitions between sections
    if (normalizedScroll < 0.33) {
      // Full car view (0-33%)
      const t = normalizedScroll / 0.33;
      target.current.set(0, 2, 8).lerp(new THREE.Vector3(1.5, 1, 3), t);
      lookAt.current.set(0, 1, 0).lerp(new THREE.Vector3(1, 0.5, 0), t);
    } else if (normalizedScroll < 0.66) {
      // Wheel close-up (33-66%)
      const t = (normalizedScroll - 0.33) / 0.33;
      target.current.set(1.5, 1, 3).lerp(new THREE.Vector3(0, 1.5, 2.5), t);
      lookAt.current.set(1, 0.5, 0).lerp(new THREE.Vector3(0, 1.2, -1), t);
    } else {
      // Interior view (66-100%)
      target.current.set(0, 1.5, 2.5);
      lookAt.current.set(0, 1.2, -1);
    }

    camera.position.lerp(target.current, dampingFactor);
    camera.lookAt(lookAt.current);

    // Auto-rotate when at extremes
    if (normalizedScroll < 0.05 || normalizedScroll > 0.95) {
      lookAt.current.x = Math.sin(Date.now() * 0.0005) * 0.5;
    }
  });

  return null;
}
