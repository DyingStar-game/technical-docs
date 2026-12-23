# Introduction

Le **GDD** (*Game Design Document*) décrit **comment le jeu fonctionne, en détail** : les règles, les
systèmes, les chiffres et les comportements attendus. C'est le document de référence quand on conçoit,
développe ou teste une fonctionnalité.

## Les trois documents de référence

| Document | Répond à | Pour qui |
|---|---|---|
| [GVD](/docs/project/GVD/) · *Game Vision Document* | **Pourquoi** : la vision, l'identité du jeu, ce à quoi chaque choix se rapporte | tout le monde |
| [GCD](/docs/project/GCD/introduction/) · *Game Conception Document* | **Quoi** : le jeu en tant que projet (description, production, gameplays, direction artistique, périmètre du MVP) | tout le monde, les responsables de pôle |
| **GDD** · *Game Design Document* | **Comment** : le fonctionnement précis de chaque système | game designers, développeurs, artistes, QA |

Le GVD fixe le cap, le GCD découpe le jeu en blocs, le GDD détaille chaque bloc jusqu'à pouvoir le
construire. Quand le GDD et le jeu ne disent pas la même chose, c'est un sujet à soulever auprès du pôle
Game Design : soit le document est à mettre à jour, soit le jeu est à corriger.

## Ce que contient le GDD

- **Gameplay** : les boucles de jeu (extraction, transport…).
- **Mécanismes de jeu** : les règles transverses (ressources, interactions, progression…).
- **Conception narrative** : le récit et la manière dont il est raconté en jeu.
- **Worldbuilding** : l'univers, son histoire, ses règles, ses factions, sa géographie, son économie, ses
  technologies et ses lieux.
- **Personnage** : données, déplacements, animations, équipement, intégrité physique, sons.
- **Véhicules** : chaque véhicule, à commencer par le camion du MVP.
- **UI/UX** : les éléments d'interface, les parcours, les menus, l'interface en jeu, l'accessibilité.

## Comment le faire évoluer

Le GDD est un document vivant, écrit par les pôles qui font le jeu. Pour proposer un changement, en
discuter d'abord sur le Discord avec le pôle concerné, puis ouvrir une *pull request* sur ce site (voir
[Wiki usage](/docs/project/usage_wiki/intro/)). Une règle de jeu se décrit ici ; la façon dont elle est
programmée se décrit dans la section technique du pôle qui l'a construite.
