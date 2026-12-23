---
title: Snap to surface and planet camera
sidebar_position: 10
---

# Snap to surface and planet camera

DyingStar's planets are full size: a few thousand kilometres of radius, and "down" points to the planet's
centre, not along the scene's Y axis. Godot's own placement and camera tools are made for a flat world, so
the project adds its own. They come with the project (the *Planet Tools* plugin and the `PlanetTerrain`
node): nothing to install.

## Snap to planet surface

In the 3D view's toolbar, **Snap to planet surface** (shortcut **Ctrl + Shift + G**) moves the selected
objects onto the terrain, straight below them along the planet's "down".

- It needs no collision and works anywhere on the planet, unlike Godot's *Snap Object to Floor*.
- It is one action: **Ctrl + Z** puts everything back.
- By default it also turns the objects so that their +Y follows the ground's slope. Untick
  `editor_snap_align_to_normal` on the `PlanetTerrain` node to keep their rotation.
- `editor_snap_height_offset` (metres) raises or lowers the result, for a model whose origin is not at
  its base.

The scene must contain a `PlanetTerrain`; the tool says so when it does not, or when nothing is selected.
For a building, also put a [terrain pad](/docs/planetTech/terrain_pads/) under it, so the ground is level
wherever the building ends up.

## Moving the camera on a planet

- **Fly in planet frame** (3D view toolbar, shown when the scene has a planet): flying keeps the local
  "up" up and follows the curvature; a middle-click drag strafes along the ground. It moves the planet
  under the camera rather than the camera, and nothing of it is saved in the scene.
- **Inspector of the `PlanetTerrain` node**, section *Editor navigation*:
  - **Go to lon/lat**: puts the view 200 m above a longitude / latitude (in degrees), upright.
  - **Go to coordinates**: the same from planet-local X / Y / Z.
  - **Tune camera to planet scale**: sets the editor camera's speed and its near / far planes for the
    planet's size (done automatically on load while `editor_auto_tune_camera` is on). Without it, Godot's
    default far plane of 4 km clips the whole surface.
- [Nova](/docs/tools/nova/) adds its own flight and walk modes, and a game view to judge the result in the
  game's light.
