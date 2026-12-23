---
title: Avon (level design sandbox)
sidebar_position: 4
---

# Avon — the level design sandbox

**Avon** is DyingStar's online level design tool. It is not a separate program: it is a place **in the
game**, a flat block of 5 km × 5 km floating in the void, with a one-metre grid on the ground and normal
gravity. Level designers meet there, **together and live**, to study, test and build levels in whitebox:
volumes, openings, rooms, lights, game objects and decor. Everything is replicated to everyone and
survives server restarts.

## Access

- It runs on the **test server** (Universe Testing) and in local development. Production builds switch it
  off.
- **Anyone can visit.** Building takes the **`leveldesigner`** role (admins can build too), and only
  inside the block. Ask for the role on Discord; once it is given, log out and back in.

## Getting in and out

Press **F5** to go to the sandbox, and **F5** again to go back where you were. **B** opens the map of the
block (layers, colleagues): one click takes you there.

## The tool ("zapette")

Press **2** to take the tool out. Hold **G** for its wheel: function, shape, grid, colour, objects,
library, new layer, map. The colour of its beam tells the function:

![The wheel of the tool open on Shape, around it the functions (place, move, delete, measure, paint, pencil) and the shapes (box, cylinder, ramp, stairs, room, curved wall, curved corridor, opening, round opening); behind it, whitebox volumes, a truck mock-up and the Spawn and Danger markers](./static_files/avon_wheel.jpg)

| Function | Beam | Gesture |
|---|---|---|
| Neutral | white | aim, click to select, click again to edit (position to the centimetre, sizes, rotation…) |
| Place | green | click, stretch the base, click, stretch the height, click |
| Move | blue | click to grab, click to drop |
| Paint | purple | click to paint the current colour |
| Delete | red | click |
| Measure | yellow | two clicks: a ruler everybody sees |
| Pencil | orange | hold the click to draw on a wall or the ground |

Other keys: **Tab** library · **Shift + click** multi-selection · **Ctrl + G** / **Ctrl + Shift + G**
group / ungroup · **J** grid size (1 m down to 1 cm) · **K** rotate · **Del** delete · **Ctrl + Z** undo ·
right click back to neutral · free flight on the `$` key (AZERTY) or `]` (QWERTY). Keys follow their
position on the keyboard and can be changed in *Settings ▸ Controls ▸ Debug ▸ Level design*.

## What you can build

- **Shapes**: box, cylinder, ramp, stairs, opening (cuts through a wall), round opening, and three shapes
  sized before placing: room, curved wall, curved corridor.
- **Objects**: lamp, spot, switch (lamps and switches of the same *circuit* work together), markers (spawn,
  objective, cover, danger, silhouette), gravity zone, ruler.
- **Templates**: door, double door, window, airlock, 2 m and 3 m corridors, room, hangar.
- **Library** (Tab): the game's live objects and inert decor (furniture, buildings, vehicle mock-ups,
  characters for scale). Click one, or drag its thumbnail into the world.
- **Prefabs**: a saved selection, shared by everyone, sorted in folders (*Tab ▸ Préfabriqués*).

## Layers and export

Work is organized in **layers** (*plans*, in the left panel): named, coloured, can be hidden or locked.

![Placing a 2 × 1 × 4 m box on the one-metre grid with the green beam; on the left the panel of layers, each with Visible / Locked, Rename, Delete, Export, Capture, Duplicate and Move here, then the prefabs and the time of day; at the bottom the tool's bar with the current function, shape, grid and layer](./static_files/avon_place_box.jpg)
Each layer can be:

- **exported** to a Godot scene (`.tscn`, in `Documents/DyingStar/level_design/`), to open in the editor;
- **captured** as a top-down PNG, to scale;
- **duplicated** or **moved** where you stand;
- created by **importing** a `.tscn` (an exported layer, or a scene made of `CSGBox3D` / `CSGCylinder3D`).

## Going further

The full reference (in French) is in the game repository,
[`docs/LEVEL_DESIGN.md`](https://github.com/DyingStar-game/DyingStar/blob/develop/docs/LEVEL_DESIGN.md);
the code lives in `scenes/level_design/`.
