---
title: Blender add-on and material library
sidebar_position: 8
---

# Blender add-on and material library

The game's repository carries a Blender add-on that puts a **Dying Star** menu in Blender's top bar, after
*Help*. It is the bridge between Blender and the game:

- the **shared material library**: materials such as rusted hull plating, concrete or raw ore are authored
  once, published once and reused by every model, instead of each model shipping its own copy of the
  textures;
- the **export to Godot** with the project's settings, to the right place in the game;
- the **check in the game's light** before a pull request.

![Blender with the DyingStar Visual Settings on: a cube wearing the library material mat_metal_yellow_rusty in the game's light on the left, and on the right the Asset Browser open on the DyingStar Materials library, its categories (composite, concrete, metal, rock...) and its material spheres](./static_files/blender_material_library.jpg)

## The Dying Star menu

![The Dying Star menu open in Blender's top bar](./static_files/blender_dying_star_menu.jpg)

| Item | What it does |
|---|---|
| **Open in the TurnTable** | Exports the model and shows it in the [Asset TurnTable](/docs/tools/asset_turntable/) of the Godot editor, starting Godot if needed |
| **Export for Dying Star (Godot)** | Exports the model with the project's settings to its place in the game |
| **DyingStar Visual Settings** | Blender shows the frame as the game does (colours, exposure, field of view, the TurnTable's sky and sun) |
| **Viewport: EEVEE / Cycles** | The render engine of the viewport while the visual settings are on |
| **Open the Asset Browser** | Shows the material library in an Asset Browser, declaring it in the Preferences first if needed |
| **Detect Maps** | Reads the active material's node tree and fills in what the library needs, such as the tile size |
| **Pack into ORM** | Combines the ambient occlusion, roughness and metallic maps into one ORM texture and rewires the material |
| **Add to / Update in / Up to date in Library** | Publishes the active material to the library: *Add* for a new one, *Update* for a changed one; greyed and *Up to date* when the library already has it as it is |
| **Preview in TurnTable** | Shows the active material in the Godot TurnTable, on the commemorative bust |
| **Library Changes** | The materials of this file changed since the library, to add again or to put back |
| **To Send to Review** | The library materials not shared with the team yet: picking one prepares its pull request (its own branch, sent to GitHub, the page opened in the browser) |
| **Refresh Asset Browser** | Reads the library again in every open Asset Browser |
| **Rebuild Asset Browser Library** | Regenerates the library from every `material.json`, after a pull or a material folder changed by hand |
| **Export Rules (documentation)** | Opens [3D models ▸ Export to Godot](/docs/creativeConcept/3d_models/#export-to-godot) in this Wiki |
| **Export As… (Blender project preset)** | Blender's glTF export dialog with the project's settings, to export elsewhere by hand |
| **Preferences…** | The add-on's preferences, among them the *Repository Root* |

The place of a model in the game follows the place of its `.blend`:
`assets_blender/props/crate/crate.blend` is exported to `assets/props/crate/crate.glb`. The models' `.blend` files
themselves are kept on the team's [Nextcloud](/docs/tools/nextcloud/), not in the repository.

## Setting it up

Clone the game's repository, add its `tools/blender_scripts` folder to Blender's *Script Directories*,
enable the **Dying Star Material Library** add-on and set its *Repository Root* to your clone, then declare
the material library in Blender's *Asset Libraries*. The four steps, with screenshots:
[Materials ▸ Setup](/docs/creativeConcept/materials/#setup).

## Full guides

- [Materials](/docs/creativeConcept/materials/): using and publishing a library material, naming, textures,
  validation, licences.
- [3D models](/docs/creativeConcept/3d_models/): modelling for the game, LODs, textures and the export
  settings one by one.
