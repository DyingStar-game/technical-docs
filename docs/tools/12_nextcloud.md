---
title: Nextcloud (Blender sources)
sidebar_position: 12
---

# Nextcloud — the Blender sources

The game's git repository keeps only what the game loads: the exported `.glb` models and their credits.
The **Blender sources** (`.blend`) live on the team's **Nextcloud**, a shared drive at
[cloud.dev.dyingstar-game.space](https://cloud.dev.dyingstar-game.space). The one exception is the shared material library, which stays in
the repository (see [Materials](/docs/creativeConcept/materials/)).

## Access

1. Log in once with the **GitHub** button. Every GitHub account gets **read** access to the library.
2. To **write** (add or update a source), ask for it on Discord. Once you have been added to the
   modelers' group, log out and back in.

Besides the web page, you can sync the library to your computer with the Nextcloud desktop client, or mount
it over WebDAV at `https://cloud.dev.dyingstar-game.space/remote.php/dav/files/<your user>/`.

## How the `3D-Assets` folder is organized

`3D-Assets/` mirrors the game's `assets/` folder: `3D-Assets/x/crate.blend` is the source of
`assets/x/crate.glb`.

- **One model per file**, named like the model: lowercase, underscores, no `.001` suffix.
- `_wip/`: drafts, not in the game yet.
- `*_kit.blend`: several models worked on together.
- `_third_party/`: packs kept as they came.

Nothing in these three is imported into the game. A check of the game repository refuses any `.blend`
outside the material library.

## From Nextcloud to the game

- In **Blender**, the Dying Star add-on exports the model to the game (*Dying Star ▸ Export for Dying Star
  (Godot)*), next to its credit file. Set the add-on's *Model Sources* preference to your local
  `3D-Assets` folder.
- In **Godot**, the [Asset TurnTable](/docs/creativeConcept/asset_turntable/) lists the Nextcloud models
  that are not in the game yet (*To import (Nextcloud)*) and exports one in a click. It asks for your local
  `3D-Assets` folder the first time.
