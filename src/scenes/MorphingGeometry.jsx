import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function AmbientHeroOrb({ scrollProgress = 0, isMobile = false }) {
  const groupRef = useRef();
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef = useRef();
  const fadeRef = useRef(0);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    fadeRef.current = THREE.MathUtils.lerp(fadeRef.current, 1, 0.04);

    // Stay prominent on Hero, soften as user scrolls into content sections
    const heroWeight = 1 - THREE.MathUtils.smoothstep(scrollProgress, 0.06, 0.3);
    const visibility = fadeRef.current * (0.28 + 0.72 * heroWeight);

    if (groupRef.current) {
      const targetX = isMobile ? 0 : 2.35 + pointer.x * 0.22;
      const targetY = isMobile ? 0.3 : 0.08 + pointer.y * 0.18 - scrollProgress * 2.4;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.06);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.06);

      const scaleBase = isMobile ? 0.72 : 1.05;
      const pulse = 1 + Math.sin(t * 1.1) * 0.03;
      groupRef.current.scale.setScalar(scaleBase * pulse);
    }

    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.14;
      outerRef.current.rotation.y = t * 0.2;
      outerRef.current.material.opacity = 0.22 * visibility;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.2;
      innerRef.current.rotation.y = -t * 0.15;
      innerRef.current.material.opacity = 0.16 * visibility;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.3) * 0.12;
      ringRef.current.material.opacity = 0.28 * visibility;
    }
  });

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 2.35, isMobile ? 0.3 : 0.08, 0]}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.35, 0.012, 8, 96]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function MorphingGeometry({
  isEntered,
  enterProgress = 0,
  scrollProgress = 0,
  isMobile = false
}) {
  const meshRef = useRef();
  const innerRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (meshRef.current && innerRef.current) {
      meshRef.current.rotation.x = t * 0.18;
      meshRef.current.rotation.y = t * 0.26;
      innerRef.current.rotation.x = -t * 0.22;
      innerRef.current.rotation.y = -t * 0.14;

      if (isEntered) {
        // Expand outward and dissolve to 0 during lab entry
        const scaleVal = (isMobile ? 0.8 : 1.2) + enterProgress * 5.0;
        meshRef.current.scale.setScalar(scaleVal);
        innerRef.current.scale.setScalar(scaleVal * 0.65);

        const targetOpacity = Math.max(0, 0.4 - enterProgress * 0.5);
        meshRef.current.material.opacity = targetOpacity;
        innerRef.current.material.opacity = targetOpacity * 0.7;
      } else {
        const pulse = 1 + Math.sin(t * 1.5) * 0.04;
        const baseScale = (isMobile ? 0.85 : 1.25) * pulse;
        meshRef.current.scale.setScalar(baseScale);
        innerRef.current.scale.setScalar(baseScale * 0.65);

        meshRef.current.material.opacity = 0.35;
        innerRef.current.material.opacity = 0.25;
      }
    }
  });

  // After the opening entry sequence completes, show a subtle right-side ambient orb
  if (isEntered && enterProgress >= 0.98) {
    return <AmbientHeroOrb scrollProgress={scrollProgress} isMobile={isMobile} />;
  }

  return (
    <group position={[0, 0, 0]}>
      {/* Outer mathematical wireframe structure */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.0, 2]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner coordinate grid */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
