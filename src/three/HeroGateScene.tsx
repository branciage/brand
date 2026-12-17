import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvRig } from './RoomEnvRig';
import { getProceduralTextures } from './proceduralTextures';
import { getWebGLCapability } from '../utils/webglSupport';

interface HeroGateSceneProps {
  scrollProgress: number;
}

const _camPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

function GateDoorLeaf({
  side,
  cedarMat,
  frameMat,
  hardwareMat,
}: {
  side: 'left' | 'right';
  cedarMat: THREE.MeshStandardMaterial;
  frameMat: THREE.MeshStandardMaterial;
  hardwareMat: THREE.MeshStandardMaterial;
}) {
  const dir = side === 'left' ? 1 : -1;
  const leafWidth = 2.42;
  const leafHeight = 2.02;
  const slatCount = 13;
  const slatH = (leafHeight - 0.24) / slatCount;

  // Pivot is at x=0 (hinge pintle axis), extending along +x for left, -x for right
  return (
    <group>
      {/* Powder-coated slate steel perimeter chassis */}
      <mesh position={[dir * 0.06, leafHeight / 2, 0]} material={frameMat} castShadow receiveShadow>
        <boxGeometry args={[0.1, leafHeight, 0.09]} />
      </mesh>
      <mesh position={[dir * (leafWidth - 0.06), leafHeight / 2, 0]} material={frameMat} castShadow receiveShadow>
        <boxGeometry args={[0.1, leafHeight, 0.09]} />
      </mesh>
      <mesh position={[dir * (leafWidth / 2), leafHeight - 0.055, 0]} material={frameMat} castShadow receiveShadow>
        <boxGeometry args={[leafWidth, 0.11, 0.095]} />
      </mesh>
      <mesh position={[dir * (leafWidth / 2), 0.075, 0]} material={frameMat} castShadow receiveShadow>
        <boxGeometry args={[leafWidth, 0.11, 0.095]} />
      </mesh>

      {/* Concealed centre steel spine */}
      <mesh position={[dir * (leafWidth * 0.5), leafHeight * 0.5, 0]} material={frameMat} castShadow>
        <boxGeometry args={[0.07, leafHeight - 0.18, 0.06]} />
      </mesh>

      {/* Architectural horizontal Western red cedar slats */}
      {Array.from({ length: slatCount }).map((_, idx) => {
        const sy = 0.16 + slatH * (idx + 0.5);
        return (
          <mesh
            key={idx}
            position={[dir * (leafWidth / 2), sy, 0.01]}
            material={cedarMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[leafWidth - 0.22, slatH * 0.8, 0.042]} />
          </mesh>
        );
      })}

      {/* Brushed stainless / slate strap hinges anchored onto pintle at x=0 */}
      {[0.32, 1.02, 1.72].map((hy, idx) => (
        <group key={idx} position={[0, hy, 0.056]}>
          <mesh position={[0, 0, -0.028]} material={hardwareMat} castShadow>
            <cylinderGeometry args={[0.042, 0.042, 0.13, 12]} />
          </mesh>
          <mesh position={[dir * 0.36, 0, 0]} material={hardwareMat} castShadow>
            <boxGeometry args={[0.72, 0.068, 0.02]} />
          </mesh>
        </group>
      ))}

      {/* Stainless pull handle & drop bolt */}
      <mesh position={[dir * (leafWidth - 0.2), 1.0, 0.075]} material={hardwareMat}>
        <boxGeometry args={[0.045, 0.34, 0.032]} />
      </mesh>
      {side === 'right' && (
        <mesh position={[dir * (leafWidth - 0.08), 0.48, 0.065]} material={hardwareMat}>
          <cylinderGeometry args={[0.016, 0.016, 0.96, 8]} />
        </mesh>
      )}
    </group>
  );
}

function StonePillar({
  x,
  hingeSide,
  stoneMat,
  capMat,
  hardwareMat,
  shadowMat,
}: {
  x: number;
  hingeSide: 'left' | 'right';
  stoneMat: THREE.MeshStandardMaterial;
  capMat: THREE.MeshStandardMaterial;
  hardwareMat: THREE.MeshStandardMaterial;
  shadowMat: THREE.MeshBasicMaterial;
}) {
  const hingeDir = hingeSide === 'left' ? 1 : -1;

  return (
    <group position={[x, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.024, 0]} material={shadowMat}>
        <planeGeometry args={[2.1, 2.1]} />
      </mesh>

      <mesh position={[0, 0.12, 0]} material={capMat} castShadow receiveShadow>
        <boxGeometry args={[1.06, 0.24, 1.06]} />
      </mesh>
      <mesh position={[0, 1.26, 0]} material={stoneMat} castShadow receiveShadow>
        <boxGeometry args={[0.9, 2.06, 0.9]} />
      </mesh>
      <mesh position={[0, 2.38, 0]} material={capMat} castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.16, 1.08]} />
      </mesh>

      {[0.38, 1.08, 1.78].map((py, idx) => (
        <group key={idx} position={[hingeDir * 0.45, py, 0.025]}>
          <mesh material={hardwareMat} castShadow>
            <boxGeometry args={[0.04, 0.16, 0.18]} />
          </mesh>
          <mesh position={[hingeDir * 0.045, -0.05, 0]} material={hardwareMat} castShadow>
            <boxGeometry args={[0.1, 0.036, 0.055]} />
          </mesh>
          <mesh position={[hingeDir * 0.07, 0.01, 0]} material={hardwareMat}>
            <cylinderGeometry args={[0.018, 0.018, 0.16, 8]} />
          </mesh>
        </group>
      ))}

      {/* Contemporary architectural pier beacon */}
      <group position={[0, 2.54, 0]}>
        <mesh position={[0, -0.06, 0]} material={hardwareMat}>
          <boxGeometry args={[0.26, 0.05, 0.26]} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <meshStandardMaterial color="#FFF3D6" emissive="#F2C278" emissiveIntensity={0.48} roughness={0.3} />
          <boxGeometry args={[0.19, 0.18, 0.19]} />
        </mesh>
        <mesh position={[0, 0.17, 0]} material={hardwareMat}>
          <boxGeometry args={[0.28, 0.04, 0.28]} />
        </mesh>
      </group>
    </group>
  );
}

function WingSlattedFence({
  side,
  cedarMat,
  frameMat,
  shadowMat,
}: {
  side: 'left' | 'right';
  cedarMat: THREE.MeshStandardMaterial;
  frameMat: THREE.MeshStandardMaterial;
  shadowMat: THREE.MeshBasicMaterial;
}) {
  const dir = side === 'left' ? -1 : 1;
  const bays = 4;
  const bayWidth = 2.4;

  return (
    <group position={[dir * 3.05, 0, 0]}>
      {Array.from({ length: bays }).map((_, b) => {
        const postX = dir * ((b + 1) * bayWidth);
        return (
          <group key={b}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[postX, 0.018, 0]} material={shadowMat}>
              <planeGeometry args={[0.7, 0.7]} />
            </mesh>
            <mesh position={[postX, 0.96, 0]} material={frameMat} castShadow receiveShadow>
              <boxGeometry args={[0.13, 1.92, 0.13]} />
            </mesh>
            {Array.from({ length: 11 }).map((__, s) => {
              const sy = 0.22 + s * 0.15;
              return (
                <mesh
                  key={s}
                  position={[dir * (b * bayWidth + bayWidth * 0.5), sy, 0]}
                  material={cedarMat}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[bayWidth - 0.14, 0.115, 0.04]} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

function CypressTree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.25, 2.2, 7]} />
        <meshStandardMaterial color="#3F3832" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <coneGeometry args={[1.45, 3.1, 8]} />
        <meshStandardMaterial color="#24352F" roughness={0.86} />
      </mesh>
      <mesh position={[0, 4.35, 0]} castShadow>
        <coneGeometry args={[1.1, 2.5, 8]} />
        <meshStandardMaterial color="#2D423A" roughness={0.85} />
      </mesh>
    </group>
  );
}

function GateChoreography({
  scrollProgress,
  isSoftwareGl,
}: {
  scrollProgress: number;
  isSoftwareGl: boolean;
}) {
  const leftGateRef = useRef<THREE.Group>(null);
  const rightGateRef = useRef<THREE.Group>(null);
  const smoothProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const paceTimerRef = useRef<number | null>(null);
  const { camera, size, invalidate } = useThree();

  const textures = useMemo(() => getProceduralTextures(), []);

  const materials = useMemo(() => {
    const cedarMat = new THREE.MeshStandardMaterial({
      color: 0xd49b72,
      map: textures.cedarMap,
      bumpMap: textures.cedarBump,
      bumpScale: 0.02,
      roughness: 0.7,
      metalness: 0.02,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x26333b,
      bumpMap: textures.metalBump,
      bumpScale: 0.01,
      roughness: 0.36,
      metalness: 0.78,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xe2e1dd,
      map: textures.stoneMap,
      bumpMap: textures.stoneBump,
      bumpScale: 0.04,
      roughness: 0.88,
      metalness: 0.02,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xc7c6c1,
      roughness: 0.84,
      metalness: 0.03,
    });
    const hardwareMat = new THREE.MeshStandardMaterial({
      color: 0xb2b7ba,
      roughness: 0.25,
      metalness: 0.88,
    });
    const lawnMat = new THREE.MeshStandardMaterial({
      color: 0xd9e0d3,
      map: textures.lawnMap,
      roughness: 0.94,
      metalness: 0.0,
    });
    const gravelMat = new THREE.MeshStandardMaterial({
      color: 0xdcdbd7,
      map: textures.gravelMap,
      roughness: 0.9,
      metalness: 0.0,
    });
    const shadowMat = new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    });

    return {
      cedarMat,
      frameMat,
      stoneMat,
      capMat,
      hardwareMat,
      lawnMat,
      gravelMat,
      shadowMat,
    };
  }, [textures]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.35;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.16;
      invalidate();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [invalidate]);

  useEffect(() => {
    invalidate();
  }, [scrollProgress, size.width, size.height, invalidate]);

  useEffect(() => {
    return () => {
      if (paceTimerRef.current) window.clearTimeout(paceTimerRef.current);
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = Math.max(0, Math.min(1, scrollProgress));
    smoothProgressRef.current = THREE.MathUtils.damp(smoothProgressRef.current, target, 5.4, dt);
    const p = smoothProgressRef.current;

    const swingRatio = THREE.MathUtils.smoothstep(p, 0.02, 0.58);
    const maxAngle = 1.48;
    if (leftGateRef.current) {
      leftGateRef.current.rotation.y = swingRatio * maxAngle;
    }
    if (rightGateRef.current) {
      rightGateRef.current.rotation.y = -swingRatio * maxAngle;
    }

    const isNarrow = size.width < 768;
    const startZ = isNarrow ? 13.6 : 10.4;
    const startY = isNarrow ? 2.45 : 2.3;
    const desktopOffset = isNarrow ? 0 : (1 - THREE.MathUtils.smoothstep(p, 0, 0.5)) * -1.75;

    const camZ = THREE.MathUtils.lerp(startZ, 1.35, THREE.MathUtils.smoothstep(p, 0.12, 1.0));
    const camY = THREE.MathUtils.lerp(startY, 1.72, p) - pointerRef.current.y * (1 - p * 0.8);
    const camX = desktopOffset + pointerRef.current.x * (1 - p * 0.85);

    const lookY = isNarrow ? THREE.MathUtils.lerp(0.65, 1.15, p) : THREE.MathUtils.lerp(1.2, 1.15, p);
    const lookX = isNarrow ? 0 : desktopOffset * 0.9;

    _camPos.set(camX, camY, camZ);
    _lookTarget.set(lookX, lookY, camZ - 7.8);
    camera.position.copy(_camPos);
    camera.lookAt(_lookTarget);

    if (Math.abs(target - smoothProgressRef.current) > 0.001) {
      if (isSoftwareGl) {
        if (!paceTimerRef.current) {
          paceTimerRef.current = window.setTimeout(() => {
            paceTimerRef.current = null;
            invalidate();
          }, 80);
        }
      } else {
        invalidate();
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#EFEFEF']} />
      <fogExp2 attach="fog" args={['#EFEFEF', 0.012]} />

      <hemisphereLight args={['#E5EEF5', '#5C645A', 0.72]} />
      <directionalLight
        position={[14, 10, 10]}
        intensity={2.2}
        color="#FFF5E6"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={10}
        shadow-camera-bottom={-6}
        shadow-camera-near={1}
        shadow-camera-far={44}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={materials.lawnMat} receiveShadow>
        <planeGeometry args={[90, 90]} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -4]} material={materials.gravelMat} receiveShadow>
        <planeGeometry args={[5.3, 44]} />
      </mesh>

      <mesh position={[0, 0.035, 0]} material={materials.capMat} receiveShadow>
        <boxGeometry args={[5.5, 0.03, 0.72]} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.052, 0]} material={materials.shadowMat}>
        <planeGeometry args={[5.1, 0.9]} />
      </mesh>

      <StonePillar
        x={-2.96}
        hingeSide="left"
        stoneMat={materials.stoneMat}
        capMat={materials.capMat}
        hardwareMat={materials.hardwareMat}
        shadowMat={materials.shadowMat}
      />
      <StonePillar
        x={2.96}
        hingeSide="right"
        stoneMat={materials.stoneMat}
        capMat={materials.capMat}
        hardwareMat={materials.hardwareMat}
        shadowMat={materials.shadowMat}
      />

      <group ref={leftGateRef} position={[-2.46, 0.06, 0.025]}>
        <GateDoorLeaf
          side="left"
          cedarMat={materials.cedarMat}
          frameMat={materials.frameMat}
          hardwareMat={materials.hardwareMat}
        />
      </group>
      <group ref={rightGateRef} position={[2.46, 0.06, 0.025]}>
        <GateDoorLeaf
          side="right"
          cedarMat={materials.cedarMat}
          frameMat={materials.frameMat}
          hardwareMat={materials.hardwareMat}
        />
      </group>

      <WingSlattedFence
        side="left"
        cedarMat={materials.cedarMat}
        frameMat={materials.frameMat}
        shadowMat={materials.shadowMat}
      />
      <WingSlattedFence
        side="right"
        cedarMat={materials.cedarMat}
        frameMat={materials.frameMat}
        shadowMat={materials.shadowMat}
      />

      <CypressTree x={-8.5} z={-11} scale={1.15} />
      <CypressTree x={-5.6} z={-16} scale={1.35} />
      <CypressTree x={6.4} z={-14} scale={1.25} />
      <CypressTree x={9.8} z={-10} scale={1.05} />
      <CypressTree x={-12.5} z={-5} scale={0.95} />
      <CypressTree x={12.8} z={-6} scale={1.1} />
    </>
  );
}

export default function HeroGateScene({ scrollProgress }: HeroGateSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const capability = useMemo(() => getWebGLCapability(), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (capability.useStatic3D) {
    return (
      <div ref={containerRef} className="absolute inset-0 overflow-hidden" data-testid="hero-3d-fallback">
        <img
          src="/fenceways/slatted-hero.jpg"
          alt="Bespoke architectural horizontal slatted timber fencing"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F7F6] via-[#F7F7F6]/35 to-[#F7F7F6]/50" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0" data-testid="hero-3d-canvas">
      {inView && (
        <Canvas
          frameloop="demand"
          shadows={!capability.isSoftwareGl}
          dpr={capability.isSoftwareGl ? 1 : [1, 2]}
          camera={{ fov: 42, near: 0.1, far: 90, position: [0, 2.3, 9.8] }}
          gl={{ antialias: !capability.isSoftwareGl, powerPreference: 'high-performance' }}
        >
          <RoomEnvRig isSoftwareGl={capability.isSoftwareGl} />
          <GateChoreography scrollProgress={scrollProgress} isSoftwareGl={capability.isSoftwareGl} />
        </Canvas>
      )}
    </div>
  );
}
