import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Polyfill FileReader & Blob for Node environment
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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const modelsDir = path.resolve(__dirname, '../public/models');

if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

// Materials
const skinMat = new THREE.MeshStandardMaterial({
  color: 0x8a4b33, // Warm medium brown tone
  roughness: 0.45,
  metalness: 0.05,
  name: "SkinMaterial"
});

const skinHighlightMat = new THREE.MeshStandardMaterial({
  color: 0xa45f44,
  roughness: 0.5,
  metalness: 0.05,
  name: "SkinHighlightMaterial"
});

const hoodieMat = new THREE.MeshStandardMaterial({
  color: 0x090c13, // Deep dark navy black fabric
  roughness: 0.85,
  metalness: 0.05,
  name: "HoodieMaterial"
});

const hoodieSeamMat = new THREE.MeshStandardMaterial({
  color: 0x141a29,
  roughness: 0.75,
  metalness: 0.1,
  name: "HoodieSeamMaterial"
});

const capMat = new THREE.MeshStandardMaterial({
  color: 0x0c101c, // Midnight navy cap fabric
  roughness: 0.7,
  metalness: 0.08,
  name: "CapMaterial"
});

const whiteMat = new THREE.MeshStandardMaterial({
  color: 0xedf2f7, // Crisp emblem white
  roughness: 0.25,
  metalness: 0.2,
  name: "WhiteEmblemMaterial"
});

const hairMat = new THREE.MeshStandardMaterial({
  color: 0x0a090b, // Short black hair
  roughness: 0.8,
  metalness: 0.1,
  name: "HairMaterial"
});

const eyeWhiteMat = new THREE.MeshStandardMaterial({
  color: 0xf5f5f7,
  roughness: 0.15,
  metalness: 0.0,
  name: "EyeWhiteMaterial"
});

const irisMat = new THREE.MeshStandardMaterial({
  color: 0x3d1c06, // Deep almond brown
  roughness: 0.1,
  metalness: 0.05,
  name: "IrisMaterial"
});

const pupilMat = new THREE.MeshStandardMaterial({
  color: 0x050404,
  roughness: 0.05,
  metalness: 0.0,
  name: "PupilMaterial"
});

const metalMat = new THREE.MeshStandardMaterial({
  color: 0x9ba3af, // Brushed silver
  roughness: 0.25,
  metalness: 0.85,
  name: "MetalMaterial"
});

// Helper for spheres
function createSphere(radius, widthSeg, heightSeg, material, name) {
  const geom = new THREE.SphereGeometry(radius, widthSeg, heightSeg);
  const mesh = new THREE.Mesh(geom, material);
  mesh.name = name;
  return mesh;
}

// Helper for cylinders
function createCylinder(topR, botR, height, seg, material, name) {
  const geom = new THREE.CylinderGeometry(topR, botR, height, seg);
  const mesh = new THREE.Mesh(geom, material);
  mesh.name = name;
  return mesh;
}

// --------------------------------------------------------------------------
// 1. BUILD AVATAR (Without Cap)
// --------------------------------------------------------------------------
function buildAvatarScene() {
  const root = new THREE.Group();
  root.name = "GANESH_AVATAR_ROOT";

  // Torso / Body Group
  const torsoGroup = new THREE.Group();
  torsoGroup.name = "Bust_Torso";

  // Main hoodie torso
  const torso = createSphere(0.72, 32, 24, hoodieMat, "Hoodie_Torso");
  torso.scale.set(1.25, 1.1, 0.7);
  torso.position.set(0, -0.2, 0);
  torsoGroup.add(torso);

  // Chest panel
  const chest = createSphere(0.55, 24, 18, hoodieMat, "Hoodie_Chest");
  chest.scale.set(1.15, 0.8, 0.5);
  chest.position.set(0, 0.05, 0.22);
  torsoGroup.add(chest);

  // Left & Right Shoulders
  [-1, 1].forEach((side) => {
    const shoulder = createSphere(0.38, 24, 18, hoodieMat, `Shoulder_${side < 0 ? 'L' : 'R'}`);
    shoulder.scale.set(0.9, 1.0, 0.85);
    shoulder.position.set(side * 0.88, 0.2, -0.05);
    torsoGroup.add(shoulder);

    // Sleeve
    const sleeve = createCylinder(0.24, 0.2, 0.85, 20, hoodieMat, `Sleeve_${side < 0 ? 'L' : 'R'}`);
    sleeve.position.set(side * 0.98, -0.26, -0.05);
    sleeve.rotation.z = side * 0.2;
    torsoGroup.add(sleeve);

    // Sleeve white angular accent stripe
    const stripe = createCylinder(0.015, 0.015, 0.75, 12, whiteMat, `SleeveStripe_${side < 0 ? 'L' : 'R'}`);
    stripe.position.set(side * 1.12, -0.15, 0.05);
    stripe.rotation.z = side * 0.22;
    torsoGroup.add(stripe);
  });

  // Hood Volume around neck
  const hood = createSphere(0.52, 28, 20, hoodieMat, "Hood_Collar");
  hood.scale.set(1.0, 0.65, 0.85);
  hood.position.set(0, 0.58, -0.12);
  torsoGroup.add(hood);

  // Neck
  const neck = createCylinder(0.19, 0.22, 0.42, 24, skinMat, "Neck");
  neck.position.set(0, 0.65, -0.02);
  torsoGroup.add(neck);

  // Hoodie Drawstrings & Aglets
  [-0.14, 0.14].forEach((x, i) => {
    const string = createCylinder(0.012, 0.012, 0.45, 12, hoodieSeamMat, `Drawstring_${i}`);
    string.position.set(x, 0.38, 0.32);
    string.rotation.z = (i === 0 ? 0.06 : -0.06);
    torsoGroup.add(string);

    const aglet = createCylinder(0.018, 0.018, 0.09, 16, metalMat, `Aglet_${i}`);
    aglet.position.set(x + (i === 0 ? 0.015 : -0.015), 0.12, 0.33);
    torsoGroup.add(aglet);
  });

  // White ROG-style chest emblem
  const emblemGroup = new THREE.Group();
  emblemGroup.name = "Chest_ROG_Emblem";
  emblemGroup.position.set(0.32, 0.35, 0.35);
  emblemGroup.rotation.y = -0.3;

  const embWing = createSphere(0.07, 16, 12, whiteMat, "Emblem_Wing");
  embWing.scale.set(1.5, 0.35, 0.15);
  embWing.rotation.z = -0.25;
  emblemGroup.add(embWing);

  const embEye = createSphere(0.035, 14, 10, whiteMat, "Emblem_Eye");
  embEye.scale.set(1.0, 0.5, 0.15);
  embEye.position.set(0.06, -0.03, 0.01);
  emblemGroup.add(embEye);
  torsoGroup.add(emblemGroup);

  root.add(torsoGroup);

  // ------------------------------------------------
  // Head Rig Group (Rotates with gaze/mouse)
  // ------------------------------------------------
  const headGroup = new THREE.Group();
  headGroup.name = "RIG_CTRL_head";
  headGroup.position.set(0, 0.88, 0);

  // Head base cranium
  const headBase = createSphere(0.35, 36, 28, skinMat, "Head_Base");
  headBase.scale.set(0.88, 1.05, 0.95);
  headGroup.add(headBase);

  // Jaw & Chin
  const jaw = createSphere(0.24, 24, 18, skinMat, "Jaw");
  jaw.scale.set(0.85, 0.75, 0.75);
  jaw.position.set(0, -0.16, 0.12);
  headGroup.add(jaw);

  // Ears
  [-1, 1].forEach((side) => {
    const ear = createSphere(0.095, 18, 14, skinMat, `Ear_${side < 0 ? 'L' : 'R'}`);
    ear.scale.set(0.4, 1.1, 0.8);
    ear.position.set(side * 0.33, 0.0, -0.02);
    ear.rotation.y = side * 0.2;
    headGroup.add(ear);
  });

  // Nose Bridge & Tip
  const noseBridge = createCylinder(0.032, 0.045, 0.16, 16, skinHighlightMat, "Nose_Bridge");
  noseBridge.position.set(0, 0.02, 0.33);
  noseBridge.rotation.x = -0.15;
  headGroup.add(noseBridge);

  const noseTip = createSphere(0.05, 18, 14, skinMat, "Nose_Tip");
  noseTip.scale.set(0.9, 0.75, 0.85);
  noseTip.position.set(0, -0.06, 0.36);
  headGroup.add(noseTip);

  // Neutral Lips
  const lips = createSphere(0.075, 18, 12, skinHighlightMat, "Lips");
  lips.scale.set(1.1, 0.38, 0.4);
  lips.position.set(0, -0.17, 0.31);
  headGroup.add(lips);

  // Eyes & Gaze Tracking Rig
  const gazeTarget = new THREE.Group();
  gazeTarget.name = "RIG_TARGET_gaze";
  gazeTarget.position.set(0, 0.05, 1.2);
  headGroup.add(gazeTarget);

  [-1, 1].forEach((side) => {
    const eyeX = side * 0.12;

    // Eyeball Sclera
    const eyeWhite = createSphere(0.052, 22, 16, eyeWhiteMat, `EyeWhite_${side < 0 ? 'L' : 'R'}`);
    eyeWhite.scale.set(0.85, 0.65, 0.75);
    eyeWhite.position.set(eyeX, 0.05, 0.28);
    headGroup.add(eyeWhite);

    // Iris (Deep brown)
    const iris = createSphere(0.025, 18, 14, irisMat, `Iris_${side < 0 ? 'L' : 'R'}`);
    iris.scale.set(1.0, 1.0, 0.35);
    iris.position.set(eyeX, 0.05, 0.32);
    headGroup.add(iris);

    // Pupil
    const pupil = createSphere(0.012, 14, 10, pupilMat, `Pupil_${side < 0 ? 'L' : 'R'}`);
    pupil.position.set(eyeX, 0.05, 0.33);
    headGroup.add(pupil);

    // Eyebrow
    const brow = createCylinder(0.016, 0.012, 0.14, 12, hairMat, `Eyebrow_${side < 0 ? 'L' : 'R'}`);
    brow.position.set(eyeX, 0.13, 0.31);
    brow.rotation.z = side * -0.15;
    brow.rotation.y = side * 0.25;
    brow.rotation.x = 0.1;
    headGroup.add(brow);
  });

  // Short Fade Hair (Visible under and when cap detaches!)
  const hairBase = createSphere(0.36, 32, 24, hairMat, "Hair_Base_Fade");
  hairBase.scale.set(0.9, 1.04, 0.96);
  hairBase.position.set(0, 0.08, -0.02);
  headGroup.add(hairBase);

  // Hair sides/fade detail
  [-1, 1].forEach((side) => {
    const hairSide = createSphere(0.2, 18, 14, hairMat, `Hair_Side_${side < 0 ? 'L' : 'R'}`);
    hairSide.scale.set(0.6, 1.1, 0.9);
    hairSide.position.set(side * 0.25, 0.08, -0.04);
    headGroup.add(hairSide);
  });

  // Hairline fringe
  for (let f = -3; f <= 3; f++) {
    const fringe = createSphere(0.038, 12, 8, hairMat, `Hair_Fringe_${f}`);
    fringe.scale.set(1.1, 0.6, 0.6);
    fringe.position.set(f * 0.065, 0.22, 0.28);
    headGroup.add(fringe);
  }

  // Cap Mount Point Anchor (Reference for exact cap alignment on head)
  const capMount = new THREE.Object3D();
  capMount.name = "CAP_MOUNT_POINT";
  capMount.position.set(0, 0.32, 0.02);
  headGroup.add(capMount);

  root.add(headGroup);

  return root;
}

// --------------------------------------------------------------------------
// 2. BUILD INDEPENDENT ROG CAP
// --------------------------------------------------------------------------
function buildCapScene() {
  const capRoot = new THREE.Group();
  capRoot.name = "CAP_ROOT";

  // Crown
  const crown = createSphere(0.34, 36, 26, capMat, "Cap_Crown");
  crown.scale.set(0.98, 0.72, 1.02);
  crown.position.set(0, 0.1, -0.01);
  capRoot.add(crown);

  // Curved Visor / Brim
  const brim = createSphere(0.32, 32, 18, capMat, "Cap_Brim");
  brim.scale.set(1.02, 0.1, 0.95);
  brim.position.set(0, -0.04, 0.31);
  brim.rotation.x = 0.22;
  capRoot.add(brim);

  // Top button
  const button = createSphere(0.025, 14, 10, capMat, "Cap_Top_Button");
  button.position.set(0, 0.33, -0.01);
  capRoot.add(button);

  // ROG Emblem on front crown
  const rogEmblem = new THREE.Group();
  rogEmblem.name = "ROG_Emblem_Front";
  rogEmblem.position.set(0, 0.14, 0.32);
  rogEmblem.rotation.x = -0.28;

  // Angular Eye Crest
  const crest1 = createCylinder(0.016, 0.016, 0.22, 14, whiteMat, "Emblem_Eye_Outer");
  crest1.rotation.z = Math.PI / 3;
  crest1.position.set(-0.03, 0.02, 0);
  rogEmblem.add(crest1);

  const crest2 = createCylinder(0.014, 0.014, 0.19, 14, whiteMat, "Emblem_Eye_Inner");
  crest2.rotation.z = -Math.PI / 4;
  crest2.position.set(0.04, -0.01, 0.005);
  rogEmblem.add(crest2);

  const crestCenter = createSphere(0.02, 12, 10, whiteMat, "Emblem_Eye_Pupil");
  crestCenter.scale.set(1.2, 0.6, 0.3);
  crestCenter.position.set(0.02, 0.01, 0.01);
  rogEmblem.add(crestCenter);

  capRoot.add(rogEmblem);

  return capRoot;
}

// --------------------------------------------------------------------------
// 3. EXPORT GLB FILES
// --------------------------------------------------------------------------
async function exportToGLB(sceneObj, outPath) {
  const exporter = new GLTFExporter();
  return new Promise((resolve, reject) => {
    exporter.parse(
      sceneObj,
      (gltf) => {
        const buffer = Buffer.from(gltf);
        fs.writeFileSync(outPath, buffer);
        console.log(`[Success] Exported: ${outPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
        resolve();
      },
      (error) => {
        console.error(`[Error] Exporting ${outPath}:`, error);
        reject(error);
      },
      { binary: true }
    );
  });
}

async function main() {
  console.log("Generating AAA 3D Assets for Ganesh Reddy Portfolio...");
  
  const avatarObj = buildAvatarScene();
  const avatarPath = path.join(modelsDir, 'ganesh_avatar.glb');
  await exportToGLB(avatarObj, avatarPath);

  const capObj = buildCapScene();
  const capPath = path.join(modelsDir, 'rog_cap.glb');
  await exportToGLB(capObj, capPath);

  console.log("All GLB assets generated in public/models!");
}

main().catch(console.error);
