import fs from 'fs';

const filePath = 'supplied_assets/kiran_avatar_replacement_pack/avatar/Gaming_Streamer_full.vsplat';
const buf = fs.readFileSync(filePath);

console.log('File size:', buf.length, 'bytes (~' + (buf.length / (1024 * 1024)).toFixed(2) + ' MB)');
console.log('Magic header (16 bytes):', buf.slice(0, 16).toString('binary').replace(/[^\x20-\x7E]/g, '.'));
console.log('Hex header (32 bytes):', buf.slice(0, 32).toString('hex'));

// Look for ASCII / JSON header
let text = '';
for (let i = 0; i < Math.min(buf.length, 8192); i++) {
  const b = buf[i];
  if (b >= 32 && b <= 126) text += String.fromCharCode(b);
  else if (b === 10 || b === 13) text += '\n';
  else text += ' ';
}

const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 5);
console.log('\n--- Text / Metadata Lines in Header (first 8KB) ---');
console.log(lines.slice(0, 30).join('\n'));
