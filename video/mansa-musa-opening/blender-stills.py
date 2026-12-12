# Blender stills for the Mansa Musa opening film (look test). Uses the story's own low-poly models.
# blender --background --factory-startup --python film-stills.py -- <models dir> <out dir> [scene names...]
import bpy, sys, math, os, random
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
MODELS, OUT = argv[0], argv[1]
ONLY = set(argv[2:])
os.makedirs(OUT, exist_ok=True)

def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def setup(sun_el, sun_az, strength=1.0, air=1.0, dust=2.0):
    sun_az = float(os.environ.get('SUNAZ', sun_az))
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 48; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = (2112, 1188) if not os.environ.get('PREVIEW') else (528, 297)
    if os.environ.get('PREVIEW'): sc.cycles.samples = 12
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = -1.0
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    nt = w.node_tree; bg = nt.nodes['Background']; sky = nt.nodes.new('ShaderNodeTexSky')
    sky.sky_type = 'NISHITA'; sky.sun_elevation = math.radians(sun_el); sky.sun_rotation = math.radians(sun_az)
    sky.air_density = air; sky.dust_density = dust; sky.sun_size = math.radians(2.0)
    nt.links.new(sky.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength
    return sc

def sand(seed=1, size=600, amp=3.0):
    bpy.ops.mesh.primitive_plane_add(size=size); g = bpy.context.object; amp = amp * 0.5
    m = g.modifiers.new('sub', 'SUBSURF'); m.subdivision_type = 'SIMPLE'; m.levels = m.render_levels = 7
    tex = bpy.data.textures.new('dunes', 'CLOUDS'); tex.noise_scale = 40; tex.noise_depth = 2
    d = g.modifiers.new('disp', 'DISPLACE'); d.texture = tex; d.strength = amp; d.mid_level = 0.5
    mt = bpy.data.materials.new('sand'); mt.use_nodes = True; n = mt.node_tree
    p = n.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = (0.55, 0.32, 0.13, 1); p.inputs['Roughness'].default_value = 0.95
    noise = n.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 900; bump = n.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.15
    n.links.new(noise.outputs['Fac'], bump.inputs['Height']); n.links.new(bump.outputs['Normal'], p.inputs['Normal'])
    g.data.materials.append(mt)
    bpy.ops.mesh.primitive_plane_add(size=40000, location=(0, 0, -0.6)); far = bpy.context.object; far.data.materials.append(mt)
    return g

def load(name, height, loc, rot_z=0.0):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(MODELS, name + '.glb'))
    objs = [o for o in bpy.data.objects if o not in before]
    roots = [o for o in objs if o.parent is None]
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root)
    for r in roots: r.parent = root
    bpy.context.view_layer.update()
    zs = [ (o.matrix_world @ Vector(c)).z for o in objs if o.type == 'MESH' for c in o.bound_box ]
    h = max(zs) - min(zs); s = height / h if h else 1
    root.scale = (s, s, s); root.location = loc; root.rotation_euler = (0, 0, rot_z)
    return root

def cam(loc, target, lens=35, fstop=None, focus=None):
    c = bpy.data.cameras.new('c'); c.lens = lens
    o = bpy.data.objects.new('cam', c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    o.location = loc; d = Vector(target) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = focus or d.length

def render(name):
    bpy.context.scene.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True)

random.seed(4)
# A. the caravan at golden hour
if not ONLY or 'caravan' in ONLY:
    clear(); setup(6, 250, strength=1.0, dust=3.0); sand(amp=2.4)
    kinds = ['camel_rider', 'camel_gold', 'camel_salt', 'camel_rider', 'camel_gold', 'camel_rider', 'camel_gold', 'camel_salt', 'camel_rider', 'camel_gold', 'camel_rider']
    for i, k in enumerate(kinds):
        load(k, 2.3, (i * 4.2 - 6 + random.uniform(-0.4, 0.4), i * 1.6 + random.uniform(-0.5, 0.5), 0.15), rot_z=math.radians(-68 + random.uniform(-6, 6)))  # z set below
    cam((-11, -9, 2.4), (8, 6, 2.0), lens=40, fstop=4, focus=12)
    render('caravan' + os.environ.get('TAG', ''))

# B. camels carrying gold, close, at dusk
if not ONLY or 'gold' in ONLY:
    clear(); setup(2.5, 210, strength=1.0, dust=4.0); sand(amp=1.2)
    for i in range(5):
        load('camel_gold', 2.3, (i * 3.6, i * 0.9 + random.uniform(-0.3, 0.3), 0.6), rot_z=math.radians(-80 + random.uniform(-5, 5)))
    cam((3.0, -7.5, 1.7), (5.5, 1.5, 1.4), lens=50, fstop=2.8, focus=7.5)
    render('gold')

# C. Djinguereber-style mosque with palms and scholars, late afternoon
if not ONLY or 'mosque' in ONLY:
    clear(); setup(9, 300, strength=1.0, dust=2.5); sand(amp=0.6)
    load('mosque', 16, (0, 0, 0.3), rot_z=math.radians(15))
    for i in range(9):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(16, 30)
        load('palm', random.uniform(7, 10), (math.cos(a) * r, math.sin(a) * r + 6, 0.3), rot_z=random.uniform(0, 6.28))
    for i in range(6):
        load('scholar', 1.75, (-6 + i * 1.4 + random.uniform(-0.3, 0.3), -12 + random.uniform(-1, 1), 0.3), rot_z=math.radians(random.uniform(-30, 30)))
    cam((-14, -34, 4.5), (0, 0, 6), lens=32, fstop=8)
    render('mosque')
