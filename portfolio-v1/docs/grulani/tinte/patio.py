"""One fixed camera. One unchanging courtyard. Render from cantera/siete.blend."""

import os
import random
import sys
from math import cos, pi, sin
from math import radians as rad
from pathlib import Path

import bpy as b
from mathutils import Vector
from mathutils.noise import noise as ns

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "oficio"))
import oficio as kit
from oficio import (
    R,
    S,
    access,
    add,
    box,
    bump,
    cam,
    cold,
    gray,
    light,
    link,
    mat,
    mix,
    mul,
    node,
    noise3,
    obj,
    out,
    point,
    reflector,
    tag,
    vec,
    warm,
)

maps = Path(os.environ["MATERIALS"])
mode = os.getenv("MODE", "preview")
R.resolution_x = int(os.getenv("SIZE", "2880"))
R.resolution_y = round(R.resolution_x * 1285 / 2880)
S.cycles.samples = int(os.getenv("SPP", "52"))
S.cycles.adaptive_threshold = 0.009
random.seed(199)
root = S.objects["Empty"]
for ob in list(S.objects):
    if ob == root or ob.parent == root or ob.type in ("LIGHT", "CAMERA"):
        continue
    b.data.objects.remove(ob, do_unlink=True)
root.rotation_euler.z = rad(-31.5)
label = S.objects["2"].active_material
ink = next(
    n for n in label.node_tree.nodes if n.type == "TEX_IMAGE" and n.image.name.startswith("t")
)


def image(name, coord, boxmap=False, data=False):
    t = node("TexImage", Vector=coord)
    t.image = b.data.images.load(str(maps / name), check_existing=True)
    if data:
        t.image.colorspace_settings.name = "Non-Color"
    if boxmap:
        t.projection = "BOX"
        t.projection_blend = 0.28
    return t.outputs[0]


# Low-contrast changes in gloss on the exterior only. Never tint the liquid.
access(kit.dry)
uvw = vec("SCALE", node("TexCoord").outputs["Object"], 0.081)
wear = gray(image("Fingerprints009/Fingerprints009_2K-JPG_Roughness.jpg", uvw, True, True))
rough = kit.B.inputs["Roughness"]
link(add(rough.links[0].from_socket, mul(wear, 0.038)), rough)


def rock(red):
    m = mat("Laja · grana" if red else "Laja · ceniza", (0.23, 0.18, 0.14), 0.88)
    p = kit.offset(node("TexCoord").outputs["Object"])
    big = vec("SCALE", p, 0.042)
    fine = vec("SCALE", p, 0.077)
    slab = image("dark_rock_02_Diffuse.jpg", big, True)
    grain = image("rock_04_Diffuse.jpg", fine, True)
    albedo = mix(0.28, slab, grain)
    # The two scans supply fractures at block scale and a separate mineral grain.
    shift = node("ObjectInfo").outputs["Random"]
    col = (
        mix(shift, (0.409, 0.019, 0.016, 1), (0.925, 0.076, 0.031, 1))
        if red
        else mix(shift, (0.69, 0.756, 0.865, 1), (1, 0.99, 0.96, 1))
    )
    tint = mix(0.93 if red else 0.69, albedo, col, "MULTIPLY")
    link(vec("SCALE", tint, 3.8 if red else 1.24), kit.B.inputs[0])
    link(image("dark_rock_02_Rough.jpg", big, True, True), kit.B.inputs["Roughness"])
    height = gray(image("dark_rock_02_Displacement.jpg", big, True, True))
    micro = gray(image("rock_04_Displacement.jpg", fine, True, True))
    bump(micro, 0.63, 0.159, bump(height, 0.74, 0.46))
    return m


raw = rock(False)
oxide = rock(True)


def stone(loc, dims, m, edge=0.21, rotation=0, seat=False):
    ob = box(loc, dims, m, 0, rotation)
    bevel = ob.modifiers.new("Cantos", "BEVEL")
    bevel.width = edge
    bevel.segments = 3
    grid = ob.modifiers.new("Talla", "SUBSURF")
    grid.subdivision_type = "SIMPLE"
    grid.render_levels = 5 if seat else 4
    for i, (size, strength) in enumerate(((1.48, 0.53), (0.385, 0.197), (0.106, 0.066))):
        cloud = b.data.textures.new("Desgaste", type="CLOUDS")
        cloud.noise_scale = size
        cloud.noise_depth = 2
        cloud.noise_type = "HARD_NOISE"
        mod = ob.modifiers.new("Roca", "DISPLACE")
        mod.texture = cloud
        mod.texture_coords = "GLOBAL"
        mod.strength = strength
        mod.mid_level = 0.355
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


wall = mat("Papel de fibra · teñido con grana", (0.46, 0.018, 0.006), 0.89)
p = node("TexCoord").outputs["Object"]
uv = vec("SCALE", p, 0.021)
cotton = image("Paper002/Paper002_2K-JPG_Color.jpg", uv, True)
pulp = gray(image("Paper002/Paper002_2K-JPG_Displacement.jpg", uv, True, True))
wash = noise3(p, 0.084, 7)
dye = mix(wash, (0.191, 0.0035, 0.001, 1), (0.601, 0.031, 0.004, 1))
t = kit.take("paper.webp", vec("SCALE", p, 0.024))
t.node.projection = "BOX"
link(mix(0.48, mix(0.58, dye, cotton, "MULTIPLY"), t, "MULTIPLY"), kit.B.inputs[0])
bump(pulp, 0.62, 0.086, bump(gray(t), 0.34, 0.116, bump(noise3(p, 1.3, 4), 0.32, 0.08)))
box((0, 21, 5), (225, 3, 121), wall, 0)
box((0, 0, -12.3), (200, 140, 1.6), wall, 0)
# The plinth is one broad cut stone with a broken seam below the wooden stand.
stone((2.3, -1, -3.103), (21, 17, 6.32), raw, 0.235, -14, True)
stone((2.24, -1, -9.56), (21.14, 17, 6.5), raw, 0.32, -13)
rand = random.uniform
for i in range(6):
    x = 3.1 + 3.82 * i
    z = 3.65 + i * 3.79
    for j in range(8 + i * 2):
        stone(
            (x + 1.91, 10.64, z - 0.997 - j * 2.08),
            (3.86 + rand(0, 0.14), 10.3, 2.1),
            oxide,
            0.18,
            rand(-1.3, 1.3),
        )

for i in range(3):
    x = -8 - 4.1 * i
    z = -3.6 - i * 3.27
    for j in range(4):
        stone((x - 4.24 - j * 8.46, 3, z - 1.64), (8.48, 15, 3.35), oxide, 0.215, rand(-0.9, 0.9))
    box((x - 17, 3, (z - 3.28 - 18) / 2), (34, 15, 14.72 + z), oxide, 0.09)

# Foil relief from the brand's actual gold sample. A linked strip only hits the metal.
gold = mat("Pan de oro", (0.96, 0.538, 0.093), 0.31, 1)
p = node("TexCoord").outputs["Object"]
uv = vec("SCALE", p, 0.049)
leaf = kit.tex(str(kit.A / "imprenta/oro.webp"), uv)
crease = noise3(p, 2.63, 6)
link(mix(0.52, (0.975, 0.573, 0.139, 1), leaf, "MULTIPLY"), kit.B.inputs[0])
link(add(0.15, mul(0.293, crease)), kit.B.inputs["Roughness"])
bump(gray(leaf), 0.31, 0.053, bump(crease, 0.38, 0.068))
b.ops.mesh.primitive_cylinder_add(vertices=512, radius=9.55, depth=0.31, location=(0, 15, 12.2))
disc = b.context.object
disc.rotation_euler.x = pi / 2
kit.finish(disc, gold, 0.045)
for v in disc.data.vertices:
    v.co.x += 0.057 * ns(v.co * 1.63)
    v.co.y += 0.071 * ns(v.co * 0.83)
    v.co.z += 0.027 * ns(v.co * 0.442)
soft = b.data.lights.new("Reflejo rasante", "AREA")
soft.shape = "RECTANGLE"
soft.size = 5.8
soft.size_y = 25
soft.energy = 9400
soft.color = (1, 0.904, 0.794)
soft.use_shadow = False
soft.diffuse_factor = 0
shine = b.data.objects.new("Reflejo", soft)
S.collection.objects.link(shine)
receivers = b.data.collections.new("Dorado")
receivers.objects.link(disc)

shine.light_linking.receiver_collection = receivers


def highlight(t):
    shine.location = (-21 + 42 * t, -23, 10 + 4 * t)
    point(shine, (0, 15, 12))


sun = S.objects["Sol"]
sun.data.energy = 6.9
sun.data.angle = rad(12.3)
sun.rotation_euler = Vector((0.77, 1, -1.17)).to_track_quat("-Z", "Y").to_euler()
light("Oeste", 3960, 18, 42, (-21, -18, 18), cold)
light("Este", 960, 2.1, 28, (23, 0, 20), warm)
light("papel", 1570, 24, 16, (-10, -36, 25), warm)
light("reflejo", 3900, 5, 27, (-15, 8, 15), cold)
reflector((2, -41, 17), (24, 0.11, 49), (0.005, 0.007, 0.008), 0)
reflector((-24, -26, 14), (17, 0.09, 48), cold, 7.2, -25)
reflector((-12, -27, 14), (1.2, 0.09, 45), cold, 5.9, -25)
reflector((23, -24, 14), (2.2, 0.09, 28), warm, 7.5, 30)
kit.stage = True
kit.silk()
silk = next(o for o in S.objects if o.name.startswith("Difusor"))
silk.location.y = -5
nt = silk.active_material.node_tree
access(silk.active_material)
next(n for n in nt.nodes if n.type == "MIX_SHADER").inputs[0].default_value = 0.704
shade = next(n for n in nt.nodes if n.type == "EMISSION")
link(mix(0.26, shade.inputs[0].links[0].from_socket, (0.62, 0.832, 1.0, 1)), shade.inputs[0])
link(add(0.238, mul(0.78, shade.inputs[1].links[0].from_socket)), shade.inputs[1])
# Shadows from the off-camera leaves stay locked to the courtyard.
for j in range(8):
    origin = Vector((-65, -1, 22))
    direction = Vector((rand(-9, 27), rand(-5, 9), rand(7, 33)))
    perp = direction.cross(Vector((0.5, 1, 0))).normalized()
    v = []
    f = []
    width = rand(0.86, 1.94)
    for i in range(17):
        t = i / 16
        mid = origin + direction * t + Vector((0, 0, 4.5 * sin(t * pi)))
        dx = perp * width * (0.13 + 0.87 * sin(t * pi)) * (1 - t**3)
        v.extend([mid - dx, mid + dx])
        if i:
            f.append((i * 2 - 2, i * 2 - 1, i * 2 + 1, i * 2))
    plant = obj("Penca", v, f, wall)
    plant.visible_camera = False
cam.location = (0, -96, 19.5)
point(cam, (0, 0, 9.45))
cam.data.lens = 46.5
cam.data.shift_x = -0.210
cam.data.sensor_width = 36
cam.data.dof.focus_distance = 94
cam.data.dof.aperture_fstop = 0.053
S.view_settings.exposure = -0.59


def render(name, crop=None):
    R.use_border = bool(crop)
    R.use_crop_to_border = bool(crop)
    if crop:
        x, y, w, h = crop
        R.border_min_x = (x + 0.1) / 2880
        R.border_max_x = (x + w + 0.1) / 2880
        R.border_min_y = 1 - (y + h - 0.1) / 1285
        R.border_max_y = 1 - (y - 0.1) / 1285
    R.filepath = str(out / (tag + str(name) + ".png"))
    b.ops.render.render(write_still=True)


highlight(0)
if mode == "preview":
    render(0)
    highlight(0.63)
    render(1)


# The moving meniscus and its rim are solved in the same coordinates as the
# glass. Displace the inner contact ring, so it remains the wet/dry boundary.
def liquid():
    surface = next(o for o in root.children if o.name.startswith("Nivel"))
    vessel = S.objects["1"]
    n = 192
    lip = [vessel.data.vertices[51 * n + i].co.copy() for i in range(n)]
    rest = [v.co.copy() for v in surface.data.vertices]
    # First radial and asymmetric modes have zero area integral over the ellipse.
    for frame in [8, 0, 16, 2, 4, 6, 10, 12, 14, 1, 3, 5, 7, 9, 11, 13, 15]:
        amplitude = 0.048 * (frame - 8)
        for i, base in enumerate(lip):
            t = 2 * pi * i / n

            def wave(r, amplitude=amplitude, t=t):
                return amplitude * (0.64 * (2 * r * r - 1) + r * (0.43 * sin(t) - 0.085 * cos(t)))

            dz = wave(1)
            wall = Vector((-2.54 * dz * sin(t), 0.824 * dz * cos(t), dz))
            vessel.data.vertices[51 * n + i].co = base + wall
            for j, r in enumerate([1.028, 1.004, 0.987, 0.94, 0.88, 0.67, 0.35, 0.001]):
                k = j * n + i
                surface.data.vertices[k].co = rest[k] + Vector((wall.x * r, wall.y * r, wave(r)))
        surface.data.update()
        vessel.data.update()
        render("agua" + str(frame), (1852, 345, 384, 164))


if mode == "full":
    # The backdrop and the die-cut on the labelled face have separate specular passes.
    render("patio")
    for j in [0, 1, 3, 4, 5, 6]:
        ink.image = b.data.images["t" + str(j) + ".png"]
        render("t" + str(j), (1780, 470, 536, 508))
    ink.image = b.data.images["t2.png"]
    for pos in range(1, 9):
        highlight(pos / 8)
        render("luz" + str(pos), (1700, 148, 688, 688))
    highlight(0)
    # An extra grazing reflection only in the metal ink, including the cut circles.
    access(label)
    metal = kit.B.inputs["Metallic"].links[0].from_socket
    link(kit.B.inputs[0].links[0].from_socket, kit.B.inputs["Emission Color"])
    local = node("TexCoord").outputs["Object"]
    link(mul(metal, add(0.94, mul(noise3(local, 6, 4), 2.64))), kit.B.inputs["Emission Strength"])
    label.cycles.emission_sampling = "NONE"
    for j in range(7):
        ink.image = b.data.images["t" + str(j) + ".png"]
        render("oro" + str(j), (1936, 484, 364, 454))
if mode == "liquid":
    liquid()

if mode == "matte":
    # Hold out the shoulder, cork, neck seal and all seven interchangeable labels.
    S.view_settings.look = "None"
    S.view_settings.view_transform = "Raw"
    S.view_settings.exposure = 0
    S.cycles.use_denoising = False

    def silhouette(c):
        m = mat("Mate", (0, 0, 0))
        source = node("Emission", Color=(c, c, c, 1), Strength=1)
        link(source.outputs[0], m.node_tree.nodes.get("Material Output").inputs["Surface"])
        return m

    black = silhouette(0)
    white = silhouette(1)
    for o in S.objects:
        if o.type == "MESH":
            for i in range(len(o.data.materials)):
                o.data.materials[i] = white if o == disc else black
    render("mask", (1700, 148, 688, 688))
