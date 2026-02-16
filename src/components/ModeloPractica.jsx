import React, { useRef, useEffect, useState } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export default function ModeloPractica() {
  const gltf = useLoader(GLTFLoader, "/assets/model.glb");
  const chairRef = useRef();
  const [targetChairPosition, setTargetChairPosition] = useState(null);

  useEffect(() => {
    if (!gltf) return;
    chairRef.current = gltf.scene.getObjectByName("chair");
  }, [gltf]);

// 🔹 Control de animaciones en cada frame
  useFrame(() => {
    if (chairRef.current && targetChairPosition) {
      chairRef.current.position.lerp(targetChairPosition, 0.1);
      if (chairRef.current.position.distanceTo(targetChairPosition) < 0.01) {
        setTargetChairPosition(null);
      }
    }
  });

  const handleChairClick = () => {
    if (chairRef.current) {
      setTargetChairPosition(new Vector3(
        chairRef.current.position.x + 1.5,
        chairRef.current.position.y,
        chairRef.current.position.z
      ));
    }
  };

  return (
    <primitive 
      object={gltf.scene} 
      scale={1} 
      position={[0, -1, 0]} 
      onPointerDown={(event) => {
        if (event.object.name === "chair") handleChairClick();
      }} 
    />
  );
}
