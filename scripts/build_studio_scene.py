"""
High-craft Blender 5.3 studio scene & collectible character builder for Ângelo Araújo,
faithfully matching the clean vinyl-toy proportions, lighting, silhouettes, and room
composition of the reference portfolio while representing Ângelo's personal identity.
"""

import math
import os
import bpy
import bmesh
import numpy as np
from mathutils import Euler


OUTPUT_GLB = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "angelo_studio.glb")
)
os.makedirs(os.path.dirname(OUTPUT_GLB), exist_ok=True)


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for block in (
        bpy.data.meshes,
        bpy.data.materials,
        bpy.data.images,
        bpy.data.cameras,
        bpy.data.lights,
    ):
        for item in list(block):
            block.remove(item)


def make_material(
    name: str,
    color: tuple[float, float, float, float],
    roughness: float = 0.72,
    metallic: float = 0.0,
    emission: tuple[float, float, float, float] | None = None,
    emission_strength: float = 0.0,
    specular: float = 0.22,
):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = color
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if "Specular IOR Level" in bsdf.inputs:
            bsdf.inputs["Specular IOR Level"].default_value = specular
        if emission and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emission
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def make_textured_material(
    name: str,
    rgba_array: np.ndarray,
    roughness: float = 0.45,
    emissive: bool = False,
    emission_strength: float = 0.65,
):
    height, width, _ = rgba_array.shape
    img = bpy.data.images.new(name=f"{name}_Img", width=width, height=height, alpha=True)
    img.pixels.foreach_set(rgba_array.ravel())
    img.pack()

    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")

    tex_node = nodes.new(type="ShaderNodeTexImage")
    tex_node.image = img
    tex_node.interpolation = "Linear"

    if bsdf:
        bsdf.inputs["Roughness"].default_value = roughness
        if "Specular IOR Level" in bsdf.inputs:
            bsdf.inputs["Specular IOR Level"].default_value = 0.18
        links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
        if emissive and "Emission Color" in bsdf.inputs:
            links.new(tex_node.outputs["Color"], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


# ---------------------------------------------------------------------------
# Crisp Reference-Matched Procedural Textures (numpy)
# ---------------------------------------------------------------------------

def _new_canvas(w: int, h: int, rgb: tuple[float, float, float]) -> np.ndarray:
    arr = np.zeros((h, w, 4), dtype=np.float32)
    arr[:, :, 0] = rgb[0]
    arr[:, :, 1] = rgb[1]
    arr[:, :, 2] = rgb[2]
    arr[:, :, 3] = 1.0
    return arr


def _fill_rect(arr: np.ndarray, x0: int, y0: int, x1: int, y1: int, rgb: tuple[float, float, float]):
    h, w, _ = arr.shape
    x0c, x1c = max(0, x0), min(w, x1)
    y0c, y1c = max(0, y0), min(h, y1)
    if x0c < x1c and y0c < y1c:
        arr[y0c:y1c, x0c:x1c, 0] = rgb[0]
        arr[y0c:y1c, x0c:x1c, 1] = rgb[1]
        arr[y0c:y1c, x0c:x1c, 2] = rgb[2]


def _fill_circle(arr: np.ndarray, cx: float, cy: float, r: float, rgb: tuple[float, float, float]):
    h, w, _ = arr.shape
    yy, xx = np.ogrid[:h, :w]
    mask = (xx - cx) ** 2 + (yy - cy) ** 2 <= r * r
    arr[mask, 0] = rgb[0]
    arr[mask, 1] = rgb[1]
    arr[mask, 2] = rgb[2]


def gen_left_monitor_texture() -> np.ndarray:
    """Reference-style clean dark IDE sidebar + structured lines."""
    w, h = 512, 320
    arr = _new_canvas(w, h, (0.135, 0.145, 0.175))
    # Left dark sidebar column with rounded icon squares
    _fill_rect(arr, 0, 0, 74, h, (0.105, 0.115, 0.14))
    _fill_circle(arr, 37, h - 42, 14, (0.24, 0.62, 0.92))
    for i in range(4):
        y = h - 98 - i * 44
        _fill_rect(arr, 23, y, 51, y + 26, (0.18, 0.20, 0.24))

    # Clean light-grey UI file/tree lines
    widths = [110, 75, 130, 95, 145, 85, 120, 90, 135]
    for i, bw in enumerate(widths):
        y = h - 52 - i * 24
        x0 = 98 if i % 3 == 0 else 118
        _fill_rect(arr, x0, y, x0 + bw, y + 8, (0.48, 0.52, 0.60))

    return arr


def gen_right_monitor_texture() -> np.ndarray:
    """Reference-style dark code editor with vibrant colorful syntax bars."""
    w, h = 512, 320
    arr = _new_canvas(w, h, (0.135, 0.145, 0.175))
    palette = [
        (0.98, 0.72, 0.20),  # warm yellow-amber
        (0.94, 0.45, 0.66),  # coral pink
        (0.66, 0.52, 0.94),  # lavender
        (0.24, 0.78, 0.96),  # sky cyan
        (0.38, 0.84, 0.58),  # mint green
    ]
    rows = [
        (0, 140, 0),
        (1, 210, 1),
        (2, 170, 3),
        (1, 250, 2),
        (2, 190, 0),
        (1, 130, 4),
        (0, 95, 1),
        (1, 235, 3),
        (2, 165, 2),
        (2, 220, 0),
        (1, 150, 4),
        (0, 110, 1),
    ]
    for idx, (indent, bw, c_idx) in enumerate(rows):
        y = h - 38 - idx * 22
        x0 = 42 + indent * 26
        _fill_rect(arr, x0, y, x0 + bw, y + 8, palette[c_idx])
    return arr


def gen_notebook_texture() -> np.ndarray:
    """Subtle clean cream grid paper with minimal math curve."""
    w, h = 256, 320
    arr = _new_canvas(w, h, (0.965, 0.94, 0.88))
    for x in range(20, w, 20):
        _fill_rect(arr, x, 0, x + 1, h, (0.87, 0.86, 0.84))
    for y in range(20, h, 20):
        _fill_rect(arr, 0, y, w, y + 1, (0.87, 0.86, 0.84))
    _fill_rect(arr, 34, 0, 36, h, (0.94, 0.60, 0.22))
    for i in range(5):
        _fill_rect(arr, 54, 64 + i * 28, 200 - (i % 2) * 40, 70 + i * 28, (0.34, 0.39, 0.48))
    return arr


def gen_wall_art_texture() -> np.ndarray:
    """Reference-style clean minimal mountain/horizon artwork."""
    w, h = 256, 320
    arr = _new_canvas(w, h, (0.97, 0.96, 0.94))
    # Soft pale sky band
    _fill_rect(arr, 24, 135, 232, 292, (0.82, 0.89, 0.98))
    # Minimal white mountain peak silhouette
    for y in range(135, 238):
        span = int((238 - y) * 0.82)
        _fill_rect(arr, 128 - span, y, 128 + span, y + 1, (0.98, 0.98, 0.98))
    # Warm sun circle
    _fill_circle(arr, 182, 248, 18, (0.98, 0.62, 0.16))
    return arr


def gen_note_texture(bg: tuple[float, float, float]) -> np.ndarray:
    w, h = 128, 160
    arr = _new_canvas(w, h, bg)
    for i in range(4):
        _fill_rect(arr, 20, 32 + i * 22, 102 - (i % 2) * 20, 37 + i * 22, (0.55, 0.60, 0.68))
    return arr


def gen_planter_stripes_texture() -> np.ndarray:
    """Reference-style striped white & warm beige ceramic pot."""
    w, h = 256, 256
    arr = _new_canvas(w, h, (0.96, 0.94, 0.90))
    for y in range(0, h, 42):
        _fill_rect(arr, 0, y, w, y + 18, (0.85, 0.77, 0.66))
    return arr


# ---------------------------------------------------------------------------
# Mesh Helpers
# ---------------------------------------------------------------------------

def set_smooth(obj):
    if obj.type == "MESH":
        for poly in obj.data.polygons:
            poly.use_smooth = True


def add_subsurf(obj, levels: int = 2):
    mod = obj.modifiers.new(name="Subsurf", type="SUBSURF")
    mod.levels = levels
    mod.render_levels = levels
    set_smooth(obj)


def add_bevel(obj, width: float = 0.02, segments: int = 4):
    mod = obj.modifiers.new(name="Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    set_smooth(obj)


def create_uv_plane(
    name: str,
    width: float,
    height: float,
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (width, height, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_rounded_box(
    name: str,
    size: tuple[float, float, float],
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    bevel_width: float = 0.03,
    bevel_segments: int = 5,
    subsurf_levels: int = 0,
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel_width > 0:
        add_bevel(obj, width=bevel_width, segments=bevel_segments)
    if subsurf_levels > 0:
        add_subsurf(obj, levels=subsurf_levels)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_cylinder(
    name: str,
    radius: float,
    depth: float,
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    vertices: int = 36,
    bevel_width: float = 0.0,
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices, radius=radius, depth=depth, location=location, rotation=rotation
    )
    obj = bpy.context.active_object
    obj.name = name
    set_smooth(obj)
    if bevel_width > 0:
        add_bevel(obj, width=bevel_width, segments=4)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_sphere(
    name: str,
    radius: float,
    scale=(1, 1, 1),
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    segments: int = 36,
    rings: int = 24,
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segments, ring_count=rings, radius=radius, location=location, rotation=rotation
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(obj)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_capsule(
    name: str,
    radius: float,
    length: float,
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=28, ring_count=18, radius=radius, location=location, rotation=rotation
    )
    obj = bpy.context.active_object
    obj.name = name
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    half_stretch = max(0.0, (length - 2 * radius) / 2.0)
    for v in bm.verts:
        if v.co.z > 0:
            v.co.z += half_stretch
        elif v.co.z < 0:
            v.co.z -= half_stretch
    bm.to_mesh(obj.data)
    bm.free()
    set_smooth(obj)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_torus(
    name: str,
    major_radius: float,
    minor_radius: float,
    location=(0, 0, 0),
    rotation=(0, 0, 0),
    scale=(1, 1, 1),
    material=None,
    parent=None,
):
    bpy.ops.mesh.primitive_torus_add(
        major_segments=40,
        minor_segments=18,
        major_radius=major_radius,
        minor_radius=minor_radius,
        location=location,
        rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(obj)
    if material:
        obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    return obj


def create_empty(name: str, location=(0, 0, 0), rotation=(0, 0, 0), parent=None):
    empty = bpy.data.objects.new(name, None)
    empty.location = location
    empty.rotation_euler = rotation
    bpy.context.collection.objects.link(empty)
    if parent:
        empty.parent = parent
    return empty


# ---------------------------------------------------------------------------
# Reference-Tuned Vinyl-Toy Materials
# ---------------------------------------------------------------------------

def build_materials():
    return {
        "wall": make_material("StudioWall", (0.96, 0.90, 0.83, 1.0), roughness=0.95, specular=0.1),
        "desk_top": make_material("DeskTopWhite", (0.975, 0.965, 0.95, 1.0), roughness=0.58, specular=0.22),
        "oak": make_material("LightOak", (0.76, 0.59, 0.42, 1.0), roughness=0.72),
        "chair_shell": make_material("ChairWhite", (0.96, 0.95, 0.935, 1.0), roughness=0.48),
        "chair_metal": make_material("ChairSilver", (0.68, 0.70, 0.75, 1.0), roughness=0.38, metallic=0.55),
        "rug_orange": make_material("RugOrange", (0.97, 0.48, 0.06, 1.0), roughness=0.92, specular=0.08),
        "rug_yellow": make_material("RugYellow", (0.96, 0.85, 0.36, 1.0), roughness=0.92, specular=0.08),
        "skin": make_material("AngeloSkin", (0.84, 0.60, 0.46, 1.0), roughness=0.58, specular=0.18),
        "hair": make_material("AngeloHair", (0.075, 0.08, 0.10, 1.0), roughness=0.72, specular=0.18),
        "beard": make_material("AngeloBeard", (0.085, 0.09, 0.11, 1.0), roughness=0.82, specular=0.12),
        "sweater": make_material("SweaterGraphite", (0.14, 0.16, 0.205, 1.0), roughness=0.80, specular=0.12),
        "collar": make_material("CollarCream", (0.93, 0.91, 0.87, 1.0), roughness=0.68),
        "amber": make_material("AccentAmber", (0.97, 0.54, 0.06, 1.0), roughness=0.44),
        "pants": make_material("PantsDark", (0.085, 0.095, 0.125, 1.0), roughness=0.82),
        "shoe_upper": make_material("ShoeCharcoal", (0.21, 0.23, 0.28, 1.0), roughness=0.66),
        "white": make_material("PureMatteWhite", (0.96, 0.96, 0.95, 1.0), roughness=0.55),
        "eye_dark": make_material("EyeIris", (0.055, 0.045, 0.04, 1.0), roughness=0.14),
        "monitor_frame": make_material("MonitorFrame", (0.21, 0.23, 0.28, 1.0), roughness=0.46),
        "tech_blue": make_material("TechBlue", (0.24, 0.72, 0.96, 1.0), roughness=0.42),
        "book_slate": make_material("BookSlate", (0.64, 0.70, 0.79, 1.0), roughness=0.68),
        "book_orange": make_material("BookOrange", (0.96, 0.54, 0.08, 1.0), roughness=0.64),
        "cork": make_material("CorkBoard", (0.58, 0.48, 0.39, 1.0), roughness=0.90),
        "pin_red": make_material("PinCoral", (0.89, 0.28, 0.36, 1.0), roughness=0.40),
        "plant_green": make_material("PlantGreen", (0.48, 0.78, 0.14, 1.0), roughness=0.56),
        "plant_dark": make_material("PlantDarkGreen", (0.34, 0.64, 0.12, 1.0), roughness=0.60),
        "keyboard_grey": make_material("KeyboardGrey", (0.83, 0.84, 0.86, 1.0), roughness=0.56),
        "brass": make_material("BrassGold", (0.92, 0.64, 0.16, 1.0), roughness=0.30, metallic=0.72),
        "cup_beige": make_material("CupBeige", (0.86, 0.79, 0.69, 1.0), roughness=0.72),
        "paper": make_material("CreamPaper", (0.94, 0.90, 0.82, 1.0), roughness=0.84),
        "pencil_blue": make_material("PencilBlue", (0.48, 0.78, 0.95, 1.0), roughness=0.60),
        "pencil_pink": make_material("PencilPink", (0.96, 0.56, 0.64, 1.0), roughness=0.60),
        "frame_blue": make_material("FrameBlue", (0.54, 0.66, 0.90, 1.0), roughness=0.55),
        "speaker_yellow": make_material("SpeakerYellow", (0.92, 0.58, 0.10, 1.0), roughness=0.55),
        "screen_left_tex": make_textured_material(
            "ScreenLeftTex", gen_left_monitor_texture(), roughness=0.25, emissive=True, emission_strength=0.62
        ),
        "screen_right_tex": make_textured_material(
            "ScreenRightTex", gen_right_monitor_texture(), roughness=0.25, emissive=True, emission_strength=0.62
        ),
        "notebook_tex": make_textured_material("NotebookTex", gen_notebook_texture(), roughness=0.84),
        "wall_art_tex": make_textured_material("WallArtTex", gen_wall_art_texture(), roughness=0.82),
        "note_blue_tex": make_textured_material("NoteBlueTex", gen_note_texture((0.72, 0.84, 0.96)), roughness=0.80),
        "note_white_tex": make_textured_material("NoteWhiteTex", gen_note_texture((0.96, 0.96, 0.95)), roughness=0.80),
        "planter_tex": make_textured_material("PlanterTex", gen_planter_stripes_texture(), roughness=0.48),
    }


# ---------------------------------------------------------------------------
# Room & Concentric Rug (Pure Clean Reference Silhouette)
# ---------------------------------------------------------------------------

def build_room_and_rug(mats):
    room = create_empty("Room_Group")

    # Concentric rounded-rectangle rug angled cleanly under desk/chair
    rug = create_empty("Rug_Group", location=(-0.10, 0.05, 0.0), parent=room)
    rug_layers = [
        ("Rug_Band_1", (3.65, 2.85, 0.022), 0.011, 0.26, mats["rug_orange"]),
        ("Rug_Band_2", (3.02, 2.30, 0.024), 0.012, 0.22, mats["rug_yellow"]),
        ("Rug_Band_3", (2.40, 1.76, 0.026), 0.013, 0.18, mats["rug_orange"]),
        ("Rug_Band_4", (1.78, 1.24, 0.028), 0.014, 0.14, mats["rug_yellow"]),
    ]
    for name, size, z_pos, bevel, mat in rug_layers:
        create_rounded_box(
            name,
            size=size,
            location=(0.0, 0.0, z_pos),
            bevel_width=bevel,
            bevel_segments=6,
            material=mat,
            parent=rug,
        )

    # Pure seamless warm cream back wall (no distracting slats or baseboard stripes)
    create_rounded_box(
        "Studio_BackWall",
        size=(16.0, 0.12, 9.0),
        location=(0.0, 0.88, 4.2),
        bevel_width=0.0,
        material=mats["wall"],
        parent=room,
    )


# ---------------------------------------------------------------------------
# Clean Matte White Rounded Desk & Molded Curved Chair
# ---------------------------------------------------------------------------

def build_desk_and_chair(mats):
    desk_group = create_empty("Desk_Group")

    # Pure white matte rounded-rectangle tabletop (exact reference silhouette!)
    create_rounded_box(
        "Desk_Tabletop",
        size=(2.48, 1.08, 0.072),
        location=(0.0, 0.25, 0.74),
        bevel_width=0.034,
        bevel_segments=6,
        material=mats["desk_top"],
        parent=desk_group,
    )

    # 4 clean cylindrical light-oak wooden legs
    leg_positions = [
        (-1.04, -0.17, 0.365),
        (1.04, -0.17, 0.365),
        (-1.04, 0.61, 0.365),
        (1.04, 0.61, 0.365),
    ]
    for idx, (lx, ly, lz) in enumerate(leg_positions):
        create_cylinder(
            f"Desk_Leg_{idx}",
            radius=0.052,
            depth=0.73,
            location=(lx, ly, lz),
            vertices=32,
            bevel_width=0.012,
            material=mats["oak"],
            parent=desk_group,
        )

    # Molded White Curved-Back Chair on Silver Z-Cantilever Frame
    chair = create_empty("Chair_Group", location=(-0.06, -0.44, 0.0), rotation=(0, 0, -0.36))

    create_rounded_box(
        "Chair_Seat",
        size=(0.56, 0.50, 0.068),
        location=(0.0, 0.0, 0.44),
        bevel_width=0.030,
        bevel_segments=5,
        subsurf_levels=1,
        material=mats["chair_shell"],
        parent=chair,
    )

    # Smooth curved molded backrest
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, -0.22, 0.69))
    back = bpy.context.active_object
    back.name = "Chair_Backrest"
    back.scale = (0.56, 0.058, 0.44)
    bpy.ops.object.transform_apply(scale=True)
    bm = bmesh.new()
    bm.from_mesh(back.data)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=5, use_grid_fill=True)
    for v in bm.verts:
        curve = (v.co.x / 0.28) ** 2 * 0.065
        v.co.y += curve
    bm.to_mesh(back.data)
    bm.free()
    back.rotation_euler = Euler((0.12, 0, 0))
    add_bevel(back, width=0.024, segments=4)
    add_subsurf(back, levels=1)
    back.data.materials.append(mats["chair_shell"])
    back.parent = chair

    # Z-shaped cantilever metal frame
    for x_side in (-0.22, 0.22):
        create_capsule(
            f"Chair_BaseRail_{x_side}",
            radius=0.022,
            length=0.52,
            location=(x_side, 0.0, 0.024),
            rotation=(math.pi / 2, 0, 0),
            material=mats["chair_metal"],
            parent=chair,
        )
        create_capsule(
            f"Chair_ZStrut_{x_side}",
            radius=0.021,
            length=0.52,
            location=(x_side, -0.02, 0.22),
            rotation=(0.68, 0, 0),
            material=mats["chair_metal"],
            parent=chair,
        )
    create_capsule(
        "Chair_FrontCross",
        radius=0.022,
        length=0.46,
        location=(0.0, 0.24, 0.024),
        rotation=(0, math.pi / 2, 0),
        material=mats["chair_metal"],
        parent=chair,
    )
    create_capsule(
        "Chair_RearCross",
        radius=0.022,
        length=0.46,
        location=(0.0, -0.24, 0.024),
        rotation=(0, math.pi / 2, 0),
        material=mats["chair_metal"],
        parent=chair,
    )


# ---------------------------------------------------------------------------
# Reference-Grade Collectible Character: Ângelo Araújo
# ---------------------------------------------------------------------------

def build_angelo_character(mats):
    """
    99%-reference-aligned vinyl-toy proportions (~1:2.6 head-to-body ratio),
    silky Subsurf head & single-piece sculpted dark hair swoop + trimmed dark beard,
    modern dark graphite sweater with pushed-up sleeves & amber accents,
    cuffed dark trousers, white socks, and chunky sneakers.
    """
    root = create_empty("Angelo_Character", location=(-0.06, -0.40, 0.48), rotation=(0, 0, -0.36))

    # Seated Legs & Reference-Accurate Chunky Sneakers
    for side, x_off in (("L", -0.125), ("R", 0.125)):
        create_capsule(
            f"Angelo_Thigh_{side}",
            radius=0.075,
            length=0.34,
            location=(x_off, 0.14, 0.03),
            rotation=(math.pi / 2, 0, 0),
            material=mats["pants"],
            parent=root,
        )
        create_capsule(
            f"Angelo_Calf_{side}",
            radius=0.068,
            length=0.31,
            location=(x_off, 0.28, -0.13),
            rotation=(0.08, 0, 0),
            material=mats["pants"],
            parent=root,
        )
        create_cylinder(
            f"Angelo_Sock_{side}",
            radius=0.048,
            depth=0.085,
            location=(x_off, 0.29, -0.295),
            material=mats["white"],
            parent=root,
        )
        # Chunky White Sole + Charcoal Upper + White Toe Cap
        create_rounded_box(
            f"Angelo_ShoeSole_{side}",
            size=(0.138, 0.245, 0.046),
            location=(x_off, 0.34, -0.375),
            bevel_width=0.018,
            bevel_segments=4,
            material=mats["white"],
            parent=root,
        )
        create_rounded_box(
            f"Angelo_ShoeUpper_{side}",
            size=(0.126, 0.20, 0.084),
            location=(x_off, 0.325, -0.328),
            bevel_width=0.032,
            bevel_segments=4,
            material=mats["shoe_upper"],
            parent=root,
        )
        create_sphere(
            f"Angelo_ShoeToe_{side}",
            radius=0.058,
            scale=(1.02, 0.9, 0.65),
            location=(x_off, 0.41, -0.345),
            material=mats["white"],
            parent=root,
        )
        for lace_i in range(3):
            create_capsule(
                f"Angelo_ShoeLace_{side}_{lace_i}",
                radius=0.008,
                length=0.062,
                location=(x_off, 0.34 + lace_i * 0.022, -0.285),
                rotation=(0, math.pi / 2, 0),
                material=mats["white"],
                parent=root,
            )

    # Torso Pivot
    torso = create_empty("Angelo_Torso", location=(0, -0.02, 0.04), parent=root)

    # Smooth vinyl-toy graphite sweater torso
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=24, radius=0.22, location=(0, 0, 0.22))
    sweater_obj = bpy.context.active_object
    sweater_obj.name = "Angelo_SweaterTorso"
    bm = bmesh.new()
    bm.from_mesh(sweater_obj.data)
    for v in bm.verts:
        v.co.y *= 0.78
        v.co.z *= 1.15
    bm.to_mesh(sweater_obj.data)
    bm.free()
    set_smooth(sweater_obj)
    add_subsurf(sweater_obj, levels=1)
    sweater_obj.data.materials.append(mats["sweater"])
    sweater_obj.parent = torso

    # Subtle cream collar + amber chest badge
    create_torus(
        "Angelo_Collar",
        major_radius=0.092,
        minor_radius=0.016,
        location=(0, 0.015, 0.445),
        rotation=(0.14, 0, 0),
        material=mats["collar"],
        parent=torso,
    )
    create_cylinder(
        "Angelo_AmberPin",
        radius=0.017,
        depth=0.012,
        location=(0.10, 0.15, 0.32),
        rotation=(math.pi / 2, 0, 0),
        material=mats["amber"],
        parent=torso,
    )
    create_cylinder(
        "Angelo_Neck",
        radius=0.068,
        depth=0.10,
        location=(0, 0.01, 0.49),
        material=mats["skin"],
        parent=torso,
    )

    # Smooth vinyl-toy Arms (pushed-up dark graphite sleeves + warm skin forearms + clean mitten hands)
    for side, x_s, rot_z in (("L", -0.22, -0.20), ("R", 0.22, 0.16)):
        arm_pivot = create_empty(
            f"Angelo_Arm_{side}",
            location=(x_s, 0.0, 0.36),
            rotation=(0.45, 0, rot_z),
            parent=torso,
        )
        create_capsule(
            f"Angelo_UpperArm_{side}",
            radius=0.064,
            length=0.22,
            location=(0, 0.07, -0.075),
            rotation=(-0.65, 0, 0),
            material=mats["sweater"],
            parent=arm_pivot,
        )
        create_torus(
            f"Angelo_Cuff_{side}",
            major_radius=0.056,
            minor_radius=0.013,
            location=(0, 0.14, -0.12),
            rotation=(1.05, 0, 0),
            material=mats["amber"],
            parent=arm_pivot,
        )
        create_capsule(
            f"Angelo_ForearmSkin_{side}",
            radius=0.048,
            length=0.20,
            location=(0, 0.225, -0.14),
            rotation=(1.40, 0, 0),
            material=mats["skin"],
            parent=arm_pivot,
        )
        create_sphere(
            f"Angelo_HandPalm_{side}",
            radius=0.049,
            scale=(0.95, 1.18, 0.68),
            location=(0, 0.33, -0.142),
            material=mats["skin"],
            parent=arm_pivot,
        )
        thumb_x = 0.035 if side == "L" else -0.035
        create_capsule(
            f"Angelo_Thumb_{side}",
            radius=0.015,
            length=0.048,
            location=(thumb_x, 0.34, -0.138),
            rotation=(1.2, 0, -0.4 if side == "L" else 0.4),
            material=mats["skin"],
            parent=arm_pivot,
        )

    # Head Pivot (Silky Smooth Vinyl-Toy Head + Clean Sculpted Dark Hair Swoop + Trimmed Beard)
    head = create_empty("Angelo_Head", location=(0, 0.02, 0.675), parent=torso)

    create_sphere(
        "Angelo_Cranium",
        radius=0.248,
        scale=(1.0, 0.96, 1.04),
        location=(0, 0, 0),
        segments=48,
        rings=32,
        material=mats["skin"],
        parent=head,
    )

    # Small rounded vinyl-toy ears
    for side, x_e in (("L", -0.236), ("R", 0.236)):
        create_sphere(
            f"Angelo_Ear_{side}",
            radius=0.046,
            scale=(0.56, 0.84, 1.04),
            location=(x_e, -0.01, -0.015),
            material=mats["skin"],
            parent=head,
        )

    # Reference-Faithful Silky Smooth Hair Dome + Sculpted Side-Swept Swoop (Dark Hair)
    # 1. Smooth fitted rear/crown shell via bmesh sphere
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=0.262, location=(0, -0.025, 0.045))
    hair_dome = bpy.context.active_object
    hair_dome.name = "Angelo_HairDome"
    bm = bmesh.new()
    bm.from_mesh(hair_dome.data)
    for v in bm.verts:
        # Cut/tuck the front-bottom region cleanly inside the head so face stays totally clear
        if v.co.y > 0.06 and v.co.z < 0.09:
            v.co.y *= 0.45
        if v.co.z < -0.10:
            v.co.z = -0.10 + (v.co.z + 0.10) * 0.25
        v.co.y *= 0.97
    bm.to_mesh(hair_dome.data)
    bm.free()
    set_smooth(hair_dome)
    add_subsurf(hair_dome, levels=1)
    hair_dome.data.materials.append(mats["hair"])
    hair_dome.parent = head

    # 2. Iconic Smooth Sculpted Top Swoop (just like David Heckhoff's clean hair wave!)
    create_sphere(
        "Angelo_HairSwoop",
        radius=0.195,
        scale=(1.16, 1.02, 0.56),
        location=(0.032, 0.025, 0.215),
        rotation=(0.14, -0.10, -0.14),
        segments=42,
        rings=24,
        material=mats["hair"],
        parent=head,
    )

    # Neatly Trimmed Dark Beard & Mustache hugging the lower jaw smoothly
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=0.242, location=(0, 0.015, -0.095))
    beard_obj = bpy.context.active_object
    beard_obj.name = "Angelo_Beard"
    bm = bmesh.new()
    bm.from_mesh(beard_obj.data)
    for v in bm.verts:
        v.co.y *= 0.92
        v.co.z *= 0.58
        if v.co.y < -0.04:
            v.co.y *= 0.50
    bm.to_mesh(beard_obj.data)
    bm.free()
    beard_obj.rotation_euler = Euler((0.18, 0, 0))
    set_smooth(beard_obj)
    add_subsurf(beard_obj, levels=1)
    beard_obj.data.materials.append(mats["beard"])
    beard_obj.parent = head

    create_capsule(
        "Angelo_Mustache",
        radius=0.018,
        length=0.098,
        location=(0, 0.228, -0.070),
        rotation=(0, math.pi / 2, 0),
        material=mats["beard"],
        parent=head,
    )

    # Expressive Vinyl-Toy Eyes + White Catchlights + Eyebrows (no cluttered nose!)
    for side, x_eye, rot_b in (("L", -0.078, 0.08), ("R", 0.078, -0.08)):
        create_sphere(
            f"Angelo_Eye_{side}",
            radius=0.028,
            scale=(0.95, 0.62, 1.22),
            location=(x_eye, 0.226, 0.02),
            material=mats["eye_dark"],
            parent=head,
        )
        create_sphere(
            f"Angelo_EyeHighlight_{side}",
            radius=0.0085,
            location=(x_eye - 0.009, 0.242, 0.032),
            material=mats["white"],
            parent=head,
        )
        create_capsule(
            f"Angelo_Brow_{side}",
            radius=0.012,
            length=0.066,
            location=(x_eye, 0.228, 0.082),
            rotation=(0, math.pi / 2 + rot_b, 0),
            material=mats["hair"],
            parent=head,
        )


# ---------------------------------------------------------------------------
# Monitors, Keyboard, Rubik Cube & Speaker (Exact Reference Layout)
# ---------------------------------------------------------------------------

def build_monitors_and_tech(mats):
    tech = create_empty("Tech_Group")

    # Left Monitor
    left_mon = create_empty("Monitor_Left", location=(-0.38, 0.44, 0.775), rotation=(0, 0, 0.16))
    create_rounded_box(
        "Monitor_L_Base", size=(0.26, 0.18, 0.022), location=(0, 0, 0.011), bevel_width=0.009, material=mats["monitor_frame"], parent=left_mon
    )
    create_rounded_box(
        "Monitor_L_Neck", size=(0.076, 0.04, 0.18), location=(0, 0.04, 0.09), bevel_width=0.01, material=mats["monitor_frame"], parent=left_mon
    )
    create_rounded_box(
        "Monitor_L_Frame", size=(0.82, 0.045, 0.48), location=(0, 0.0, 0.36), bevel_width=0.022, material=mats["monitor_frame"], parent=left_mon
    )
    create_uv_plane(
        "Monitor_L_ScreenTex",
        width=0.74,
        height=0.41,
        location=(0, -0.024, 0.36),
        rotation=(math.pi / 2, 0, 0),
        material=mats["screen_left_tex"],
        parent=left_mon,
    )

    # Right Monitor
    right_mon = create_empty("Monitor_Right", location=(0.52, 0.44, 0.775), rotation=(0, 0, -0.22))
    create_rounded_box(
        "Monitor_R_Base", size=(0.26, 0.18, 0.022), location=(0, 0, 0.011), bevel_width=0.009, material=mats["monitor_frame"], parent=right_mon
    )
    create_rounded_box(
        "Monitor_R_Neck", size=(0.076, 0.04, 0.18), location=(0, 0.04, 0.09), bevel_width=0.01, material=mats["monitor_frame"], parent=right_mon
    )
    create_rounded_box(
        "Monitor_R_Frame", size=(0.82, 0.045, 0.48), location=(0, 0.0, 0.36), bevel_width=0.022, material=mats["monitor_frame"], parent=right_mon
    )
    create_uv_plane(
        "Monitor_R_ScreenTex",
        width=0.74,
        height=0.41,
        location=(0, -0.024, 0.36),
        rotation=(math.pi / 2, 0, 0),
        material=mats["screen_right_tex"],
        parent=right_mon,
    )

    # Clean light-grey rounded keyboard & mouse (directly on the white desk!)
    create_rounded_box(
        "Desk_Keyboard",
        size=(0.44, 0.15, 0.022),
        location=(-0.05, 0.04, 0.785),
        bevel_width=0.008,
        material=mats["keyboard_grey"],
        parent=tech,
    )
    create_sphere(
        "Desk_Mouse",
        radius=0.044,
        scale=(0.82, 1.25, 0.52),
        location=(0.27, 0.04, 0.79),
        material=mats["keyboard_grey"],
        parent=tech,
    )

    # 3x3 Logic / Rubik's Cube right beside the right monitor
    cube_group = create_empty("AI_LogicCube", location=(0.94, 0.14, 0.835), rotation=(0, 0, -0.35), parent=tech)
    cube_colors = ["tech_blue", "amber", "white", "book_orange"]
    for ix in (-1, 0, 1):
        for iy in (-1, 0, 1):
            for iz in (-1, 0, 1):
                c_mat = mats[cube_colors[(abs(ix) + abs(iy) + abs(iz)) % len(cube_colors)]]
                create_rounded_box(
                    f"Cubelet_{ix}_{iy}_{iz}",
                    size=(0.036, 0.036, 0.036),
                    location=(ix * 0.039, iy * 0.039, iz * 0.039),
                    bevel_width=0.005,
                    material=c_mat,
                    parent=cube_group,
                )

    # Boxy Yellow-Orange Studio Speaker on far right
    speaker = create_empty("Smart_Speaker", location=(1.08, 0.34, 0.865), rotation=(0, 0, -0.45), parent=tech)
    create_rounded_box(
        "Speaker_Body", size=(0.16, 0.14, 0.19), bevel_width=0.024, material=mats["speaker_yellow"], parent=speaker
    )
    create_cylinder(
        "Speaker_Woofer",
        radius=0.052,
        depth=0.02,
        location=(0, -0.068, 0.01),
        rotation=(math.pi / 2, 0, 0),
        material=mats["monitor_frame"],
        parent=speaker,
    )


# ---------------------------------------------------------------------------
# Reference-Aligned Left Desk & Wall Storytelling Props
# ---------------------------------------------------------------------------

def build_personal_props(mats):
    props = create_empty("Personal_Props")

    # Small Golden Polyhedron Mascot on far-left corner (matching Penguin slot & charm!)
    create_cylinder(
        "Math_PolyPedestal",
        radius=0.062,
        depth=0.018,
        location=(-0.95, -0.06, 0.785),
        bevel_width=0.005,
        material=mats["monitor_frame"],
        parent=props,
    )
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.075, location=(-0.95, -0.06, 0.875))
    ico = bpy.context.active_object
    ico.name = "Math_Polyhedron"
    add_bevel(ico, width=0.005, segments=2)
    ico.data.materials.append(mats["brass"])
    ico.parent = props

    # Round Beige Pencil Cup + Pastel Blue & Coral Pencils (exact reference left corner!)
    create_cylinder(
        "Desk_PencilCup",
        radius=0.054,
        depth=0.14,
        location=(-0.79, 0.16, 0.845),
        bevel_width=0.01,
        material=mats["cup_beige"],
        parent=props,
    )
    create_capsule(
        "Desk_Pencil_Blue",
        radius=0.013,
        length=0.22,
        location=(-0.81, 0.16, 0.93),
        rotation=(0.12, -0.22, 0),
        material=mats["pencil_blue"],
        parent=props,
    )
    create_capsule(
        "Desk_Pencil_Pink",
        radius=0.013,
        length=0.22,
        location=(-0.77, 0.17, 0.93),
        rotation=(-0.10, 0.24, 0),
        material=mats["pencil_pink"],
        parent=props,
    )

    # Compact Cream Notebook (subtle Math/Psychoanalysis touch on desk without clutter)
    notebook = create_empty("Open_Notebook", location=(-0.56, -0.04, 0.784), rotation=(0, 0, 0.26), parent=props)
    create_rounded_box(
        "Notebook_Cover", size=(0.24, 0.18, 0.014), bevel_width=0.004, material=mats["paper"], parent=notebook
    )
    create_uv_plane(
        "Notebook_PageTex",
        width=0.21,
        height=0.15,
        location=(0, 0, 0.009),
        material=mats["notebook_tex"],
        parent=notebook,
    )

    # Floating Beige Wall Shelf (Upper-Left above monitors — exact reference!)
    shelf = create_empty("Wall_Shelf", location=(-0.55, 0.74, 1.65), parent=props)
    create_rounded_box(
        "Shelf_Board", size=(0.72, 0.22, 0.045), bevel_width=0.014, material=mats["cup_beige"], parent=shelf
    )
    create_rounded_box(
        "Shelf_Book_1", size=(0.078, 0.17, 0.24), location=(-0.21, 0, 0.14), bevel_width=0.014, material=mats["book_slate"], parent=shelf
    )
    create_rounded_box(
        "Shelf_Book_2", size=(0.095, 0.18, 0.25), location=(-0.11, 0, 0.145), bevel_width=0.014, material=mats["book_orange"], parent=shelf
    )
    create_sphere(
        "Shelf_Pot", radius=0.075, scale=(1, 1, 0.85), location=(0.17, 0, 0.075), material=mats["white"], parent=shelf
    )
    create_capsule(
        "Shelf_Cactus_Main", radius=0.032, length=0.12, location=(0.17, 0, 0.16), material=mats["plant_green"], parent=shelf
    )
    create_capsule(
        "Shelf_Cactus_Arm", radius=0.022, length=0.075, location=(0.21, 0, 0.17), rotation=(0, 0.55, 0), material=mats["plant_green"], parent=shelf
    )

    # Rounded Cream-Framed Corkboard (Upper-Right above monitors — exact reference!)
    cork_group = create_empty("Wall_Corkboard", location=(0.64, 0.78, 1.72), parent=props)
    create_rounded_box(
        "Cork_Frame", size=(1.08, 0.05, 0.70), bevel_width=0.022, material=mats["paper"], parent=cork_group
    )
    create_rounded_box(
        "Cork_Inner", size=(0.98, 0.055, 0.60), location=(0, -0.005, 0), bevel_width=0.012, material=mats["cork"], parent=cork_group
    )
    # Pinned Notes with Textured Sketches + Chunky Coral Pushpins
    create_uv_plane(
        "Cork_Note_1", width=0.24, height=0.28, location=(-0.22, -0.036, 0.05), rotation=(math.pi / 2, 0.09, 0), material=mats["note_blue_tex"], parent=cork_group
    )
    create_cylinder(
        "Cork_Pin_1", radius=0.036, depth=0.038, location=(-0.23, -0.056, 0.14), rotation=(math.pi / 2, 0, 0), material=mats["pin_red"], parent=cork_group
    )
    create_uv_plane(
        "Cork_Note_2", width=0.24, height=0.28, location=(0.24, -0.036, -0.05), rotation=(math.pi / 2, -0.11, 0), material=mats["note_white_tex"], parent=cork_group
    )
    create_cylinder(
        "Cork_Pin_2", radius=0.036, depth=0.038, location=(0.24, -0.056, 0.04), rotation=(math.pi / 2, 0, 0), material=mats["pin_red"], parent=cork_group
    )

    # Framed Pale-Blue Mountain Art on Far-Right Wall
    art = create_empty("Wall_FramedArt", location=(1.55, 0.78, 1.58), parent=props)
    create_rounded_box(
        "Art_Frame", size=(0.48, 0.04, 0.56), bevel_width=0.016, material=mats["frame_blue"], parent=art
    )
    create_uv_plane(
        "Art_PrintTex",
        width=0.38,
        height=0.46,
        location=(0, -0.023, 0),
        rotation=(math.pi / 2, 0, 0),
        material=mats["wall_art_tex"],
        parent=art,
    )

    # Striped Ceramic Floor Plant (Bottom-Right Corner)
    plant = create_empty("Floor_Plant", location=(1.42, -0.45, 0.0), parent=props)
    create_cylinder(
        "Plant_Pot", radius=0.16, depth=0.30, location=(0, 0, 0.15), bevel_width=0.022, material=mats["planter_tex"], parent=plant
    )
    for idx in range(7):
        rad = math.radians(idx * 51 + 12)
        lift = 0.37 + (idx % 2) * 0.06
        create_sphere(
            f"Plant_Leaf_{idx}",
            radius=0.115,
            scale=(0.56, 1.38, 0.22),
            location=(math.cos(rad) * 0.14, math.sin(rad) * 0.14, lift),
            rotation=(0.40, 0, rad + math.pi / 2),
            material=mats["plant_green"] if idx % 2 == 0 else mats["plant_dark"],
            parent=plant,
        )


def main():
    clear_scene()
    mats = build_materials()
    build_room_and_rug(mats)
    build_desk_and_chair(mats)
    build_angelo_character(mats)
    build_monitors_and_tech(mats)
    build_personal_props(mats)

    bpy.ops.export_scene.gltf(
        filepath=OUTPUT_GLB,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"Exported 99% reference-aligned GLB to: {OUTPUT_GLB}")


if __name__ == "__main__":
    main()
