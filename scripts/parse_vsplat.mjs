import fs from 'fs';

const filePath = 'supplied_assets/kiran_avatar_replacement_pack/avatar/Gaming_Streamer_full.vsplat';
const buf = fs.readFileSync(filePath);

// Read header
const magic = buf.slice(0, 8).toString('utf-8');
const version = buf.readUInt32LE(8);
const fileSize = buf.readUInt32LE(12);
const jsonLen = buf.readUInt32LE(16);

console.log({ magic, version, fileSize, jsonLen });

const jsonStr = buf.slice(20, 20 + jsonLen).toString('utf-8');
const meta = JSON.parse(jsonStr);
console.log('numSplats:', meta.numSplats);
console.log('blocks:', Object.keys(meta.blocks));

const dataStart = 20 + jsonLen;
console.log('Binary data start offset:', dataStart);

// Check position block
const posMeta = meta.blocks.position;
const posOffset = dataStart + posMeta.offset;
const posMin = posMeta.min;
const posMax = posMeta.max;

console.log('Position min/max:', posMin, posMax);

// Sample first 5 positions
const u16Array = new Uint16Array(buf.buffer, buf.byteOffset + posOffset, meta.numSplats * 3);
for (let i = 0; i < 5; i++) {
  const rawX = u16Array[i * 3 + 0];
  const rawY = u16Array[i * 3 + 1];
  const rawZ = u16Array[i * 3 + 2];
  const x = posMin[0] + (rawX / 65535) * (posMax[0] - posMin[0]);
  const y = posMin[1] + (rawY / 65535) * (posMax[1] - posMin[1]);
  const z = posMin[2] + (rawZ / 65535) * (posMax[2] - posMin[2]);
  console.log(`Splat #${i} Pos: (${x.toFixed(4)}, ${y.toFixed(4)}, ${z.toFixed(4)})`);
}

// Sample first 5 colors
const colMeta = meta.blocks.color;
const colOffset = dataStart + colMeta.offset;
const u8ColArray = new Uint8Array(buf.buffer, buf.byteOffset + colOffset, meta.numSplats * 3);
for (let i = 0; i < 5; i++) {
  console.log(`Splat #${i} Color: RGB(${u8ColArray[i * 3 + 0]}, ${u8ColArray[i * 3 + 1]}, ${u8ColArray[i * 3 + 2]})`);
}
