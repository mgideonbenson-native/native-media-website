"""
Builds the low-poly 3D models for the Battle of Adwa story with Blender, and saves each one as a small .glb file.
Run (Blender 4.2+, no window needed):
    blender --background --python scripts/adwa-models.py -- public/learn/adwa/models
Models are illustrative, not exact reconstructions. Every model stands on the ground at z = 0, faces +Y, and is about
1.8 units tall for a person (the story scales them up so they can be seen from the air). A material called "team" is
recoloured in the browser: orange for Ethiopian forces, blue for Italian forces, as on the other Learn maps.
"""
import bpy, bmesh, math, os, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/learn/adwa/models'
os.makedirs(out, exist_ok=True)

def reset():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
    for block in (bpy.data.meshes,):
        for b in list(block): block.remove(b)

MATS = {}
def mat(name, rgb, rough=0.9, metal=0.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*[c ** 2.2 for c in rgb], 1)  # sRGB → linear
    p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    MATS[name] = m; return m

def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

def add(obj, material):
    obj.data.materials.append(material); return obj

def cyl(r, depth, loc, m, verts=8, rot=(0, 0, 0), r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r2, depth=depth, location=loc, rotation=rot)
    return add(bpy.context.object, m)

def box(size, loc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.scale = size
    bpy.ops.object.transform_apply(scale=True); return add(o, m)

def ball(r, loc, m, seg=8, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=max(4, seg // 2), radius=r, location=loc); o = bpy.context.object
    o.scale = scale; bpy.ops.object.transform_apply(scale=True); return add(o, m)

def export(name):
    for o in bpy.data.objects: o.select_set(True)
    bpy.context.view_layer.objects.active = bpy.data.objects[0]
    bpy.ops.object.join()
    o = bpy.context.object; o.name = name
    bpy.ops.object.shade_flat()
    path = os.path.join(out, f'{name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True,
                              export_materials='EXPORT', export_normals=True, export_texcoords=False, export_animations=False)
    print('wrote', path, os.path.getsize(path), 'bytes')

SKIN = mat('skin', hexc('#5b3a24')); WHITE = mat('cloth', hexc('#e9e2cf')); DARK = mat('dark', hexc('#2b2620'))
WOOD = mat('wood', hexc('#6b4a2b')); STEEL = mat('steel', hexc('#7d8288'), 0.4, 0.7); TEAM = mat('team', hexc('#ed7d3e'))
KHAKI = mat('khaki', hexc('#b9a779')); HIDE = mat('hide', hexc('#8a5a2b')); RED = mat('fez', hexc('#a3262a'))
STONE = mat('stone', hexc('#9c8f7a')); THATCH = mat('thatch', hexc('#8f7a4c')); BRASS = mat('brass', hexc('#b08d3c'), 0.45, 0.8)
HORSE = mat('horse', hexc('#5a3b22'))

def legs(m):
    cyl(0.09, 0.8, (-0.12, 0, 0.4), m); cyl(0.09, 0.8, (0.12, 0, 0.4), m)

def rifle(x=0.32, tilt=0.35, bayonet=False):
    box((0.05, 0.05, 1.15), (x, 0.12, 1.15), WOOD, rot=(tilt, 0, 0))
    # rotating +Z by `tilt` about X moves it towards −Y, so the muzzle end sits at y − sin, z + cos
    if bayonet: box((0.02, 0.02, 0.35), (x, 0.12 - math.sin(tilt) * 0.74, 1.15 + math.cos(tilt) * 0.74), STEEL, rot=(tilt, 0, 0))

# ---------- Ethiopian warrior: white shamma, team-coloured sash, hide shield, rifle ----------
reset()
legs(DARK)
cyl(0.32, 0.95, (0, 0, 1.12), WHITE, r2=0.2)               # shamma cloak
box((0.08, 0.5, 0.06), (0, 0, 1.25), TEAM, rot=(0, 0.6, 0))  # sash
ball(0.17, (0, 0, 1.72), SKIN); ball(0.18, (0, -0.02, 1.8), DARK, scale=(1, 1, 0.6))  # head, hair
cyl(0.3, 0.05, (-0.34, 0.12, 1.1), HIDE, verts=10, rot=(0, math.pi / 2, 0.2)); ball(0.06, (-0.38, 0.12, 1.1), BRASS, seg=6)  # shield
rifle()
export('warrior')

# ---------- Italian soldier: khaki, white sun helmet, team-coloured pack, rifle with bayonet ----------
reset()
legs(KHAKI)
cyl(0.24, 0.8, (0, 0, 1.2), KHAKI, r2=0.2)
box((0.36, 0.16, 0.42), (0, -0.22, 1.25), TEAM)              # pack
ball(0.16, (0, 0, 1.72), mat('pale', hexc('#c99a7a')))
ball(0.2, (0, 0, 1.82), WHITE, scale=(1, 1.15, 0.65)); cyl(0.26, 0.03, (0, 0, 1.76), WHITE, verts=12)  # sun helmet + brim
rifle(bayonet=True)
export('soldier')

# ---------- Eritrean askari (in Italian service): white uniform, red fez, team sash, rifle ----------
reset()
legs(WHITE)
cyl(0.26, 0.85, (0, 0, 1.18), WHITE, r2=0.2)
box((0.5, 0.08, 0.1), (0, 0, 0.82), TEAM)                    # waist sash
ball(0.16, (0, 0, 1.72), SKIN)
cyl(0.13, 0.22, (0, 0, 1.92), RED, verts=10, r2=0.11)        # fez
rifle(bayonet=True)
export('askari')

# ---------- horseman (Oromo cavalry) ----------
reset()
box((0.45, 1.5, 0.55), (0, 0, 1.25), HORSE)                  # body
box((0.3, 0.7, 0.35), (0, 0.95, 1.75), HORSE, rot=(-0.7, 0, 0))  # neck
box((0.25, 0.55, 0.28), (0, 1.35, 1.95), HORSE, rot=(0.3, 0, 0))  # head
for x in (-0.15, 0.15):
    for y in (-0.55, 0.55): cyl(0.07, 1.0, (x, y, 0.5), HORSE)
box((0.08, 0.3, 0.6), (0, -0.85, 1.1), DARK, rot=(0.4, 0, 0))   # tail
cyl(0.24, 0.75, (0, 0.05, 1.95), WHITE, r2=0.18); box((0.5, 0.08, 0.06), (0, 0.05, 2.05), TEAM)  # rider + sash
ball(0.15, (0, 0.05, 2.47), SKIN)
box((0.03, 0.03, 1.9), (0.3, 0.3, 2.2), WOOD, rot=(0.5, 0, 0))   # lance
export('horseman')

# ---------- mountain gun ----------
reset()
for x in (-0.45, 0.45): cyl(0.42, 0.08, (x, 0, 0.42), WOOD, verts=12, rot=(0, math.pi / 2, 0))
cyl(0.05, 1.0, (0, 0, 0.42), DARK, rot=(0, math.pi / 2, 0))
cyl(0.11, 1.3, (0, 0.45, 0.62), BRASS, verts=10, r2=0.08, rot=(-math.pi / 2 + 0.15, 0, 0))
box((0.16, 1.3, 0.12), (0, -0.55, 0.3), WOOD, rot=(-0.25, 0, 0))
box((0.5, 0.06, 0.05), (0, 0.2, 0.75), TEAM)
export('gun')

# ---------- bell tent ----------
reset()
cyl(1.4, 1.9, (0, 0, 0.95), WHITE, verts=12, r2=0.05)
cyl(0.03, 2.3, (0, 0, 1.15), WOOD, verts=6)
box((0.4, 0.02, 0.9), (0, 1.12, 0.45), DARK, rot=(-0.6, 0, 0))   # door flap
box((0.5, 0.02, 0.3), (0, 0, 2.35), TEAM)                     # pennant
export('tent')

# ---------- church (illustrative: stone church with a cross) ----------
reset()
box((2.6, 3.6, 2.2), (0, 0, 1.1), STONE)
cyl(2.2, 1.6, (0, 0, 2.95), THATCH, verts=4, r2=0.05, rot=(0, 0, math.pi / 4))
cyl(0.9, 1.2, (0, 0, 3.4), STONE, verts=10)
ball(0.9, (0, 0, 4.0), THATCH, seg=10, scale=(1, 1, 0.6))
box((0.08, 0.08, 1.0), (0, 0, 4.9), BRASS); box((0.5, 0.08, 0.08), (0, 0, 5.1), BRASS)
box((0.8, 0.1, 1.3), (0, 1.81, 0.65), DARK)
export('church')

# ---------- fort (illustrative: stone walls with corner towers) ----------
reset()
for (x, y, sx, sy) in ((0, 3, 6.4, 0.5), (0, -3, 6.4, 0.5), (3, 0, 0.5, 6.4), (-3, 0, 0.5, 6.4)):
    box((sx, sy, 1.6), (x, y, 0.8), STONE)
for x in (-3, 3):
    for y in (-3, 3): cyl(0.8, 2.4, (x, y, 1.2), STONE, verts=8)
box((2.4, 2.4, 2.2), (0, 0, 1.1), STONE)
box((0.04, 0.04, 2.0), (0, 0, 3.2), WOOD); box((0.9, 0.02, 0.55), (0.45, 0, 3.9), TEAM)
export('fort')

# ---------- banner ----------
reset()
cyl(0.05, 4.2, (0, 0, 2.1), WOOD, verts=6)
bm = bmesh.new()
for i in range(7):
    x = i * 0.25; z = 3.0 + 0.12 * math.sin(i * 1.1)
    bm.verts.new((x, 0, z)); bm.verts.new((x, 0, z + 1.0))
bm.verts.ensure_lookup_table()
for i in range(6): bm.faces.new((bm.verts[i * 2], bm.verts[i * 2 + 2], bm.verts[i * 2 + 3], bm.verts[i * 2 + 1]))
me = bpy.data.meshes.new('flag'); bm.to_mesh(me); flag = bpy.data.objects.new('flag', me); bpy.context.collection.objects.link(flag)
flag.data.materials.append(TEAM)
mod = flag.modifiers.new('solid', 'SOLIDIFY'); mod.thickness = 0.03
ball(0.09, (0, 0, 4.25), BRASS, seg=6)
export('banner')
