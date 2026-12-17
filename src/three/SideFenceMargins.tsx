import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { getWebGLCapability } from '../utils/webglSupport';

interface SideFenceMarginsProps {
  scrollProgress: number;
}

type MarginStyle = 'slatted' | 'closeboard' | 'mesh358' | 'palisade';

function getBayStyle(index: number): MarginStyle {
  if (index < 2) return 'slatted';
  if (index < 4) return 'closeboard';
  if (index < 6) return 'mesh358';
  return 'palisade';
}

const STYLE_COLORS: Record<MarginStyle, { post: string; picket: string; rail: string }> = {
  slatted: { post: '#26333B', picket: '#A4663E', rail: '#26333B' },
  closeboard: { post: '#5C3B22', picket: '#8B5A36', rail: '#6D472B' },
  mesh358: { post: '#26333B', picket: '#3B4850', rail: '#26333B' },
  palisade: { post: '#2C3236', picket: '#4B4A46', rail: '#2C3236' },
};

function SideFenceSystem({
  scrollProgress,
  isSoftwareGl,
}: {
  scrollProgress: number;
  isSoftwareGl: boolean;
}) {
  const totalBays = 8;
  const smoothScrollRef = useRef(scrollProgress);
  const paceRef = useRef<number | null>(null);
  const postRefs = useRef<(THREE.Group | null)[]>([]);
  const railRefs = useRef<(THREE.Group | null)[]>([]);
  const { size, invalidate } = useThree();

  const textures = useMemo(() => getProceduralTextures(), []);

  const materials = useMemo(() => {
    const map: Record<
      MarginStyle,
      {
        post: THREE.MeshStandardMaterial;
        picket: THREE.MeshStandardMaterial;
        rail: THREE.MeshStandardMaterial;
      }
    > = {
      slatted: {
        post: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.slatted.post,
          roughness: 0.38,
          metalness: 0.65,
        }),
        picket: new THREE.MeshStandardMaterial({
          color: 0xd49b72,
          map: textures.cedarMap,
          bumpMap: textures.cedarBump,
          bumpScale: 0.015,
          roughness: 0.72,
          metalness: 0.02,
        }),
        rail: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.slatted.rail,
          roughness: 0.38,
          metalness: 0.65,
        }),
      },
      closeboard: {
        post: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.closeboard.post,
          bumpMap: textures.cedarBump,
          bumpScale: 0.015,
          roughness: 0.78,
          metalness: 0.02,
        }),
        picket: new THREE.MeshStandardMaterial({
          color: 0xb68052,
          map: textures.cedarMap,
          bumpMap: textures.cedarBump,
          bumpScale: 0.018,
          roughness: 0.76,
          metalness: 0.02,
        }),
        rail: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.closeboard.rail,
          roughness: 0.78,
          metalness: 0.02,
        }),
      },
      mesh358: {
        post: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.mesh358.post,
          bumpMap: textures.metalBump,
          bumpScale: 0.01,
          roughness: 0.34,
          metalness: 0.78,
        }),
        picket: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.mesh358.picket,
          roughness: 0.38,
          metalness: 0.72,
        }),
        rail: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.mesh358.rail,
          roughness: 0.34,
          metalness: 0.78,
        }),
      },
      palisade: {
        post: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.palisade.post,
          bumpMap: textures.metalBump,
          bumpScale: 0.008,
          roughness: 0.32,
          metalness: 0.8,
        }),
        picket: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.palisade.picket,
          roughness: 0.34,
          metalness: 0.76,
        }),
        rail: new THREE.MeshStandardMaterial({
          color: STYLE_COLORS.palisade.rail,
          roughness: 0.32,
          metalness: 0.8,
        }),
      },
    };
    const shadow = new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.42,
    });
    return { map, shadow };
  }, [textures]);

  useEffect(() => {
    return () => {
      if (paceRef.current) window.clearTimeout(paceRef.current);
      Object.values(materials.map).forEach((bundle) => {
        bundle.post.dispose();
        bundle.picket.dispose();
        bundle.rail.dispose();
      });
      materials.shadow.dispose();
    };
  }, [materials]);

  useEffect(() => {
    invalidate();
  }, [scrollProgress, size.width, size.height, invalidate]);

  const aspect = size.width / Math.max(1, size.height);
  const edgeX = aspect * 0.945;
  const baySpanY = 1.66 / totalBays;
  const bayHeight = baySpanY * 0.72;
  const bayWidth = 0.11;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = Math.max(0, Math.min(1, scrollProgress));
    smoothScrollRef.current = THREE.MathUtils.damp(smoothScrollRef.current, target, 8.5, dt);
    const s = smoothScrollRef.current;

    for (let i = 0; i < totalBays; i++) {
      const start = 0.03 + (i / totalBays) * 0.82;
      const end = start + 0.14;
      const t = THREE.MathUtils.clamp((s - start) / (end - start), 0, 1);
      const eased = t * t * (3 - 2 * t);
      const railProgress = THREE.MathUtils.clamp((t - 0.36) / 0.64, 0, 1);

      for (const offset of [0, totalBays]) {
        const refIdx = i + offset;
        const postGroup = postRefs.current[refIdx];
        if (postGroup) {
          postGroup.scale.set(1, Math.max(0.001, eased), 1);
          postGroup.visible = eased > 0.02;
        }

        const railGroup = railRefs.current[refIdx];
        if (railGroup) {
          railGroup.scale.set(Math.max(0.001, railProgress), 1, 1);
          railGroup.visible = railProgress > 0.02;
        }
      }
    }

    if (Math.abs(target - smoothScrollRef.current) > 0.001) {
      if (isSoftwareGl) {
        if (!paceRef.current) {
          paceRef.current = window.setTimeout(() => {
            paceRef.current = null;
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
      <ambientLight intensity={0.85} color="#F7F7F6" />
      <directionalLight position={[6, 5, 8]} intensity={1.4} color="#FFF5E6" />
      <directionalLight position={[-5, 3, 6]} intensity={0.7} color="#DCE6F0" />

      {(['left', 'right'] as const).map((side) => {
        const sign = side === 'left' ? -1 : 1;
        return (
          <group key={side} position={[sign * edgeX, 0, 0]}>
            {Array.from({ length: totalBays }).map((_, idx) => {
              const style = getBayStyle(idx);
              const mat = materials.map[style];
              const yTop = 0.8 - idx * baySpanY;
              const yBottom = yTop - bayHeight;
              const refIdx = side === 'left' ? idx : idx + totalBays;
              const isMetal = style === 'mesh358' || style === 'palisade';
              const postHalfX = bayWidth * 0.5;

              return (
                <group
                  key={idx}
                  position={[0, yBottom, 0]}
                  rotation={[0.2, -sign * 0.44, 0]}
                >
                  <group
                    ref={(el) => {
                      postRefs.current[refIdx] = el;
                    }}
                    visible={false}
                  >
                    <mesh
                      position={[0, 0.002, 0]}
                      rotation={[-Math.PI / 2, 0, 0]}
                      material={materials.shadow}
                    >
                      <planeGeometry args={[bayWidth * 1.45, 0.055]} />
                    </mesh>

                    {[-postHalfX, postHalfX].map((px, pSideIdx) => (
                      <mesh key={pSideIdx} position={[px, bayHeight * 0.5, 0]} material={mat.post}>
                        <boxGeometry args={[0.013, bayHeight, 0.014]} />
                      </mesh>
                    ))}

                    {style === 'slatted'
                      ? [0.22, 0.39, 0.56, 0.73, 0.9].map((ry, sIdx) => (
                          <mesh
                            key={sIdx}
                            position={[0, bayHeight * ry, -0.002]}
                            material={mat.picket}
                          >
                            <boxGeometry args={[bayWidth * 0.86, bayHeight * 0.12, 0.005]} />
                          </mesh>
                        ))
                      : [-0.032, -0.011, 0.011, 0.032].map((px, pIdx) => (
                          <group key={pIdx} position={[px, 0, -0.003]}>
                            <mesh position={[0, bayHeight * 0.48, 0]} material={mat.picket}>
                              <boxGeometry args={[isMetal ? 0.005 : 0.015, bayHeight * 0.88, 0.006]} />
                            </mesh>
                            {style === 'palisade' && (
                              <mesh position={[0, bayHeight * 0.95, 0]} material={mat.picket}>
                                <coneGeometry args={[0.0045, 0.014, 4]} />
                              </mesh>
                            )}
                          </group>
                        ))}
                  </group>

                  <group
                    ref={(el) => {
                      railRefs.current[refIdx] = el;
                    }}
                    visible={false}
                  >
                    <mesh position={[0, bayHeight * 0.82, 0.006]} material={mat.rail}>
                      <boxGeometry args={[bayWidth + 0.008, 0.008, 0.008]} />
                    </mesh>
                    <mesh position={[0, bayHeight * 0.22, 0.006]} material={mat.rail}>
                      <boxGeometry args={[bayWidth + 0.008, 0.008, 0.008]} />
                    </mesh>
                  </group>
                </group>
              );
            })}
          </group>
        );
      })}
    </>
  );
}

export default function SideFenceMargins({ scrollProgress }: SideFenceMarginsProps) {
  const [hasRoomForMargins, setHasRoomForMargins] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1280px)').matches : false
  );
  const capability = useMemo(() => getWebGLCapability(), []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const sync = () => setHasRoomForMargins(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  if (!hasRoomForMargins || capability.useStatic3D) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 hidden xl:block [&_*]:!pointer-events-none"
      aria-hidden="true"
      data-testid="side-fences-canvas"
    >
      <Canvas
        orthographic
        frameloop="demand"
        dpr={capability.isSoftwareGl ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5], zoom: 1 }}
        style={{ pointerEvents: 'none' }}
        gl={{ alpha: true, antialias: !capability.isSoftwareGl, powerPreference: 'low-power' }}
        onCreated={({ camera, size }) => {
          const aspect = size.width / Math.max(1, size.height);
          const cam = camera as THREE.OrthographicCamera;
          cam.left = -aspect;
          cam.right = aspect;
          cam.top = 1;
          cam.bottom = -1;
          cam.updateProjectionMatrix();
        }}
      >
        <OrthoSync />
        <SideFenceSystem
          scrollProgress={scrollProgress}
          isSoftwareGl={capability.isSoftwareGl}
        />
      </Canvas>
    </div>
  );
}

function OrthoSync() {
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    const aspect = size.width / Math.max(1, size.height);
    cam.left = -aspect;
    cam.right = aspect;
    cam.top = 1;
    cam.bottom = -1;
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);
  return null;
}
