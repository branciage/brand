import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvRig } from './RoomEnvRig';
import { getProceduralTextures } from './proceduralTextures';
import type { FenceStyleKey, GateKey, MaterialKey } from '../config/company';
import type { HeightMetres } from '../utils/pricing';
import { getWebGLCapability } from '../utils/webglSupport';

export interface MiniRenderPreset {
  material: MaterialKey;
  style: FenceStyleKey;
  heightM: HeightMetres;
  colorHex: string;
  gate: GateKey;
}

function MiniFenceMesh({ preset }: { preset: MiniRenderPreset }) {
  const { invalidate } = useThree();
  const textures = useMemo(() => getProceduralTextures(), []);

  const isMetal =
    preset.material === 'security_mesh' ||
    preset.material === 'palisade' ||
    preset.material === 'automated_gate';
  const isWood = preset.material === 'slatted_timber' || preset.material === 'closeboard';
  const h = preset.heightM * 0.92;

  const mainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(preset.colorHex),
        map: isWood ? textures.cedarMap : undefined,
        bumpMap: isWood ? textures.cedarBump : isMetal ? textures.metalBump : undefined,
        bumpScale: isWood ? 0.015 : 0.008,
        roughness: isWood ? 0.72 : isMetal ? 0.34 : 0.42,
        metalness: isMetal ? 0.72 : 0.03,
      }),
    [preset.colorHex, isWood, isMetal, textures]
  );

  const postMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: isMetal ? new THREE.Color(preset.colorHex) : new THREE.Color('#26333B'),
        roughness: 0.38,
        metalness: 0.65,
      }),
    [preset.colorHex, isMetal]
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
  }, [preset, invalidate]);

  useEffect(() => {
    return () => {
      mainMat.dispose();
      postMat.dispose();
      lawnMat.dispose();
      shadowMat.dispose();
    };
  }, [mainMat, postMat, lawnMat, shadowMat]);

  return (
    <>
      <color attach="background" args={['#EFEFEF']} />
      <hemisphereLight args={['#E5EEF5', '#5C645A', 0.85]} />
      <directionalLight position={[9, 6, 7]} intensity={2.0} color="#FFF5E6" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={lawnMat}>
        <planeGeometry args={[18, 18]} />
      </mesh>

      {[-2.2, 0, 2.2].map((px, i) => (
        <group key={`p-${i}`} position={[px, 0, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} material={shadowMat}>
            <planeGeometry args={[0.6, 0.6]} />
          </mesh>
          <mesh position={[0, h / 2, 0]} material={postMat}>
            <boxGeometry args={[0.11, h + 0.06, 0.11]} />
          </mesh>
        </group>
      ))}

      {[-1.1, 1.1].map((bx, bIdx) => (
        <group key={`b-${bIdx}`} position={[bx, 0, 0]}>
          {preset.style === 'horizontal_slat' || preset.style === 'double_sided_slat' ? (
            Array.from({ length: 9 }).map((_, k) => (
              <mesh key={k} position={[0, 0.16 + k * ((h - 0.2) / 9), 0]} material={mainMat}>
                <boxGeometry args={[2.1, 0.11, 0.036]} />
              </mesh>
            ))
          ) : (
            <>
              <mesh position={[0, h - 0.14, 0]} material={postMat}>
                <boxGeometry args={[2.15, 0.055, 0.055]} />
              </mesh>
              <mesh position={[0, 0.15, 0]} material={postMat}>
                <boxGeometry args={[2.15, 0.055, 0.055]} />
              </mesh>
              {Array.from({ length: 10 }).map((_, k) => (
                <mesh
                  key={k}
                  position={[-0.96 + k * 0.21, h / 2, k % 2 === 0 ? 0.01 : -0.01]}
                  material={mainMat}
                >
                  <boxGeometry args={[isMetal ? 0.032 : 0.18, h - 0.06, 0.03]} />
                </mesh>
              ))}
            </>
          )}
        </group>
      ))}
    </>
  );
}

export default function FenceMini3D({
  preset,
  title,
}: {
  preset: MiniRenderPreset;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const capability = useMemo(() => getWebGLCapability(), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: '120px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (capability.useStatic3D) {
    return (
      <div
        ref={ref}
        className="flex h-full w-full flex-col items-center justify-center bg-[#EFEFEF] p-6 text-center"
        aria-label={title}
      >
        <div className="flex h-28 items-end gap-1.5">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="w-4 border border-[#26333B]/15"
              style={{ height: `${55 + (idx % 2) * 18}%`, backgroundColor: preset.colorHex }}
            />
          ))}
        </div>
        <span className="mt-3 text-xs font-medium text-[#525860]">{title} · 3D Elevation</span>
      </div>
    );
  }

  return (
    <div ref={ref} className="h-full w-full bg-[#EFEFEF]" aria-label={title}>
      {inView && (
        <Canvas
          frameloop="demand"
          dpr={1}
          camera={{ fov: 36, near: 0.1, far: 40, position: [2.9, 1.55, 3.8] }}
          gl={{ antialias: !capability.isSoftwareGl, powerPreference: 'low-power' }}
        >
          <RoomEnvRig isSoftwareGl={capability.isSoftwareGl} />
          <MiniFenceMesh preset={preset} />
        </Canvas>
      )}
    </div>
  );
}
