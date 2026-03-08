import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

const DESKTOP_COUNT = 120;
const MOBILE_COUNT = 40;

function FloatingBlocks({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? MOBILE_COUNT : DESKTOP_COUNT;
  const { viewport } = useThree();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const spread = isMobile ? 8 : 14;
      temp.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * 6 - 2
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: 0.03 + Math.random() * 0.12,
        speed: 0.1 + Math.random() * 0.3,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        floatOffset: Math.random() * Math.PI * 2,
        opacity: 0.08 + Math.random() * 0.2,
      });
    }
    return temp;
  }, [count, isMobile]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const mx = mouse.current.x * viewport.width * 0.3;
    const my = mouse.current.y * viewport.height * 0.3;

    particles.forEach((p, i) => {
      const floatY = Math.sin(time * p.speed + p.floatOffset) * 0.4;
      const floatX = Math.cos(time * p.speed * 0.7 + p.floatOffset) * 0.2;

      dummy.position.set(
        p.position.x + floatX + mx * 0.05 * (1 + p.scale),
        p.position.y + floatY + my * 0.05 * (1 + p.scale),
        p.position.z
      );
      dummy.rotation.x = p.rotation.x + time * p.rotSpeed;
      dummy.rotation.y = p.rotation.y + time * p.rotSpeed * 1.3;
      dummy.rotation.z = p.rotation.z + time * p.rotSpeed * 0.7;
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("hsl(160, 84%, 39%)"),
        transparent: true,
        opacity: 0.12,
        roughness: 0.3,
        metalness: 0.8,
        wireframe: false,
      }),
    []
  );

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />
  );
}

function GlowParticles({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? 60 : 200;
  const { viewport } = useThree();

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const spread = isMobile ? 10 : 16;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      spd[i] = 0.1 + Math.random() * 0.4;
    }
    return [pos, spd];
  }, [count, isMobile]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const mx = mouse.current.x * viewport.width * 0.15;
    const my = mouse.current.y * viewport.height * 0.15;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posAttr.array[i3 + 1] =
        positions[i3 + 1] + Math.sin(time * speeds[i] + i) * 0.5;
      posAttr.array[i3] =
        positions[i3] + Math.cos(time * speeds[i] * 0.6 + i) * 0.3 + mx * 0.02;
      posAttr.array[i3 + 1] += my * 0.02;
    }
    posAttr.needsUpdate = true;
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
        size={isMobile ? 0.03 : 0.025}
        color={new THREE.Color("hsl(160, 84%, 55%)")}
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="hsl(160, 84%, 39%)" />
      <pointLight position={[-5, -3, 3]} intensity={0.3} color="hsl(160, 84%, 60%)" />
      <FloatingBlocks mouse={mouse} />
      <GlowParticles mouse={mouse} />
    </>
  );
}

const AnimatedBackground = () => {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  return (
    <div
      className="absolute inset-0 z-0"
      onMouseMove={handleMouseMove}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene mouse={mouse} />
      </Canvas>
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background pointer-events-none" />
    </div>
  );
};

export default AnimatedBackground;
