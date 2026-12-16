import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { getBinhDinhElevation, latLonToScene } from '../../utils/geo';

function BinhDinhTerrainMesh({ segments = 128 }) {
  const { geometry } = useMemo(() => {
    const width = 10.5;
    const depth = 9.2;
    const geo = new THREE.PlaneGeometry(width, depth, segments, segments);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const deepWater = new THREE.Color('#022038');
    const reefWater = new THREE.Color('#0d9488');
    const sandColor = new THREE.Color('#eab308');
    const plainColor = new THREE.Color('#15803d');
    const highlandColor = new THREE.Color('#065f46');
    const peakColor = new THREE.Color('#84cc16');
    const c = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getBinhDinhElevation(x, z);
      pos.setY(i, y);

      if (y < -0.05) {
        c.lerpColors(deepWater, reefWater, THREE.MathUtils.clamp((y + 0.35) / 0.3, 0, 1));
      } else if (y < 0.14) {
        c.lerpColors(reefWater, sandColor, THREE.MathUtils.clamp((y + 0.05) / 0.19, 0, 1));
      } else if (y < 0.42) {
        c.lerpColors(sandColor, plainColor, (y - 0.14) / 0.28);
      } else if (y < 0.85) {
        c.lerpColors(plainColor, highlandColor, (y - 0.42) / 0.43);
      } else {
        c.lerpColors(highlandColor, peakColor, THREE.MathUtils.clamp((y - 0.85) / 0.65, 0, 1));
      }

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return { geometry: geo };
  }, [segments]);

  return (
    <mesh geometry={geometry} receiveShadow castShadow>
      <meshStandardMaterial vertexColors roughness={0.68} metalness={0.14} />
    </mesh>
  );
}

function OceanWaterSurface() {
  const waterRef = useRef();
  useFrame(({ clock }) => {
    if (!waterRef.current) return;
    waterRef.current.position.y = 0.02 + Math.sin(clock.getElapsedTime() * 1.4) * 0.015;
  });

  return (
    <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <planeGeometry args={[12.5, 11.2, 1, 1]} />
      <meshStandardMaterial
        color="#0ea5e9"
        roughness={0.16}
        metalness={0.6}
        transparent
        opacity={0.44}
      />
    </mesh>
  );
}

function ThiNaiBridgeSpline() {
  // Real span across Thi Nai Lagoon from Quy Nhon (13.805, 109.212) to Phuong Mai (13.822, 109.242)
  const curve = useMemo(() => {
    const [x1, z1] = latLonToScene(13.804, 109.212);
    const [x2, z2] = latLonToScene(13.813, 109.228);
    const [x3, z3] = latLonToScene(13.822, 109.246);
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(x1, 0.14, z1),
      new THREE.Vector3(x2, 0.22, z2),
      new THREE.Vector3(x3, 0.14, z3),
    ]);
  }, []);

  return (
    <mesh>
      <tubeGeometry args={[curve, 24, 0.025, 8, false]} />
      <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.6} />
    </mesh>
  );
}

function LandmarkMarker3D({ marker, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const pinRef = useRef();
  const ringRef = useRef();

  const [x, z] = useMemo(
    () => latLonToScene(marker.coordinates.lat, marker.coordinates.lon),
    [marker.coordinates.lat, marker.coordinates.lon]
  );
  const groundY = useMemo(() => Math.max(0.05, getBinhDinhElevation(x, z)), [x, z]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pinRef.current) {
      pinRef.current.position.y = groundY + 0.36 + Math.sin(t * 2.4 + x) * 0.045;
      pinRef.current.rotation.y = t * 1.4;
      const targetScale = isSelected ? 1.4 : hovered ? 1.22 : 1;
      pinRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
    }
    if (ringRef.current) {
      const pulse = 1 + Math.sin(t * 3 + z) * 0.25;
      ringRef.current.scale.setScalar(isSelected ? pulse * 1.3 : pulse);
    }
  });

  const pinColor = isSelected
    ? '#fde047'
    : marker.mapType === 'heritage'
    ? '#f59e0b'
    : marker.mapType === 'culture'
    ? '#38bdf8'
    : '#2dd4bf';

  return (
    <group position={[x, 0, z]}>
      {/* Vertical Stem */}
      <mesh position={[0, groundY + 0.15, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.85} />
      </mesh>

      {/* Pulsing Ground Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, groundY + 0.03, 0]}>
        <ringGeometry args={[0.07, 0.12, 28]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating Interactive 3D Diamond Pin */}
      <mesh
        ref={pinRef}
        position={[0, groundY + 0.36, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(marker);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <octahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial
          color={pinColor}
          emissive={pinColor}
          emissiveIntensity={isSelected || hovered ? 0.9 : 0.45}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Floating Label */}
      <Html position={[0, groundY + 0.58, 0]} center distanceFactor={9} zIndexRange={[20, 0]}>
        <button
          type="button"
          onClick={() => onSelect(marker)}
          className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-all duration-200 shadow-lg ${
            isSelected
              ? 'border border-sun-300 bg-sun-400 text-ocean-950 scale-110'
              : hovered
              ? 'border border-jade-400 bg-ocean-900/95 text-white'
              : 'border border-white/20 bg-ocean-950/85 text-pearl/90 hover:border-jade-400'
          }`}
        >
          {marker.name}
        </button>
      </Html>
    </group>
  );
}

function CameraController({ controlsRef, selectedMarker, zoomStep }) {
  const { camera } = useThree();
  const prevZoomRef = useRef(zoomStep);
  const flyTargetRef = useRef(null);
  const lastMarkerIdRef = useRef(null);

  React.useEffect(() => {
    if (selectedMarker && selectedMarker.id !== lastMarkerIdRef.current) {
      lastMarkerIdRef.current = selectedMarker.id;
      const [tx, tz] = latLonToScene(selectedMarker.coordinates.lat, selectedMarker.coordinates.lon);
      flyTargetRef.current = new THREE.Vector3(tx, 0.25, tz);
    }
  }, [selectedMarker]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (flyTargetRef.current) {
      controls.target.lerp(flyTargetRef.current, Math.min(1, delta * 4.5));
      if (controls.target.distanceTo(flyTargetRef.current) < 0.03) {
        controls.target.copy(flyTargetRef.current);
        flyTargetRef.current = null;
      }
    }

    if (prevZoomRef.current !== zoomStep) {
      const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
      const factor = zoomStep > prevZoomRef.current ? 0.82 : 1.22;
      const nextLen = THREE.MathUtils.clamp(dir.length() * factor, 3.2, 13.5);
      dir.setLength(nextLen);
      camera.position.copy(controls.target).add(dir);
      prevZoomRef.current = zoomStep;
    }

    controls.update();
  });

  return null;
}

export default function BinhDinhMapCanvas({
  markers,
  selectedMarker,
  onSelectMarker,
  zoomStep,
  resetSignal,
  tier = 'high',
}) {
  const controlsRef = useRef();

  return (
    <Canvas
      key={resetSignal}
      shadows={tier === 'high'}
      dpr={tier === 'high' ? [1, 1.8] : [1, 1.25]}
      camera={{ position: [2.6, 5.2, 6.2], fov: 44, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={['#02121f', 9.5, 22]} />
      <ambientLight intensity={0.6} color="#bae6fd" />
      <directionalLight
        position={[6, 8, 4]}
        intensity={1.9}
        color="#fef08a"
        castShadow={tier === 'high'}
      />
      <pointLight position={[-5, 3, -3]} intensity={1.0} color="#2dd4bf" />

      <BinhDinhTerrainMesh segments={tier === 'high' ? 128 : 76} />
      <OceanWaterSurface />
      <ThiNaiBridgeSpline />

      {markers.map((marker) => (
        <LandmarkMarker3D
          key={marker.id}
          marker={marker}
          isSelected={selectedMarker?.id === marker.id}
          onSelect={onSelectMarker}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={3.2}
        maxDistance={13.5}
        maxPolarAngle={Math.PI / 2.18}
        minPolarAngle={0.35}
      />
      <CameraController
        controlsRef={controlsRef}
        selectedMarker={selectedMarker}
        zoomStep={zoomStep}
      />
    </Canvas>
  );
}
