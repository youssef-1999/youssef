import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { TextureLoader } from "three";
import { useEffect } from "react";
import { Suspense } from "react";

function Model() {
  // Load the OBJ and the PNG texture
  const obj = useLoader(OBJLoader, "/models/my-model.obj");
  const texture = useLoader(TextureLoader, "/models/my-model.png");

  // Apply the texture to every mesh in the OBJ
  useEffect(() => {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.material.map = texture;         // apply texture
        child.material.needsUpdate = true;    // important!
      }
    });
  }, [obj, texture]);

  return <primitive object={obj} scale={1} />;
}

export default function Models() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
      <Canvas camera={{ position: [3, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        <Suspense fallback={null}>
          <Model />
        </Suspense>

        <OrbitControls />
      </Canvas>
    </div>
  );
}