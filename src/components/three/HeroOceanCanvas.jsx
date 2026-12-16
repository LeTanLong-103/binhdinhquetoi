import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function AnimatedOcean({ segments = 96 }) {
  const meshRef = useRef();

  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(34, 22, segments, Math.floor(segments * 0.65));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const base = new Float32Array(pos.array.length);
    base.set(pos.array);

    const colors = new Float32Array(pos.count * 3);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, basePositions: base };
  }, [segments]);

  const deepColor = useMemo(() => new THREE.Color('#02192b'), []);
  const jadeColor = useMemo(() => new THREE.Color('#0d9488'), []);
  const crestColor = useMemo(() => new THREE.Color('#fde047'), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    const posAttr = mesh.geometry.attributes.position;
    const colorAttr = mesh.geometry.attributes.color;
    const arr = posAttr.array;

    for (let i = 0; i < posAttr.count; i++) {
      const idx = i * 3;
      const x = basePositions[idx];
      const z = basePositions[idx + 2];

      const wave1 = Math.sin(x * 0.55 + t * 1.15) * 0.22;
      const wave2 = Math.cos(z * 0.72 + t * 0.9) * 0.16;
      const wave3 = Math.sin((x + z) * 0.42 - t * 1.45) * 0.11;
      const y = wave1 + wave2 + wave3;
      arr[idx + 1] = y;

      const normalized = THREE.MathUtils.clamp((y + 0.48) / 0.96, 0, 1);
      if (normalized < 0.72) {
        tempColor.lerpColors(deepColor, jadeColor, normalized / 0.72);
      } else {
        tempColor.lerpColors(jadeColor, crestColor, (normalized - 0.72) / 0.28);
      }
      colorAttr.array[idx] = tempColor.r;
      colorAttr.array[idx + 1] = tempColor.g;
      colorAttr.array[idx + 2] = tempColor.b;
    }

    posAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -1.65, -2]}>
      <meshStandardMaterial
        vertexColors
        roughness={0.22}
        metalness={0.55}
        transparent
        opacity={0.78}
      />
    </mesh>
  );
}

function LightDustParticles({ count = 160 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.2) * 7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = Math.sin(t * 0.08) * 0.12;
    pointsRef.current.position.y = Math.sin(t * 0.45) * 0.18;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#fde047"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SunHalo() {
  const haloRef = useRef();
  useFrame(({ clock }) => {
    if (!haloRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.06;
    haloRef.current.scale.set(s, s, 1);
  });

  return (
    <group position={[3.8, 2.5, -8.5]}>
      <mesh>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshBasicMaterial color="#fef08a" transparent opacity={0.92} />
      </mesh>
      <mesh ref={haloRef}>
        <ringGeometry args={[0.85, 2.2, 48]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function MouseCameraRig({ pointer }) {
  const { camera } = useThree();
  useFrame(() => {
    const targetX = (pointer.current?.x || 0) * 0.75;
    const targetY = 1.15 + (pointer.current?.y || 0) * 0.35;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.lookAt(0, -0.35, -3);
  });
  return null;
}

export default function HeroOceanCanvas({ pointer, tier = 'high' }) {
  const segments = tier === 'high' ? 88 : 56;
  const particleCount = tier === 'high' ? 180 : 90;

  return (
    <Canvas
      dpr={tier === 'high' ? [1, 1.8] : [1, 1.25]}
      camera={{ position: [0, 1.15, 6.2], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="pointer-events-none"
    >
      <fog attach="fog" args={['#02121f', 6, 22]} />
      <ambientLight intensity={0.45} color="#7dd3fc" />
      <directionalLight position={[5, 6, -4]} intensity={2.2} color="#fde047" />
      <pointLight position={[-4, 2, 2]} intensity={1.2} color="#2dd4bf" />

      <SunHalo />
      <AnimatedOcean segments={segments} />
      <LightDustParticles count={particleCount} />
      <MouseCameraRig pointer={pointer} />
    </Canvas>
  );
}
