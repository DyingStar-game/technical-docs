---
title: Server props
sidebar_position: 11
---

# Server props

Where the crates, doors, terminals and apartments of the world stand is **not** shipped with the game: the
server holds that layout and sends each player what is near them. A player cannot read the whole map out of
the game files (datamining).

The **DyingStar** menu of the Godot editor, in the top menu bar before *Help*, lets a level designer still see
and edit that layout as ordinary scene nodes.

![The DyingStar menu of the Godot editor: import, export and clear the server props, update the network definitions, then the shared materials, atmosphere profiles, Asset TurnTable and editor colour items](./static_files/server_props_menu.jpg)

## The round trip

1. **Update network definitions from GitHub**: fetches the list of network types (what each one replicates).
   Run it again after a type is added. *…from horizonserver* reads them from a `horizonserver` clone next to
   the game's instead, and *View network definitions…* shows the list.
2. Open the anchor scene, for example `sandbox_capital.tscn`.
3. **Import server props from JSON…**: the props appear under a `dyingstarNetwork` node.
4. Move, add or remove them like any node.
5. **Export server props to JSON…**: the file goes to the `horizonserver` repository
   (`ds_genericprops/…`), in a pull request.
6. **Clear server props (build clean)**: removes `dyingstarNetwork` from the scene.

:::warning Export, then Clear
Never commit a scene that still holds `dyingstarNetwork`: the secret layout would be back in the game files.
:::

## Full guide

The `dyingstarNetwork` marker, the JSON format, the whitelist of properties and a worked example:
[Server props](/docs/networkGame/server_props/), in the Network Game section.
