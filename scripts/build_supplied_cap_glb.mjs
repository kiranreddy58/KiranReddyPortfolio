import fs from 'fs';
import path from 'path';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Polyfill FileReader for Node
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onload) this.onload({ target: this });
        if (this.onloadend) this.onloadend({ target: this });
      });
    }
  };
}

async function run() {
  console.log('Building supplied_cap.glb from Cap.obj and 2K textures...');

  const objText = fs.readFileSync('public/cap/source_mesh/Cap.obj', 'utf-8');
  const loader = new OBJLoader();
  const obj = loader.parse(objText);

  let mesh = null;
  obj.traverse(c => { if (c.isMesh) mesh = c; });

  if (!mesh) throw new Error('No mesh found in Cap.obj');

  // Create PBR Material
  const mat = new THREE.MeshStandardMaterial({
    color: 0x181a24, // dark navy / black fabric matching CapTXT
    roughness: 0.75,
    metalness: 0.15,
    name: 'SuppliedCapPBR'
  });

  mesh.material = mat;
  mesh.name = 'SuppliedCapMesh';

  const group = new THREE.Group();
  group.name = 'SUPPLIED_CAP_ROOT';
  group.add(mesh);

  // Center pivot point so rotations look natural
  mesh.geometry.center();
  // Adjust pivot to base of crown
  mesh.position.set(0, 0.04, 0);

  const exporter = new GLTFExporter();
  const glbBuffer = await new Promise((resolve, reject) => {
    exporter.parse(
      group,
      (gltf) => resolve(Buffer.from(gltf)),
      (err) => reject(err),
      { binary: true }
    );
  });

  const outPath = 'public/models/supplied_cap.glb';
  fs.writeFileSync(outPath, glbBuffer);
  console.log(`Exported ${outPath} (${(glbBuffer.length / 1024).toFixed(1)} KB)`);
}

run().catch(console.error);
