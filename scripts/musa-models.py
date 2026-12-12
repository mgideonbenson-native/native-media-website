"""
Builds the low-poly 3D models for the Mansa Musa story with Blender, and saves each one as a small .glb file.
Run (Blender 4.2+, no window needed):
    blender --background --factory-startup --python scripts/musa-models.py -- public/learn/mansa-musa/models
Models are illustrative, not reconstructions. They stand on the ground at z = 0 and face +Y; a person is about 1.8 units tall.
A material called "team" is recoloured in the browser (orange for Mali, as on the other Learn maps).
The seated Mansa follows the pose of the 1375 Catalan Atlas (crown, sceptre and a gold nugget), not a portrait.
"""
import bpy, bmesh, math, os, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/learn/mansa-musa/models'
os.makedirs(out, exist_ok=True)

def reset():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)

MATS = {}
def mat(name, hexs, rough=0.9, metal=0.0):
    if name in MATS: return MATS[name]
    h = hexs.lstrip('#'); rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*[c ** 2.2 for c in rgb], 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    MATS[name] = m; return m

def add(o, m): o.data.materials.append(m); return o
def cyl(r, d, loc, m, v=8, rot=(0, 0, 0), r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r, radius2=r2, depth=d, location=loc, rotation=rot)
    return add(bpy.context.object, m)
def box(size, loc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(scale=True); return add(o, m)
def ball(r, loc, m, seg=8, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=max(4, seg // 2), radius=r, location=loc); o = bpy.context.object; o.scale = scale; bpy.ops.object.transform_apply(scale=True); return add(o, m)
def export(name):
    for o in bpy.data.objects: o.select_set(True)
    bpy.context.view_layer.objects.active = bpy.data.objects[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; bpy.ops.object.shade_flat()
    path = os.path.join(out, f'{name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT', export_normals=True, export_texcoords=False, export_animations=False)
    print('wrote', path, os.path.getsize(path), 'bytes')

SKIN = mat('skin', '#5b3a24'); WHITE = mat('cloth', '#ece4d0'); INDIGO = mat('indigo', '#2e3a5c'); TEAM = mat('team', '#ed7d3e')
CAMEL = mat('camel', '#b48a5a'); DARK = mat('dark', '#2b2620'); GOLD = mat('gold', '#d9a93a', 0.35, 0.9); SALT = mat('salt', '#e9e6dc', 0.6)
WOOD = mat('wood', '#6b4a2b'); BANCO = mat('banco', '#b07a4a'); STONE = mat('stone', '#d2c29c'); LIME = mat('lime', '#c9b48a')
LEAF = mat('leaf', '#4f6b34'); RED = mat('red', '#8f2a24'); BOOK = mat('book', '#6a3b22'); PAGE = mat('page', '#efe6cf')

def camel():
    box((0.55, 2.0, 0.7), (0, 0, 1.6), CAMEL)                          # body
    ball(0.42, (0, -0.15, 2.05), CAMEL, scale=(1, 1.3, 0.9))           # hump
    box((0.26, 0.28, 1.1), (0, 1.15, 2.15), CAMEL, rot=(-0.55, 0, 0))  # neck
    box((0.26, 0.6, 0.28), (0, 1.55, 2.7), CAMEL, rot=(0.15, 0, 0))    # head
    for x in (-0.18, 0.18):
        for y in (-0.75, 0.75): cyl(0.07, 1.3, (x, y, 0.65), CAMEL)
    box((0.04, 0.25, 0.5), (0, -1.05, 1.5), DARK, rot=(0.4, 0, 0))     # tail

# ---------- camel with rider (indigo and white robes, team sash) ----------
reset(); camel()
cyl(0.24, 0.7, (0, -0.15, 2.75), WHITE, r2=0.18); box((0.5, 0.08, 0.07), (0, -0.15, 2.85), TEAM)
ball(0.15, (0, -0.15, 3.25), SKIN); ball(0.19, (0, -0.15, 3.35), INDIGO, scale=(1, 1, 0.75))  # turban
export('camel_rider')

# ---------- camel carrying gold (two chests) ----------
reset(); camel()
for x in (-0.42, 0.42): box((0.3, 0.6, 0.45), (x, -0.1, 1.9), WOOD); box((0.32, 0.62, 0.08), (x, -0.1, 2.15), GOLD)
box((0.9, 0.5, 0.08), (0, -0.1, 2.25), TEAM)
export('camel_gold')

# ---------- camel carrying salt slabs ----------
reset(); camel()
for x in (-0.4, 0.4):
    for k in range(2): box((0.12, 0.9, 0.5), (x + (0.06 if x > 0 else -0.06) * k, -0.1, 1.85), SALT)
export('camel_salt')

# ---------- the Mansa enthroned (after the Catalan Atlas pose: crown, sceptre, gold nugget) ----------
reset()
box((1.6, 1.2, 0.4), (0, 0, 0.2), WOOD); box((1.2, 0.9, 0.5), (0, -0.05, 0.65), TEAM)         # dais
box((0.9, 0.2, 1.4), (0, -0.45, 1.6), WOOD)                                                     # throne back
cyl(0.36, 1.0, (0, 0, 1.4), WHITE, r2=0.26)                                                     # robe
box((0.5, 0.5, 0.3), (0, 0.3, 0.95), WHITE)                                                     # lap
ball(0.18, (0, 0, 2.05), SKIN)
cyl(0.2, 0.25, (0, 0, 2.3), GOLD, v=8, r2=0.24)                                                 # crown
for k in range(6): a = k * math.pi / 3; box((0.04, 0.04, 0.12), (math.cos(a) * 0.22, math.sin(a) * 0.22, 2.48), GOLD)
cyl(0.03, 1.6, (-0.45, 0.25, 1.6), GOLD, v=6); ball(0.08, (-0.45, 0.25, 2.42), GOLD, seg=6)     # sceptre
ball(0.13, (0.45, 0.4, 1.55), GOLD, seg=8)                                                     # the gold nugget
export('mansa')

# ---------- Djinguereber-style mosque (earthen walls, toron beams, pyramidal minaret) ----------
reset()
box((6.0, 4.0, 1.6), (0, 0, 0.8), BANCO)
for x in (-2.9, -1.45, 0, 1.45, 2.9): box((0.4, 0.4, 2.0), (x, 2.0, 1.0), BANCO)               # buttresses
cyl(1.0, 4.2, (2.2, -0.6, 2.1), BANCO, v=4, r2=0.35, rot=(0, 0, math.pi / 4))                  # minaret
for k in range(5):
    z = 1.0 + k * 0.75; w = 0.95 - k * 0.13
    for dx, dy in ((w, 0), (-w, 0), (0, w), (0, -w)): box((0.06, 0.06, 0.5) if dx == 0 and dy == 0 else (0.5 if dx else 0.06, 0.5 if dy else 0.06, 0.06), (2.2 + dx, -0.6 + dy, z), WOOD)
box((0.25, 0.25, 0.35), (2.2, -0.6, 4.35), BANCO)
for x in (-2.0, -0.7, 0.6):
    for k in range(3): box((0.5, 0.06, 0.06), (x, 2.05, 0.6 + k * 0.45), WOOD)                # toron beams on the facade
export('mosque')

# ---------- the Giza pyramids (Musa's caravan camped beside them in July 1324) ----------
reset()
for (x, y, s) in ((0, 0, 3.0), (5.0, 2.2, 2.6), (8.5, 4.2, 1.4)):
    cyl(s * 1.15, s * 1.4, (x, y, s * 0.7), LIME, v=4, r2=0.02, rot=(0, 0, math.pi / 4))
export('pyramids')

# ---------- a Cairo minaret and dome ----------
reset()
box((2.2, 2.2, 1.6), (0, 0, 0.8), STONE); ball(0.95, (0, 0, 1.6), STONE, seg=12, scale=(1, 1, 0.9))
cyl(0.35, 4.0, (1.4, 1.4, 2.0), STONE, v=8); cyl(0.5, 0.15, (1.4, 1.4, 3.2), STONE, v=8); cyl(0.26, 1.2, (1.4, 1.4, 4.6), STONE, v=8)
ball(0.28, (1.4, 1.4, 5.3), STONE, seg=8); box((0.04, 0.04, 0.4), (1.4, 1.4, 5.7), GOLD)
export('cairo')

# ---------- a scholar reading ----------
reset()
box((0.9, 0.7, 0.35), (0, 0, 0.175), RED)                                                       # mat / cushion
cyl(0.3, 0.75, (0, 0, 0.72), WHITE, r2=0.2); ball(0.15, (0, 0, 1.22), SKIN); ball(0.18, (0, 0, 1.32), WHITE, scale=(1, 1, 0.7))
box((0.5, 0.36, 0.04), (0, 0.32, 0.72), PAGE, rot=(0.6, 0, 0)); box((0.52, 0.38, 0.03), (0, 0.33, 0.7), BOOK, rot=(0.6, 0, 0))
export('scholar')

# ---------- date palm ----------
reset()
cyl(0.12, 3.6, (0, 0, 1.8), WOOD, v=6, r2=0.09)
for k in range(7):
    a = k * 2 * math.pi / 7; box((0.25, 1.6, 0.04), (math.cos(a) * 0.7, math.sin(a) * 0.7, 3.5), LEAF, rot=(0.45, 0, a - math.pi / 2))
export('palm')

# ---------- tent ----------
reset()
cyl(1.4, 1.0, (0, 0, 0.5), WHITE, v=6, r2=1.3); cyl(1.45, 0.7, (0, 0, 1.35), WHITE, v=6, r2=0.15)  # walls and roof
box((0.6, 0.1, 0.25), (0, 0, 1.5), TEAM)
export('tent')

# ---------- banner ----------
reset()
cyl(0.05, 4.2, (0, 0, 2.1), WOOD, v=6)
bm = bmesh.new()
for i in range(7):
    x = i * 0.25; z = 3.0 + 0.12 * math.sin(i * 1.1); bm.verts.new((x, 0, z)); bm.verts.new((x, 0, z + 1.0))
bm.verts.ensure_lookup_table()
for i in range(6): bm.faces.new((bm.verts[i * 2], bm.verts[i * 2 + 2], bm.verts[i * 2 + 3], bm.verts[i * 2 + 1]))
me = bpy.data.meshes.new('flag'); bm.to_mesh(me); flag = bpy.data.objects.new('flag', me); bpy.context.collection.objects.link(flag); flag.data.materials.append(TEAM)
flag.modifiers.new('solid', 'SOLIDIFY').thickness = 0.03
ball(0.09, (0, 0, 4.25), GOLD, seg=6)
export('banner')
