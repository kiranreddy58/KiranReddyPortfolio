# Portfolio 3D asset starter

## What's included
- `create_portfolio_assets.py`: Blender Python script that creates a procedural upper-body character blockout, separate cap hierarchy, hoodie details, lighting and camera.
- `ganesh_avatar_starter.blend`: created when you run the script in Blender.
- `exports/ganesh_avatar_and_cap_starter.glb`: exported GLB created when you run the script.

## How to run
1. Install Blender 4.x.
2. Open Blender.
3. Go to the **Scripting** workspace.
4. Open `create_portfolio_assets.py`.
5. Change `ROOT` and `REF_IMAGE` near the top if you place the folder elsewhere.
6. Click **Run Script**.
7. Find the `.blend` and `.glb` files in this folder and its `exports` subfolder.

## Important quality note
This is a procedural starting blockout, not a finished AAA character or an accurate reconstruction of your face. It creates usable named objects and a separate `CAP_ROOT` hierarchy so the cap can be animated independently. For a close likeness, the head/face needs dedicated sculpting or an image-to-3D/head-generation workflow, followed by retopology, UVs, texture baking and rigging. Replace the abstract emblem strokes with your own properly prepared logo artwork if you have permission to use it.

## Web integration
Your AI coding agent can load the GLB using Three.js / React Three Fiber. Animate the `CAP_ROOT` node between sections. For reliable eye tracking and head motion, add a proper armature and eye bones in a later character-rigging pass.
