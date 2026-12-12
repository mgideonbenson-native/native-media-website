"""
Builds the low-poly 3D models for the Great Zimbabwe story with Blender, and saves each one as a small .glb file.
Run (Blender 4.2+, no window needed):
    blender --background --factory-startup --python scripts/gz-models.py -- public/learn/great-zimbabwe/models
Models are illustrative, not reconstructions. They stand on the ground at z = 0; +Y is north and +X is east.
Two kinds of model:
  - SITE models are in metres (1 unit = 1 m) and are placed at about their real size and position on the close-up terrain:
    the Great Enclosure (outer wall about 250 m long and up to 11 m high, Conical Tower 9 m high and 5.5 m across,
    after Garlake 1973 and the Wikipedia summary), the Hill Complex walls among granite boulders, and daga houses.
    Wall heights and the exact plan are simplified; the walls get a "skirt" below z = 0 so they meet sloping ground.
  - STORY models (people, cattle, boats, small zimbabwes, the soapstone bird) are symbolic: a person is about 1.8 units.
A material called "team" is recoloured in the browser.
"""
import bpy, bmesh, math, os, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/learn/great-zimbabwe/models'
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
    bpy.context.view_layer.objects.active = bpy.data.objects[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bpy.ops.object.shade_flat()
    path = os.path.join(out, f'{name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT', export_normals=True, export_texcoords=False, export_animations=False)
    print('wrote', path, os.path.getsize(path), 'bytes')

GRANITE = mat('granite', '#b9ab95'); WALL = mat('wall', '#a89a82'); WALLD = mat('walldark', '#8d806b'); DAGA = mat('daga', '#9b6a45')
THATCH = mat('thatch', '#b89a5e'); BOULDER = mat('boulder', '#8f877a'); SOAP = mat('soapstone', '#7d8270', 0.6); TEAM = mat('team', '#ed7d3e')
SKIN = mat('skin', '#5b3a24'); CLOTH = mat('cloth', '#d8c6a0'); HIDE = mat('hide', '#6b4a32'); WHITE = mat('white', '#ece4d0'); DARK = mat('dark', '#2b2620')
WOOD = mat('wood', '#6b4a2b'); IVORY = mat('ivory', '#efe6cf', 0.5); GOLD = mat('gold', '#d9a93a', 0.35, 0.9); SAIL = mat('sail', '#e8dcc0')

def wall_ring(points, heights, base_w, top_w, m, closed=True, skirt=20.0):
    """A dry-stone wall along a polyline: a battered (sloping) section, wider at the base, going `skirt` m below ground."""
    bm = bmesh.new(); n = len(points); segs = n if closed else n - 1; rings = []
    for i in range(n):
        x, y = points[i]; px, py = points[(i - 1) % n] if (closed or i > 0) else points[i]; nx_, ny_ = points[(i + 1) % n] if (closed or i < n - 1) else points[i]
        tx, ty = nx_ - px, ny_ - py; L = math.hypot(tx, ty) or 1; ox, oy = -ty / L, tx / L; h = heights[i]
        rings.append([bm.verts.new((x + ox * base_w / 2, y + oy * base_w / 2, -skirt)), bm.verts.new((x + ox * top_w / 2, y + oy * top_w / 2, h)),
                      bm.verts.new((x - ox * top_w / 2, y - oy * top_w / 2, h)), bm.verts.new((x - ox * base_w / 2, y - oy * base_w / 2, -skirt))])
    for i in range(segs):
        a, b = rings[i], rings[(i + 1) % n]
        for k in range(3): bm.faces.new((a[k], b[k], b[k + 1], a[k + 1]))
        bm.faces.new((a[3], b[3], b[0], a[0]))
    if not closed:
        bm.faces.new(tuple(reversed(rings[0]))); bm.faces.new(tuple(rings[-1]))
    me = bpy.data.meshes.new('wall'); bm.to_mesh(me); o = bpy.data.objects.new('wall', me); bpy.context.collection.objects.link(o); o.data.materials.append(m); return o

def ellipse(cx, cy, a, b, rot, n, t0=0.0, t1=2 * math.pi):
    pts = []
    for i in range(n):
        t = t0 + (t1 - t0) * i / (n if t1 - t0 >= 2 * math.pi - 1e-6 else n - 1)
        x, y = a * math.cos(t), b * math.sin(t); c, s = math.cos(rot), math.sin(rot); pts.append((cx + x * c - y * s, cy + x * s + y * c))
    return pts

def hut(x, y, r=3.0, h=2.2, roof=2.6, m=DAGA):
    cyl(r, h + 1.0, (x, y, (h - 1.0) / 2), m, v=10); cyl(r * 1.25, roof, (x, y, h + roof / 2), THATCH, v=10, r2=0.15)

# ---------- SITE: the Great Enclosure (metres) ----------
reset()
# outer wall: an ellipse about 88 m by 70 m (about 250 m round), highest (11 m) on the north-east side
pts = ellipse(0, 0, 44, 35, math.radians(8), 72)
hs = []
for (x, y) in pts:
    ang = math.atan2(y, x); ne = math.cos(ang - math.radians(35)); hs.append(6.0 + 5.0 * max(0, ne) ** 1.5)
# three entrances (north, north-west, west): drop the wall there
for (gx, gy) in ((0, 35), (-30, 26), (-44, 0)):
    for i, (x, y) in enumerate(pts):
        if math.hypot(x - gx, y - gy) < 4.0: hs[i] = 0.4
wall_ring(pts, hs, 5.5, 1.6, WALL)
# the chevron band along the top of the highest stretch: a darker course of stones
band = ellipse(0, 0, 44, 35, math.radians(8), 22, math.radians(-25), math.radians(95))
band_h = [6.0 + 5.0 * max(0, math.cos(math.atan2(y, x) - math.radians(35))) ** 1.5 - 0.5 for (x, y) in band]
wall_ring(band, band_h, 2.0, 1.75, WALLD, closed=False, skirt=-(min(band_h) - 1.0))
# the older, lower inner wall and the narrow Parallel Passage on the north-east side
inner = ellipse(-4, -3, 36, 27, math.radians(8), 48, math.radians(-40), math.radians(200))
wall_ring(inner, [4.0] * len(inner), 3.0, 1.2, WALLD, closed=False)
passage = ellipse(0, 0, 40.5, 31.5, math.radians(8), 24, math.radians(5), math.radians(80))
wall_ring(passage, [7.0] * len(passage), 3.0, 1.3, WALL, closed=False)
# the Conical Tower (9 m high, 5.5 m across) and a small tower beside it
cyl(2.75, 9.0, (27, 9, 4.5), WALL, v=16, r2=1.1); cyl(1.4, 3.4, (21.5, 11.5, 1.7), WALL, v=12, r2=0.7)
# daga house platforms inside
for (x, y) in ((-18, -8), (-8, -14), (2, -18), (-24, 6), (8, 4)): hut(x, y, 2.6, 2.0, 2.4)
export('great_enclosure')

# ---------- SITE: the Hill Complex (metres) ----------
reset()
# granite boulders along the hilltop ridge (roughly west to east, about 110 m)
import random
random.seed(7)
for k in range(26):
    x = -55 + k * 4.4 + random.uniform(-3, 3); y = random.uniform(-14, 14) + (x * 0.12)
    r = random.uniform(3.5, 8.0); ball(r, (x, y, r * 0.2), BOULDER, seg=9, scale=(random.uniform(1.0, 1.6), random.uniform(0.7, 1.1), random.uniform(0.45, 0.8)))
# the Western Enclosure: a big curved wall on the western end
west = ellipse(-38, -2, 17, 13, math.radians(-10), 30, math.radians(100), math.radians(330))
wall_ring(west, [6.5] * len(west), 4.5, 1.8, WALL, closed=False)
# smaller walls joining boulders, and the Eastern Enclosure where the soapstone birds are thought to have stood
for seg in (ellipse(-8, 8, 9, 6, 0, 10, math.radians(20), math.radians(160)), ellipse(16, -4, 10, 7, 0.2, 12, math.radians(180), math.radians(330))):
    wall_ring(seg, [3.2] * len(seg), 2.4, 1.2, WALL, closed=False)
east = ellipse(38, 2, 12, 9, math.radians(15), 24, math.radians(-120), math.radians(150))
wall_ring(east, [3.6] * len(east), 2.6, 1.3, WALL, closed=False)
for (x, y) in ((34, 2), (37, 5), (40, 0), (43, 3)): box((0.5, 0.5, 3.2), (x, y, 1.6), SOAP)   # monoliths
export('hill_complex')

# ---------- SITE: a daga house (metres) ----------
reset(); hut(0, 0, 3.0, 2.2, 2.6); export('hut')

# ---------- STORY: a small zimbabwe (one of many stone enclosures across the plateau; symbolic) ----------
reset()
pts = ellipse(0, 0, 2.6, 2.0, 0, 24, math.radians(30), math.radians(330))
wall_ring(pts, [1.1] * len(pts), 0.6, 0.3, WALL, closed=False, skirt=0.5)
hut(0.2, 0.1, 0.7, 0.6, 0.8)
export('small_zimbabwe')

# ---------- STORY: the Zimbabwe Bird on its monolith (soapstone; symbolic size) ----------
reset()
box((0.55, 0.55, 2.4), (0, 0, 1.2), SOAP)                                            # monolith
ball(0.42, (0, 0.0, 2.85), SOAP, seg=10, scale=(0.75, 1.0, 0.8))                   # body, sitting upright
box((0.36, 0.75, 0.1), (0, -0.45, 2.55), SOAP, rot=(-0.7, 0, 0))                   # tail, down the column
for x in (-0.3, 0.3): box((0.08, 0.7, 0.4), (x, -0.05, 2.9), SOAP, rot=(-0.25, 0, 0))   # folded wings
cyl(0.15, 0.35, (0, 0.18, 3.25), SOAP, v=8, rot=(-0.35, 0, 0))                     # neck
ball(0.2, (0, 0.27, 3.5), SOAP, seg=8, scale=(0.85, 1.1, 0.9))                     # head
cyl(0.08, 0.35, (0, 0.55, 3.45), SOAP, v=6, rot=(-1.9, 0, 0), r2=0.02)              # hooked beak
box((0.6, 0.6, 0.08), (0, 0, 2.42), SOAP)                                          # ledge
export('bird')

def person(load=None):
    cyl(0.24, 0.9, (0, 0, 0.95), CLOTH, r2=0.2); ball(0.14, (0, 0, 1.56), SKIN)
    for x in (-0.1, 0.1): cyl(0.06, 0.6, (x, 0, 0.3), SKIN, v=5)
    box((0.5, 0.08, 0.07), (0, 0, 1.2), TEAM)
    if load == 'ivory': cyl(0.07, 1.6, (0.25, 0, 1.55), IVORY, v=6, rot=(0, 1.3, 0), r2=0.02)
    if load == 'gold': box((0.32, 0.32, 0.26), (0, 0, 1.82), WOOD); box((0.34, 0.34, 0.05), (0, 0, 1.97), GOLD)

# ---------- STORY: traders (one carries a tusk, one a box of gold) ----------
reset(); person('ivory'); export('trader_ivory')
reset(); person('gold'); export('trader_gold')

# ---------- STORY: a herder ----------
reset(); person(); cyl(0.03, 1.8, (0.3, 0, 0.9), WOOD, v=5); export('herder')

# ---------- STORY: cattle (Sanga-type, long horns) ----------
reset()
box((0.6, 1.7, 0.75), (0, 0, 1.05), HIDE); box((0.36, 0.5, 0.36), (0, 1.05, 1.25), HIDE, rot=(0.3, 0, 0))
ball(0.26, (0, 0.45, 1.5), HIDE, seg=6, scale=(1, 1, 0.8))                         # hump
for x in (-0.2, 0.2):
    for y in (-0.6, 0.6): cyl(0.07, 0.75, (x, y, 0.37), HIDE, v=5)
for s in (-1, 1): cyl(0.04, 0.7, (s * 0.35, 1.05, 1.62), IVORY, v=5, rot=(0, s * 1.0, 0), r2=0.01)   # horns
box((0.06, 0.06, 0.6), (0, -0.85, 0.9), DARK, rot=(0.3, 0, 0))
export('cattle')

# ---------- STORY: a dugout canoe with two paddlers ----------
reset()
box((0.6, 3.4, 0.35), (0, 0, 0.18), WOOD); box((0.45, 3.0, 0.1), (0, 0, 0.36), DARK)
for y in (-0.8, 0.8):
    cyl(0.2, 0.6, (0, y, 0.6), CLOTH, r2=0.16); ball(0.13, (0, y, 1.0), SKIN); box((0.5, 0.06, 0.06), (0, y, 0.75), TEAM)
    cyl(0.03, 1.4, (0.35, y, 0.55), WOOD, v=5, rot=(0.6, 0, 0))
box((0.4, 0.4, 0.3), (0, 0, 0.45), IVORY)
export('canoe')

# ---------- STORY: a Swahili sailing ship (mtepe/dhow type; symbolic) ----------
reset()
bm = bmesh.new()
hull = [(-0.0, 2.6), (0.7, 1.6), (0.9, 0.0), (0.75, -1.6), (0.0, -2.2), (-0.75, -1.6), (-0.9, 0.0), (-0.7, 1.6)]
top = [bm.verts.new((x, y, 0.9)) for (x, y) in hull]; bot = [bm.verts.new((x * 0.4, y * 0.85, 0.0)) for (x, y) in hull]
for i in range(len(hull)): j = (i + 1) % len(hull); bm.faces.new((bot[i], bot[j], top[j], top[i]))
bm.faces.new(tuple(reversed(bot))); bm.faces.new(tuple(top))
me = bpy.data.meshes.new('hull'); bm.to_mesh(me); o = bpy.data.objects.new('hull', me); bpy.context.collection.objects.link(o); o.data.materials.append(WOOD)
cyl(0.07, 4.2, (0, 0.4, 3.0), WOOD, v=6)
bm2 = bmesh.new(); a = bm2.verts.new((0, 2.0, 4.6)); b = bm2.verts.new((0, -1.4, 1.6)); c = bm2.verts.new((0, 0.6, 1.4)); bm2.faces.new((a, b, c))
me2 = bpy.data.meshes.new('sail'); bm2.to_mesh(me2); s = bpy.data.objects.new('sail', me2); bpy.context.collection.objects.link(s); s.data.materials.append(SAIL)
s.modifiers.new('solid', 'SOLIDIFY').thickness = 0.04
box((1.2, 0.6, 0.4), (0, -0.6, 1.0), TEAM)
export('dhow')
