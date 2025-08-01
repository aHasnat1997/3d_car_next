"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Loader } from "@react-three/drei";
import CarModel from "./CarModel";
import { Suspense } from "react";
// import CameraRig from "./CameraRig";

export default function CanvasContainer() {
  return (
    <div className="fixed inset-0">
      <Canvas
        camera={{ position: [10, 5, 8], fov: 35 }}
        gl={{
          alpha: false,
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("white", 1);
        }}
      >
        <color attach="background" args={["white"]} />
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={0.8}
          castShadow={false}
        />

        {/* Environment with fallback */}
        <Suspense fallback={null}>
          <Environment preset="city" frames={1} />
        </Suspense>

        <OrbitControls minDistance={3} maxDistance={20} />

        <Suspense fallback={null}>
          <CarModel />
        </Suspense>

        {/* <CameraRig /> */}
      </Canvas>

      {/* Loading indicator */}
      <Loader
        containerStyles={{ background: "white" }}
        innerStyles={{ backgroundColor: "black" }}
        barStyles={{ backgroundColor: "black" }}
      />
    </div>
  );
}
