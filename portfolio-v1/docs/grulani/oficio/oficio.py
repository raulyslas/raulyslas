"""Re-light the packed V3 courtyard or collection. All dimensions below are centimetres."""

import math
import os
import random
import sys
from math import cos, pi, sin
from math import radians as rad
from pathlib import Path
from random import uniform as rand

import bmesh
import bpy as b
from mathutils import Vector
from mathutils.noise import noise as ns

S = b.context.scene
R = S.render
stage = S.frame_end == 9
base = Path(b.data.filepath).parent
out = Path(os.environ.get("OUT", str(base)))
out.mkdir(parents=True, exist_ok=True)
tag = os.getenv("TAG", "toma" if stage else "grupo")
w = int(os.getenv("SIZE", "2576" if stage else "3024"))
samples = int(os.getenv("SPP", "42" if stage else "52"))
R.engine = "CYCLES"
R.resolution_x = w
R.resolution_y = round(w / 1.84) if stage else int(w / 2.42)
R.resolution_percentage = 100
R.use_persistent_data = True
S.cycles.samples = samples
S.cycles.use_animated_seed = False
S.cycles.use_denoising = True
S.cycles.adaptive_threshold = 0.012
S.cycles.max_bounces = 26
S.cycles.transmission_bounces = 24
S.cycles.sample_clamp_indirect = 7
S.cycles.denoising_prefilter = "ACCURATE"
S.cycles.filter_width = 1.08
if os.getenv("METAL", "1" if sys.platform == "darwin" else "0") == "1":
    pref = b.context.preferences.addons["cycles"].preferences
    pref.compute_device_type = "METAL"
    pref.get_devices()
    for d in pref.devices:
        d.use = d.type == "METAL"
    if any(d.use for d in pref.devices):
        S.cycles.device = "GPU"
else:
    S.cycles.device = "CPU"
A = Path(os.environ.get("A", base.parent.parent.parent / "public/assets/grulani"))
random.seed(921)


def point(o, target):
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


def mat(name, c, rough=0.44, met=0, trans=0, ior=1.5):
    global nt, B
    m = b.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    B = nt.nodes.get("Principled BSDF")
    for k, v in [
        ("Base Color", (*c, 1)),
        ("Roughness", rough),
        ("Metallic", met),
        ("Transmission Weight", trans),
        ("IOR", ior),
    ]:
        B.inputs[k].default_value = v
    return m


def node(t, **args):
    n = nt.nodes.new("ShaderNode" + t)
    for k, v in args.items():
        link(v, n.inputs[k.replace("_", " ")])
    return n


def link(o, i):
    if isinstance(o, b.types.NodeSocket):
        nt.links.new(o, i)
    else:
        i.default_value = o


def mix(f, c1, c2, mode="MIX"):
    n = node("MixRGB")
    n.blend_type = mode
    for j, o in enumerate([f, c1, c2]):
        link(o, n.inputs[j])
    return n.outputs[0]


def ar(op, x, y=0):
    n = node("Math")
    n.operation = op
    link(x, n.inputs[0])
    link(y, n.inputs[1])
    return n.outputs[0]


def tex(file, uv=None):
    t = node("TexImage")
    t.image = b.data.images.load(file, check_existing=True)
    if uv:
        link(uv, t.inputs[0])
    return t.outputs[0]


def noise(scale, d=6, **args):
    return node(
        "TexNoise",
        Scale=scale,
        Detail=d,
        Roughness=0.68,
        Vector=node("TexCoord").outputs["Object"],
        **args,
    ).outputs[0]


def bump(v, amount, dist=0.02, normal=None):
    n = node("Bump", Height=v, Strength=amount, Distance=dist)
    if normal:
        link(normal, n.inputs["Normal"])
    link(n.outputs[0], B.inputs["Normal"])
    return n.outputs[0]


def obj(name, vs, fs, m, uvs=None, smooth=True):
    mesh = b.data.meshes.new(name)
    mesh.from_pydata(vs, [], fs)
    mesh.update()
    ob = b.data.objects.new(name, mesh)
    S.collection.objects.link(ob)
    if m:
        mesh.materials.append(m)
    if uvs:
        layer = mesh.uv_layers.new()
        for i, l in enumerate(mesh.loops):
            layer.data[i].uv = uvs[l.vertex_index]
    if smooth:
        for f in mesh.polygons:
            f.use_smooth = True
    return ob


def finish(ob, m, bevel=0):
    ob.data.materials.append(m)
    if bevel:
        mod = ob.modifiers.new("edge", "BEVEL")
        mod.width = bevel
        mod.segments = 4
        mod.harden_normals = True
        ob.modifiers.new("normal", "WEIGHTED_NORMAL")
    return ob


def box(pos, dim, m, bev=0.05, angle=0):
    b.ops.mesh.primitive_cube_add(size=1, location=pos)
    o = b.context.object
    o.dimensions = dim
    b.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.rotation_euler.z = rad(angle)
    return finish(o, m, bev)


def take(img, uv=None):
    t = node("TexImage")
    t.image = b.data.images[img] if isinstance(img, str) else img
    if uv is not None:
        link(uv, t.inputs["Vector"])
    return t.outputs[0]


def vec(op, x, y):
    n = node("VectorMath")
    n.operation = op
    link(x, n.inputs[0])
    link(y, n.inputs["Scale" if op == "SCALE" else 1])
    return n.outputs[0]


def add(x, y):
    return ar("ADD", x, y)


def mul(x, y):
    return ar("MULTIPLY", x, y)


def noise3(pos, scale, detail=4, r=0.63):
    return node("TexNoise", Vector=pos, Scale=scale, Detail=detail, Roughness=r).outputs[0]


def access(m):
    global B, nt
    nt = m.node_tree
    B = nt.nodes.get("Principled BSDF")


def gray(x):
    return node("RGBToBW", Color=x).outputs[0]


def offset(texco):
    v = node("ObjectInfo").outputs["Random"]
    return vec(
        "ADD", texco, node("CombineXYZ", X=mul(v, 9.3), Y=mul(v, 3.8), Z=mul(v, 2.1)).outputs[0]
    )


def stock(name, turned):
    m = mat(name, (0.58, 0.32, 0.151), 0.52)
    pos = node("TexCoord").outputs["Object"]
    x, y, z = node("SeparateXYZ", Vector=pos).outputs
    v = node("ObjectInfo").outputs["Random"]
    # Turned cap: growth rings sweep the crown, fibres run the length of the plug.
    if turned:
        ring = ar("SQRT", add(mul(add(x, 5.3), add(x, 5.3)), mul(y, y)))
        u = mul(add(z, mul(y, 0.61)), 0.177)
        t = mul(add(add(ring, mul(z, 0.09)), mul(noise(2.4), 0.117)), 0.235)
    else:
        u = mul(add(x, mul(y, 0.54)), 0.084)
        t = mul(add(add(z, mul(y, 0.085)), add(mul(x, 0.042), mul(x, mul(x, 0.003)))), 0.167)
    shift = mul(noise3(offset(pos), 0.45, 4), 0.095)
    uv = node("CombineXYZ", X=add(u, mul(v, 1.3)), Y=add(add(t, mul(v, 1.76)), shift)).outputs[0]
    col = take("oak.webp", uv)
    grain = gray(col)
    fibre = gray(take("oak.webp", vec("SCALE", uv, 3.4)))
    pits = ar("LESS_THAN", fibre, 0.202)
    tint = mix(add(0.34, mul(v, 0.616)), (0.57, 0.351, 0.245, 1), (0.89, 0.668, 0.476, 1))
    alb = mix(0.72, col, tint, "MULTIPLY")
    alb = mix(0.139, alb, (0.84, 0.681, 0.605, 1), "SCREEN")
    alb = mix(mul(0.4, pits), alb, (0.064, 0.026, 0.008, 1))
    coeff = add(0.66, mul(1.09, ar("SUBTRACT", grain, 0.295)))
    alb = mix(0.81, alb, node("CombineXYZ", X=coeff, Y=coeff, Z=coeff).outputs[0], "MULTIPLY")
    link(alb, B.inputs[0])
    link(add(0.34, mul(fibre, 0.56)), B.inputs["Roughness"])
    bump(
        pits,
        0.28,
        0.009,
        bump(fibre, 0.44, 0.017, bump(grain, 0.48, 0.024, bump(noise(33), 0.38, 0.014))),
    )
    B.inputs["Specular IOR Level"].default_value = 0.31
    return m


wood = stock("Base · madera al hilo", False)
cap = stock("Tapón torneado", True)


# Keep the original label artwork. Route the warm foil ink into a separate finish.
def stockpaper(m):
    original = next(
        n.image for n in m.node_tree.nodes if n.type == "TEX_IMAGE" and n.image.name.startswith("t")
    )
    m = mat("Impresión · " + original.name, (0.65, 0.53, 0.42), 0.72)
    ink = take(original)
    _r, g, bl = node("SeparateXYZ", Vector=ink).outputs
    metal = ar("GREATER_THAN", ar("SUBTRACT", g, bl), 0.19)
    uv = node("TexCoord").outputs["UV"]
    fibre = take("paper.webp", vec("SCALE", uv, 1.52))
    grain = gray(fibre)
    pores = noise(64, 3)
    speck = mul(ar("LESS_THAN", grain, 0.187), 0.25)
    graincolor = mix(0.31, (0.88, 0.737, 0.618, 1), fibre, "MULTIPLY")
    body = mix(0.81, ink, graincolor, "MULTIPLY")
    body = mix(speck, body, (0.08, 0.044, 0.035, 1))
    bronze = mix(pores, (0.145, 0.044, 0.014, 1), (0.595, 0.198, 0.064, 1))
    color = mix(metal, body, bronze)
    link(color, B.inputs[0])
    link(mul(0.807, metal), B.inputs["Metallic"])
    link(ar("SUBTRACT", add(0.6, mul(grain, 0.28)), mul(metal, 0.34)), B.inputs["Roughness"])
    bump(pores, 0.36, 0.009, bump(grain, 0.32, 0.009, bump(metal, 0.38, 0.008)))
    return m


# One boundary at the liquid. The wet face has the optical ratio of glass to mezcal.
def glasscoat(wet):
    m = mat(
        "Vidrio · mojado" if wet else "Vidrio · aire",
        (0.955, 0.988, 0.976) if wet else (0.804, 0.936, 0.859),
        0.01,
        0,
        1,
        1.512 / (1.36 if wet else 1),
    )
    pos = offset(node("TexCoord").outputs["Object"])
    swirl = noise3(vec("MULTIPLY", pos, (1.25, 1.0, 0.62)), 1.71, 4, 0.5)
    small = noise3(pos, 11, 3, 0.6)
    rough = add(0.006, mul(0.028, small))
    link(rough, B.inputs["Roughness"])
    bump(small, 0.23, 0.004, bump(swirl, 0.34, 0.041 if wet else 0.020))
    return m


dry = glasscoat(False)
wet = glasscoat(True)
spirit = mat("Menisco · mezcal", (0.998, 0.999, 0.999), 0.012, 0, 1, 1.36)
bump(noise(2.1), 0.115, 0.008)
pit = mat("Semillas de aire", (0.99, 0.998, 0.995), 0.035, 0, 1, 1 / 1.512)


# Perturb the two walls independently, keeping the foot and the lip seated.
def bend(co, phase, internal):
    x, y, z = co
    weight = min(1.0, max(0.0, (z - 2.62) / 0.54), max(0.0, (17.2 - z) / 1.6))
    shoulder = max(0, 1 - abs(z - 14.47) / 1.96)
    t = math.atan2(x * 0.5, -y)
    pos = Vector((x + phase * 9, y + phase * 6, z + phase * 4))
    radial = (
        0.034 * ns(pos * 0.76) + 0.011 * ns(pos * 2.35) + 0.021 * sin(4 * t + phase + z * 0.424)
    )
    if internal:
        radial += 0.056 * ns(pos * 1.6) + 0.072 * ns(pos * 0.39)
    radial += shoulder * (0.021 * sin(5 * t + z * 1.9 + phase) + 0.023 * ns(pos * 0.81))
    return Vector(
        (
            x + weight * radial * sin(t),
            y - weight * radial * cos(t),
            z + weight * shoulder * 0.086 * ns(pos * 0.64),
        )
    )


def glasswork(o, sp, phase, fill):
    o.data = o.data.copy()
    me = o.data
    me.materials[0] = dry
    me.materials.append(wet)
    for vert in me.vertices:
        inside = vert.index >= 46 * 192
        if inside and abs(vert.co.z - 14.8) < 0.004:
            vert.co.z += fill
        vert.co = bend(vert.co, phase, inside)
    # Station 51 is the inner wall at the liquid's lip.
    for f in me.polygons:
        if min(f.vertices) // 192 >= 51:
            f.material_index = 1
    height = 14.77 + fill
    vs = []
    fs = []
    N = 192
    for j, (scale, dz) in enumerate(
        [
            (1.028, 0.051),
            (1.004, 0.052),
            (0.987, 0.026),
            (0.94, -0.022),
            (0.88, -0.03),
            (0.67, -0.032),
            (0.35, -0.032),
            (0.001, -0.032),
        ]
    ):
        for i in range(N):
            t = 2 * pi * i / N
            r = 1 + rand(-0.001, 0.001)
            x, y = (
                sin(t) * (4.04 - fill * 2.6) * scale * r,
                -cos(t) * (2.082 - fill * 0.85) * scale * r,
            )
            vs.append((x, y, height + dz))
            if j:
                k = (j - 1) * N + i
                l = (j - 1) * N + (i + 1) % N
                fs.append((k, l, l + N, k + N))
    sheet = obj("Nivel · " + str(phase), vs, fs, spirit)
    sheet.parent = o.parent
    b.data.objects.remove(sp, do_unlink=True)
    sub = sheet.modifiers.new("Capilaridad", "SUBSURF")
    sub.render_levels = 1
    # The small seeds are in the glass wall and have no common distribution between bottles.
    for q in range(19):
        a0 = rand(-1.32, 1.25)
        zz = rand(3.43, 12.96)
        radius = rand(0.009, 0.034) * (1.55 if q == 1 else 1)
        b.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=radius)
        seed = b.context.object
        seed.name = "Burbuja"
        seed.parent = o.parent
        seed.location = (6.18 * sin(a0), -3.016 * cos(a0), zz)
        seed.scale.z = rand(0.9, 1.85)
        seed.data.materials.append(pit)
        for face in seed.data.polygons:
            face.use_smooth = True


def soften(o):
    o.data = o.data.copy()
    me = o.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=0.0003)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    bm.free()
    o.data.materials[0] = wood
    bev = o.modifiers.new("Lijado", "BEVEL")
    bev.width = 0.105
    bev.segments = 4
    bev.limit_method = "ANGLE"
    bev.angle_limit = 0.49
    bev.use_clamp_overlap = False
    bev.harden_normals = True
    o.modifiers.new("Fibra", "WEIGHTED_NORMAL")


# The two packed scenes use the same local component names under each root:
# 0 foot, 1 glass, 2 label, 3 turned wood, 4 carved crown, 5 seal, Mezcal liquid.
roots = [o for o in S.objects if o.type == "EMPTY"]
for i, root in enumerate(roots):
    parts = {o.name.split(".")[0]: o for o in root.children}
    if stage:
        angle = [-32, -23, -36][i]
    else:
        angle = [-26, -19, -22, -24, -27, -25, -31][i]
    root.rotation_euler.z = rad(angle)
    phase = rand(0, 5)
    soften(parts["0"])
    for idx in ("3", "4"):
        o = parts[idx]
        if i == 0:
            o.data.materials[0] = cap
        o.rotation_euler.z = rad(2.4 * sin(phase))
    o = parts["2"]
    o.data = o.data.copy()
    o.data.materials[0] = stockpaper(o.active_material)
    for vert in o.data.vertices:
        vert.co = bend(vert.co, phase, False)
        vert.co.x *= 1.006
        vert.co.y *= 1.012
        vert.co.z += 0.012 * sin(0.63 * vert.co.x + phase) + 0.017 * math.sin(phase)
    o = parts["5"]
    o.rotation_euler.z = rad(rand(-3.2, 3.2))
    glasswork(parts["1"], parts["Mezcal"], phase, rand(-0.058, 0.061))
# The disc has a hand-burnished leaf surface with faint overlapping seams.
if stage:
    foil = b.data.materials["Pan de oro"]
    access(foil)
    disc = next(o for o in S.objects if o.active_material == foil)
    disc.location.z = 10.72
    local = node("TexCoord").outputs["Object"]
    ripple = node("TexNoise", Vector=local, Scale=1.47, Detail=5, Roughness=0.7).outputs[1]
    uv = vec("ADD", local, vec("SCALE", ripple, 0.068))
    paper = tex(str(A / "imprenta/oro.webp"), vec("SCALE", uv, 0.069))
    x, y, z = node("SeparateXYZ", Vector=uv).outputs
    joint = ar("MINIMUM", ar("FRACT", mul(x, 0.135)), ar("FRACT", mul(y, 0.132)))
    overlap = ar("LESS_THAN", joint, 0.012)
    crumple = noise(2.42, 5)
    tone = mix(0.55, (0.89, 0.5, 0.078, 1), paper, "MULTIPLY")
    link(mix(mul(0.057, overlap), tone, (0.368, 0.184, 0.023, 1)), B.inputs[0])
    link(add(0.082, add(mul(crumple, 0.283), mul(0.036, overlap))), B.inputs["Roughness"])
    N = B.inputs["Normal"].links[0].from_socket
    bump(gray(paper), 0.32, 0.049, bump(crumple, 0.5, 0.057, N))
    # Break the precisely machined edge of the disc.
    for v in disc.data.vertices:
        p0 = v.co
        p0.x += 0.056 * ns(p0 * 0.82)
        p0.y += 0.057 * ns(p0 * 2.7)
    wall = b.data.materials["Grana · pared"]
    access(wall)
    whole = node("NewGeometry").outputs["Position"]
    old = B.inputs[0].links[0].from_socket
    tonality = noise3(whole, 0.11, 7)
    link(
        mix(
            mul(tonality, 1.34),
            mix(0.31, old, (0.019, 0.003, 0.001, 1)),
            mix(0.19, old, (0.42, 0.062, 0.015, 1)),
        ),
        B.inputs[0],
    )


# Soft negative fill and lit surfaces in the studio are reflected in the glass.
def reflector(loc, size, color, power, angle=0):
    m = mat("Reflector", color, 0.84)
    B.inputs["Emission Color"].default_value = (*color, 1)
    B.inputs["Emission Strength"].default_value = power
    o = box(loc, size, m, 0.012, angle)
    o.visible_camera = False
    if power:
        coord = node("TexCoord").outputs["Generated"]
        x, _y, z = node("SeparateXYZ", Vector=coord).outputs
        ramp = ar("MINIMUM", 1, mul(7, ar("MINIMUM", x, ar("SUBTRACT", 1, x))))
        link(mul(power, mul(ramp, add(0.17, mul(z, 1.23)))), B.inputs["Emission Strength"])
    o.visible_shadow = False
    o.visible_diffuse = False
    return o


def light(name, energy, size, height, pos, color):
    o = S.objects[name]
    o.location = pos
    o.data.energy = energy
    o.data.size = size
    o.data.size_y = height
    o.data.color = color
    point(o, (0, 0, 9))


cold = (0.89, 0.954, 1.0)
warm = (1, 0.866, 0.695)
for o in list(S.objects):
    if o.type == "MESH" and o.active_material and o.active_material.name.startswith("Carta"):
        b.data.objects.remove(o, do_unlink=True)
S.world.node_tree.nodes.get("Background").inputs[0].default_value = (0.85, 0.89, 1, 1)
S.world.node_tree.nodes.get("Background").inputs[1].default_value = 0.22
if stage:
    light("Oeste", 3670, 19, 57, (-22, -17, 19), cold)
    light("Este", 1470, 2.1, 28, (23, 0, 20), warm)
    light("papel", 1730, 29, 25, (-10, -36, 25), warm)
    light("reflejo", 5420, 5, 38, (-15, 11, 19), cold)
    light("reflejo2", 970, 6, 19, (22, 9, 24), warm)
    S.objects["Luz de tarde"].data.energy = 7.8
    S.objects["Luz de tarde"].data.angle = rad(10.8)
    S.objects["Luz reflejada"].data.energy = 14100
    reflector((2, -41, 17), (24, 0.11, 49), (0.005, 0.007, 0.008), 0)
    reflector((-24, -26, 14), (17, 0.09, 48), cold, 7.2, -25)
    reflector((-12, -27, 14), (1.2, 0.09, 45), cold, 5.9, -25)
    reflector((23, -24, 14), (2.2, 0.09, 28), warm, 7.5, 30)
else:
    light("Oeste", 8100, 24, 24, (-38, -10, 21), cold)
    light("Este", 3900, 6, 24, (45, 6, 21), warm)
    light("papel", 9800, 38, 33, (-7, -41, 26), warm)
    light("reflejo", 4900, 6, 36, (-45, 16, 17), cold)
    S.objects["Sol"].data.energy = 7.8
    S.objects["Sol"].data.angle = rad(14)
    reflector((4, -58, 17), (40, 0.11, 49), (0.005, 0.007, 0.008), 0)
    reflector((-34, -35, 16), (15, 0.09, 31), cold, 9.3, -25)
    reflector((32, -37, 14), (3, 0.09, 30), warm, 4.5, 26)
# Let a few off-frame blades break up the sunlight falling across the steps.
if stage:
    flag = mat("Sombra", (0.04, 0.023, 0.02))
    for side in (-1, 1):
        for j, (tilt, length, width) in enumerate(
            [(-0.04, 31, 2.1), (0.29, 26, 2.9), (0.51, 31, 1.8), (0.74, 27, 2.4), (1.18, 26, 3.3)]
        ):
            pts = []
            for n in range(25):
                t = n / 24
                x = side * (43 + 3 * side - length * t * sin(tilt) - 3 * t * t)
                y = -6 + j * 0.4
                z = 10 + length * t * cos(tilt) - t * t * 3
                r = width * (1 - t * t) * (0.69 + t * 0.66)
                pts.extend([(x - r, y, z), (x + r, y, z)])
            objct = obj("Bandera", pts, [(k, k + 1, k + 3, k + 2) for k in range(0, 48, 2)], flag)
            objct.visible_camera = objct.visible_glossy = objct.visible_transmission = False


# Soft transmission card behind the last row: it never replaces the neighbours.
def silk():
    m = mat("Seda de luz", (0.9, 0.91, 0.98))
    p = node("NewGeometry").outputs["Position"]
    x, _y, z = node("SeparateXYZ", Vector=p).outputs
    f = add(mul(z, 0.033), mul(noise3(p, 0.103, 3), 0.64))
    fold = mul(add(1.0, ar("SINE", add(mul(x, 0.32), mul(z, 0.058)))), 0.5)
    c = mix(fold, (0.63, 0.65, 0.68, 1), (0.99, 0.961, 0.886, 1))
    # The edge of the flag breaks up through the thicker glass.
    fringe = add(mul(x, 0.794), add(mul(z, 0.006), mul(noise3(p, 0.184, 3), 0.67)))
    band = ar("SINE", fringe)
    bright = ar("MINIMUM", 1, ar("MAXIMUM", 0.177, add(0.44, mul(band, 1.41))))
    if stage:
        ripple = add(0.79, mul(0.36, ar("SINE", add(mul(x, 2.4), mul(z, 0.18)))))
        bright = mul(bright, ripple)
    diffuse = node(
        "Emission",
        Color=c,
        Strength=mul(bright, add(0.16, mul(mul(f, f), 3.85 if stage else 1.56))),
    )
    g = node("MixShader")
    link(0.492 if stage else 0.155, g.inputs[0])
    link(node("BsdfTransparent").outputs[0], g.inputs[1])
    link(diffuse.outputs[0], g.inputs[2])
    link(g.outputs[0], nt.nodes.get("Material Output").inputs["Surface"])
    Y = 16 if stage else 31
    panel = obj(
        "Difusor", [(-70, Y, -12), (70, Y, -12), (70, Y, 33), (-70, Y, 33)], [(0, 1, 2, 3)], m
    )
    panel.visible_camera = panel.visible_shadow = panel.visible_diffuse = panel.visible_glossy = (
        False
    )
    m.cycles.emission_sampling = "NONE"


silk()

cam = S.camera
if stage:
    cam.location = (0, -94, 20.0)
    point(cam, (0, 0, 11.46))
else:
    cam.location = (0, -140, 19.5)
    point(cam, (0, 0, 9.65))
cam.data.dof.use_dof = True
cam.data.dof.aperture_fstop = 0.032 if stage else 0.068
cam.data.dof.focus_distance = (cam.location - Vector((0, -1.7 if stage else 3.0, 9.35))).length
cam.data.dof.aperture_blades = 9
S.view_settings.exposure = -0.7 if stage else -0.34
# The original sun and softbox keyframes are indexed from 1. Web assets start at 0.
if __name__ == "__main__":
    for k in map(int, os.getenv("SEQ", "1,0,8,2,3,4,5,6,7" if stage else "1").split(",")):
        S.frame_set(k + 1)
        R.filepath = str(out / (tag + str(k) + ".png"))
        b.ops.render.render(write_still=True)
