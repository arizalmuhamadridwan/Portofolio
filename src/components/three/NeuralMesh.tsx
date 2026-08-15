'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/* ═══════════════════════════════════════════════════════
   Custom vertex displacement shader.
   Controlled icosahedron with subtle noise-based morphing.
   NOT an amorphous blob — a recognizable geometric shape
   with intentional, precision-controlled deformation.
   ═══════════════════════════════════════════════════════ */

const vertexShader = `
  uniform float uTime;
  uniform float uMouseInfluence;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;
  varying vec3 vWorldPos;

  // Simplex noise (compact)
  vec3 mod289(vec3 x) { return x - floor(x / 289.0) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x / 289.0) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g, l.zxy);
    vec3 i2 = max(g, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;

    // CONTROLLED displacement: subtle, not blob-like
    float noise1 = snoise(position * 1.5 + uTime * 0.12) * 0.12;
    float noise2 = snoise(position * 3.0 + uTime * 0.08) * 0.04;
    float displacement = (noise1 + noise2) * (1.0 + uMouseInfluence * 0.25);

    vDisplacement = displacement;
    vec3 newPosition = position + normal * displacement;
    vWorldPos = (modelMatrix * vec4(newPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;
  varying vec3 vWorldPos;

  void main() {
    // Fresnel edge glow — shows geometric edges clearly
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 3.0);

    // Base: near transparent center, visible at edges (wireframe-like feel)
    vec3 color = mix(uColorPrimary * 0.3, uColorSecondary, fresnel * 0.8);

    // Subtle displacement coloring
    color += uColorPrimary * vDisplacement * 0.5;

    // Gentle pulse
    float pulse = sin(uTime * 0.4) * 0.03 + 0.97;
    color *= pulse;

    // Alpha: mostly transparent center, visible edges
    float alpha = (0.03 + fresnel * 0.45 + abs(vDisplacement) * 0.2) * uOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

/* ── The main geometric mesh ── */
function GeoMesh({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef({ x: 0, y: 0, influence: 0 });
  const prefersReduced = useReducedMotion();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouseInfluence: { value: 0 },
      uOpacity: { value: isDark ? 0.5 : 0.25 },
      uColorPrimary: { value: new THREE.Vector3(
        isDark ? 0.91 : 0.82,
        isDark ? 0.57 : 0.48,
        isDark ? 0.23 : 0.16
      )},
      uColorSecondary: { value: new THREE.Vector3(
        isDark ? 0.96 : 0.91,
        isDark ? 0.65 : 0.57,
        isDark ? 0.14 : 0.23
      )},
    }),
    [isDark]
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;

    if (!prefersReduced) {
      mat.uniforms.uTime.value = state.clock.elapsedTime;

      const isMobile = window.innerWidth < 768;

      if (isMobile) {
        // Soft auto-rotate for mobile
        meshRef.current.rotation.y += 0.002;
        meshRef.current.rotation.x += 0.001;
      } else {
        // Smooth mouse influence
        const target = Math.sqrt(mouseRef.current.x ** 2 + mouseRef.current.y ** 2);
        mouseRef.current.influence += (target - mouseRef.current.influence) * 0.04;
        mat.uniforms.uMouseInfluence.value = mouseRef.current.influence;

        // Precise mouse-following rotation
        meshRef.current.rotation.x += (mouseRef.current.y * 0.2 - meshRef.current.rotation.x) * 0.015;
        meshRef.current.rotation.y += (mouseRef.current.x * 0.3 - meshRef.current.rotation.y) * 0.015;
      }

      // Wireframe follows
      if (wireRef.current) {
        wireRef.current.rotation.copy(meshRef.current.rotation);
      }
    }
  });

  const icoGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 3), []);
  const wireGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1, 1)), []);

  return (
    <group scale={1.6}>
      {/* Solid mesh with shader */}
      <mesh ref={meshRef} geometry={icoGeo}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Wireframe overlay for geometric clarity */}
      <lineSegments ref={wireRef} geometry={wireGeo}>
        <lineBasicMaterial
          color={isDark ? '#E8913A' : '#D17B28'}
          transparent
          opacity={isDark ? 0.12 : 0.08}
          linewidth={1}
        />
      </lineSegments>
    </group>
  );
}

/* ── Orbiting particles ── */
function Particles({ isDark }: { isDark: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const prefersReduced = useReducedMotion();
  const count = 80;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current && !prefersReduced) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color={isDark ? '#E8913A' : '#D17B28'}
        transparent
        opacity={isDark ? 0.4 : 0.25}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Static fallback for mobile ── */
function StaticFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundSize: '24px 24px',
        backgroundImage: 'radial-gradient(var(--border-strong) 2px, transparent 2px)',
        opacity: 0.1,
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT — Contained, theme-aware 3D mesh.
   ═══════════════════════════════════════════════════════ */
export default function NeuralMesh({ isDark = true }: { isDark?: boolean }) {
  const [canRender3D, setCanRender3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileCheck = window.innerWidth < 768;
    setIsMobile(mobileCheck);
    // Render 3D unless severely hardware constrained
    const isLowEnd = navigator.hardwareConcurrency ? navigator.hardwareConcurrency < 2 : false;
    setCanRender3D(!isLowEnd);
    setReady(true);
  }, []);

  if (!ready) return null;
  if (!canRender3D) return null;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: isMobile ? '100vw' : 'min(65vw, 600px)',
        height: isMobile ? '100vh' : 'min(65vh, 600px)',
        zIndex: 0,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, isMobile ? 6 : 4.5], fov: 40 }}
        dpr={isMobile ? 1 : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <GeoMesh isDark={isDark} />
        <Particles isDark={isDark} />
      </Canvas>
    </div>
  );
}
