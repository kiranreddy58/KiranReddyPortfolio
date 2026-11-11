import fs from 'fs';

const buf = fs.readFileSync('public/models/ganesh_avatar.glb');
// glb header: magic (4 bytes), version (4 bytes), length (4 bytes)
// chunk 0: chunkLength (4 bytes), chunkType (4 bytes 'JSON')
const chunkLength = buf.readUInt32LE(12);
const jsonBuf = buf.subarray(20, 20 + chunkLength);
const json = JSON.parse(jsonBuf.toString('utf-8'));

console.log('Nodes count:', json.nodes?.length);
console.log('Meshes count:', json.meshes?.length);
console.log('Nodes:', json.nodes?.map(n => n.name));
console.log('Meshes:', json.meshes?.map(m => m.name));
