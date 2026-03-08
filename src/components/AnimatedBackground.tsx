import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

// Large variety of block sizes like in the reference
function FloatingBlocks({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? 80 : 220;
  const { viewport } = useThree();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      // Create a wide distribution: many small, some medium, few large
      const sizeRoll = Math.random();
      let scale: number;
      if (sizeRoll < 0.4) {
        scale = 0.04 + Math.random() * 0.08; // tiny
      } else if (sizeRoll < 0.75) {
        scale = 0.12 + Math.random() * 0.2; // small-medium
      } else if (sizeRoll < 0.92) {
        scale = 0.3 + Math.random() * 0.5; // medium-large
      } else {
        scale = 0.7 + Math.random() * 0.8; // very large (few)
      }

      const spreadX = isMobile ? 12 : 22;
      const spreadY = isMobile ? 10 : 14;

      // Color variation: mix of dark, medium, and light blocks
      const colorRoll = Math.random();
      let color: THREE.Color;
      if (colorRoll < 0.25) {
        // Dark emerald blocks
        color = new THREE.Color().setHSL(160 / 360, 0.5, 0.08 + Math.random() * 0.06);
      } else if (colorRoll < 0.5) {
        // Medium gray-green blocks
        color = new THREE.Color().setHSL(170 / 360, 0.15, 0.15 + Math.random() * 0.1);
      } else if (colorRoll < 0.75) {
        // Light translucent blocks
        color = new THREE.Color().setHSL(160 / 360, 0.3, 0.25 + Math.random() * 0.15);
      } else {
        // Accent emerald blocks
        color = new THREE.Color().setHSL(160 / 360, 0.84, 0.2 + Math.random() * 0.15);
      }

      temp.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * spreadX,
          (Math.random() - 0.5) * spreadY,
          -3 + Math.random() * 6
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        ),
        scale,
        speed: 0.08 + Math.random() * 0.25,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        floatOffset: Math.random() * Math.PI * 2,
        color,
        opacity: scale > 0.5 ? 0.15 + Math.random() * 0.15 : 0.25 + Math.random() * 0.35,
      });
    }
    // Sort by z so large background blocks render first
    temp.sort((a, b) => a.position.z - b.position.z);
    return temp;
  }, [count, isMobile]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorAttr = useMemo(() => {
    const colors = new Float32Array(count * 3);
    particles.forEach((p, i) => {
      colors[i * 3] = p.color.r;
      colors[i * 3 + 1] = p.color.g;
      colors[i * 3 + 2] = p.color.b;
    });
    return colors;
  }, [count, particles]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const mx = mouse.current.x;
    const my = mouse.current.y;

    particles.forEach((p, i) => {
      const parallaxFactor = (p.position.z + 3) / 6; // 0 to 1 based on depth
      const floatY = Math.sin(time * p.speed + p.floatOffset) * (0.2 + p.scale * 0.3);
      const floatX = Math.cos(time * p.speed * 0.7 + p.floatOffset) * (0.1 + p.scale * 0.15);

      dummy.position.set(
        p.position.x + floatX + mx * parallaxFactor * 0.8,
        p.position.y + floatY + my * parallaxFactor * 0.8,
        p.position.z
      );
      dummy.rotation.x = p.rotation.x + time * p.rotSpeed;
      dummy.rotation.y = p.rotation.y + time * p.rotSpeed * 1.4;
      dummy.rotation.z = p.rotation.z + time * p.rotSpeed * 0.6;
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
        color: new THREE.Color("hsl(160, 40%, 18%)"),
        emissive: new THREE.Color("hsl(160, 60%, 10%)"),
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.4,
        roughness: 0.4,
        metalness: 0.7,
        clearcoat: 0.3,
        side: THREE.DoubleSide,
      }),
    []
  );

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false}>
      <instancedBufferAttribute attach="instanceColor" args={[colorAttr, 3]} />
    </instancedMesh>
  );
}

// Small dot particles scattered between blocks
function DotParticles({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const isMobile = useIsMobile();
  const count = isMobile ? 50 : 150;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spread = isMobile ? 14 : 24;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, [count, isMobile]);

  const basePositions = useRef(new Float32Array(positions));

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = positions[i3] + Math.sin(time * 0.2 + i * 0.5) * 0.15 + mouse.current.x * 0.1;
      arr[i3 + 1] = positions[i3 + 1] + Math.cos(time * 0.15 + i * 0.3) * 0.15 + mouse.current.y * 0.1;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={basePositions.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.04 : 0.03}
        color={new THREE.Color("hsl(160, 50%, 40%)")}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="hsl(160, 30%, 70%)" />
      <directionalLight position={[-3, -2, 4]} intensity={0.6} color="hsl(180, 40%, 60%)" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="hsl(160, 84%, 45%)" />
      <FloatingBlocks mouse={mouse} />
      <DotParticles mouse={mouse} />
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
    <div className="absolute inset-0 z-0" onMouseMove={handleMouseMove}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene mouse={mouse} />
      </Canvas>
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background/90 pointer-events-none" />
    </div>
  );
};

export default AnimatedBackground;
