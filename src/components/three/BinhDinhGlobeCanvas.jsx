import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

function latLonToSphere(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Stylized Vietnam & Southeast Asia coastal outline points for glowing globe lines
const VIETNAM_COAST = [
  [21.5, 108.0],
  [20.8, 106.7],
  [18.8, 105.7],
  [16.5, 107.6],
  [15.8, 108.4],
  [14.5, 109.1],
  [13.78, 109.22], // Quy Nhon, Binh Dinh
  [12.25, 109.2],
  [10.8, 107.8],
  [9.6, 106.5],
  [8.6, 104.8],
  [10.4, 104.4],
  [14.0, 105.5],
  [18.0, 104.8],
  [21.0, 105.2],
  [21.5, 108.0],
];

function GlobeMesh({ focusTarget }) {
  const globeRef = useRef();
  const beaconRingRef = useRef();
  const radius = 2.05;

  const binhDinhPos = useMemo(() => latLonToSphere(13.78, 109.22, radius + 0.03), []);

  const coastPoints = useMemo(() => {
    const pts = VIETNAM_COAST.map(([lat, lon]) => latLonToSphere(lat, lon, radius + 0.025));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  const gridLines = useMemo(() => {
    const lines = [];
    // Latitude parallels
    for (let lat = -60; lat <= 60; lat += 20) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 6) {
        pts.push(latLonToSphere(lat, lon, radius + 0.01));
      }
      lines.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    // Longitude meridians
    for (let lon = -180; lon < 180; lon += 24) {
      const pts = [];
      for (let lat = -84; lat <= 84; lat += 6) {
        pts.push(latLonToSphere(lat, lon, radius + 0.01));
      }
      lines.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    return lines;
  }, []);

  const surfaceDots = useMemo(() => {
    const pts = [];
    // Generate fibonacci sphere surface dots for futuristic globe aesthetic
    const total = 1800;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push(Math.cos(theta) * r * (radius + 0.012), y * (radius + 0.012), Math.sin(theta) * r * (radius + 0.012));
    }
    return new Float32Array(pts);
  }, []);

  useFrame(({ clock }, delta) => {
    if (beaconRingRef.current) {
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 3.2) * 0.35;
      beaconRingRef.current.scale.setScalar(pulse);
    }
    if (globeRef.current && focusTarget) {
      // Smoothly orient globe toward Binh Dinh when requested
      const targetRotY = -1.62;
      const targetRotX = 0.24;
      globeRef.current.rotation.y = THREE.MathUtils.lerp(globeRef.current.rotation.y, targetRotY, Math.min(1, delta * 3));
      globeRef.current.rotation.x = THREE.MathUtils.lerp(globeRef.current.rotation.x, targetRotX, Math.min(1, delta * 3));
    }
  });

  // Compute rotation so beacon sits cleanly perpendicular to sphere surface
  const beaconQuaternion = useMemo(() => {
    const normal = binhDinhPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  }, [binhDinhPos]);

  return (
    <group ref={globeRef} rotation={[0.24, -1.62, 0]}>
      {/* Deep Ocean Core */}
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#042640"
          roughness={0.35}
          metalness={0.45}
        />
      </mesh>

      {/* Atmospheric Inner Glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.07, 48, 48]} />
        <meshBasicMaterial
          color="#14b8a6"
          transparent
          opacity={0.09}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Surface Dot Matrix */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={surfaceDots.length / 3}
            array={surfaceDots}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.024} color="#38bdf8" transparent opacity={0.48} />
      </points>

      {/* Graticule Lines */}
      {gridLines.map((geo, idx) => (
        <line key={idx} geometry={geo}>
          <lineBasicMaterial color="#0e7490" transparent opacity={0.28} />
        </line>
      ))}

      {/* Vietnam Coastline Highlight */}
      <line geometry={coastPoints}>
        <lineBasicMaterial color="#2dd4bf" linewidth={2} />
      </line>

      {/* Binh Dinh Glowing Beacon */}
      <group position={binhDinhPos} quaternion={beaconQuaternion}>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.015, 0.004, 0.28, 12]} />
          <meshBasicMaterial color="#facc15" />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
        <mesh ref={beaconRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.07, 0.11, 32]} />
          <meshBasicMaterial color="#fde047" side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>

        <Html position={[0.16, 0.42, 0]} distanceFactor={8} zIndexRange={[10, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-sun-400/50 bg-ocean-950/90 px-3 py-1 text-[11px] font-semibold text-sun-300 shadow-lg backdrop-blur-md">
            Bình Định • 13.78°N, 109.22°E
          </div>
        </Html>
      </group>

      {/* Orbital Ring */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[radius * 1.24, 0.008, 12, 120]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function BinhDinhGlobeCanvas({ focusTarget = false, tier = 'high' }) {
  return (
    <Canvas
      dpr={tier === 'high' ? [1, 1.8] : [1, 1.25]}
      camera={{ position: [0, 0.5, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} color="#bae6fd" />
      <directionalLight position={[5, 4, 5]} intensity={1.8} color="#fde047" />
      <pointLight position={[-5, -3, -4]} intensity={1.1} color="#2dd4bf" />

      <GlobeMesh focusTarget={focusTarget} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!focusTarget}
        autoRotateSpeed={0.85}
        rotateSpeed={0.7}
      />
    </Canvas>
  );
}
