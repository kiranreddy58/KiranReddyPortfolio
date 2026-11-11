# Asset analysis – Kiran Reddy avatar replacement

## Supplied assets inspected

### 1) `avatar/Gaming_Streamer_full.vsplat`
- File size: approximately 3.55 MB.
- Header identifies a `VIGGCHAR` character/splat container.
- Embedded metadata reports **131,072 splats**.
- Includes position, scale, rotation, color, opacity, bone-index, bone-weight, and joint blocks.
- The metadata reports **441 joints** and skinning-related data (`boneIndex` and `boneWeight`), indicating this is not merely a static point-cloud export; it carries rig/skin-related character data.
- Position bounds in the embedded metadata are approximately X: -0.159 to 0.285, Y: -0.078 to 2.033, Z: -0.556 to 0.597.
- Important integration caveat: `.vsplat` is not a standard `.glb`/`.gltf`/`.fbx` asset. A normal Three.js GLTFLoader will not load it. The agent must inspect the current project's existing VSplat/VIGGCHAR renderer or use a compatible runtime/loader. Do not rename the extension and pretend it is GLB.
- The file metadata does not prove that animation clips are embedded or that standard skeletal animation APIs are available. Verify actual runtime behavior before promising animation support.

### 2) `cap/Cap.fbx`
- Supplied binary FBX cap model, approximately 468 KB.
- Use this as the primary cap mesh source, subject to checking its orientation, scale, UVs, material assignments, and hierarchy in the project's 3D pipeline.

### 3) `cap/source_mesh/Cap.obj` and `Cap.mtl`
- OBJ contains one object named `Cap`, with approximately 7,415 vertex records and 6,812 face records.
- MTL defines `CapMAT`.
- The MTL contains absolute texture paths from the original creator's Windows machine. Those paths will not work in the web project; relink the supplied texture files using relative paths.
- Prefer FBX for import if it preserves the desired mesh/material data; retain OBJ/MTL as a fallback.

### 4) `cap/textures_2k/`
Five 2048×2048 texture maps:
- `CapTXT_Cap_BaseColor.png`
- `CapTXT_Cap_Normal.png`
- `CapTXT_Cap_Roughness.png`
- `CapTXT_Cap_Metallic.png`
- `CapTXT_Cap_AO.png`

The original cap archive also contained 1024 and 4096 texture sets. This integration pack includes the 2K set as a practical web-quality/performance balance. The original uploaded archives remain with the user.

## Recommended use

- Treat the VSplat character as the intended replacement avatar, not as a conventional mesh until the renderer is confirmed.
- Treat the FBX cap as a separate asset so it can be attached to the avatar's head and animated independently.
- Preserve the existing avatar's screen placement, scale, camera composition, mouse-follow behavior, scroll behavior, and cap travel/return choreography. Replace only the avatar/cap asset references and adapt transforms as required.
- If the current project cannot render `.vsplat`, stop and report the exact blocker and supported conversion/runtime options. Do not silently substitute a generic avatar or create an unrelated redesign.
