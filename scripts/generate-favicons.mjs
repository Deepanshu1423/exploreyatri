import { writeFile } from "node:fs/promises";
import sharp from "sharp";

// Reuse the existing mountain emblem without the lettering that disappears at small sizes.
const scaled = await sharp("public/logo/explore-yatri-logo.png")
  .resize(640, 640).png().toBuffer();
const cropped = await sharp(scaled)
  .extract({ left: 146, top: 120, width: 350, height: 282 }).png().toBuffer();
// The wordmark's tall "A" reaches into this crop; clear that separate corner.
const mark = await sharp(cropped)
  .composite([{
    input: Buffer.from('<svg width="350" height="282"><rect x="255" y="250" width="95" height="32" fill="white"/></svg>'),
    blend: "dest-out",
  }])
  .png().toBuffer();
const trimmedMark = await sharp(mark).trim().png().toBuffer();

async function icon(size) {
  const inset = Math.max(1, Math.round(size / 16));
  const emblem = await sharp(trimmedMark)
    .resize(size - inset * 2, size - inset * 2, { fit: "contain", background: "#ffffff" })
    .flatten({ background: "#ffffff" }).png().toBuffer();
  return sharp(emblem)
    .extend({ top: inset, bottom: inset, left: inset, right: inset, background: "#ffffff" })
    .ensureAlpha().png().toBuffer();
}

await writeFile("public/icon-96.png", await icon(96));
await writeFile("public/apple-touch-icon.png", await icon(180));

// ICO directory followed by embedded PNG frames, for browser and crawler compatibility.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(icon));
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((png, index) => {
  const entry = 6 + index * 16;
  header[entry] = sizes[index];
  header[entry + 1] = sizes[index];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(png.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += png.length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...images]));
console.log("Generated favicon.ico (16/32/48px), search icon (96px) and Apple icon (180px).");
