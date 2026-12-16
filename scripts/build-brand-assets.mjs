import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

fs.mkdirSync(publicDir, { recursive: true });

function compressSvg(svg) {
  return svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const ogSvg = compressSvg(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#F4F5F8"/>
      <stop offset="55%" stop-color="#E7EEFB"/>
      <stop offset="100%" stop-color="#D7E2FA"/>
    </linearGradient>
    <radialGradient id="auroraA" cx="76%" cy="22%" r="52%">
      <stop offset="0%" stop-color="#9CC4FF" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="#7A5CFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#F4F5F8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="auroraB" cx="24%" cy="76%" r="48%">
      <stop offset="0%" stop-color="#2A3BFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#F4F5F8" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect width="1200" height="630" fill="url(#auroraA)"/>
  <rect width="1200" height="630" fill="url(#auroraB)"/>

  <circle cx="930" cy="176" r="108" fill="#FFFFFF" fill-opacity="0.58"/>
  <circle cx="930" cy="176" r="56" fill="#2A3BFF" fill-opacity="0.12"/>

  <path d="M0 402 Q160 328 310 366 T640 338 T950 284 T1200 336 L1200 630 L0 630 Z" fill="#9CC4FF" fill-opacity="0.46"/>
  <path d="M0 448 Q190 388 380 426 T760 368 T1060 344 L1200 374 L1200 630 L0 630 Z" fill="#2A3BFF" fill-opacity="0.18"/>
  <path d="M0 500 Q240 432 470 478 T890 420 L1200 452 L1200 630 L0 630 Z" fill="#0B0F1E" fill-opacity="0.88"/>
  <path d="M0 546 Q290 502 580 538 T1020 492 L1200 520 L1200 630 L0 630 Z" fill="#0A0D18"/>

  <rect x="76" y="68" width="232" height="40" rx="20" fill="#FFFFFF" stroke="#E4E8F2" stroke-width="1.5"/>
  <rect x="94" y="83" width="10" height="10" rx="2.5" fill="#E5482F"/>
  <text x="114" y="93" font-family="DejaVu Sans, Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="1.6" fill="#0A0D18">IN BUILD · SEASON 0</text>

  <rect x="76" y="160" width="64" height="64" rx="16" fill="#E5482F"/>
  <rect x="88" y="172" width="40" height="40" rx="9" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
  <path d="M97 201 L107 187 L114 195 L123 182" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="160" y="210" font-family="DejaVu Sans, Arial, sans-serif" font-size="52" font-weight="700" letter-spacing="-1.5" fill="#0A0D18">ARKVOID</text>
  <text x="76" y="294" font-family="DejaVu Sans, Arial, sans-serif" font-size="40" font-weight="700" letter-spacing="-1" fill="#0A0D18">Persistent AI Cultivation World,</text>
  <text x="76" y="344" font-family="DejaVu Sans, Arial, sans-serif" font-size="40" font-weight="700" letter-spacing="-1" fill="#2A3BFF">Engine and Platform</text>

  <text x="76" y="586" font-family="DejaVu Sans, Arial, sans-serif" font-size="18" font-weight="500" fill="#FFFFFF" fill-opacity="0.88">arkvoid.com · Browser &amp; phone first · Permanent record + rule-checked AI characters</text>
</svg>
`);

const faviconSvg = compressSvg(`
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64">
  <rect x="4" y="4" width="56" height="56" rx="15" fill="#E5482F"/>
  <rect x="12" y="12" width="40" height="40" rx="9" fill="none" stroke="#FFFFFF" stroke-opacity="0.92" stroke-width="3"/>
  <path d="M18 41 L27 27 L34 35 L46 21" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M19 21 H26" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
</svg>
`);

fs.writeFileSync(path.join(publicDir, 'og-image.svg'), ogSvg + '\n', 'utf8');
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg + '\n', 'utf8');

// Pure Node RGBA -> PNG encoder (zero native deps)
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * stride;
    raw[rowStart] = 0; // filter 0
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function encodeIco(pngBuffers, sizes) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(pngBuffers.length, 4);

  let offset = 6 + pngBuffers.length * 16;
  const entries = [];
  for (let i = 0; i < pngBuffers.length; i += 1) {
    const size = sizes[i];
    const entry = Buffer.alloc(16);
    entry[0] = size >= 256 ? 0 : size;
    entry[1] = size >= 256 ? 0 : size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(pngBuffers[i].length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += pngBuffers[i].length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

function blendPixel(buf, width, height, x, y, r, g, b, alpha) {
  if (x < 0 || y < 0 || x >= width || y >= height || alpha <= 0) return;
  const idx = (y * width + x) * 4;
  const a = Math.min(1, alpha);
  const inv = 1 - a;
  buf[idx] = Math.round(buf[idx] * inv + r * a);
  buf[idx + 1] = Math.round(buf[idx + 1] * inv + g * a);
  buf[idx + 2] = Math.round(buf[idx + 2] * inv + b * a);
  buf[idx + 3] = Math.min(255, Math.round(buf[idx + 3] * inv + 255 * a));
}

function sdRoundedRect(px, py, cx, cy, hw, hh, radius) {
  const qx = Math.abs(px - cx) - hw + radius;
  const qy = Math.abs(py - cy) - hh + radius;
  const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  return out + inside - radius;
}

function distSegment(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const wx = px - x1;
  const wy = py - y1;
  const lenSq = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function renderIconRgba(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const s = size / 64;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const px = (x + 0.5) / s;
      const py = (y + 0.5) / s;

      // Outer rounded cinnabar seal
      const dOuter = sdRoundedRect(px, py, 32, 32, 28, 28, 15);
      const outerAlpha = Math.max(0, Math.min(1, 0.5 - dOuter * s));
      if (outerAlpha <= 0) continue;

      blendPixel(rgba, size, size, x, y, 229, 72, 47, outerAlpha);

      // Inner white border frame
      const dInner = Math.abs(sdRoundedRect(px, py, 32, 32, 20, 20, 9)) - 1.5;
      const borderAlpha = Math.max(0, Math.min(1, 0.5 - dInner * s));
      if (borderAlpha > 0) {
        blendPixel(rgba, size, size, x, y, 255, 255, 255, borderAlpha * 0.92 * outerAlpha);
      }

      // Ridgeline fissure polyline + top stroke
      const dLine = Math.min(
        distSegment(px, py, 18, 41, 27, 27),
        distSegment(px, py, 27, 27, 34, 35),
        distSegment(px, py, 34, 35, 46, 21),
        distSegment(px, py, 19, 21, 26, 21),
      );
      const strokeAlpha = Math.max(0, Math.min(1, 0.5 - (dLine - 1.8) * s));
      if (strokeAlpha > 0) {
        blendPixel(rgba, size, size, x, y, 255, 255, 255, strokeAlpha * outerAlpha);
      }
    }
  }
  return rgba;
}

function renderOgBackdropRgba(w, h) {
  const rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y += 1) {
    const ny = y / h;
    for (let x = 0; x < w; x += 1) {
      const nx = x / w;

      // Sky gradient (#F4F5F8 -> #DCE6FB)
      let r = 244 - ny * 22;
      let g = 245 - ny * 15;
      let b = 248 + ny * 3;

      // Aurora top-right (#9CC4FF + #7A5CFF)
      const dA = Math.hypot((nx - 0.78) * 1.1, ny - 0.22);
      const wA = Math.max(0, 1 - dA / 0.58);
      const wA2 = wA * wA;
      r = r * (1 - wA2 * 0.32) + 144 * (wA2 * 0.32);
      g = g * (1 - wA2 * 0.24) + 168 * (wA2 * 0.24);
      b = b * (1 - wA2 * 0.16) + 255 * (wA2 * 0.16);

      // Sun / seal halo (cx=930, cy=176)
      const dSun = Math.hypot(x - 930, y - 176);
      if (dSun < 112) {
        const sAlpha = Math.max(0, 1 - dSun / 112) * 0.52;
        r = r * (1 - sAlpha) + 255 * sAlpha;
        g = g * (1 - sAlpha) + 255 * sAlpha;
        b = b * (1 - sAlpha) + 255 * sAlpha;
      }

      // Layered procedural ridgelines
      const r1 = 368 + Math.sin(nx * 6.2) * 32 + Math.cos(nx * 11.4) * 16;
      const r2 = 422 + Math.sin(nx * 5.1 + 1.1) * 28 + Math.cos(nx * 9.8) * 14;
      const r3 = 478 + Math.sin(nx * 4.7 + 2.3) * 24 + Math.cos(nx * 12.1) * 11;
      const r4 = 534 + Math.sin(nx * 6.8 + 0.5) * 18;

      if (y > r1) {
        const a = Math.min(1, y - r1) * 0.45;
        r = r * (1 - a) + 156 * a;
        g = g * (1 - a) + 196 * a;
        b = b * (1 - a) + 255 * a;
      }
      if (y > r2) {
        const a = Math.min(1, y - r2) * 0.24;
        r = r * (1 - a) + 42 * a;
        g = g * (1 - a) + 59 * a;
        b = b * (1 - a) + 255 * a;
      }
      if (y > r3) {
        const a = Math.min(1, y - r3) * 0.88;
        r = r * (1 - a) + 11 * a;
        g = g * (1 - a) + 15 * a;
        b = b * (1 - a) + 30 * a;
      }
      if (y > r4) {
        const a = Math.min(1, y - r4);
        r = r * (1 - a) + 10 * a;
        g = g * (1 - a) + 13 * a;
        b = b * (1 - a) + 24 * a;
      }

      const idx = (y * w + x) * 4;
      rgba[idx] = Math.round(r);
      rgba[idx + 1] = Math.round(g);
      rgba[idx + 2] = Math.round(b);
      rgba[idx + 3] = 255;
    }
  }

  // Stamp cinnabar chop seal at (76..140, 160..224)
  const sealRgba = renderIconRgba(64);
  for (let sy = 0; sy < 64; sy += 1) {
    for (let sx = 0; sx < 64; sx += 1) {
      const sIdx = (sy * 64 + sx) * 4;
      const a = sealRgba[sIdx + 3] / 255;
      if (a > 0) {
        blendPixel(
          rgba,
          w,
          h,
          76 + sx,
          160 + sy,
          sealRgba[sIdx],
          sealRgba[sIdx + 1],
          sealRgba[sIdx + 2],
          a,
        );
      }
    }
  }

  return rgba;
}

// Generate all icon sizes + favicon.ico
const iconSizes = [
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
];

const icoBuffers = [];
const icoSizes = [];
for (const [name, size] of iconSizes) {
  const png = encodePng(size, size, renderIconRgba(size));
  fs.writeFileSync(path.join(publicDir, name), png);
  if (size === 16 || size === 32) {
    icoBuffers.push(png);
    icoSizes.push(size);
  }
}
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), encodeIco(icoBuffers, icoSizes));

// Generate 1200x630 OG image PNG
const ogBasePath = path.join(publicDir, 'og-image.png');
const ogPng = encodePng(1200, 630, renderOgBackdropRgba(1200, 630));
fs.writeFileSync(ogBasePath, ogPng);

// Enhance og-image.png with crisp wordmark & tagline if ImageMagick convert is available
function hasConvert() {
  try {
    execFileSync('convert', ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

if (hasConvert()) {
  try {
    execFileSync('convert', [
      ogBasePath,
      '-fill',
      '#FFFFFF',
      '-stroke',
      '#E4E8F2',
      '-strokewidth',
      '1.5',
      '-draw',
      'roundrectangle 76,68 310,108 20,20',
      '-stroke',
      'none',
      '-fill',
      '#E5482F',
      '-draw',
      'roundrectangle 94,83 104,93 2,2',
      '-font',
      'JetBrains-Mono-Bold',
      '-pointsize',
      '13',
      '-fill',
      '#0A0D18',
      '-annotate',
      '+114+93',
      'IN BUILD · SEASON 0',
      '-font',
      'DejaVu-Sans-Bold',
      '-pointsize',
      '50',
      '-fill',
      '#0A0D18',
      '-annotate',
      '+160+210',
      'ARKVOID',
      '-font',
      'DejaVu-Sans-Bold',
      '-pointsize',
      '38',
      '-fill',
      '#0A0D18',
      '-annotate',
      '+76+292',
      'Persistent AI Cultivation World,',
      '-font',
      'DejaVu-Sans-Bold',
      '-pointsize',
      '38',
      '-fill',
      '#2A3BFF',
      '-annotate',
      '+76+342',
      'Engine and Platform',
      '-font',
      'DejaVu-Sans',
      '-pointsize',
      '18',
      '-fill',
      '#FFFFFF',
      '-annotate',
      '+76+588',
      'arkvoid.com  ·  Browser & phone first  ·  Permanent record + rule-checked AI characters',
      ogBasePath,
    ]);
  } catch {
    // Keep pure-Node OG backdrop PNG if font rendering fails on a host
  }
}

console.log('[build-brand-assets] Generated OG image, compressed SVGs, favicons, and manifest icons.');
