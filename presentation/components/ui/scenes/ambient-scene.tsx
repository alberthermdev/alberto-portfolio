"use client";

/* eslint-disable react-hooks/purity -- intentional Math.random for particle visual effects */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Octahedron, Sphere, Box } from "@react-three/drei";
import type { Mesh, Points, Material } from "three";
import { BufferGeometry, Float32BufferAttribute } from "three";

function useParticlePositions(
  count: number,
  spread: number,
  shape: ParticleShape = "sphere",
) {
  return useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      if (shape === "disk") {
        const theta = Math.random() * Math.PI * 2;
        const r = Math.random() * spread;
        pos[i * 3] = Math.cos(theta) * r;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.3;
        pos[i * 3 + 2] = Math.sin(theta) * r;
      } else if (shape === "tube") {
        const t = Math.random() * Math.PI * 2;
        const r = 0.8 + Math.random() * 0.4;
        pos[i * 3] = Math.cos(t) * r;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 1.5;
        pos[i * 3 + 2] = Math.sin(t) * r;
      } else if (shape === "grid") {
        const cols = Math.ceil(Math.sqrt(count));
        const x = (i % cols) / cols - 0.5;
        const y = Math.floor(i / cols) / cols - 0.5;
        pos[i * 3] = x * spread;
        pos[i * 3 + 1] = y * spread * 0.6;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.2;
      } else {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = Math.random() * spread;
        pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
        pos[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
        pos[i * 3 + 2] = Math.cos(phi) * r;
      }
    }
    return pos;
  }, [count, spread, shape]);
}

type ParticleShape = "sphere" | "disk" | "tube" | "grid";

function Particles({
  count = 60,
  spread = 1.5,
  shape = "sphere" as const,
  color = "#3b82f6",
  size = 0.03,
  speed = 0.1,
  opacity = 0.5,
}: {
  count?: number;
  spread?: number;
  shape?: ParticleShape;
  color?: string;
  size?: number;
  speed?: number;
  opacity?: number;
}) {
  const positions = useParticlePositions(count, spread, shape);
  const ref = useRef<Points>(null!);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.x += delta * speed * 0.3;
  });

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        blending={2}
        depthWrite={false}
      />
    </points>
  );
}

function FloatingShape({
  shape = "icosahedron",
  color = "#3b82f6",
  opacity = 0.15,
  speed = 0.2,
  scale = 0.6,
}) {
  const ref = useRef<Mesh>(null!);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * speed;
      ref.current.rotation.y += delta * speed * 1.5;
    }
  });

  const props = { ref, args: [scale, 1] as [number, number] };
  const materialProps = {
    color,
    wireframe: true,
    transparent: true,
    opacity,
    metalness: 0.3,
    roughness: 0.8,
  };

  if (shape === "octahedron")
    return (
      <Octahedron {...props}>
        <meshPhysicalMaterial {...materialProps} />
      </Octahedron>
    );
  if (shape === "sphere")
    return (
      <Sphere args={[scale * 0.8, 16, 16]}>
        <meshPhysicalMaterial {...materialProps} />
      </Sphere>
    );
  if (shape === "box")
    return (
      <Box args={[scale, scale, scale]}>
        <meshPhysicalMaterial {...materialProps} />
      </Box>
    );
  return (
    <Icosahedron {...props}>
      <meshPhysicalMaterial {...materialProps} />
    </Icosahedron>
  );
}

function FloatingShapes({
  count = 3,
  spread = 1.2,
}: {
  count?: number;
  spread?: number;
}) {
  const refs = useRef<(Mesh | null)[]>([]);
  const offsets = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread,
        z: (Math.random() - 0.5) * spread,
        speed: 0.1 + Math.random() * 0.3,
      })),
    [count, spread],
  );

  useFrame((_, delta) => {
    for (let i = 0; i < count; i++) {
      const m = refs.current[i];
      if (m) {
        m.rotation.x += delta * offsets[i].speed;
        m.rotation.y += delta * offsets[i].speed * 1.3;
      }
    }
  });

  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const Shape =
          i % 3 === 0 ? Icosahedron : i % 3 === 1 ? Octahedron : Icosahedron;
        const scale = 0.3 + Math.random() * 0.3;
        return (
          <Shape
            key={i}
            ref={(r: Mesh | null) => {
              refs.current[i] = r;
            }}
            position={[offsets[i].x, offsets[i].y, offsets[i].z]}
            args={[scale, 1]}
          >
            <meshPhysicalMaterial
              color="#3b82f6"
              wireframe
              transparent
              opacity={0.12}
              metalness={0.3}
              roughness={0.8}
            />
          </Shape>
        );
      })}
    </group>
  );
}

function FlowField({ count = 50 }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, [count]);

  const ref = useRef<Points>(null!);
  const speeds = useMemo(
    () => Array.from({ length: count }, () => 0.2 + Math.random() * 0.5),
    [count],
  );
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      pos[idx + 1] += Math.sin(time.current * speeds[i] + i) * delta * 0.3;
      pos[idx] += Math.cos(time.current * speeds[i] * 0.7 + i) * delta * 0.3;
      if (pos[idx] > 2) pos[idx] = -2;
      if (pos[idx] < -2) pos[idx] = 2;
      if (pos[idx + 1] > 2) pos[idx + 1] = -2;
      if (pos[idx + 1] < -2) pos[idx + 1] = 2;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#3b82f6"
        transparent
        opacity={0.3}
        blending={2}
        depthWrite={false}
      />
    </points>
  );
}

function TwinkleField({ count = 40 }) {
  const positions = useParticlePositions(count, 2.5, "sphere");
  const ref = useRef<Points>(null!);
  const speeds = useMemo(
    () => Array.from({ length: count }, () => 0.5 + Math.random() * 1.5),
    [count],
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    const sizes = ref.current.geometry.attributes.size as
      | Float32BufferAttribute
      | undefined;
    if (sizes) {
      const arr = sizes.array as Float32Array;
      for (let i = 0; i < count; i++) {
        arr[i] =
          0.02 + Math.sin(Date.now() * 0.001 * speeds[i]) * 0.015 + 0.015;
      }
      sizes.needsUpdate = true;
    }
  });

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    const sizes = new Float32Array(count).fill(0.03);
    geo.setAttribute("size", new Float32BufferAttribute(sizes, 1));
    return geo;
  }, [positions, count]);

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#60a5fa"
        transparent
        opacity={0.7}
        blending={2}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function NetworkNodes({ count = 30 }) {
  const positions = useParticlePositions(count, 2, "sphere");
  const ref = useRef<Points>(null!);
  const connections = useMemo(() => {
    const pairs: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (Math.random() < 0.08) pairs.push([i, j]);
      }
    }
    return pairs;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.08;
      ref.current.rotation.x += delta * 0.03;
    }
  });

  const linesGeom = useMemo(() => {
    const pos: number[] = [];
    for (const [a, b] of connections) {
      pos.push(positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2]);
      pos.push(positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return geo;
  }, [positions, connections]);

  const pointsGeom = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <group ref={ref}>
      <points geometry={pointsGeom}>
        <pointsMaterial
          size={0.04}
          color="#3b82f6"
          transparent
          opacity={0.6}
          blending={2}
          depthWrite={false}
        />
      </points>
      <lineSegments geometry={linesGeom}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.08} />
      </lineSegments>
    </group>
  );
}

function ExpandingRings() {
  const ref = useRef<Mesh>(null!);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group ref={ref}>
      {Array.from({ length: 3 }).map((_, i) => (
        <Ring key={i} index={i} />
      ))}
    </group>
  );
}

function Ring({ index }: { index: number }) {
  const ref = useRef<Mesh>(null!);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (ref.current) {
      const scale = 0.8 + Math.sin(time.current * 0.5 + index * 2) * 0.3;
      ref.current.scale.setScalar(scale);
      const mat = ref.current.material as Material;
      mat.opacity =
        0.15 - Math.abs(Math.sin(time.current * 0.5 + index * 2)) * 0.1;
    }
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 3, 0, 0]}>
      <ringGeometry args={[0.6, 0.65 + index * 0.1, 48]} />
      <meshBasicMaterial
        color="#3b82f6"
        transparent
        opacity={0.12}
        side={2}
        depthWrite={false}
      />
    </mesh>
  );
}

export type SceneVariant =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "achievements"
  | "learning"
  | "contact";

const sceneConfig: Record<SceneVariant, { cameraZ: number }> = {
  about: { cameraZ: 3.5 },
  skills: { cameraZ: 3.5 },
  projects: { cameraZ: 4 },
  experience: { cameraZ: 3.5 },
  achievements: { cameraZ: 4 },
  learning: { cameraZ: 3.5 },
  contact: { cameraZ: 3.5 },
};

function SceneContent({ variant }: { variant: SceneVariant }) {
  switch (variant) {
    case "about":
      return (
        <>
          <ambientLight intensity={0.5} />
          <FloatingShapes count={4} spread={1.5} />
          <Particles
            count={40}
            spread={2}
            shape="sphere"
            speed={0.06}
            opacity={0.3}
          />
        </>
      );
    case "skills":
      return (
        <>
          <ambientLight intensity={0.5} />
          <Particles
            count={80}
            spread={2.5}
            shape="disk"
            speed={0.08}
            opacity={0.35}
            size={0.025}
          />
          <FloatingShape
            shape="octahedron"
            opacity={0.1}
            speed={0.15}
            scale={0.5}
          />
        </>
      );
    case "projects":
      return (
        <>
          <ambientLight intensity={0.5} />
          <Particles
            count={60}
            spread={2.5}
            shape="grid"
            speed={0.04}
            opacity={0.25}
          />
          <FloatingShape shape="box" opacity={0.08} speed={0.2} scale={0.4} />
        </>
      );
    case "experience":
      return (
        <>
          <ambientLight intensity={0.5} />
          <FlowField count={60} />
          <Particles
            count={30}
            spread={1.5}
            shape="tube"
            speed={0.1}
            opacity={0.4}
          />
        </>
      );
    case "achievements":
      return (
        <>
          <ambientLight intensity={0.5} />
          <TwinkleField count={50} />
        </>
      );
    case "learning":
      return (
        <>
          <ambientLight intensity={0.5} />
          <NetworkNodes count={40} />
        </>
      );
    case "contact":
      return (
        <>
          <ambientLight intensity={0.5} />
          <ExpandingRings />
          <Particles
            count={30}
            spread={1.5}
            shape="disk"
            speed={0.05}
            opacity={0.3}
            size={0.02}
          />
        </>
      );
  }
}

export function AmbientScene({ variant }: { variant: SceneVariant }) {
  const config = sceneConfig[variant];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, config.cameraZ], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <SceneContent variant={variant} />
      </Canvas>
    </div>
  );
}
