import React, { useRef, useMemo, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <div className="fixed inset-0 z-0 bg-[#071338] pointer-events-none" />;
    }
    return this.props.children;
  }
}

function GoldCoinMesh({ isGameplay }) {
  const groupRef = useRef();

  const goldMaterialProps = useMemo(
    () => ({
      color: '#F59E0B',
      metalness: 0.9,
      roughness: 0.15,
      envMapIntensity: 1.45,
    }),
    []
  );

  const deepGoldMaterialProps = useMemo(
    () => ({
      color: '#D97706',
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.2,
    }),
    []
  );

  const rimNotches = useMemo(() => {
    const count = 48;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        angle,
        x: Math.cos(angle) * 1.44,
        y: Math.sin(angle) * 1.44,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.rotation.y += delta * (isGameplay ? 0.32 : 0.48);
    groupRef.current.rotation.x = Math.sin(t * 0.7) * 0.12;
    groupRef.current.rotation.z = Math.cos(t * 0.5) * 0.06;

    const targetY = Math.sin(t * 1.15) * 0.15 + (isGameplay ? 0.25 : -0.1);
    const targetX = isGameplay ? 2.4 : 0;
    const targetZ = isGameplay ? -3.4 : 0.1;
    const targetScale = isGameplay ? 0.72 : 1.02;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.04);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.04);

    const currentScale = groupRef.current.scale.x;
    const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.045);
    groupRef.current.scale.setScalar(nextScale);
  });

  const ReliefEmblem = ({ zOffset, rotY = 0 }) => (
    <group position={[0, 0, zOffset]} rotation={[0, rotY, 0]}>
      <mesh>
        <boxGeometry args={[0.11, 1.35, 0.06]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh position={[0, 0.24, 0]} rotation={[0, 0, Math.PI * 0.15]}>
        <torusGeometry args={[0.25, 0.065, 18, 40, Math.PI * 1.35]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh position={[0, -0.24, 0]} rotation={[0, 0, Math.PI * 1.15]}>
        <torusGeometry args={[0.25, 0.065, 18, 40, Math.PI * 1.35]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.05, 0.035, 16, 72]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
    </group>
  );

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.18, 72]} />
        <meshStandardMaterial {...deepGoldMaterialProps} />
      </mesh>
      <mesh position={[0, 0, 0.085]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.28, 1.28, 0.03, 64]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh position={[0, 0, -0.085]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.28, 1.28, 0.03, 64]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh position={[0, 0, 0.095]}>
        <torusGeometry args={[1.34, 0.075, 24, 80]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      <mesh position={[0, 0, -0.095]}>
        <torusGeometry args={[1.34, 0.075, 24, 80]} />
        <meshStandardMaterial {...goldMaterialProps} />
      </mesh>
      {rimNotches.map((notch, idx) => (
        <mesh key={idx} position={[notch.x, notch.y, 0]} rotation={[0, 0, notch.angle]}>
          <boxGeometry args={[0.04, 0.032, 0.19]} />
          <meshStandardMaterial {...goldMaterialProps} />
        </mesh>
      ))}
      <ReliefEmblem zOffset={0.11} />
      <ReliefEmblem zOffset={-0.11} rotY={Math.PI} />
    </group>
  );
}

/**
 * Anéis luminosos em dourado e vermelho/fogo no palco azul-royal
 */
function StageRings({ isGameplay }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.14;
      ring1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.08;
      ring1Ref.current.position.z = THREE.MathUtils.lerp(ring1Ref.current.position.z, isGameplay ? -3.2 : 0, 0.04);
      ring1Ref.current.position.x = THREE.MathUtils.lerp(ring1Ref.current.position.x, isGameplay ? 2.2 : 0, 0.04);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.18;
      ring2Ref.current.rotation.y = Math.cos(t * 0.3) * 0.25;
      ring2Ref.current.position.z = THREE.MathUtils.lerp(ring2Ref.current.position.z, isGameplay ? -3.2 : 0, 0.04);
      ring2Ref.current.position.x = THREE.MathUtils.lerp(ring2Ref.current.position.x, isGameplay ? 2.2 : 0, 0.04);
    }
  });

  return (
    <group>
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.36, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.016, 16, 120]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F59E0B"
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.6}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.28, -0.35, 0]}>
        <torusGeometry args={[2.75, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#DC2626"
          emissive="#DC2626"
          emissiveIntensity={1.2}
          roughness={0.25}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function SceneRig({ mouseRef, isGameplay }) {
  const lightRef = useRef();

  useFrame((state) => {
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    const baseZ = isGameplay ? 7.6 : 6.0;
    const targetCamX = mx * 0.6;
    const targetCamY = my * 0.4 + 0.1;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.045);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.045);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, baseZ, 0.045);
    state.camera.lookAt(0, 0, isGameplay ? -1.5 : 0);

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, mx * 5.0, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, my * 3.5 + 1.8, 0.08);
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#fffbeb" />
      <pointLight ref={lightRef} position={[0, 2, 4.5]} intensity={22} distance={18} color="#FDE68A" />
      <pointLight position={[-4, -2, 2]} intensity={10} distance={14} color="#DC2626" />
      <pointLight position={[4, 1, -2]} intensity={8} distance={14} color="#3B82F6" />
    </>
  );
}

export default function Stage3D({ screen = 'inicio' }) {
  const isGameplay = screen === 'jogando';
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-out ${
        isGameplay ? 'opacity-25' : 'opacity-65'
      }`}
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 6.0], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#071338', 7, 17]} />
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer form="rect" intensity={3.5} color="#fffbeb" scale={[10, 4, 1]} position={[0, 5, -5]} />
              <Lightformer form="ring" intensity={2.2} color="#F59E0B" scale={[8, 8, 1]} position={[-6, 2, 2]} />
              <Lightformer form="rect" intensity={2.4} color="#DC2626" scale={[6, 3, 1]} position={[6, -1, 3]} />
              <Lightformer form="rect" intensity={1.5} color="#93c5fd" scale={[8, 2, 1]} position={[0, -5, 2]} />
            </group>
          </Environment>

          <SceneRig mouseRef={mouseRef} isGameplay={isGameplay} />
          <GoldCoinMesh isGameplay={isGameplay} />
          <StageRings isGameplay={isGameplay} />

          <Sparkles count={70} scale={[11, 7, 7]} size={2.2} speed={0.35} opacity={0.65} color="#FBBF24" />
          <Sparkles count={45} scale={[12, 8, 8]} size={1.8} speed={0.25} opacity={0.45} color="#F87171" />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
