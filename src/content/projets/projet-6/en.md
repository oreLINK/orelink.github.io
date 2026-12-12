---
tuile:
  titre: "Poudreuse"
  resume: "An isometric 3D ski resort management game, on generated mountains."
fiche:
  titre: "Poudreuse, a ski resort management game"
  resume: "Build your ski resort (runs, lifts, buildings) in isometric 3D, on a mountain range generated from a seed. The resort lives with day and night, the seasons, the weather, the snowpack and avalanches."
---

## What does it do?

Build your own ski resort (slopes, lifts, buildings) on a believable mountain. Each game is played on a **procedurally generated mountain range**: the same seed always gives back exactly the same ski area, and the address can be shared (`?size=grand&seed=4217`).

The ski area is alive:

- **Time**: day, night and seasons.
- **Climate and weather**: temperatures, wind, clouds, fog, precipitation, storms.
- **The snowpack**: snow cover, avalanche risk, releases and runout.
- **Lifts**: a generic engine (detachable, fixed-grip, pulsed, aerial tramway), with automatic towers and wind taken into account.

## How did I build it, and why?

### Generating a believable mountain

Generation is made of **pure data, with no Three.js**, run in a Web Worker so it never blocks the display:

1. a network of valleys (archetypes, tributaries, passes, lakes);
2. **droplet-based hydraulic erosion**, which carves the terrain the way water would;
3. hydrology: filling depressions, flow, lakes and mountain streams;
4. forests in altitude bands, a flat area for the resort, and realistic altitudes.

### Code organization

Settings are grouped by theme (world, terrain, snow, climate, lifts…), kept apart from the simulation (`sim/`), the generation (`gen/`) and the rendering (`render/`). The game can thus be tuned without touching the engine.

## How does it run without me?

Tests check the determinism of the generation, altitudes, slopes, drainage, lakes and rivers.

## Where does it stand?

The project is in progress and not online yet. Next come skier management and publishing on GitHub Pages.
