"""
Builds the low-poly 3D models for the railway story (the old Central Line and the new standard gauge railway) with Blender,
and saves each one as a small .glb file.
Run (Blender 4.2+, no window needed):
    blender --background --factory-startup --python scripts/sgr-models.py -- public/learn/sgr/models
All models are simplified and illustrative. The passenger train and the Dar es Salaam station are drawn after photos supplied by
Native Media; the others are generic.
Units: 1 unit is about 1 metre for the trains (drawn much larger than life in the story); a person is about 1.8 units tall.
They stand on the ground at z = 0; +Y is the way a train travels (the engine turns models to face their direction of travel).
A material called "team" is recoloured in the browser.
  train     an electric passenger train: a cab car, three coaches and a second cab, with pantographs
  freight   an electric locomotive pulling container wagons
  steam     an early steam locomotive with a tender and three small wagons
  station   a station: a long low building with a canopy over the platform (generic; used at Dodoma)
  station-dsm  Dar es Salaam SGR station: faceted blue glass, drawn after a photo supplied by Native Media
  stone     a foundation stone on a plinth
  porter    a porter carrying a load on the head (for the caravan route; illustrative)
"""
import bpy, math, os, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/learn/sgr/models'
os.makedirs(out, exist_ok=True)

def reset():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)

MATS = {}
def mat(name, hexs, rough=0.8, metal=0.0):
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

BODY = mat('body', '#e9e7e1'); GLASS = mat('glass', '#1d2a33', 0.2, 0.3); DARK = mat('dark', '#24221f'); GREY = mat('grey', '#77746e', 0.5, 0.4)
TEAM = mat('team', '#ed7d3e'); RAIL = mat('rail', '#5d5a55', 0.4, 0.7); SLEEPER = mat('sleeper', '#8a8172'); BLACK = mat('black', '#161616')
BRASS = mat('brass', '#b8913a', 0.4, 0.7); RED = mat('red', '#8e2f25'); WOOD = mat('wood', '#6b4a2b'); ROOF = mat('roof', '#5a6470', 0.6, 0.3)
WALL = mat('wall', '#d9cfbd'); STONE = mat('stone', '#a49a88'); SKIN = mat('skin', '#4e3121'); CLOTH = mat('cloth', '#d8c6a0')
LOAD = mat('load', '#9c7a4a'); C1 = mat('c1', '#3f6f8f'); C2 = mat('c2', '#9a3b2c'); C3 = mat('c3', '#5f7a3a')

reset()

def track(y0, y1, gauge=1.435):
    """A stretch of track along Y: two rails on sleepers."""
    L = y1 - y0
    for x in (-gauge / 2, gauge / 2): box((0.12, L, 0.16), (x, (y0 + y1) / 2, 0.28), RAIL)
    n = int(L / 1.2)
    for i in range(n): box((gauge + 1.0, 0.25, 0.14), (0, y0 + (i + 0.5) * L / n, 0.12), SLEEPER)

def car(y, length=24.0, cab=0):
    """A passenger car centred at y. cab = +1 / -1 puts a sloped driver's cab at that end."""
    w, h = 3.0, 3.6; z0 = 1.0
    box((w, length - (3 if cab else 0), h), (0, y - cab * 1.5, z0 + h / 2), BODY)
    box((w + 0.02, length - (3 if cab else 0) - 1, 0.35), (0, y - cab * 1.5, z0 + 1.15), TEAM)  # stripe
    box((w + 0.04, length - (3 if cab else 0) - 2, 0.9), (0, y - cab * 1.5, z0 + 2.3), GLASS)  # window band
    if cab:
        e = y + cab * (length / 2 - 3)
        box((w, 3, h * 0.6), (0, e + cab * 1.5, z0 + h * 0.3), BODY)
        box((w * 0.96, 2.6, h * 0.45), (0, e + cab * 1.4, z0 + h * 0.75), GLASS, rot=(cab * 0.55, 0, 0))
        box((w + 0.02, 3, 0.35), (0, e + cab * 1.5, z0 + 1.15), TEAM)
    box((w * 0.9, length - 4, 0.5), (0, y, 0.6), DARK)  # underframe
    for d in (-length / 2 + 3, length / 2 - 3): box((2.4, 2.6, 0.8), (0, y + d, 0.55), GREY)  # bogies

def panto(y):
    box((0.3, 0.3, 0.6), (0, y, 4.9), GREY); box((0.12, 1.6, 0.12), (0, y, 5.5), GREY, rot=(0.9, 0, 0)); box((1.8, 0.15, 0.1), (0, y + 0.4, 6.1), GREY)

LIV_RED = mat('liv_red', '#c42a1f', 0.45); WHITE = mat('white', '#f2f1ec', 0.35)

def loft(sections, matfn, caps=(True, True)):
    """A mesh lofted through cross-sections. sections: list of (y, rings) where rings is a list of (x, z) going round the
    section. matfn(y, x, z, k) picks the material for each face (k = section index) so colours and windows follow the body."""
    import bmesh
    me = bpy.data.meshes.new('loft'); o = bpy.data.objects.new('loft', me); bpy.context.collection.objects.link(o)
    bm = bmesh.new(); rows = []
    for y, ring in sections: rows.append([bm.verts.new((x, y, z)) for x, z in ring])
    mats = []; idx = {}
    def mi(m):
        if m.name not in idx: idx[m.name] = len(mats); mats.append(m)
        return idx[m.name]
    n = len(rows[0])
    for k in range(len(rows) - 1):
        for i in range(n):
            a, b, c, d = rows[k][i], rows[k][(i + 1) % n], rows[k + 1][(i + 1) % n], rows[k + 1][i]
            # two triangles per panel, each coloured by its own centre, so the livery's wavy edges step less
            for tri in ((a, b, c), (a, c, d)):
                f = bm.faces.new(tri); cy = sum(v.co.y for v in tri) / 3; cx = sum(v.co.x for v in tri) / 3; cz = sum(v.co.z for v in tri) / 3
                f.material_index = mi(matfn(cy, cx, cz, k))
    if caps[0]: f = bm.faces.new(list(reversed(rows[0]))); f.material_index = mi(WHITE)
    if caps[-1]: f = bm.faces.new(rows[-1]); f.material_index = mi(WHITE)
    bm.normal_update(); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    bmesh_fix = bpy.context.view_layer.objects; bmesh_fix.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    return o

def profile(w, b, top):
    """Round-shouldered train cross-section: sides in many small steps (so the livery can wave), a curved roof, a flat floor."""
    hs = top - b; c = b + hs * 0.78
    right = [(w, b + hs * 0.78 * j / 12) for j in range(13)]
    roof = [(w * math.cos(a), c + hs * 0.22 * math.sin(a)) for a in (math.pi * j / 8 for j in range(1, 8))]
    left = [(-w, z) for _, z in reversed(right)]
    return right + roof + left

W, B, TOP = 1.5, 1.05, 4.6
def livery(y, x, z, nose=0.0, win=False):
    """White body; a red skirt and an orange band that rise and fall along the side;
    a row of dark windows. nose = 0..1 along a driver's cab nose (windscreen near the top)."""
    zr = (z - B) / (TOP - B)
    if nose > 0:
        if 0.22 < nose < 0.6 and zr > 0.55: return GLASS
        w1, w2 = 0.2, 0.42   # on the nose the bands run straight
    else:
        if 0.5 < zr < 0.72 and win: return GLASS
        w1 = 0.2 + 0.09 * math.sin(y * 0.33); w2 = 0.42 + 0.12 * math.sin(y * 0.33 + 1.1)
    if zr < w1: return LIV_RED
    if zr < w2: return TEAM
    return WHITE

def coach(y0, y1):
    ring = profile(W, B, TOP); n = max(3, round((y1 - y0) / 0.8))
    secs = [(y0 + (y1 - y0) * k / n, ring) for k in range(n + 1)]
    loft(secs, lambda y, x, z, k: livery(y, x, z, win=(0 < k < n - 1 and k % 3 != 0)))

def cab_nose(y0, d, L=8.0):
    """A long pointed nose from y0 out to y0 + d*L: it narrows a little, the roof sweeps down to a low rounded tip."""
    secs = []; n = 16
    for k in range(n + 1):
        t = k / n; w = W * (1 - 0.42 * t ** 2.2); b = B + 0.35 * t ** 3; top = TOP - (TOP - B - 1.0) * t ** 1.4
        secs.append((y0 + d * L * (t ** 0.9), profile(w, b, top)))
    if d < 0: secs.reverse()
    loft(secs, lambda y, x, z, k: livery(y, x, z, nose=abs(y - y0) / L))

def under(y0, y1):
    box((W * 1.7, y1 - y0 - 3, 0.55), (0, (y0 + y1) / 2, 0.75), DARK)
    for d in (y0 + 3, y1 - 3): box((2.4, 2.6, 0.8), (0, d, 0.55), GREY)
    for yy in ((y0 + y1) / 2 - 5, (y0 + y1) / 2 + 3): box((2.2, 3.2, 0.7), (0, yy, 0.9), GREY)   # boxes under the floor
    for yy in ((y0 + y1) / 2 - 6, (y0 + y1) / 2 + 1): box((1.8, 3.8, 0.55), (0, yy, TOP + 0.2), GREY)   # roof units

def panto(y):
    box((0.3, 0.3, 0.5), (0, y, TOP + 0.3), GREY); box((0.1, 2.0, 0.1), (0, y - 0.6, TOP + 0.9), GREY, rot=(0.6, 0, 0))
    box((0.1, 2.0, 0.1), (0, y + 0.3, TOP + 1.5), GREY, rot=(-0.6, 0, 0)); box((1.9, 0.12, 0.08), (0, y + 0.6, TOP + 2.0), GREY)

# ---- electric passenger train: two pointed cab cars and three coaches (about 125 units long; +Y is forward)
# Shape and colours drawn after a photo supplied by Native Media: white, a long sloping nose, red and orange waves along the side.
L = 24.6
ys = [(-2 + i) * L for i in range(5)]
for i, y in enumerate(ys):
    a, b = y - 12, y + 12
    if i == len(ys) - 1: b = y + 4; coach(a, b); cab_nose(b, +1, 8.0)
    elif i == 0: a = y - 4; coach(a, b); cab_nose(a, -1, 8.0)
    else: coach(a, b)
    under(a, b)
panto(ys[1]); panto(ys[3])
track(ys[0] - 14, ys[-1] + 14)
export('train')

# ---- electric freight locomotive with container wagons
box((3.0, 20, 3.8), (0, 30, 2.9), BODY); box((3.02, 19, 0.4), (0, 30, 2.2), TEAM)
box((2.9, 2.4, 1.6), (0, 41.2, 3.6), GLASS, rot=(0.5, 0, 0)); box((2.8, 18, 0.6), (0, 30, 0.7), DARK); panto(30)
for k, c in enumerate([C1, C2, C3, C1, C2, C3]):
    y = 14 - k * 16
    box((2.8, 15, 0.5), (0, y, 1.1), DARK); box((2.6, 13.6, 2.8), (0, y, 2.8), c)
    for d in (-5, 5): box((2.2, 2.4, 0.7), (0, y + d, 0.5), GREY)
track(-80, 42)
export('freight')

# ---- early steam locomotive, tender and three wagons (about 40 units long; metre gauge)
cyl(1.0, 6.5, (0, 9.2, 2.3), BLACK, v=12, rot=(math.pi / 2, 0, 0))   # boiler
cyl(0.35, 1.5, (0, 11.6, 3.9), BLACK, v=8, r2=0.55)                  # chimney
ball(0.5, (0, 8.4, 3.3), BRASS, seg=8)                                 # dome
box((2.4, 2.6, 2.8), (0, 5.0, 2.6), BLACK); box((2.6, 3.0, 0.2), (0, 5.0, 4.1), DARK)  # cab
box((2.0, 9.6, 0.6), (0, 8.4, 0.9), RED)                               # frame
for y in (6.4, 8.4, 10.4):
    for x in (-0.85, 0.85): cyl(0.7, 0.2, (x, y, 0.75), DARK, v=10, rot=(0, math.pi / 2, 0))
box((2.2, 4.2, 1.8), (0, 1.6, 1.6), BLACK)                             # tender
for k in range(3):
    y = -3.2 - k * 6.2
    box((2.2, 5.4, 1.2), (0, y, 1.5), WOOD); box((2.0, 5.0, 0.6), (0, y, 2.3), LOAD)
    for x in (-0.8, 0.8):
        for d in (-1.6, 1.6): cyl(0.4, 0.15, (x, y + d, 0.45), DARK, v=8, rot=(0, math.pi / 2, 0))
track(-22, 14, gauge=1.0)
export('steam')

# ---- station: a long low hall with a canopy over two platforms (generic)
box((14, 70, 6), (-9, 0, 3), WALL); box((15, 71, 0.6), (-9, 0, 6.3), ROOF)
box((6, 20, 9), (-9, 0, 4.5), WALL); box((6.4, 20.4, 0.5), (-9, 0, 9.2), TEAM)
for y in range(-30, 31, 6): box((1.2, 0.2, 2.2), (-1.9, y, 1.6), GLASS)
for x in (2.5, 11): box((5, 80, 1.0), (x, 0, 0.5), STONE)
box((14, 76, 0.4), (6.5, 0, 6.6), ROOF)
for x in (4, 9.5):
    for y in range(-36, 37, 9): cyl(0.2, 6, (x, y, 3.6), GREY, v=6)
for x in (6.75 - 0.72, 6.75 + 0.72): box((0.12, 80, 0.16), (x, 0, 0.28), RAIL)
export('station')

# ---- Dar es Salaam SGR station: a faceted, crystal-like building in dark blue glass with a flat roof, an entrance canopy on
# the road side (-X) and covered platforms on the track side (+X). Drawn after a photo supplied by Native Media; simplified.
import bmesh
GLASSB = mat('glass_blue', '#4a86bd', 0.3); GLASSD = mat('glass_dark', '#2f6497', 0.3); ROOFG = mat('roof_grey', '#d6d7d3', 0.7)
def crystal(cx, rx, ry):
    # rings of points round an irregular oval: (scale, height) for base, waist, shoulder, roof edge; a slight twist and
    # uneven heights per corner make the folded glass facets
    ang = [0.0, 0.55, 1.05, 1.62, 2.3, 2.95, 3.5, 4.05, 4.7, 5.4]
    rings = [(0.78, [0.0] * 10, 0.0), (1.0, [9, 12, 10, 13, 9, 11, 13, 10, 12, 9], 0.18), (0.9, [19, 20.5, 19.5, 21, 19, 20, 21, 19.5, 20.5, 19], 0.05), (0.74, [22.5] * 10, 0.12)]
    me = bpy.data.meshes.new('crystal'); o = bpy.data.objects.new('crystal', me); bpy.context.collection.objects.link(o)
    bm = bmesh.new(); R = []
    for s, hz, tw in rings: R.append([bm.verts.new((cx + rx * s * math.cos(a + tw), ry * s * math.sin(a + tw), hz[i])) for i, a in enumerate(ang)])
    for k in range(len(R) - 1):
        for i in range(10):
            a, b, c, d = R[k][i], R[k][(i + 1) % 10], R[k + 1][(i + 1) % 10], R[k + 1][i]
            for tri in (((a, b, c), (a, c, d)) if (i + k) % 2 else ((a, b, d), (b, c, d))):
                f = bm.faces.new(tri); f.material_index = (i + k) % 2
    f = bm.faces.new(R[-1]); f.material_index = 2
    bm.normal_update(); bm.to_mesh(me); bm.free()
    for m in (GLASSB, GLASSD, ROOFG): me.materials.append(m)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
crystal(-30, 26, 36)
for (x, y) in ((-36, -8), (-26, 6), (-32, 14), (-24, -14)): box((5, 4, 2), (x, y, 23.5), GREY)       # roof plant
box((10, 26, 0.5), (-60, -2, 6.5), DARK)                                                              # entrance canopy
for y in (-12, 8): cyl(0.25, 6.5, (-63, y, 3.25), GREY, v=6)
box((60, 90, 0.3), (-40, 0, 0.15), STONE)                                                             # forecourt
for x in (2.5, 11): box((5, 120, 1.0), (x, 0, 0.5), STONE)                                            # platforms
box((14, 110, 0.4), (6.5, 0, 6.6), ROOF)
for x in (4, 9.5):
    for y in range(-54, 55, 12): cyl(0.2, 6, (x, y, 3.6), GREY, v=6)
for x in (6.75 - 0.72, 6.75 + 0.72): box((0.12, 120, 0.16), (x, 0, 0.28), RAIL)
export('station-dsm')

# ---- foundation stone on a plinth
box((3.2, 1.6, 0.6), (0, 0, 0.3), STONE); box((2.4, 0.9, 1.8), (0, 0, 1.5), STONE); box((1.9, 0.05, 1.1), (0, -0.47, 1.6), BRASS)
export('stone')

# ---- porter with a head load (illustrative)
cyl(0.12, 0.9, (-0.12, 0, 0.45), CLOTH, v=6); cyl(0.12, 0.9, (0.12, 0, 0.45), CLOTH, v=6)
cyl(0.28, 0.75, (0, 0, 1.25), CLOTH, v=8, r2=0.22); ball(0.16, (0, 0, 1.78), SKIN)
cyl(0.07, 0.6, (-0.3, 0, 1.75), SKIN, v=6); cyl(0.07, 0.6, (0.3, 0, 1.75), SKIN, v=6)
box((0.55, 1.0, 0.4), (0, 0, 2.15), LOAD); box((0.6, 0.12, 0.42), (0, 0.2, 2.15), TEAM)
export('porter')
