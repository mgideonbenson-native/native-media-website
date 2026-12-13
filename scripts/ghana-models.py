"""
Builds the low-poly 3D models for the Ghana independence story with Blender, and saves each one as a small .glb file.
Run (Blender 4.2+, no window needed):
    blender --background --factory-startup --python scripts/ghana-models.py -- public/learn/ghana/models
All models are illustrative and symbolic, not reconstructions or portraits: a person is about 1.8 units tall.
They stand on the ground at z = 0; +Y is north and +X is east. A material called "team" is recoloured in the browser.
  castle      a whitewashed coastal fort with a tower, standing for Christiansborg (Osu) Castle, the colonial seat of government
  fort        a smaller fort, standing for James Fort, the prison in Accra
  assembly    a low colonial building with a portico, standing for the Legislative Assembly
  platform    a speaker's platform with a lamp and microphone, for the midnight declaration
  flag_ghana  the flag of Ghana (red, gold and green with a black star), adopted in 1957
  flag_uk     a simplified Union flag
  person      a man or woman in cloth (the crowd); veteran = an ex-serviceman in khaki; police = a colonial policeman
  leader      a figure in a northern smock (batakari) on the platform; not a likeness of anyone
  cocoa       a cocoa tree with pods; cocoa_sacks = a stack of sacks for export
  ballot      a ballot box
  arch        an arch with a star on top, standing for the Independence Arch built in 1961
"""
import bpy, bmesh, math, os, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/learn/ghana/models'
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
    bpy.context.view_layer.objects.active = bpy.data.objects[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bpy.ops.object.shade_flat()
    path = os.path.join(out, f'{name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT', export_normals=True, export_texcoords=False, export_animations=False)
    print('wrote', path, os.path.getsize(path), 'bytes'); reset()

WHITE = mat('lime', '#ece6d8'); STONE = mat('stone', '#b8ad98'); ROOF = mat('roof', '#9c4b32'); DARK = mat('dark', '#2b2620')
WOOD = mat('wood', '#6b4a2b'); SKIN = mat('skin', '#4e3121'); KHAKI = mat('khaki', '#a8925e'); NAVY = mat('navy', '#2a3550')
RED = mat('red', '#c8312f'); GOLD = mat('gold', '#e7b622'); GREEN = mat('green', '#1f7a3f'); BLACK = mat('black', '#151515')
BLUE = mat('blue', '#23397a'); CLOTH = mat('cloth', '#d8c6a0'); KENTE = mat('kente', '#d79b2b'); SMOCK = mat('smock', '#d9d2bf')
TEAM = mat('team', '#ed7d3e'); LEAF = mat('leaf', '#3f6b2e'); POD = mat('pod', '#c98a2c'); SACK = mat('sack', '#b49a6b'); METAL = mat('metal', '#8c8c88', 0.4, 0.6)

reset()

# ---- castle: curtain walls round a courtyard, corner bastions, a tower, all whitewashed (symbolic size ~ 40 units)
for (sx, sy, x, y) in [(36, 2, 0, -14), (36, 2, 0, 14), (2, 28, -18, 0), (2, 28, 18, 0)]:
    box((sx, sy, 7), (x, y, 3.5), WHITE)
for (x, y) in [(-18, -14), (18, -14), (-18, 14), (18, 14)]:
    box((7, 7, 8), (x, y, 4), WHITE)
    for k in range(4):
        a = k * math.pi / 2; box((1.2, 1.2, 1.2), (x + math.cos(a) * 3, y + math.sin(a) * 3, 8.6), WHITE)
box((14, 10, 12), (6, 4, 6), WHITE); box((15, 11, 0.6), (6, 4, 12.3), STONE)
box((5, 5, 18), (-6, 6, 9), WHITE); cyl(3.6, 2.2, (-6, 6, 19.1), ROOF, v=4, r2=0.1, rot=(0, 0, math.pi / 4))
for i in range(-15, 16, 3): box((1.2, 1.2, 1.2), (i, -14, 7.6), WHITE)
cyl(0.15, 8, (6, 4, 16.6), DARK, v=6)
export('castle')

# ---- fort (James Fort): a smaller square fort with a gate
for (sx, sy, x, y) in [(20, 1.6, 0, -8), (20, 1.6, 0, 8), (1.6, 16, -10, 0), (1.6, 16, 10, 0)]:
    box((sx, sy, 5.5), (x, y, 2.75), STONE)
box((6, 6, 7), (-10, -8, 3.5), STONE); box((6, 6, 7), (10, 8, 3.5), STONE); box((3, 0.4, 3.2), (0, -8.9, 1.6), DARK)
box((8, 6, 4), (2, 2, 2), WHITE); box((8.6, 6.6, 0.5), (2, 2, 4.2), ROOF)
export('fort')

# ---- assembly: a long low building with a portico of columns and a pitched roof
box((40, 14, 8), (0, 0, 4), WHITE); cyl(23.5, 40, (0, 0, 8), ROOF, v=3, rot=(0, math.pi / 2, 0));
o = bpy.context.object; o.scale = (1, 0.36, 1); bpy.ops.object.transform_apply(scale=True)
box((18, 5, 0.8), (0, -9.5, 7.6), WHITE)
for i in range(6): cyl(0.6, 7.2, (-7.5 + i * 3, -11.4, 3.6), WHITE, v=8)
box((20, 7, 0.6), (0, -9.5, 0.3), STONE)
export('assembly')

# ---- platform: a raised stage with steps, a microphone stand and two lamps
box((8, 5, 1.6), (0, 0, 0.8), WOOD); box((8.4, 5.4, 0.2), (0, 0, 1.7), TEAM)
for i in range(3): box((3, 0.8, 0.5), (0, -2.9 - i * 0.8, 1.35 - i * 0.5), WOOD)
cyl(0.05, 1.5, (0, 0.6, 2.55), METAL, v=6); ball(0.12, (0, 0.6, 3.35), METAL)
for x in (-3.6, 3.6): cyl(0.07, 3.2, (x, 2, 3.3), DARK, v=6); ball(0.3, (x, 2, 5), GOLD)
export('platform')

# ---- flags on poles (cloth 3 × 2)
def flagpole(stripes):
    cyl(0.08, 9, (0, 0, 4.5), METAL, v=6); ball(0.16, (0, 0, 9.05), GOLD)
    for (h, m, dz) in stripes: box((3, 0.08, h), (1.6, 0, 8.2 + dz), m)
flagpole([(0.667, RED, 0.667), (0.667, GOLD, 0), (0.667, GREEN, -0.667)])
# a five-pointed star: 10 points alternating radius, on both faces of the cloth
bm = bmesh.new(); pts = []
for k in range(10):
    a = math.pi / 2 + k * math.pi / 5; r = 0.32 if k % 2 == 0 else 0.13; pts.append(bm.verts.new((math.cos(a) * r, 0, math.sin(a) * r)))
c = bm.verts.new((0, 0, 0))
for k in range(10): bm.faces.new((c, pts[k], pts[(k + 1) % 10]))
me = bpy.data.meshes.new('star'); bm.to_mesh(me); bm.free(); st = bpy.data.objects.new('star', me); bpy.context.collection.objects.link(st)
st.location = (1.6, -0.06, 8.2); add(st, BLACK)
st2 = st.copy(); st2.data = st.data.copy(); st2.location = (1.6, 0.06, 8.2); bpy.context.collection.objects.link(st2)
export('flag_ghana')

flagpole([(2, BLUE, 0)])
box((3.02, 0.1, 0.26), (1.6, 0, 8.2), WHITE); box((0.26, 0.1, 2.02), (1.6, 0, 8.2), WHITE)
box((3.04, 0.12, 0.14), (1.6, 0, 8.2), RED); box((0.14, 0.12, 2.04), (1.6, 0, 8.2), RED)
export('flag_uk')

# ---- people
def body(top, bottom, head=SKIN, hat=None):
    cyl(0.13, 0.9, (-0.13, 0, 0.45), bottom, v=6); cyl(0.13, 0.9, (0.13, 0, 0.45), bottom, v=6)
    cyl(0.3, 0.75, (0, 0, 1.25), top, v=8, r2=0.24)
    cyl(0.08, 0.7, (-0.36, 0, 1.25), top, v=6, rot=(0, 0.15, 0)); cyl(0.08, 0.7, (0.36, 0, 1.25), top, v=6, rot=(0, -0.15, 0))
    ball(0.16, (0, 0, 1.78), head)
    if hat: hat()
body(KENTE, DARK); box((0.75, 0.08, 0.9), (0, 0.05, 1.2), KENTE, rot=(0, 0.5, 0))
export('person')
body(CLOTH, CLOTH); cyl(0.42, 0.9, (0, 0, 0.5), KENTE, v=8, r2=0.3); ball(0.2, (0, 0, 1.98), TEAM, scale=(1, 1, 0.7))
export('person_w')
body(KHAKI, KHAKI, hat=lambda: (cyl(0.2, 0.12, (0, 0, 1.95), KHAKI, v=8), cyl(0.3, 0.03, (0, 0, 1.9), KHAKI, v=8)))
box((0.5, 0.04, 0.12), (0, -0.28, 1.45), TEAM)
export('veteran')
body(NAVY, NAVY, hat=lambda: cyl(0.17, 0.22, (0, 0, 1.98), NAVY, v=8))
cyl(0.03, 1.2, (0.45, -0.1, 1.0), WOOD, v=6, rot=(0.3, 0, 0))
export('police')
cyl(0.42, 1.2, (0, 0, 1.15), SMOCK, v=8, r2=0.28); cyl(0.13, 0.7, (-0.13, 0, 0.35), DARK, v=6); cyl(0.13, 0.7, (0.13, 0, 0.35), DARK, v=6)
cyl(0.12, 0.6, (-0.5, 0, 1.4), SMOCK, v=6, rot=(0, 0.6, 0)); cyl(0.12, 0.6, (0.5, 0, 1.4), SMOCK, v=6, rot=(0, -0.6, 0))
ball(0.16, (0, 0, 1.92), SKIN); cyl(0.17, 0.14, (0, 0, 2.08), TEAM, v=8)
export('leader')

# ---- cocoa and trade
cyl(0.18, 2.4, (0, 0, 1.2), WOOD, v=6)
for (x, y, z, r) in [(0, 0, 3.0, 1.4), (0.8, 0.3, 2.6, 1.0), (-0.8, -0.2, 2.5, 1.0), (0.2, -0.7, 3.4, 0.8)]: ball(r, (x, y, z), LEAF, seg=6)
for k in range(5):
    a = k * 1.25; ball(0.16, (math.cos(a) * 0.24, math.sin(a) * 0.24, 0.9 + k * 0.25), POD, seg=6, scale=(1, 1, 1.6))
export('cocoa')
for i, (x, y, z) in enumerate([(-0.5, 0, 0.3), (0.5, 0, 0.3), (0, 0.6, 0.3), (0, 0.2, 0.85), (0.5, 0.6, 0.3), (-0.5, 0.6, 0.3)]):
    ball(0.42, (x, y, z), SACK, seg=6, scale=(1.2, 0.8, 0.7))
export('cocoa_sacks')
box((0.8, 0.6, 0.7), (0, 0, 0.35), WOOD); box((0.9, 0.7, 0.08), (0, 0, 0.74), DARK); box((0.4, 0.05, 0.02), (0, 0, 0.79), BLACK)
box((0.3, 0.02, 0.4), (0.05, 0, 0.98), WHITE, rot=(0, 0.2, 0))
export('ballot')

# ---- arch with a star (Independence Arch, 1961; symbolic)
box((4, 3, 12), (-6, 0, 6), WHITE); box((4, 3, 12), (6, 0, 6), WHITE); box((16, 3, 3), (0, 0, 13.5), WHITE)
bm = bmesh.new(); pts = []
for k in range(10):
    a = math.pi / 2 + k * math.pi / 5; r = 2.4 if k % 2 == 0 else 1.0; pts.append((math.cos(a) * r, math.sin(a) * r))
top = [bm.verts.new((x, -0.4, z + 17.6)) for x, z in pts]; bot = [bm.verts.new((x, 0.4, z + 17.6)) for x, z in pts]
cf = bm.verts.new((0, -0.4, 17.6)); cb = bm.verts.new((0, 0.4, 17.6))
for k in range(10):
    j = (k + 1) % 10; bm.faces.new((cf, top[k], top[j])); bm.faces.new((cb, bot[j], bot[k])); bm.faces.new((top[k], bot[k], bot[j], top[j]))
me = bpy.data.meshes.new('astar'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('astar', me); bpy.context.collection.objects.link(o); add(o, BLACK)
export('arch')
