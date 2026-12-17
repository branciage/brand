import * as THREE from 'three';

interface TextureBundle {
  cedarMap: THREE.CanvasTexture;
  cedarBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  lawnMap: THREE.CanvasTexture;
  gravelMap: THREE.CanvasTexture;
  metalBump: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
}

let cachedTextures: TextureBundle | null = null;

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function getProceduralTextures(): TextureBundle {
  if (cachedTextures) return cachedTextures;

  // 1. Cedar Wood Grain + Bump
  const [cedarCanvas, cedarCtx] = createCanvas(256);
  const [cedarBumpCanvas, cedarBumpCtx] = createCanvas(256);

  cedarCtx.fillStyle = '#AE5B29';
  cedarCtx.fillRect(0, 0, 256, 256);
  cedarBumpCtx.fillStyle = '#808080';
  cedarBumpCtx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 180; i++) {
    const x = (i / 180) * 256;
    const tone = Math.sin(i * 0.45) * 18 + Math.cos(i * 1.15) * 9;
    const r = Math.min(255, Math.max(0, 174 + tone));
    const g = Math.min(255, Math.max(0, 91 + tone * 0.65));
    const b = Math.min(255, Math.max(0, 41 + tone * 0.38));
    cedarCtx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    cedarCtx.fillRect(x, 0, 2.2, 256);

    const bVal = Math.min(255, Math.max(0, 128 + tone * 2.3));
    cedarBumpCtx.fillStyle = `rgb(${Math.round(bVal)}, ${Math.round(bVal)}, ${Math.round(bVal)})`;
    cedarBumpCtx.fillRect(x, 0, 2.2, 256);
  }

  for (let k = 0; k < 4; k++) {
    const kx = 36 + k * 64;
    const ky = 46 + ((k * 89) % 164);
    const grad = cedarCtx.createRadialGradient(kx, ky, 2, kx, ky, 15);
    grad.addColorStop(0, 'rgba(72, 34, 12, 0.64)');
    grad.addColorStop(1, 'rgba(174, 91, 41, 0)');
    cedarCtx.fillStyle = grad;
    cedarCtx.beginPath();
    cedarCtx.ellipse(kx, ky, 6.5, 15, 0.08, 0, Math.PI * 2);
    cedarCtx.fill();
  }

  // 2. Coursed Limestone Masonry + Deep Mortar Bump
  const [stoneCanvas, stoneCtx] = createCanvas(256);
  const [stoneBumpCanvas, stoneBumpCtx] = createCanvas(256);
  stoneCtx.fillStyle = '#8A8172';
  stoneCtx.fillRect(0, 0, 256, 256);
  stoneBumpCtx.fillStyle = '#2E2E2E';
  stoneBumpCtx.fillRect(0, 0, 256, 256);

  const stonePalette = ['#CEC5B2', '#C0B6A2', '#D4CCB9', '#B3A995', '#C7BDA9'];
  const rows = 8;
  const rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    let x = r % 2 === 0 ? 0 : -24;
    let col = 0;
    while (x < 256) {
      const w = 44 + ((r * 17 + col * 31) % 36);
      const color = stonePalette[(r * 3 + col) % stonePalette.length];
      stoneCtx.fillStyle = color;
      stoneCtx.fillRect(x + 2.5, r * rowH + 2.5, w - 5, rowH - 5);

      const bumpShade = 170 + ((r * 19 + col * 23) % 52);
      stoneBumpCtx.fillStyle = `rgb(${bumpShade},${bumpShade},${bumpShade})`;
      stoneBumpCtx.fillRect(x + 2.5, r * rowH + 2.5, w - 5, rowH - 5);
      x += w;
      col++;
    }
  }

  // 3. Sunlit Late-Afternoon Residential Lawn
  const [lawnCanvas, lawnCtx] = createCanvas(256);
  lawnCtx.fillStyle = '#677E4D';
  lawnCtx.fillRect(0, 0, 256, 256);
  for (let s = 0; s < 8; s++) {
    lawnCtx.fillStyle = s % 2 === 0 ? 'rgba(136, 158, 96, 0.25)' : 'rgba(62, 86, 48, 0.2)';
    lawnCtx.fillRect(s * 32, 0, 32, 256);
  }
  for (let i = 0; i < 820; i++) {
    const gx = (i * 73) % 256;
    const gy = (i * 137) % 256;
    lawnCtx.fillStyle = i % 3 === 0 ? 'rgba(165, 180, 110, 0.34)' : 'rgba(50, 72, 40, 0.28)';
    lawnCtx.fillRect(gx, gy, 2, 3);
  }

  // 4. Crushed Limestone / Aggregate Driveway
  const [gravelCanvas, gravelCtx] = createCanvas(256);
  gravelCtx.fillStyle = '#D2CBBE';
  gravelCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1100; i++) {
    const gx = (i * 59) % 256;
    const gy = (i * 97) % 256;
    const shade = 180 + (i % 46);
    gravelCtx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
    gravelCtx.fillRect(gx, gy, 2.5, 2.5);
  }

  // 5. Brushed / Forged Metal Bump
  const [metalCanvas, metalCtx] = createCanvas(128);
  metalCtx.fillStyle = '#808080';
  metalCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y++) {
    const v = 114 + ((y * 37) % 30);
    metalCtx.fillStyle = `rgb(${v},${v},${v})`;
    metalCtx.fillRect(0, y, 128, 1);
  }

  // 6. Warm Ground Contact Shadow Radial Map
  const [shadowCanvas, shadowCtx] = createCanvas(128);
  const shadowGrad = shadowCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
  shadowGrad.addColorStop(0, 'rgba(20, 32, 22, 0.56)');
  shadowGrad.addColorStop(0.48, 'rgba(32, 38, 24, 0.28)');
  shadowGrad.addColorStop(1, 'rgba(32, 38, 24, 0)');
  shadowCtx.fillStyle = shadowGrad;
  shadowCtx.fillRect(0, 0, 128, 128);

  const contactTex = new THREE.CanvasTexture(shadowCanvas);
  contactTex.colorSpace = THREE.SRGBColorSpace;
  contactTex.needsUpdate = true;

  cachedTextures = {
    cedarMap: finalizeTexture(cedarCanvas, 1, 1, true),
    cedarBump: finalizeTexture(cedarBumpCanvas, 1, 1, false),
    stoneMap: finalizeTexture(stoneCanvas, 1, 2, true),
    stoneBump: finalizeTexture(stoneBumpCanvas, 1, 2, false),
    lawnMap: finalizeTexture(lawnCanvas, 6, 6, true),
    gravelMap: finalizeTexture(gravelCanvas, 3, 6, true),
    metalBump: finalizeTexture(metalCanvas, 2, 2, false),
    contactShadowMap: contactTex,
  };

  return cachedTextures;
}
