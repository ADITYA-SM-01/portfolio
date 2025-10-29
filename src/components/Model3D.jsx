import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function MotorModel() {
  const { scene } = useGLTF("/models/motor.glb");
  
  return (
    <primitive 
      object={scene} 
      scale={2.5} 
      position={[-0.4, -0.3, 0]}
      rotation={[0.2, Math.PI * 0.25, 0]}
    />
  );
}

const Model3D = () => {
  return (
    <div className="absolute right-[calc(1.25rem+20px)] top-1/2 z-[60] h-[250px] w-[250px] -translate-y-1/2 md:right-[calc(2.5rem+20px)] md:h-[300px] md:w-[300px] lg:right-[calc(5rem)] lg:h-[350px] lg:w-[350px]">
      <Canvas
        camera={{ position: [0, 1, 10], fov: 55 }}
        style={{ background: "transparent" }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          <MotorModel />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={2}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.8}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Model3D;
