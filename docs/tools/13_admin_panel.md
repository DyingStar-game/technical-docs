---
title: Admin Panel
sidebar_position: 13
---

# Admin Panel

The **Admin Panel** is a web application to look into and fix the **persistent state of the universe** while
the game runs (planets, buildings, vehicles, players… everything the persistence service stores), to
**moderate** players, and to manage **organisations** and the **economy**. It is for admins and
moderators; developers use it to inspect what their feature wrote.

## Access

You sign in with your game account (Keycloak). Each action is opened by your **roles**: without an admin
role the panel shows *access denied*. Roles, and the panel's address, are given on Discord by the team.

## What it does

- **Browse the universe**: a tree of everything, one table per object type (vehicles, players, planets,
  stars…), an inspector, and an object page with a graph of its relations.
- **Planetary map**: everything placed on a planet or a moon, with search and filters by type.
- **Live**: what is open refreshes every few seconds.
- **Scene schematics**: a top-view drawing of a model (the truck first) bound to live data: seats and
  occupants, component bays, doors, gauges.
- **Edit, create, duplicate, delete**, every write checked against the object type definitions; a write
  to production asks for confirmation.
- **Bulk import** of a JSON array, checked item by item.
- **Moderation, organisations and economy** (in progress): reports and sanctions, corporations, wallets,
  taxes.

## For developers

The sources are in [`DyingStar-game/adminpanel`](https://github.com/DyingStar-game/adminpanel): a React web
app and a small server (the *BFF*) that is the only part talking to the game services and checks the
rights of every call. Its `README.md` and `ONBOARDING.md` explain how to run it locally.

## Admin tools in the game

Accounts with an admin role also have tools in the game itself:

- the **spawn wheel** (Alt + T), kept in release builds for admins, with its *Admin* page;
- the **Charpy hammer** (*Alt + T ▸ Admin ▸ Charpy hammer*), which strikes, repairs or sandblasts
  vehicles and objects to test damage.
