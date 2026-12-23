---
title: In-game dev tools
sidebar_position: 6
---

# In-game dev tools

Development and test builds of the game carry tools that production builds switch off: fly anywhere,
spawn objects, change the time of day, look at the lights. They are what you use to test a change, to set
up a scene or to take screenshots.

The switch is the `ENABLED_DEV_TOOLS` dictionary in `scenes/globals/globals.gd`: a tool that is off has no
key binding on the client, and the server refuses it.

## The tools

| Tool | Default key | What it does |
|---|---|---|
| Free flight (god mode) | `$` (AZERTY) / `]` (QWERTY) | Fly through walls. Space goes up, Ctrl down, X brakes; the wheel sets the speed, shown at the top of the screen; middle click lands where you look |
| Spawn wheel | Alt + T | Spawn objects and vehicles, admin actions |
| Time | + / − (numeric keypad) | Shift the simulated time by one hour, on **your client only** |
| Debug panels | Alt + ² | Show or hide the debug overlays (server, client, position, light) |
| Light tools | Alt + L, Alt + I, Alt + P, Alt + O, Alt + B | Inspect and isolate lights, light probes |
| Avon | F5 | The [level design sandbox](/docs/tools/avon/) |
| Teleporter | walk in | A test cabin to jump between places |

Every key is listed, and can be changed, in *Settings ▸ Controls*; see
[Controls & shortcuts](/docs/uiux/controls_shortcuts/).

:::warning The time shift is yours alone
The server does not know about it. Ground objects follow, but a station in orbit is placed from the time:
with a shifted clock, your client and the server no longer agree on where it is. A red line at the top of the
debug panel says so while the shift is not zero, and the shift goes back to zero at the next connection.
:::

## Who keeps them in release builds

- Accounts with the **admin** role keep the spawn wheel.
- The **creator** role (for content creators filming the game) keeps free flight and the spawn wheel on the
  test server.

## Taking screenshots

**F7** saves a photo without the interface in the `screenshots` folder of the game. Use it rather than a
screen capture of your own: it goes through the game's colour path, so the shot looks like the screen.
