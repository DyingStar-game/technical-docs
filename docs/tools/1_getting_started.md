---
title: Getting started
sidebar_position: 1
---

# Getting started

Welcome! This page tells you where to start, whatever you came to do. Everybody on the project is a
volunteer; nobody expects you to know everything on day one.

## Everyone, first

1. **Join the [Discord](https://discord.gg/K4a2mwwBAM)** and introduce yourself. Each team (we say
   *pôle*) has its channels and its leads: that is where you find a task and ask your questions. Access to
   the team tools (Nextcloud, test roles, admin) is also asked for there.
2. **Read the [GVD](/docs/project/GVD/)**: one page on what DyingStar is and the vision every choice comes
   back to. Then skim the [GCD](/docs/project/GCD/introduction/) for the game as a project.
3. **Play the game.** Install the [launcher](https://github.com/DyingStar-game/launcher/releases/latest)
   (Windows, Linux), log in with Discord and pick **Universe** (the live alpha) or **Universe Testing**
   (the test server, where new features land first).
4. **Know the house rules**: the project is open source; the use of AI for artistic creation is
   forbidden; every model, sound or texture carries its author's credit.

Then follow the path that matches you.

## Game developers (Godot, GDScript, C#)

| What | Where |
|---|---|
| Engine | Godot **4.8, our double-precision .NET build**, from the [Godot releases of the project](https://github.com/DyingStar-game/godotandaddons/releases) (`4.8-stable-ds1` or newer). The stock Godot is single precision and cannot run the planets. |
| C# | [.NET SDK 10](https://dotnet.microsoft.com/download), and a user environment variable `GODOT_SHARP_NUPKGS` set to the `GodotSharp/Tools/nupkgs` folder of that same Godot (the packages on NuGet.org are single precision). |
| Sources | [`DyingStar-game/DyingStar`](https://github.com/DyingStar-game/DyingStar), branch `develop`. Open the folder with the Godot above, then press **Build** (top right) once. |
| Planet data | Nothing to prepare: the terrain is streamed tile by tile and cached on disk. |
| Server and services | The [DevPanel](/docs/tools/devpanel/) installs and starts the whole stack on your machine. |

Before your first pull request, read the repository's
[`CLAUDE.md`](https://github.com/DyingStar-game/DyingStar/blob/develop/CLAUDE.md): it holds the rules every
change follows (tooltips on exported properties, credits, lint with `gdlint`, unit tests with GUT…).
Every text a player sees is a translation key with its English **and** French text. Pull requests target
`develop`.

Useful next: the [Network Game](/docs/networkGame/intro/) and [Planet Tech](/docs/planetTech/intro/)
sections, and [the code organization](/docs/creativeConcept/files_structure/).

## 3D artists (Blender)

1. Clone the game repository (or ask on Discord for a hand): the Blender add-on and the material library
   are loaded **from the clone**. Set it up with the [Materials](/docs/creativeConcept/materials/) page.
2. Ask on Discord for write access to the team's [Nextcloud](/docs/tools/nextcloud/): every model's
   `.blend` lives there, never in the git repository.
3. Model following [3D models](/docs/creativeConcept/3d_models/), export with the add-on's
   *Dying Star ▸ Export for Dying Star (Godot)*, then check the result in the
   [TurnTable](/docs/creativeConcept/asset_turntable/), where the team reviews it.

## Level designers

Build together, in game, in [Avon](/docs/tools/avon/), the level design sandbox of the test server. You
need the `leveldesigner` role: ask on Discord. For work in the Godot editor, the
[asset library](/docs/creativeConcept/asset_library/), the
[planet editor tools](/docs/tools/planet_editor_tools/) and [Nova](/docs/tools/nova/) are your tools.

## Backend and infrastructure developers

The services (Horizon in Rust, the game services, Keycloak, databases) run on Kubernetes. Start with the
[`kubernetes` repository](https://github.com/DyingStar-game/kubernetes) and its quick start, or let the
[DevPanel](/docs/tools/devpanel/) set up the local stack for you. Each service has its own repository in
the [organization](https://github.com/orgs/DyingStar-game/repositories).

## Testers

Play on **Universe Testing**, join the announced test sessions and report what you find: see
[how to report a bug](/docs/qaPlayTest/bug_report/). The [QA & PlayTest](/docs/qaPlayTest/intro/)
section explains how tests are run.

## Writers, game designers, sound designers, UI/UX…

Your sections are in the menu on the left. The [GDD](/docs/project/GDD/introduction/) is the reference
for how the game works; the team leads on Discord will point you to the open subjects.
