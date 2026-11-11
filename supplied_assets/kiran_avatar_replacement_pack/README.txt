KIRAN REDDY — AVATAR REPLACEMENT ASSET PACK

Start here:
1. Read docs/ASSET_ANALYSIS.md for the inspected file details and compatibility caveats.
2. Copy/extract this pack into your project assets or make it available to your AI coding agent.
3. Paste docs/ANTIGRAVITY_PROMPT.txt into Antigravity.

Contents:
- avatar/Gaming_Streamer_full.vsplat
- cap/Cap.fbx
- cap/textures_2k/ (five 2K PBR texture maps)
- cap/source_mesh/Cap.obj and Cap.mtl (fallback)
- docs/ASSET_ANALYSIS.md
- docs/ANTIGRAVITY_PROMPT.txt

Important:
The VSplat file identifies itself as VIGGCHAR and contains 131,072 splats plus joint/skin-weight data. It is not a standard GLB/GLTF/FBX file. Your project needs a compatible VSplat/VIGGCHAR renderer/loader. The prompt explicitly tells the coding agent to verify this before modifying the live scene.

The 2K cap textures were selected from the supplied 1K/2K/4K archive for a practical web-quality/performance balance.
