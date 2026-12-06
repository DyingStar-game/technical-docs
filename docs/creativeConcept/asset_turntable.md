---
title: Asset TurnTable
sidebar_position: 8
---

# Asset TurnTable

The **TurnTable** is a tab of the Godot editor, added by the DyingStar plugin. You use it to check a 3D model
**before** it goes into the game:

- you look at it from every side, in the game's real lighting and in studio lightings;
- you read what it is made of;
- you see what the automatic check finds;
- you record a decision that the whole team can see.

It never changes the model. Everything it shows is applied to a copy loaded for the occasion.

> **Who is it for?** The 3D artist, before opening a pull request for a model, and the reviewer of that pull
> request. Ten minutes in the TurnTable avoid a model that is fine in Blender but floats, shines, costs too much
> or looks flat in the game.

## Opening an asset

- In the **Library** panel at the bottom of the editor, select a model, a 3D scene or a material, then click
  **Open in TurnTable**.
- Or open the **TurnTable** tab at the top of the editor, between *Game* and *Script*, and pick the asset in the
  list on the left.
  - The filter above the list shows models (`.glb`), scenes (`.tscn`), materials, or all of them.
  - Each name keeps its extension, so you can tell `crate.glb` from `crate.tscn`.
- Or from **Blender**: *Dying Star ▸ Open in the TurnTable* exports the model and shows it here, starting Godot
  if it is not open (see [Export to Godot](./3d_models.md#export-to-godot)).

### A material

A material (`.tres`, `.material`) is shown on the **commemorative bust**: rounded forms and sharp edges side by
side, where a material shows how it takes the light on a curve and on an edge. The bust's own file is not
changed, and the *Materials* and *Textures* tabs read the material on show. The *Quality* tab, the credit and the
validation bar stay empty: they judge a model.

The material follows the bust's UVs, not the tile size of the library (`physical_size_m`): judge its look here,
not the scale of its pattern.

:::tip Prefer the .glb
A `.tscn` scene also loads the game scripts it uses, and those scripts are removed from the copy. To judge the
model itself, open its `.glb`. Open the `.tscn` to check what the scene adds: collisions, lights, extra parts.
:::

## The screen

| Area | What it does |
|---|---|
| **Top bar** | Turn on/off and speed (left = other direction), back to 0°, Front / Side / Top / 3/4 views, **Frame**, **Guides**, **view mode**, **backdrop** |
| **Lighting bar** | Lighting mode; in *Game* mode: the planet, the **height** of the sun and its **bearing**, shadows; then the **LOD** picker and the **Decals** switch |
| **Left** | The library's models, with search. Click: show it here; **double click**: open it in the editor; **right click**: copy its name or path, show it in the FileSystem; **Ctrl+C**: copy the name |
| **Centre** | The 3D view |
| **Right** | The **Inspector**: *Geometry*, *Materials*, *Textures*, *Quality* tabs |
| **Bottom** | The **Validation** bar: status, comment, capture, history |

Mouse and keys in the view:

- **left drag**: turn around the asset;
- **right or middle drag**: move;
- **wheel**: zoom;
- **F**: frame the whole asset;
- **1 / 3 / 7 / 5**: front / side / top / 3/4.

## The 10-minute routine

Go through it in this order. Each step catches a family of problems, explained in the next section.

1. **Size and origin.** Turn on *Guides ▸ Dimensions* and *Pivot*.
   - Are the dimensions right, in metres?
   - Does the asset stand **on** the grid, not under it nor above it?
2. **Quality tab.** Read the issues, the most serious first. Fix the documented ones; discuss the provisional
   ones.
3. **Faces** view, then **Normals**. Look for red faces and colour breaks.
4. **Wireframe** view. Is the density even? Any long thin triangles? Any hidden geometry? Then each level in the
   **LOD** picker: none torn, each lighter than the one before.
5. **UV checker** view. Squares the same size everywhere? Not stretched? Nothing reddish (outside 0–1)?
6. **Materials** view. Is each surface using the material you think it uses? How many materials are there?
7. **Game lighting**, turntable on, with the **sun at 35°**, then **5°** (sunset), then **-5°** (night).
   - Is it readable?
   - Not too dark, not burnt?
   - Is the metal metallic?
8. **Grazing** lighting. Is the relief from the normal map visible, and pointing the right way?
9. **Grey card backdrop** and **Neutral studio** lighting. Are the albedo values plausible next to an 18 % grey?
10. **Decision.** Choose a status, write a comment, take a capture, then **Record decision**.

## What to check, and why

### 1. Scale and origin: gameplay and physics

The engine counts **1 unit = 1 metre**. A crate exported in centimetres arrives 100 times too big. A scale left on
a node in Blender changes the collisions and the normals.

- **Dimensions** (*Guides ▸ Dimensions*, *Geometry* tab): width, height and depth in metres. Compare them with the
  real object.
- **A person beside it** (*Guides ▸ Human*): the game's standing man (`man_ddurieux.glb`), brought to **1.80 m**, stands on the floor next
  to the asset. A door, a seat or a building is read against him at a glance. He is not part of the asset (he
  counts in no tab) and stays in a capture when shown: switch him on for a presentation picture.
- **Nodes not at scale 1** (*Geometry* tab): every entry is an *Apply ▸ All Transforms* that was forgotten in
  Blender.
- **Origin** (*Guides ▸ Pivot*; *Geometry ▸ Origin from base centre*):
  - the grid and the floor sit under the asset's base;
  - the axes cross at its origin.

  An object placed in the game is placed **by its origin**. Off the base, it floats or sinks; off centre, it turns
  around an odd point. For a prop, the origin goes at the centre of its base. For a door, a wheel or a hinge, it
  goes where the part turns.

### 2. Geometry: performance and clean shading

- **Triangles** (*Geometry ▸ Counts*). Every triangle costs, for every player who sees the asset. Ask yourself
  whether the detail is visible at the distance the asset is usually seen from. Small relief belongs in the normal
  map, not in the mesh.
- **Levels of detail (LOD).** The art guide asks for **4 levels**, named `_LOD0` to `_LOD3`:

  | Level | Share of LOD0 triangles |
  |---|---|
  | LOD1 | ~50 % |
  | LOD2 | ~15–20 % |
  | LOD3 | ~5 % |

  - The *Geometry* tab lists the named levels and their triangle counts.
  - The **LOD** picker (lighting bar) shows **one level alone**, at any distance: look at each one. A level that
    is torn, holed or has the same count as the next one is a failed reduction. *LOD: as in the game* lets the
    distance pick the level, with the asset's own visibility ranges.
  - A level that keeps almost everything gives nothing back.
  - The *Quality* tab also tells you when **Generate LODs** is ticked in the model's import settings.
- **Faces** view: **blue** = front face, **red** = back face. A red patch seen from outside is a face turned
  inside out: it disappears in the game (back faces are not drawn) and is lit the wrong way.
- **Normals** view: each face is coloured by its direction in the asset's axes:
  - **red** = +X;
  - **green** = up (+Y);
  - **blue** = +Z (front).

  Faces turned towards −X, −Y or −Z are darker. A sudden colour break between two faces that should be smooth
  means broken smoothing or a flipped normal.

  :::note Not Blender's matcap
  Blender's *check normal* matcap colours the normals **relative to the camera**, so the colours change as you
  turn. Here they are **stuck to the model**. The hues differ, but the defects show the same way.
  :::
- **Wireframe** view: look for an even density, few long thin triangles, and no hidden geometry (a whole interior
  nobody will ever see). Only the asset turns to wires; the dimensions are hidden in this view so they do not
  cover the lines (*Guides ▸ Dimensions* brings them back).
- **Decals** switch (lighting bar): hides the logos and markings projected on the asset, to see the surface under
  them.

### 3. UVs: textures that do not stretch

- **UV checker** view. The squares should be **square and the same size** everywhere.
  - Stretched squares: distorted UVs.
  - Squares much smaller on one part: that part wastes texture resolution.
  - Reddish squares: UVs outside 0–1 (fine for a repeating texture, a mistake for an atlas).
- **UV2 checker**: the second UV map, used to bake lighting. It only matters if the asset is meant to be baked.

### 4. Materials: draw calls and consistency

- **Materials** view: one flat colour per material. Check that each surface uses the expected material.
- **Count** (*Materials* tab): each material is at least one **draw call**. Ten materials on a small prop are
  ten draw calls for something that could need one.
- **Shared** or **own** (*Materials* tab): reuse the library's shared materials (`mat_…`, see
  [Materials](./materials.md)) so the game stays consistent and memory is not duplicated.
- **Surface without a material**: Godot draws it plain white.
- **Map switched on with no texture** (shown in red): the feature does nothing but still costs a shader
  variant. Set the texture, or switch the map off.
- **Picking a material** in the *Materials* tab picks it out in the view; the other surfaces are greyed out.

### 5. Textures: memory and download size

- **Size and format** (*Textures* tab; click a texture to see it, with its format and mipmaps).
  - Side lengths must be a **multiple of 4** (GPU compression works on blocks of 4 × 4 pixels).
  - A texture without mipmaps shimmers at a distance.
- **Texel density**. The library's target is **1024 px per metre** (see [Materials](./materials.md)).
  - A 50 cm plate does not need three 4K maps: about 512 to 1024 px is enough.
  - Video memory is spent on every texture, for every player.

### 6. Rendering in the game's light

The *Game* lighting rebuilds the game's daylight: the same sky, the same air for the chosen planet, the same sun
colour, the same tone mapping (AgX).

- **Turn the sun.**
  - **35°**: the reference view.
  - **5°**: the sunset; the light is warm and grazing.
  - **Below 0°**: night; only the sky lights the asset.

  An asset that is only readable at noon will be unreadable half of the time.
- **Albedo too dark or too bright.** A real material is rarely pure black or pure white. Put the **grey card
  (18 %) backdrop** under **Neutral studio** lighting and compare. An albedo much darker than the card reads as a
  black hole in the game; a nearly white one burns under the sun.
- **Metal and roughness.** Use **Material check** lighting (key, fill and rim lights, bright sky):
  - a metal must reflect its surroundings;
  - a rough surface must not shine like plastic.
- **Normal map.** Use **Grazing side light** and turn the asset: the relief must stand out from the surface,
  not dig into it. A relief that looks inverted means the normal map is in DirectX format; the game expects
  OpenGL.
- **Shadows.** Leave them on: they show the contact with the ground, and whether a part floats.

### 7. Credits

A model someone made needs a `.txt` credit file beside it (see [Credits](./credits.md)). The *Quality* tab says so
when it is missing: the credits check would fail on the pull request.

## The automatic check (Quality tab)

Each issue gives:

- its **severity** (error, warning, info);
- what is wrong;
- **why it matters**;
- **how to fix it**;
- **which rule** found it, and where that rule comes from.

There are two kinds of rules:

- **Documented**: written in these guides (LODs, scale, multiple of 4, credits, material on every surface…) or
  plainly broken (a map switched on with no texture). These rules make the verdict.
- **Provisional** (tagged **·P**): no standard is written yet (triangle budget, texture size for the asset's
  size, number of materials, origin position, unusual size). The threshold is a first guess. A provisional rule
  **never** makes an asset fail; it is there to start the discussion.

The team tunes the thresholds **without code** in `asset_reviews/rules.json`:

- for each rule: `enabled`, `severity`, and its own parameters;
- the *Create the rules file* button in the tab writes this file with every default value;
- the file is read again every time an asset is shown.

A provisional rule cannot be raised to *error*.

## Recording a decision (Validation bar)

1. Choose a status:
   - **Pending**;
   - **Validated**;
   - **To fix**;
   - **Refused**.
2. Write a comment. For *To fix*, say **what** to fix; for *Validated* with reservations, say **why** it is
   accepted.
3. **Capture** saves the view as it is, without the guides, in JPEG (1280 px at most). Take one in the game
   lighting, from the 3/4 view.
4. **Record decision**. The record keeps:
   - the status, the date and the author;
   - the issues seen at that moment;
   - a fingerprint of the model file.

**Comment** adds a comment without changing the status. **History** shows the decisions, the comments and the
captures.

Records are kept **in the repository**, at the asset's own path: `asset_reviews/<asset path>.json`, with the
captures in `<name>.shots/`. Godot does not import this folder and builds do not ship it.

- **Commit the record with the model** in the same pull request: the reviewer reads the decision in the diff.
- If the model is re-exported after its decision, the bar shows **Changed since the last decision**: look at it
  again.

## Limits

- The *Game* lighting shows a clear sky: no dust sea, no weather, no moons at night.
- Animations are listed (*Geometry* tab) but not played yet.
- The game's own scripts do not run on the copy: a scene's behaviour (doors, lights switched by script) is not
  shown.
