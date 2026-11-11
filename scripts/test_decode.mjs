import fs from 'fs';

function decodeVSplat(buffer) {
  const magic = Buffer.from(buffer.slice(0, 8)).toString('utf-8');
  if (magic !== 'VIGGCHAR') {
    throw new Error('Invalid magic header: ' + magic);
  }
  const version = buffer.readUInt32LE(8);
  const fileSize = buffer.readUInt32LE(12);
  const jsonLen = buffer.readUInt32LE(16);

  const jsonStr = Buffer.from(buffer.slice(20, 20 + jsonLen)).toString('utf-8');
  const meta = JSON.parse(jsonStr);

  const dataStart = 20 + jsonLen;
  const numSplats = meta.numSplats;

  const posMeta = meta.blocks.position;
  const colMeta = meta.blocks.color;
  const opMeta = meta.blocks.opacity;

  const u16Pos = new Uint16Array(buffer.buffer, buffer.byteOffset + dataStart + posMeta.offset, numSplats * 3);
  const u8Col = new Uint8Array(buffer.buffer, buffer.byteOffset + dataStart + colMeta.offset, numSplats * 3);
  const u8Op = new Uint8Array(buffer.buffer, buffer.byteOffset + dataStart + opMeta.offset, numSplats);

  const positions = new Float32Array(numSplats * 3);
  const colors = new Float32Array(numSplats * 3);
  const opacities = new Float32Array(numSplats);

  // Center offset to align avatar framing
  // Head is at Y ~ 1.9, feet at Y ~ 0
  // Center torso around Y=0, so head is at Y ~ 0.6
  const offsetY = -1.35;
  const offsetX = -0.06;
  const scale = 1.35;

  for (let i = 0; i < numSplats; i++) {
    const rawX = u16Pos[i * 3 + 0];
    const rawY = u16Pos[i * 3 + 1];
    const rawZ = u16Pos[i * 3 + 2];

    const worldX = posMeta.min[0] + (rawX / 65535) * (posMeta.max[0] - posMeta.min[0]);
    const worldY = posMeta.min[1] + (rawY / 65535) * (posMeta.max[1] - posMeta.min[1]);
    const worldZ = posMeta.min[2] + (rawZ / 65535) * (posMeta.max[2] - posMeta.min[2]);

    positions[i * 3 + 0] = (worldX + offsetX) * scale;
    positions[i * 3 + 1] = (worldY + offsetY) * scale;
    positions[i * 3 + 2] = worldZ * scale;

    colors[i * 3 + 0] = u8Col[i * 3 + 0] / 255.0;
    colors[i * 3 + 1] = u8Col[i * 3 + 1] / 255.0;
    colors[i * 3 + 2] = u8Col[i * 3 + 2] / 255.0;

    opacities[i] = u8Op[i] / 255.0;
  }

  return { numSplats, positions, colors, opacities };
}

const buf = fs.readFileSync('public/avatar/Gaming_Streamer_full.vsplat');
const decoded = decodeVSplat(buf);
console.log('Decoded successfully:', decoded.numSplats, 'splats');
console.log('Sample position:', decoded.positions[0], decoded.positions[1], decoded.positions[2]);
console.log('Sample color:', decoded.colors[0], decoded.colors[1], decoded.colors[2]);
console.log('Sample opacity:', decoded.opacities[0]);
