---
title: Nova
sidebar_position: 3
---

# Nova

**Nova** is the name of DyingStar's planet tech as a whole: terrain, biomes, atmosphere, weather. Its parts
are named after it (*Nova-Atmo* for the atmosphere, *Nova-Weather* for the weather…). This page is about the
part you touch first: the **Nova panel of the Godot editor**, which dresses a planet's biomes, the ground
and what stands on it.

## The one rule: QGIS decides *where*, Nova decides *what*

The zones, the relief, the points of interest and the roads are drawn in QGIS and exported with the game
(see [QGIS](/docs/planetTech/qgis/)). Nova reads that export and never changes it. In Nova you decide what a
kind of zone looks like: its ground materials, their tiling, the relief detail, the borders with the
neighbouring zones, and the rocks and plants scattered on it.

Every setting is inherited, field by field: **archetype** (the catalogue, one per `biome_type`) →
**the body's biome** → **variant**. A file only holds the fields it overrides, and the button next to each
setting brings it back to the inherited value.

## Opening it

The **Nova** dock sits on the right of the Godot editor; the plugin is enabled for everyone. Your Godot must
find the **.NET 10 SDK** in the `PATH`, because the game view compiles the C# part of the game.

## The panel

The panel's labels are in French; their meaning is given here.

![The Godot editor with the planet tarsis_3 open: the Nova dock on the right lists the zone types with their colours, then the Planète tab with Vue jeu, the time of day and the globe of the body coloured by zone, yellow dots for the points of interest](./static_files/nova_panel.jpg)

- **Top**: the body and its list of zone types. **Bottom**: *Appliquer à* (apply to) and *Enregistrer* (save).
- **Three tabs** in between:
  - **Planète** (planet): game view, time of day, a globe of the body, weather map, *go to* a zone, a border or a
    point of interest, flight mode.
  - **Sol** (ground): main material, tiling and detail, second and third materials, relief, borders.
  - **Scatter**: one section per layer of rocks or plants.
- **The globe**: drag to turn, wheel to zoom, click to send the camera there. *Zone k/n ▶* and
  *Frontière k/n ▶* (border) jump from one zone, or border, to the next. Yellow dots are the points of interest.

## Seeing the result

- **▶ Vue jeu** (game view) runs the body as the game shows it, without any server: terrain, vegetation, volcanoes,
  roads, sky, dust. Every setting you change applies there at once, without saving. In it: `W A S D`
  (`Z Q S D` on AZERTY), Space and Ctrl to go up and down, wheel for speed, G to land and walk, V for a
  third-person view. The time-of-day slider keeps the light you judge colours in: noon by default, because
  a low sun tints everything.
- **Mode vol** (flight) and **À pied (G)** (on foot) move the editor's own 3D view along the ground. Nothing is saved.

Judge colours in the game view: the editor's 3D view has neither the game's sun nor its atmosphere.

![The game view of Nova in the jungle of Tarsis IV: undergrowth, tall trees and sun rays through the canopy, with the Nova creation tools on the left, the keys on top and the compass at the bottom right](./static_files/nova_game_view_jungle.jpg)

![Three views of canyons cut into the ground: an orange canyon from 190 m above, the same canyon from inside with scree and fallen blocks, and a green one from 190 m above](./static_files/nova_canyons.jpg)

## Going further

The full design notes (in French) are in the game repository,
[`docs/NOVA.md`](https://github.com/DyingStar-game/DyingStar/blob/develop/docs/NOVA.md). The code lives in
`addons/nova/` (the editor panel) and `scenes/planet/nova/` (what the game runs).
