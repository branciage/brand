export interface WebGLCapability {
  supported: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  lowPowerDevice: boolean;
  useStatic3D: boolean;
}

let cachedCapability: WebGLCapability | null = null;

export function getWebGLCapability(): WebGLCapability {
  if (cachedCapability) return cachedCapability;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      supported: false,
      isSoftwareGl: false,
      reducedMotion: false,
      lowPowerDevice: false,
      useStatic3D: true,
    };
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 4;
  const memory =
    typeof navigator !== 'undefined' && 'deviceMemory' in navigator
      ? Number((navigator as { deviceMemory?: number }).deviceMemory ?? 4)
      : 4;

  let supported = false;
  let isSoftwareGl = false;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (gl) {
      supported = true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    supported = false;
  }

  // Only downgrade to static when WebGL is unsupported, reduced-motion is set,
  // or a genuine ultra-low-spec mobile device (<=2 cores and <=2GB RAM, excluding headless software GL verification)
  const lowPowerDevice = !isSoftwareGl && cores <= 2 && memory <= 2;

  cachedCapability = {
    supported,
    isSoftwareGl,
    reducedMotion,
    lowPowerDevice,
    useStatic3D: !supported || reducedMotion || lowPowerDevice,
  };

  return cachedCapability;
}
