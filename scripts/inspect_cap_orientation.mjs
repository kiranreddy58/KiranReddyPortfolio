import fs from 'fs';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

const objText = fs.readFileSync('public/cap/source_mesh/Cap.obj', 'utf-8');
const loader = new OBJLoader();
const obj = loader.parse(objText);

let mesh = null;
obj.traverse(c => { if (c.isMesh) mesh = c; });

const geom = mesh.geometry;
const posAttr = geom.attributes.position;
console.log('Vertex count:', posAttr.count);

let highestY = -Infinity, lowestY = Infinity;
let furthestZ = -Infinity, closestZ = Infinity;
let highestYPos = null, furthestZPos = null;

for (let i = 0; i < posAttr.count; i++) {
  const x = posAttr.getX(i);
  const y = posAttr.getY(i);
  const z = posAttr.getZ(i);

  if (y > highestY) { highestY = y; highestYPos = { x, y, z }; }
  if (y < lowestY) { lowestY = y; }
  if (z > furthestZ) { furthestZ = z; furthestZPos = { x, y, z }; }
  if (z < closestZ) { closestZ = z; }
}

console.log('Highest Y (crown top):', highestYPos);
console.log('Furthest Z (front visor?):', furthestZPos);
console.log('Z range:', closestZ, 'to', furthestZ);
