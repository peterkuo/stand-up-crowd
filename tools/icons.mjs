// Project-specific geometric icon generator for Stand Up Crowd.
// Deep pine backdrop, warm stage cue card frame, crisp rising arrow & baseline.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function roundedRectSDF(x, y, cx, cy, hw, hh, r) {
  const qx = Math.abs(x - cx) - hw + r;
  const qy = Math.abs(y - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function segmentDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const wx = px - ax, wy = py - ay;
  const len2 = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function mix(a, b, t) {
  const c = Math.max(0, Math.min(1, t));
  return Math.round(a + (b - a) * c);
}

function blendRGB(bg, fg, alpha) {
  return [mix(bg[0], fg[0], alpha), mix(bg[1], fg[1], alpha), mix(bg[2], fg[2], alpha)];
}

function renderIcon(size) {
  const bg = [0x1b, 0x45, 0x38];     // Deep pine stage green
  const bgDark = [0x12, 0x2e, 0x26]; // Subtle edge vignette
  const card = [0xf8, 0xf5, 0xee];   // Warm ivory cue card
  const seam = [0xd6, 0xcf, 0xbf];   // Flip-card center crease
  const ink = [0x14, 0x18, 0x1d];    // Crisp broadsheet ink
  const amber = [0xc6, 0x8a, 0x2c];  // Stage spotlight accent dot

  const data = Buffer.alloc((size * 3 + 1) * size);
  const s = size;
  const aa = 1.25 / s;

  for (let y = 0; y < s; y++) {
    const ny = (y + 0.5) / s;
    const rowOff = y * (s * 3 + 1);
    data[rowOff] = 0;
    for (let x = 0; x < s; x++) {
      const nx = (x + 0.5) / s;
      // Subtle radial depth on stage backdrop (matte, no loud neon gradient)
      const rad = Math.hypot(nx - 0.5, ny - 0.45);
      let col = blendRGB(bg, bgDark, Math.min(1, rad * 1.15));

      // Cue card outer plate
      const cardD = roundedRectSDF(nx, ny, 0.5, 0.5, 0.31, 0.33, 0.065);
      const cardA = Math.max(0, Math.min(1, 0.5 - cardD / aa));
      if (cardA > 0) col = blendRGB(col, card, cardA);

      // Subtle horizontal split-flap crease across middle of card
      if (cardD < -0.015 && Math.abs(ny - 0.52) < 0.008) {
        const seamA = Math.max(0, Math.min(1, 1 - Math.abs(ny - 0.52) / 0.008)) * 0.55;
        col = blendRGB(col, seam, seamA);
      }

      // Crisp upward "Stand Up" arrow stem + chevron
      const stroke = 0.043;
      const dStem = segmentDist(nx, ny, 0.5, 0.64, 0.5, 0.31);
      const dLeft = segmentDist(nx, ny, 0.34, 0.47, 0.5, 0.31);
      const dRight = segmentDist(nx, ny, 0.66, 0.47, 0.5, 0.31);
      const dBase = segmentDist(nx, ny, 0.33, 0.72, 0.67, 0.72);
      const dArrow = Math.min(dStem, dLeft, dRight, dBase) - stroke;
      const inkA = Math.max(0, Math.min(1, 0.5 - dArrow / aa));
      if (inkA > 0) col = blendRGB(col, ink, inkA);

      // Tiny amber indicator dot on top-right of card (stage cue light)
      const dDot = Math.hypot(nx - 0.70, ny - 0.28) - 0.032;
      const dotA = Math.max(0, Math.min(1, 0.5 - dDot / aa));
      if (dotA > 0) col = blendRGB(col, amber, dotA);

      const p = rowOff + 1 + x * 3;
      data[p] = col[0];
      data[p + 1] = col[1];
      data[p + 2] = col[2];
    }
  }

  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(size), number(size), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const out = `icons/app-${n}.png`;
  if (!existsSync(out)) writeFileSync(out, renderIcon(n));
}
