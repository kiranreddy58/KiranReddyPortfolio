# Ganesh Reddy - Portfolio 3D Asset Starter
# Run inside Blender 4.x: Scripting > Open > Run Script.
# Creates a stylized-realistic upper-body character blockout, separate cap,
# hoodie details, simple ROG-inspired geometric marks, lights and cameras.
# IMPORTANT: This is a procedural STARTER/BLOCKOUT, not a finished AAA likeness.
# Replace/refine the face mesh and logo with properly licensed/custom assets.
#
# Output: /mnt/data/portfolio_3d_asset_starter/exports/
#
import bpy, math, os
from mathutils import Vector

# ---------- CONFIG ----------
ROOT = "/mnt/data/portfolio_3d_asset_starter"
EXPORT_DIR = os.path.join(ROOT, "exports")
os.makedirs(EXPORT_DIR, exist_ok=True)
REF_IMAGE = "/mnt/data/Teen Gamer in Sleek ROG Hoodie(2).png"

# Clear scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.materials, bpy.data.curves, bpy.data.meshes):
    pass

def mat(name, color, rough=0.5, metallic=0.0, subsurface=0.0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    bs = m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*color, 1)
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Metallic"].default_value = metallic
    if "Subsurface Weight" in bs.inputs:
        bs.inputs["Subsurface Weight"].default_value = subsurface
    return m

skin = mat("Skin | warm medium tone", (0.48, 0.235, 0.14), .42, 0, .07)
skin_light = mat("Skin | highlights", (0.58, 0.31, 0.20), .48, 0, .04)
hoodie = mat("Hoodie | deep navy black fabric", (0.012, 0.016, 0.032), .82)
hoodie_edge = mat("Hoodie | seam detail", (0.045, 0.052, 0.075), .75)
cap_mat = mat("Cap | midnight navy fabric", (0.018, 0.023, 0.048), .68)
white = mat("Emblem | soft white", (0.82, 0.85, 0.94), .32)
hair = mat("Hair | near black", (0.012, 0.009, 0.012), .78)
eye_white = mat("Eyes | ivory", (0.86, 0.82, 0.75), .25)
iris = mat("Eyes | deep brown", (0.10, 0.045, 0.02), .22)
pupil = mat("Eyes | pupil", (0.008, 0.006, 0.005), .16)
metal = mat("Drawstring tips | brushed silver", (0.42, 0.46, 0.54), .28, .75)

def smooth(obj, material=None):
    if material: obj.data.materials.append(material)
    if obj.type == 'MESH':
        for p in obj.data.polygons: p.use_smooth = True
    return obj

def uv(name, loc, scale, material, seg=48, rings=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, location=loc)
    o=bpy.context.object; o.name=name; o.scale=scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return smooth(o, material)

def bevel_cube(name, loc, scale, material, bevel=.12):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o=bpy.context.object; o.name=name; o.dimensions=scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    mod=o.modifiers.new("Soft tailored edges","BEVEL"); mod.width=bevel; mod.segments=4
    o.modifiers.new("Weighted corner normals","WEIGHTED_NORMAL")
    return smooth(o, material)

def curve_obj(name, pts, bevel, material, cyclic=False):
    c=bpy.data.curves.new(name, 'CURVE'); c.dimensions='3D'; c.bevel_depth=bevel; c.bevel_resolution=4
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for bp, co in zip(s.bezier_points, pts):
        bp.co=co; bp.handle_left_type='AUTO'; bp.handle_right_type='AUTO'
    s.use_cyclic_u=cyclic
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); o.data.materials.append(material)
    return o

# ---------- TORSO / HOODIE ----------
# Bust is oriented toward -Y; camera looks from (0,-8,2).
torso = uv("Avatar | hoodie torso", (0,0.0,1.12), (1.22,.55,1.05), hoodie)
# Neck
neck=uv("Avatar | neck", (0,-.005,2.12), (.34,.34,.55), skin)
# Hood collar / rear hood silhouette
hood=uv("Hoodie | hood volume", (0,.22,1.98), (.78,.48,.42), hoodie)
# Front chest fabric panel
chest=uv("Hoodie | front chest", (0,-.35,1.18), (.92,.24,.70), hoodie)
# Shoulders and sleeves
for side in (-1,1):
    sh=uv(f"Hoodie | shoulder {side}", (side*.91,-.01,1.55), (.48,.48,.47), hoodie)
    sleeve=uv(f"Hoodie | sleeve {side}", (side*1.12,-.005,.94), (.34,.39,.78), hoodie)
    # sleeve accent lines
    curve_obj(f"Hoodie | sleeve piping {side}",
              [(side*1.39,-.31,1.50),(side*1.47,-.32,1.10),(side*1.37,-.30,.60)],
              .018, white)
# Hood opening seam
curve_obj("Hoodie | hood opening seam",
          [(-.62,-.35,2.08),(-.48,-.45,1.86),(0,-.48,1.73),(.48,-.45,1.86),(.62,-.35,2.08)],
          .025, hoodie_edge)
# Drawstrings
for x in (-.24,.24):
    curve_obj(f"Hoodie | drawstring {x}", [(x,-.60,1.88),(x,-.63,1.30),(x,-.64,1.14)], .025, hoodie_edge)
    uv(f"Hoodie | metal aglet {x}", (x,-.64,1.12), (.045,.045,.10), metal, 24, 16)
# Chest emblem placeholder: three angular white strokes, deliberately abstract not exact trademark artwork
curve_obj("Hoodie | chest emblem upper", [(.42,-.596,1.30),(.65,-.605,1.39),(.84,-.58,1.34)], .025, white)
curve_obj("Hoodie | chest emblem lower", [(.46,-.60,1.28),(.65,-.61,1.20),(.78,-.60,1.28)], .022, white)

# ---------- HEAD ----------
head=uv("Avatar | head base", (0,-.02,2.78), (.56,.48,.76), skin, 64, 48)
# jaw / chin soft volume
uv("Avatar | jaw", (0,-.10,2.43), (.45,.40,.38), skin)
# ears
for side in (-1,1):
    uv(f"Avatar | ear {side}", (side*.55,-.015,2.76), (.14,.15,.24), skin)
    uv(f"Avatar | ear inner {side}", (side*.625,-.13,2.77), (.055,.045,.13), skin_light, 24,16)
# Nose bridge and tip
uv("Avatar | nose bridge", (0,-.49,2.78), (.105,.13,.24), skin_light, 32,24)
uv("Avatar | nose tip", (0,-.59,2.66), (.13,.11,.09), skin, 32,24)
# Eyes and brows
for side in (-1,1):
    x=side*.22
    uv(f"Avatar | eye socket {side}", (x,-.443,2.91), (.18,.065,.105), skin_light,32,24)
    uv(f"Avatar | eyeball {side}", (x,-.495,2.91), (.125,.055,.065), eye_white,32,24)
    uv(f"Avatar | iris {side}", (x,-.545,2.91), (.052,.025,.054), iris,24,16)
    uv(f"Avatar | pupil {side}", (x,-.566,2.91), (.025,.014,.032), pupil,20,12)
    curve_obj(f"Avatar | eyebrow {side}",
              [(x-side*.13,-.49,3.06),(x,-.515,3.10),(x+side*.13,-.49,3.06)], .035, hair)
# Neutral mouth line
curve_obj("Avatar | neutral mouth", [(-.18,-.49,2.49),(0,-.535,2.47),(.18,-.49,2.49)], .018, skin_light)
# Hair cap under hat: short fade base + textured tufts at sides/back
uv("Avatar | short fade hair base", (0,.005,3.31), (.56,.46,.22), hair)
for side in (-1,1):
    uv(f"Avatar | fade side hair {side}", (side*.49,-.06,3.12), (.12,.35,.27), hair,32,24)
# Small front hairline fringe (revealed under cap)
for i,x in enumerate([-.30,-.18,-.06,.06,.18,.30]):
    uv(f"Avatar | hair fringe {i}", (x,-.437,3.30+(.015 if i%2 else -.01)), (.075,.055,.10), hair,24,16)

# ---------- SEPARATE CAP ----------
# Create cap crown as scaled UV sphere and brim as flattened UV sphere.
cap_crown=uv("CAP_ROOT | crown", (0,-.02,3.49), (.62,.52,.39), cap_mat,64,40)
cap_brim=uv("CAP_ROOT | curved brim", (0,-.49,3.37), (.64,.40,.075), cap_mat,64,24)
# stitch arc across crown
curve_obj("Cap | front panel seam", [(-.42,-.39,3.54),(-.22,-.48,3.70),(0,-.50,3.76),(.22,-.48,3.70),(.42,-.39,3.54)], .009, hoodie_edge)
# small white geometric emblem placeholder on front, facing camera
curve_obj("Cap | emblem stroke A", [(-.22,-.525,3.59),(-.06,-.55,3.70),(.16,-.53,3.63)], .026, white)
curve_obj("Cap | emblem stroke B", [(-.16,-.54,3.57),(0,-.56,3.52),(.14,-.54,3.60)], .022, white)

# Parent all cap pieces to an empty so it can be animated as one object in Three.js.
bpy.ops.object.empty_add(type='PLAIN_AXES', location=(0,0,3.4))
cap_root=bpy.context.object; cap_root.name="CAP_ROOT"
for ob in list(bpy.context.scene.objects):
    if ob != cap_root and (ob.name.startswith("CAP_ROOT |") or ob.name.startswith("Cap |")):
        ob.parent=cap_root
# Set origin of cap root at crown center; cap parts keep world transforms.

# ---------- SIMPLE RIG HELPERS ----------
# Empties mark useful targets for app-side gaze/head tracking.
bpy.ops.object.empty_add(type='SPHERE', location=(0,-.9,2.9))
gaze=bpy.context.object; gaze.name="RIG_TARGET | gaze_target"; gaze.empty_display_size=.08
bpy.ops.object.empty_add(type='CIRCLE', location=(0,0,2.78))
head_ctrl=bpy.context.object; head_ctrl.name="RIG_CTRL | head_follow_target"; head_ctrl.empty_display_size=.35

# ---------- LIGHTING / CAMERA ----------
world=bpy.context.scene.world or bpy.data.worlds.new("World")
bpy.context.scene.world=world; world.use_nodes=True
world.node_tree.nodes["Background"].inputs[0].default_value=(.012,.016,.03,1)
world.node_tree.nodes["Background"].inputs[1].default_value=.35

def area(name, loc, energy, color, size, target=(0,0,2)):
    bpy.ops.object.light_add(type='AREA', location=loc)
    l=bpy.context.object; l.name=name; l.data.energy=energy; l.data.color=color; l.data.shape='DISK'; l.data.size=size
    l.rotation_euler=(Vector(target)-l.location).to_track_quat('-Z','Y').to_euler()
area("Light | key softbox", (3,-5,5), 520, (0.78,.84,1.0), 4)
area("Light | fill", (-4,-3,2.8), 260, (1.0,.72,.58), 3)
area("Light | rim", (1.5,2.8,4.4), 700, (.32,.48,1.0), 3)

bpy.ops.object.camera_add(location=(0,-8,2.15))
cam=bpy.context.object; cam.name="Camera | portrait"; cam.data.lens=55
cam.rotation_euler=(Vector((0,-.05,2.0))-cam.location).to_track_quat('-Z','Y').to_euler()
bpy.context.scene.camera=cam

# Render setup
scene=bpy.context.scene
scene.render.engine='BLENDER_EEVEE_NEXT'
scene.eevee.taa_render_samples=64
scene.render.resolution_x=1200; scene.render.resolution_y=1200; scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.filepath=os.path.join(EXPORT_DIR,"avatar_preview.png")
scene.view_settings.view_transform='AgX'

# Save blend file
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT,"ganesh_avatar_starter.blend"))

# Export complete scene as GLB; cap remains a separate named hierarchy.
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(EXPORT_DIR,"ganesh_avatar_and_cap_starter.glb"),
                          export_format='GLB', use_selection=False,
                          export_apply=True, export_animations=True)
print("Created starter scene and GLB in:", EXPORT_DIR)
