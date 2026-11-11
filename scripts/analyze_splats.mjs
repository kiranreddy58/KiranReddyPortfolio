import fs from 'fs';

const filePath = 'supplied_assets/kiran_avatar_replacement_pack/avatar/Gaming_Streamer_full.vsplat';
const buf = fs.readFileSync(filePath);

const jsonLen = buf.readUInt32LE(16);
const meta = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf-8'));
const dataStart = 20 + jsonLen;

const numSplats = meta.numSplats;
const posMeta = meta.blocks.position;
const colMeta = meta.blocks.color;
const opMeta = meta.blocks.opacity;
const scaleMeta = meta.blocks.scale;

const u16Pos = new Uint16Array(buf.buffer, buf.byteOffset + dataStart + posMeta.offset, numSplats * 3);
const u8Col = new Uint8Array(buf.buffer, buf.byteOffset + dataStart + colMeta.offset, numSplats * 3);
const u8Op = new Uint8Array(buf.buffer, buf.byteOffset + dataStart + opMeta.offset, numSplats);

console.log('Total splats:', numSplats);

// Group by Y elevation (head, chest, waist, legs)
let headCount = 0, chestCount = 0, lowerCount = 0;
let headColorSum = [0, 0, 0];
let chestColorSum = [0, 0, 0];

for (let i = 0; i < numSplats; i++) {
  const y = posMeta.min[1] + (u16Pos[i * 3 + 1] / 65535) * (posMeta.max[1] - posMeta.min[1]);
  const r = u8Col[i * 3 + 0];
  const g = u8Col[i * 3 + 1];
  const b = u8Col[i * 3 + 2];

  if (y > 1.5) {
    headCount++;
    headColorSum[0] += r; headColorSum[1] += g; headColorSum[2] += b;
  } else if (y > 0.9) {
    chestCount++;
    chestColorSum[0] += r; chestColorSum[1] += g; chestColorSum[2] += b;
  } else {
    lowerCount++;
  }
}

console.log(`Head splats (>1.5m): ${headCount}, avg RGB: (${(headColorSum[0]/headCount).toFixed(0)}, ${(headColorSum[1]/headCount).toFixed(0)}, ${(headColorSum[2]/headCount).toFixed(0)})`);
console.log(`Chest splats (0.9-1.5m): ${chestCount}, avg RGB: (${(chestColorSum[0]/chestCount).toFixed(0)}, ${(chestColorSum[1]/chestCount).toFixed(0)}, ${(chestColorSum[2]/chestCount).toFixed(0)})`);
console.log(`Lower body splats (<0.9m): ${lowerCount}`);
