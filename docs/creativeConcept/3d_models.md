---
title: 3D models
sidebar_position: 3
---

# 3D models

## Conception in blender

### View statistics (number triangles / objects)

In blender, you can see the number of triangles, click on *viewport overlays*, and click on *statictics*, you can now see the statistics.

![Viewport overlays](./static_files/blender_viewport_overlays.png)

![display statictics](./static_files/blender_display_statistics.png)


### One mesh

Each .blend file must have only 1 mesh, or 1 logical group.

This avoids "who touched what" conflicts in version control.

### LOD (Level Of Detail) management

In the goal to keep performance in the game, we need to have 4 LOD.

One you have created your mesh, rename it with the suffix *_LOD0*.

Duplicate it with *alt + D* or in menu *Object* > *Duplicate Linked* and rename it with suffix *_LOD1*.
Repeat the duplicate for *_LOD2* and *_LOD3_*.

On _LOD1, _LOD2 and _LOD3, add the modifier *Decimate*. Apply the ratio like this table:


| LOD | Decimate Ratio | Triangle target |
|-----|----------------|-----------------|
| LOD0 | 1.0 — no decimate | 100% |
| LOD1 | 0.5 | ~50% |
| LOD2 | 0.15–0.2 | ~15–20% |
| LOD3 | 0.05 | ~5% |


### textures

:::danger
**Never** embed textures inside the .blend, keep them as sidecar files so they can be updated without opening Blender
:::

:::tip
A material reused across several models does not live next to its `.blend` at
all. It is published once into the shared library and assigned by Godot at
import time, which is what stops the same texture from existing in four copies
across the repository. Read [Materials](./materials.md) to find out which of the
two flows your material belongs to. The rest of this section covers
model-specific materials.
:::

This is the procedure to manage textures:

**When adding a texture the first time**, in the Shader Editor, add an *Image Texture* node → click *Open* → navigate to the model's folder under `3D-Assets/` on the Nextcloud and select the `.png` file there. Blender will store a relative path automatically as long as the `.blend` has already been saved once alongside the textures.

**Check a texture is external (not packed)**: look at the Image Texture node header. If you see a small floppy disk icon with a dot on it, the image is packed. If it shows just the filename, it's external.

**To unpack an already-packed texture:**

1. Go to *File* → *External Data* → *Unpack Resources*
2. Choose *"Write files to current directory"* (this places them next to the `.blend`)
3. Then move them to the model's folder under `3D-Assets/` and re-link (see [Files Structure page](../files_structure))

**To re-link a texture after moving it:** In the Image Texture node, click the folder icon next to the image name → navigate to the new path. Or use *File* → *External Data* → *Find Missing Files* to bulk-fix broken paths across all materials at once.

**Make all paths relative** (important for team/version control): go to *File* → *External Data* → *Make All Paths Relative*. This converts all absolute `/home/you/project/...` paths to `//relative/...` paths, so the `.blend` works on any machine as long as the folder structure is preserved.

The simplest rule: **textures live in the same folder as their `.blend`, or in a subfolder of it**. For your structure that means:

- 3D-Assets/_universe/structures/buildings/houses/
  - house_colonial_2f.blend
  - tex_house_colonial_2f_albedo.png
  - tex_house_colonial_2f_normal.png
  - tex_house_colonial_2f_roughness.png


### Where the sources live: the Nextcloud

**No `.blend` is kept in the game's repository.** The Blender sources live on the team's Nextcloud, in the
`3D-Assets/` folder, which mirrors the game's `assets/` folder. The repository keeps only what the game reads:
the exported `.glb` and its credit `.txt`. A pull request that adds a `.blend` fails the *No .blend in the
repository* check. The one exception is the material library,
`assets_blender/_universe/_shared/materials/materials_library.blend` (see [Materials](./materials.md)): the
sources link their materials from it.

#### A model's journey, from draft to game

1. **I work in `3D-Assets/_wip/`.** While the model is not ready, its file stays there. Free names, free
   folders: it is your workshop, nobody picks from it. Use the same sub-folders as `_universe/` without the
   `_universe` part (`_wip/props/containers/`): moving the file to its place later keeps its links.
2. **It is ready: I put it at its place.** Move the file into `3D-Assets/`, at the same place as the model in
   the game (`3D-Assets/_universe/props/containers/`). The file is named like the model: lowercase words and
   numbers joined by underscores, a dot only inside a number, no version suffix.
   ✅ `container_standard_a.blend`, `habitat_12x2.6.blend` ❌ `Container Standard.002.blend`, `crate-v2.blend`
3. **One file = one asset of the game.** Several models worked on together live in a **kit**,
   `something_kit.blend`, which is never exported: each model that goes into the game is saved in a file of
   its own (*File* > *Save As*, then delete the other models from the copy).
4. **The TurnTable sees it by itself.** In the Godot editor, the *TurnTable* tab's **To import (Nextcloud)**
   list shows the ready models not exported yet. It skips `_wip/`, the kits and `_third_party/` (packs kept
   as they came). A file whose name breaks the rule is listed with the reason it cannot be imported. The first
   time the TurnTable opens, it asks where the Nextcloud is on your machine; the ⟳ button beside the search
   reads the folder again.
5. **One click: it is in the game.** Double-click it: Blender exports the `.glb` without a window, with the
   project's settings, at the same place in the game's repository as on the Nextcloud.
6. **No credit, no export.** You are asked who made the model, as a credit line: `Discord - <pseudo> -
   <numeric Discord id>`, or `<Site> - <author> - <URL> - <licence>`. It is written as `<model>.txt` beside
   the `.glb`.
7. **Review.** The model then goes through review in the TurnTable (its post in the Discord forum of asset
   reviews).

From Blender, the **Dying Star** menu exports the open file the same way (below): it refuses a draft, a kit or
a third-party pack, and asks for the credit in *Properties* > *Scene* > *Dying Star Model*.

### Export to Godot

Once finished, export for Godot.

#### In one click: the Dying Star menu

With the [material library add-on](./materials.md#setup) enabled, Blender's top bar has a **Dying Star**
menu, after *Help*:

| Item | What it does |
|---|---|
| **Open in the TurnTable** | Exports the model, then shows it in the *TurnTable* tab of the Godot editor, with the library's materials on it. If Godot is not open on the project, it is started. |
| **Export for Dying Star (Godot)** | Exports the model with the project's settings to its place in the game. |
| **Export As… (Blender project preset)** | Opens Blender's glTF export dialog with the project's settings loaded, to export by hand somewhere else. |
| **DyingStar Visual Settings** | A switch: Blender shows the frame as the game does (AgX, the game's exposure, its vertical field of view) and is lit by the sky and the sun of the TurnTable's *Game* lighting, followed live. A yellow banner at the top of the 3D view says it is on. Switched off, your own settings come back. |
| **Viewport: EEVEE / Cycles** | The engine the 3D view uses while the switch is on: EEVEE (quick, close to what Godot draws) or Cycles (path traced, slower). |
| **Export Rules (documentation)** | Opens this page. |

The place of a model in the game is the place of its `.blend` in the sources:
`3D-Assets/props/crate/crate.blend` is exported to `assets/props/crate/crate.glb`. The add-on's preferences
say where `3D-Assets/` is on your machine (**Model Sources**). For a file that is not saved under it yet, the
menu opens the file browser there: save it where it belongs and the export goes on. A draft, a kit or a
third-party pack is refused.

The export asks who made the model when the game has no credit for it yet (step 6 above).

The settings are those of the project's export preset, a file of the repository
(`tools/blender_scripts/presets/export_scene.gltf/Godot_Export_Dying.py`). The add-on also installs it in
Blender, where the export dialog lists it as **Godot Export Dying** under *Operator Presets*.

When every material of the model comes from the shared library (`mat_…`), the images are left out of the
`.glb`; otherwise they are exported with it, and the menu names the materials that are not from the library.

*Open in the TurnTable* starts Godot from the **Godot Editor** path of the add-on's preferences
(*Dying Star > Preferences…*). Left empty, it uses the `GODOT_BIN` environment variable, else the newest .NET
editor found in a `Godot` folder beside the repository.

#### By hand

**`File > Export > glTF 2.0 (.glb/.gltf)`**

Choose the format **glTF Binary (`.glb`)** (single file, everything packed in. Best for most use cases).

Pick **Godot Export Dying** in *Operator Presets*, at the top of the settings panel, or set them yourself.
This is the recommended Settings Panel:

#### 🔵 Include

| Option | Setting |
|---|---|
| **Limit to** | Selected Objects (if you don't want the whole scene) |
| **Data > Mesh** | ✅ UVs, Normals, Vertex Colors |
| **Data > Armature** | ✅ Export Deformation Bones Only |
| **Data > Skinning** | ✅ Enable |

If your model contains blend shapes (shape keys / morph targets), the **Data > Armature > Export Deformation Bones Only** option must be enabled — exporting non-deforming bones will lead to incorrect shading in Godot.


#### 🟢 Transform

| Option | Setting |
|---|---|
| **+Y Up** | ✅ **Enable this** — Godot uses Y-up, Blender uses Z-up |

You can check **Transform > +Y Up** and other options from the built-in glTF exporter panel.

#### 🟡 Geometry / Mesh

| Option | Setting |
|---|---|
| **Apply Modifiers** | ✅ Enable (bakes modifiers into the mesh) |
| **Normals** | ✅ Enable |
| **UVs** | ✅ Enable |
| **Vertex Colors** | ✅ if used |
| **Compression (Draco)** | ❌ Avoid — Godot doesn't support Draco decompression natively |


#### 🟣 Material

| Option | Setting |
|---|---|
| **Materials** | ✅ Export |
| **Images** | **None**, but only for a model using shared library materials |

A model whose materials come from the shared library exports with **Images:
None**. The `.glb` then carries the material *names* and no pixels at all, and
Godot assigns the real materials at import time. Exporting the images would ship
a second copy of textures that already live in the library, which is exactly what
the library exists to avoid. A model with its own model-specific textures keeps
the default. See [Materials](./materials.md).


#### 🟠 Animation (if exporting animated objects)

| Option | Setting |
|---|---|
| **Animation** | ✅ Enable |
| **Export NLA Strips** | ✅ Enable — this separates animations by name in Godot |
| **Bake Animation** | ✅ Enable if you have complex drivers or constraints |
| **Sampling Rate** | 1 (default is fine) |
| **Optimize Animation** | ✅ Recommended |

When exporting with animations, use **NLA Strips** mode — each strip in the NLA Editor becomes a separately named animation track in Godot, which is what allows the AnimationPlayer to recognize them individually.


#### 🔴 Before Exporting — Critical Checklist

1. **Apply all transforms** (`Ctrl+A > All Transforms`) on both mesh and armature. Incorrect scale or rotation on an armature is the #1 cause of weird deformation issues in-engine.
2. **Check origin points** — objects floating in Godot is often caused by a misplaced origin in Blender.
3. **Materials**: Use **Principled BSDF** nodes. The exporter supports Metal/Rough PBR (core glTF) and Shadeless (KHR_materials_unlit) materials, and constructs a glTF material based on the nodes it recognizes in the Blender material.
4. **Textures** must be in PNG or JPEG format — other formats are auto-converted on export.
5. **One UV map per object.** The export keeps the map flagged **render** — the *camera* icon in
   *Object Data Properties → UV Maps* — which is not necessarily the one you edited. A part separated
   with `P` inherits the body's UV maps, so the duplicate is easy to acquire without noticing. Select
   the extra one and delete it with `–`.
6. **Check face orientation.** *Overlays → Face Orientation*: **blue** = front, **red** = back.

The last two are worth knowing by their symptoms, because neither reads as a UV or a normal problem
when you hit it in Godot:

| What you see in Godot | What it actually is |
|---|---|
| A surface in one **flat colour**, as if the texture never arrived — while Blender shows it correctly | The export used the **other UV map**. In the game file the UVs are collapsed to a point, so the whole surface samples a single pixel of the texture |
| A surface you can **see through**, or that looks "textured from the inside" | Its faces are **inverted**. Godot culls back faces, so you are looking at the inside of the mesh |

❌ Faces pointing away from the viewer show **red**:

![Face Orientation overlay: a face showing red, meaning it is back-facing](./static_files/normalok_pasok.png)

✅ The same faces once fixed show **blue**:

![Face Orientation overlay: the face showing blue, meaning it is front-facing](./static_files/normalok.png)

Fix a red surface in Edit Mode with `Shift+N` (Recalculate Outside); on a thin plate, where "outside"
is ambiguous, use `Alt+N → Flip` instead. Turn the overlay off afterwards — left on, it paints
everything blue and hides your textures.

:::note[Screens are the exception to a global unwrap]
A screen face (dashboard, mirror feed) must fill the `0→1` square exactly: select **that face alone**
and use `U → Reset`, never `Unwrap` or `Cube Projection`. Unwrapping a whole object at once takes the
screens with it and the feed comes out hugely magnified, showing one corner of the image.
See [Vehicle models](./vehicle_models.md) for the full screen recipe.
:::

#### The project's preset

These settings are saved once for everybody as the **Godot Export Dying** preset (see *In one click* above).
To change them, change `tools/blender_scripts/presets/export_scene.gltf/Godot_Export_Dying.py` in a pull
request, without the `op.filepath` line Blender writes in it: that one is the path of your last export.


## Import in Godot

Once 3d model exported, open godot, you will have the file with extension *.glb*.

Open it, and you will have the import window.

On *Scene*, be sure to uncheck *Generate LODs*.

On each MeshInstance3D with the suffix *_LOD0*, *_LOD1*, *_LOD2* and *_LOD3*, set the right fields (*Visibility Range Begin* and *Visibility Range End*):

| Category | Examples | LOD0 | LOD1 | LOD2 | LOD3 |
|----------|----------|------|------|------|------|
| **Tiny** | coins, bolts, leaves | 0–0.5m | 0.5–2m | 2–5m | 5-8m |
| **Small** | cups, rocks, bottles | 0–1m | 1–5m | 5–15m | 15-25m |
| **Medium** | chairs, barrels, crates | 0–5m | 5–20m | 20–50m | 50-80m |
| **Large** | cars, trees, statues | 0–15m | 15–40m | 40–80m | 80-150m |
| **Huge** | buildings, terrain chunks | 0–30m | 30–80m | 80–200m | 200-400m |
| **Massive** | mountains, skybox elements | 0–100m | 100–300m | 300–800m | 800-1500m |

Then click on *Import* or *Reimport* button.


**Practical Tips**

- **Transparent / alpha objects** (leaves, fences) switch to a **flat billboard** at LOD2 or LOD3
