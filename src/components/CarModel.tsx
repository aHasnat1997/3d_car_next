"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

export default function CarModel() {
  const { scene } = useGLTF("/mclaren_720s.glb");

  useEffect(() => {
    if (!scene) return;

    // Basic material standardization
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.frustumCulled = true;

        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.envMapIntensity = 1.2;
          child.material.needsUpdate = true;
        }
      }
    });

    return () => {
      // Cleanup
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
          child.material?.dispose();
        }
      });
    };
  }, [scene]);

  return <primitive object={scene} scale={200} position={[0, -0.2, 0]} />;
}
