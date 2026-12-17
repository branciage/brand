import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvRig } from './RoomEnvRig';
import { getProceduralTextures } from './proceduralTextures';
import type { FenceDesignConfig } from '../utils/pricing';
import { getWebGLCapability } from '../utils/webglSupport';

interface FenceConfigurator3DProps {
  config: FenceDesignConfig;
  gateOpen: boolean;
}

function ConfiguratorModel({
  config,
  gateOpen,
  isSoftwareGl,
}: {
  config: FenceDesignConfig;
  gateOpen: boolean;
  isSoftwareGl: boolean;
}) {
  const textures = useMemo(() => getProceduralTextures(), []);
  const walkGateRef = useRef<THREE.Group>(null);
  const leftDriveRef = useRef<THREE.Group>(null);
  const rightDriveRef = useRef<THREE.Group>(null);
  const currentSwingRef = useRef(0);
  const paceTimerRef = useRef<number | null>(null);
  const { invalidate } = useThree();

  const heightMeters = config.heightM;
  const visibleBays = Math.max(2, Math.min(5, Math.round(config.lengthM / 15)));
  const bayWidth = 2.05;

  const isMetal =
    config.material === 'security_mesh' ||
    config.material === 'palisade' ||
    config.material === 'automated_gate';
  const isWood = config.material === 'slatted_timber' || config.material === 'closeboard';

  const mainMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.colorHex),
      map: isWood ? textures.cedarMap : undefined,
      bumpMap: isWood ? textures.cedarBump : isMetal ? textures.metalBump : undefined,
      bumpScale: isWood ? 0.018 : isMetal ? 0.008 : 0,
      roughness: isWood ? 0.72 : isMetal ? 0.34 : 0.42,
      metalness: isMetal ? 0.7 : 0.03,
    });
  }, [config.colorHex, isWood, isMetal, textures]);

  const trimMat = useMemo(() => {
    const base =
      config.material === 'slatted_timber'
        ? new THREE.Color('#26333B')
        : new THREE.Color(config.colorHex).multiplyScalar(0.84);
    return new THREE.MeshStandardMaterial({
      color: base,
      roughness: config.material === 'slatted_timber' ? 0.36 : 0.75,
      metalness: config.material === 'slatted_timber' || isMetal ? 0.72 : 0.03,
    });
  }, [config.material, config.colorHex, isMetal]);

  const stoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xe2e1dd,
        map: textures.stoneMap,
        bumpMap: textures.stoneBump,
        bumpScale: 0.035,
        roughness: 0.88,
      }),
    [textures]
  );

  const lawnMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xd9e0d3,
        map: textures.lawnMap,
        roughness: 0.94,
      }),
    [textures]
  );

  const hardwareMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xb2b7ba,
        roughness: 0.25,
        metalness: 0.88,
      }),
    []
  );

  const slateMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x26333b,
        roughness: 0.34,
        metalness: 0.8,
      }),
    []
  );

  const shadowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: textures.contactShadowMap,
        transparent: true,
        depthWrite: false,
        opacity: 0.48,
      }),
    [textures]
  );

  useEffect(() => {
    invalidate();
  }, [config, gateOpen, invalidate]);

  useEffect(() => {
    return () => {
      if (paceTimerRef.current) window.clearTimeout(paceTimerRef.current);
      mainMat.dispose();
      trimMat.dispose();
      stoneMat.dispose();
      lawnMat.dispose();
      hardwareMat.dispose();
      slateMat.dispose();
      shadowMat.dispose();
    };
  }, [mainMat, trimMat, stoneMat, lawnMat, hardwareMat, slateMat, shadowMat]);

  useFrame((_, delta) => {
    const target = gateOpen ? 1.32 : 0;
    currentSwingRef.current = THREE.MathUtils.damp(currentSwingRef.current, target, 6.2, Math.min(delta, 0.05));

    if (walkGateRef.current) {
      walkGateRef.current.rotation.y = currentSwingRef.current;
    }
    if (leftDriveRef.current) {
      leftDriveRef.current.rotation.y = currentSwingRef.current;
    }
    if (rightDriveRef.current) {
      rightDriveRef.current.rotation.y = -currentSwingRef.current;
    }

    if (Math.abs(target - currentSwingRef.current) > 0.002) {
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

  const renderPanel = (width: number, h: number, keyPrefix: string) => {
    if (config.material === 'security_mesh') {
      const cols = Math.max(12, Math.round(width * 8));
      const rows = Math.max(7, Math.round(h * 5));
      return (
        <group>
          {/* Rigid upper and lower clamp bars */}
          <mesh position={[0, h - 0.04, 0]} material={trimMat} castShadow>
            <boxGeometry args={[width, 0.05, 0.05]} />
          </mesh>
          <mesh position={[0, 0.05, 0]} material={trimMat} castShadow>
            <boxGeometry args={[width, 0.05, 0.05]} />
          </mesh>
          {Array.from({ length: cols }).map((_, idx) => {
            const x = -width / 2 + ((idx + 0.5) / cols) * width;
            return (
              <mesh key={`${keyPrefix}-mv-${idx}`} position={[x, h / 2, 0]} material={mainMat}>
                <boxGeometry args={[0.012, h - 0.06, 0.012]} />
              </mesh>
            );
          })}
          {Array.from({ length: rows }).map((_, rIdx) => {
            const y = 0.1 + ((rIdx + 0.5) / rows) * (h - 0.18);
            return (
              <mesh key={`${keyPrefix}-mh-${rIdx}`} position={[0, y, 0.006]} material={mainMat}>
                <boxGeometry args={[width - 0.04, 0.012, 0.012]} />
              </mesh>
            );
          })}
        </group>
      );
    }

    if (config.material === 'palisade') {
      const pales = Math.max(8, Math.round(width * 5.5));
      return (
        <group>
          <mesh position={[0, h - 0.2, 0]} material={trimMat} castShadow>
            <boxGeometry args={[width, 0.05, 0.05]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} material={trimMat} castShadow>
            <boxGeometry args={[width, 0.05, 0.05]} />
          </mesh>
          {Array.from({ length: pales }).map((_, idx) => {
            const px = -width / 2 + ((idx + 0.5) / pales) * width;
            const pH = h - 0.1;
            return (
              <group key={`${keyPrefix}-pl-${idx}`} position={[px, pH / 2 + 0.04, 0]}>
                <mesh material={mainMat} castShadow receiveShadow>
                  <boxGeometry args={[0.048, pH, 0.025]} />
                </mesh>
                <mesh position={[0, pH / 2 + 0.055, 0]} material={mainMat}>
                  <coneGeometry args={[0.032, 0.11, 4]} />
                </mesh>
              </group>
            );
          })}
        </group>
      );
    }

    if (config.style === 'horizontal_slat' || config.style === 'double_sided_slat' || config.material === 'automated_gate') {
      const slatCount = Math.max(6, Math.round(h * 6.5));
      const slatH = (h - 0.12) / slatCount;
      const isDouble = config.style === 'double_sided_slat';
      return (
        <group>
          {Array.from({ length: slatCount }).map((_, idx) => (
            <mesh
              key={`${keyPrefix}-hs-${idx}`}
              position={[0, 0.09 + slatH * (idx + 0.5), isDouble && idx % 2 === 0 ? 0.012 : 0]}
              material={mainMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[width - 0.06, slatH * 0.84, 0.036]} />
            </mesh>
          ))}
          <mesh position={[0, h - 0.025, 0]} material={trimMat} castShadow>
            <boxGeometry args={[width, 0.05, 0.075]} />
          </mesh>
        </group>
      );
    }

    // Closeboard featheredge boards
    const boardCount = Math.max(9, Math.round(width * 5.6));
    const boardW = (width - 0.06) / boardCount;
    return (
      <group>
        <mesh position={[0, h - 0.14, -0.02]} material={trimMat} castShadow>
          <boxGeometry args={[width, 0.075, 0.045]} />
        </mesh>
        <mesh position={[0, h * 0.5, -0.02]} material={trimMat} castShadow>
          <boxGeometry args={[width, 0.075, 0.045]} />
        </mesh>
        <mesh position={[0, 0.14, -0.02]} material={trimMat} castShadow>
          <boxGeometry args={[width, 0.075, 0.045]} />
        </mesh>
        {Array.from({ length: boardCount }).map((_, idx) => {
          const bx = -width / 2 + 0.03 + boardW * (idx + 0.5);
          return (
            <mesh
              key={`${keyPrefix}-cb-${idx}`}
              position={[bx, h / 2, idx % 2 === 0 ? 0.008 : 0.016]}
              material={mainMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[boardW * 1.08, h - 0.06, 0.024]} />
            </mesh>
          );
        })}
      </group>
    );
  };

  const renderPost = (x: number, key: string, tall = false) => {
    const pH = heightMeters + (tall ? 0.12 : 0.05);
    const postSize = isMetal ? 0.085 : 0.115;
    return (
      <group key={key} position={[x, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} material={shadowMat}>
          <planeGeometry args={[0.56, 0.56]} />
        </mesh>
        <mesh position={[0, pH / 2, 0]} material={trimMat} castShadow receiveShadow>
          <boxGeometry args={[postSize, pH, postSize]} />
        </mesh>
      </group>
    );
  };

  const totalWidth =
    config.gate === 'driveway'
      ? visibleBays * bayWidth + 1.4
      : visibleBays * bayWidth;
  const startX = -totalWidth / 2;

  return (
    <>
      <color attach="background" args={['#EFEFEF']} />
      <fogExp2 attach="fog" args={['#EFEFEF', 0.03]} />
      <hemisphereLight args={['#E5EEF5', '#5C645A', 0.8]} />
      <directionalLight
        position={[11, 8, 9]}
        intensity={2.1}
        color="#FFF5E6"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />

      {/* Architectural ground plinth */}
      <mesh position={[0, -0.06, 0]} material={lawnMat} receiveShadow>
        <cylinderGeometry args={[7.2, 7.4, 0.12, 48]} />
      </mesh>
      <mesh position={[0, -0.14, 0]} material={stoneMat} receiveShadow>
        <cylinderGeometry args={[7.45, 7.55, 0.08, 48]} />
      </mesh>

      {config.gate === 'none' && (
        <group>
          {Array.from({ length: visibleBays + 1 }).map((_, idx) =>
            renderPost(startX + idx * bayWidth, `post-${idx}`)
          )}
          {Array.from({ length: visibleBays }).map((_, idx) => (
            <group key={`bay-${idx}`} position={[startX + (idx + 0.5) * bayWidth, 0, 0]}>
              {renderPanel(bayWidth - 0.08, heightMeters, `bay-${idx}`)}
            </group>
          ))}
        </group>
      )}

      {config.gate === 'pedestrian' && (
        <group>
          {renderPost(startX, 'wpost-0')}
          <group position={[startX + bayWidth * 0.5, 0, 0]}>
            {renderPanel(bayWidth - 0.08, heightMeters, 'wleft')}
          </group>
          {renderPost(startX + bayWidth, 'wpost-1', true)}

          <group ref={walkGateRef} position={[startX + bayWidth + 0.06, 0.03, 0]}>
            {[heightMeters * 0.22, heightMeters * 0.78].map((hy, hIdx) => (
              <group key={hIdx} position={[0, hy, 0.035]}>
                <mesh material={hardwareMat}>
                  <cylinderGeometry args={[0.026, 0.026, 0.1, 10]} />
                </mesh>
                <mesh position={[0.16, 0, 0]} material={hardwareMat}>
                  <boxGeometry args={[0.32, 0.04, 0.018]} />
                </mesh>
              </group>
            ))}
            <group position={[0.56, 0, 0]}>
              {renderPanel(1.06, heightMeters - 0.04, 'walkgate')}
            </group>
            <mesh position={[1.05, heightMeters * 0.52, 0.05]} material={hardwareMat}>
              <boxGeometry args={[0.055, 0.14, 0.035]} />
            </mesh>
          </group>

          {renderPost(startX + bayWidth + 1.24, 'wpost-2', true)}
          {Array.from({ length: Math.max(1, visibleBays - 1) }).map((_, idx) => {
            const bx = startX + bayWidth + 1.24 + (idx + 0.5) * bayWidth;
            return (
              <group key={`wright-${idx}`}>
                <group position={[bx, 0, 0]}>
                  {renderPanel(bayWidth - 0.08, heightMeters, `wright-${idx}`)}
                </group>
                {renderPost(startX + bayWidth + 1.24 + (idx + 1) * bayWidth, `wpost-r-${idx}`)}
              </group>
            );
          })}
        </group>
      )}

      {config.gate === 'driveway' && (
        <group>
          <mesh position={[0, 0.008, 0]} receiveShadow>
            <boxGeometry args={[3.8, 0.016, 5.2]} />
            <meshStandardMaterial color="#D4D2CD" map={textures.gravelMap} roughness={0.92} />
          </mesh>

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.05, 0.018, 0]} material={shadowMat}>
            <planeGeometry args={[1.4, 1.4]} />
          </mesh>
          <mesh position={[-2.05, heightMeters * 0.54, 0]} material={stoneMat} castShadow receiveShadow>
            <boxGeometry args={[0.6, heightMeters * 1.08, 0.6]} />
          </mesh>
          <mesh position={[-2.05, heightMeters * 1.11, 0]} material={stoneMat} castShadow>
            <boxGeometry args={[0.72, 0.1, 0.72]} />
          </mesh>
          <group position={[-2.05 - bayWidth * 0.5 - 0.25, 0, 0]}>
            {renderPanel(bayWidth - 0.1, heightMeters * 0.92, 'dwing-l')}
          </group>
          {renderPost(-2.05 - bayWidth - 0.25, 'dpost-l')}

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.05, 0.018, 0]} material={shadowMat}>
            <planeGeometry args={[1.4, 1.4]} />
          </mesh>
          <mesh position={[2.05, heightMeters * 0.54, 0]} material={stoneMat} castShadow receiveShadow>
            <boxGeometry args={[0.6, heightMeters * 1.08, 0.6]} />
          </mesh>
          <mesh position={[2.05, heightMeters * 1.11, 0]} material={stoneMat} castShadow>
            <boxGeometry args={[0.72, 0.1, 0.72]} />
          </mesh>
          <group position={[2.05 + bayWidth * 0.5 + 0.25, 0, 0]}>
            {renderPanel(bayWidth - 0.1, heightMeters * 0.92, 'dwing-r')}
          </group>
          {renderPost(2.05 + bayWidth + 0.25, 'dpost-r')}

          <group ref={leftDriveRef} position={[-1.72, 0.04, 0]}>
            <group position={[0.84, 0, 0]}>
              {renderPanel(1.64, heightMeters, 'dleaf-l')}
            </group>
            {[heightMeters * 0.78, heightMeters * 0.22].map((hy, hIdx) => (
              <group key={hIdx} position={[0, hy, 0.04]}>
                <mesh material={slateMat}>
                  <cylinderGeometry args={[0.032, 0.032, 0.11, 10]} />
                </mesh>
                <mesh position={[0.24, 0, 0]} material={hardwareMat}>
                  <boxGeometry args={[0.48, 0.055, 0.025]} />
                </mesh>
              </group>
            ))}
          </group>

          <group ref={rightDriveRef} position={[1.72, 0.04, 0]}>
            <group position={[-0.84, 0, 0]}>
              {renderPanel(1.64, heightMeters, 'dleaf-r')}
            </group>
            {[heightMeters * 0.78, heightMeters * 0.22].map((hy, hIdx) => (
              <group key={hIdx} position={[0, hy, 0.04]}>
                <mesh material={slateMat}>
                  <cylinderGeometry args={[0.032, 0.032, 0.11, 10]} />
                </mesh>
                <mesh position={[-0.24, 0, 0]} material={hardwareMat}>
                  <boxGeometry args={[0.48, 0.055, 0.025]} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      )}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.07}
        minDistance={3.6}
        maxDistance={12}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI / 2 - 0.05}
        target={[0, heightMeters * 0.5, 0]}
        onChange={() => invalidate()}
      />
    </>
  );
}

export default function FenceConfigurator3D({ config, gateOpen }: FenceConfigurator3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const capability = useMemo(() => getWebGLCapability(), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 }
    );
    observerObserve(obs, el);
    return () => obs.disconnect();
  }, []);

  if (capability.useStatic3D) {
    return (
      <div
        ref={containerRef}
        className="relative flex h-full w-full flex-col items-center justify-center bg-[#EFEFEF] p-8 text-center"
        data-testid="configurator-3d-fallback"
      >
        <div
          className="elev-rest mb-4 h-36 w-full max-w-sm border border-[#26333B]/15 bg-white p-4"
          style={{ borderTopWidth: 6, borderTopColor: config.colorHex }}
        >
          <div className="flex h-full items-end justify-center gap-2">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="w-5 border border-[#26333B]/15"
                style={{
                  height: `${Math.min(100, 44 + config.heightM * 22)}%`,
                  backgroundColor: config.colorHex,
                }}
              />
            ))}
          </div>
        </div>
        <p className="font-display text-lg text-[#26333B]">
          {config.heightM.toFixed(1)} m {config.colorName} Preview
        </p>
        <p className="mt-1 text-sm text-[#525860]">
          Architectural elevation shown for reduced-motion or low-power mode.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full" data-testid="configurator-3d-canvas">
      {inView && (
        <Canvas
          frameloop="demand"
          shadows={!capability.isSoftwareGl}
          dpr={capability.isSoftwareGl ? 1 : [1, 2]}
          camera={{ fov: 38, near: 0.1, far: 60, position: [4.2, 2.7, 6.2] }}
          gl={{ antialias: !capability.isSoftwareGl, powerPreference: 'high-performance' }}
        >
          <RoomEnvRig isSoftwareGl={capability.isSoftwareGl} />
          <ConfiguratorModel
            config={config}
            gateOpen={gateOpen}
            isSoftwareGl={capability.isSoftwareGl}
          />
        </Canvas>
      )}
    </div>
  );
}

function observerObserve(obs: IntersectionObserver, el: HTMLElement) {
  obs.observe(el);
}
