import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

function FloatingBlocks({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? 30 : 80;
  const { viewport } = useThree();

  const colorArray = useMemo(() => {
    const colors = new Float32Array(count * 3);
    const baseColor = new THREE.Color("hsl(160, 84%, 39%)");
    const altColor = new THREE.Color("hsl(160, 60%, 55%)");
    const dimColor = new THREE.Color("hsl(200, 30%, 25%)");
    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const color = r < 0.3 ? baseColor : r < 0.6 ? altColor : dimColor;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return colors;
  }, [count]);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const spread = isMobile ? 10 : 18;
      temp.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * 8 - 2
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: 0.08 + Math.random() * 0.25,
        speed: 0.15 + Math.random() * 0.35,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        floatOffset: Math.random() * Math.PI * 2,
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
      const floatY = Math.sin(time * p.speed + p.floatOffset) * 0.6;
      const floatX = Math.cos(time * p.speed * 0.7 + p.floatOffset) * 0.3;

      dummy.position.set(
        p.position.x + floatX + mx * 0.06 * (1 + p.scale),
        p.position.y + floatY + my * 0.06 * (1 + p.scale),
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
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("hsl(160, 84%, 39%)"),
        emissive: new THREE.Color("hsl(160, 84%, 25%)"),
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.35,
        roughness: 0.2,
        metalness: 0.9,
        clearcoat: 0.5,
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
  const count = isMobile ? 80 : 300;
  const { viewport } = useThree();

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const spread = isMobile ? 12 : 20;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      spd[i] = 0.1 + Math.random() * 0.4;
    }
    return [pos, spd];
  }, [count, isMobile]);

  const positionsRef = useRef(new Float32Array(positions));

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const mx = mouse.current.x * viewport.width * 0.15;
    const my = mouse.current.y * viewport.height * 0.15;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = positions[i3] + Math.cos(time * speeds[i] * 0.6 + i) * 0.4 + mx * 0.03;
      arr[i3 + 1] = positions[i3 + 1] + Math.sin(time * speeds[i] + i) * 0.5 + my * 0.03;
      arr[i3 + 2] = positions[i3 + 2];
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positionsRef.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.06 : 0.045}
        color={new THREE.Color("hsl(160, 84%, 60%)")}
        transparent
        opacity={0.7}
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
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="hsl(160, 84%, 45%)" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="hsl(160, 84%, 60%)" />
      <pointLight position={[0, 0, 4]} intensity={0.4} color="hsl(180, 60%, 50%)" />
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
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene mouse={mouse} />
      </Canvas>
      {/* Subtle gradient overlay for text readability - lighter to show more animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/80 pointer-events-none" />
    </div>
  );
};

export default AnimatedBackground;
