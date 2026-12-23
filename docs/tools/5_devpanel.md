---
title: DevPanel
sidebar_position: 5
---

# DevPanel

The **DevPanel** is a desktop app (Windows and Linux) that runs DyingStar's whole development stack on your
machine from one window: it starts everything in the right order, shows every log in one place, and
lets you search them while they scroll. It lives in the
[`kubernetes` repository](https://github.com/DyingStar-game/kubernetes), folder `devpanel-ui/`.

![The DevPanel: status badges along the top (Docker, cluster, pods, network, horizon, game server, Telepresence), the start sequence with a green light per step and the game server, editor, client, Telepresence and service buttons on the left, and the logs of every source in tabs with search and level filters on the right](./static_files/devpanel.jpg)

## Installing it

- **From the sources**: Node.js 20 or newer, then

  ```bash
  cd devpanel-ui
  npm ci
  npm start
  ```

- **Installed**: a Windows installer and Linux packages are published on the repository's *Releases*
  page once a version is released.

Plan for **16 GB of RAM** (32 is comfortable) and **40 GB of free disk** (80 is comfortable): the stack
runs a small Kubernetes cluster inside Docker. On first start, a **setup assistant** installs what is
missing (Docker, the cluster tools, git, .NET), fetches the sources and the project's Godot, and brings up
the local stack. The step-by-step guide is
[`devpanel-ui/docs/getting-started.md`](https://github.com/DyingStar-game/kubernetes/blob/main/devpanel-ui/docs/getting-started.md)
([en français](https://github.com/DyingStar-game/kubernetes/blob/main/devpanel-ui/docs/demarrer.fr.md)).

## Profiles

Choose the profile that matches your work, and the panel starts only what you need: *Developer*,
*Services developer*, *Game server developer*, *Level designer* (editor, clients and a minimal stack) or
*Full stack*. See
[`devpanel-ui/docs/profiles.md`](https://github.com/DyingStar-game/kubernetes/blob/main/devpanel-ui/docs/profiles.md).

## What it does

- **Start everything**: Docker, the cluster, the stack, and, if you use one, your local game server and its
  link to Horizon.
- **Logs**: one tab per pod and per process, with a live search (text or regular expression, by level);
  the same lines go to one `.log` file per source.
- **Usual gestures**: restart a pod, rebuild an image from your sources, launch the Godot editor, launch
  several game clients side by side, each logged in as a test player.
- **Red zone**: empty the saved world, or delete the cluster (it asks for the cluster's name first).
- Settings sit behind the gear, top right; on a standard checkout everything is detected for you.

## In-game dev tools

Free flight, spawn wheel, time and light tools: see [In-game dev tools](/docs/tools/in_game_dev_tools/).
