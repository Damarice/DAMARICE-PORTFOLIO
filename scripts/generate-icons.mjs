/**
 * One-off asset generator for FEAT-005 (dev-only, not part of the client build):
 * - favicon-32.png / apple-touch-icon.png / favicon.ico from public/favicon.svg
 * - og-image.jpg (1200x630) from the real SeedPower screenshot
 * Run: node scripts/generate-icons.mjs
 */
import sharp from "sharp";
import fs from "node:fs";

const svg = fs.readFileSync("public/favicon.svg");

await sharp(svg, { density: 300 }).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp(svg, { density: 300 }).resize(180, 180).png().toFile("public/apple-touch-icon.png");

const png32 = await sharp(svg, { density: 300 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 4); // ICO type
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); // width
entry.writeUInt8(32, 1); // height
entry.writeUInt8(0, 2); // colors
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // planes
entry.writeUInt16LE(32, 6); // bpp
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(6 + 16, 12);
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, entry, png32]));

await sharp("public/img/projects/seedpower.webp")
  .resize(1200, 630, { fit: "cover", position: "top" })
  .jpeg({ quality: 82 })
  .toFile("public/og-image.jpg");

console.log("assets generated");
