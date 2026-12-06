// Draws the app icons (a gold hero star on comic blue) as PNG files, with no packages.
// Run: node tools/make-icons.js   → icons/icon-192.png, icons/icon-512.png, icons/apple-touch-icon.png
"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const BLUE = [47, 91, 234], DOT = [70, 112, 240], GOLD = [255, 194, 51], INK = [19, 26, 53], RED = [226, 55, 68];

// a 5-point star, centred, as a polygon (unit square coordinates)
function star(cx, cy, R, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r : R;
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  return pts;
}
function inside(pts, x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
// The star sits inside the middle 80%, so phones that crop icons to a circle keep all of it.
const outer = star(0.5, 0.53, 0.36, 0.155), fill = star(0.5, 0.53, 0.30, 0.125);

function colourAt(x, y) {
  if (inside(fill, x, y)) return GOLD;
  if (inside(outer, x, y)) return INK;
  // shadow: the ink star, shifted down-right
  if (inside(outer, x - 0.025, y - 0.025)) return RED;
  // comic dots
  const g = 0.0625, dx = (x % g) - g / 2, dy = (y % g) - g / 2;
  return dx * dx + dy * dy < 0.007 * 0.007 ? DOT : BLUE;
}

function png(size) {
  const S = 4; // 4×4 samples per pixel, for smooth edges
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let py = 0; py < size; py++) {
    raw[py * (size * 4 + 1)] = 0; // filter: none
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0;
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
        const c = colourAt((px + (sx + 0.5) / S) / size, (py + (sy + 0.5) / S) / size);
        r += c[0]; g += c[1]; b += c[2];
      }
      const o = py * (size * 4 + 1) + 1 + px * 4;
      raw[o] = Math.round(r / (S * S)); raw[o + 1] = Math.round(g / (S * S)); raw[o + 2] = Math.round(b / (S * S)); raw[o + 3] = 255;
    }
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

const out = path.join(__dirname, "..", "icons");
fs.mkdirSync(out, { recursive: true });
for (const [name, size] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
  fs.writeFileSync(path.join(out, name), png(size));
  console.log(name, size);
}
