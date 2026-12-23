---
title: Asset TurnTable
sidebar_position: 9
---

# Asset TurnTable

The **TurnTable** is a tab of the Godot editor, added by the DyingStar plugin. It shows a 3D model
**before** it goes into the game:

- from every side, in the game's real lighting (planet, sun height, night) and in studio lightings;
- with what it is made of: geometry, materials, textures, LODs;
- with what the automatic check finds;
- with a decision the whole team can see: validated, to fix or refused, with a comment and a capture.

It never changes the model: everything it shows is applied to a copy.

![The TurnTable tab showing the truck scene in the sky and sun of the planet Tarsis, next to a 1.80 m character for scale: the library on the left, the lighting, view and LOD settings on top, the Geometry tab on the right with counts, size and pivot, and the validation bar at the bottom](./static_files/asset_turntable.jpg)

**Who is it for?** The 3D artist before opening a pull request for a model, and the reviewer of that pull
request. Ten minutes in the TurnTable avoid a model that is fine in Blender but floats, shines, costs too
much or looks flat in the game.

## In short

- **Open a model**: *Open in TurnTable* from the [Asset library](/docs/tools/asset_library/), the
  **TurnTable** tab at the top of the editor, or *Dying Star ▸ Open in the TurnTable* in
  [Blender](/docs/tools/blender_addon/).
- **Look**: left drag to turn, wheel to zoom, **F** to frame, **1 / 3 / 7 / 5** for front / side / top / 3/4.
- **Check**: the *Quality* tab lists the issues, the most serious first; the view modes show faces,
  normals, wireframe, UVs and materials.
- **Decide**: the validation bar at the bottom records a status, a comment and a capture.

## Full guide

The screen area by area, the 10-minute routine, what to check and why, and the automatic check:
[Asset TurnTable](/docs/creativeConcept/asset_turntable/), in the Creative Concept section.
