---
tuile:
  titre: "Bluebird"
  resume: "The chances of snow, resort by resort, across the Pyrenees."
fiche:
  titre: "Bluebird, snowfall forecasts for the Pyrenees"
  resume: "For each resort in the Pyrenees, the chance of snow, time slot by time slot, and the chance of finding powder on or off the runs. Resorts are ranked like a sports betting page, and everything is updated every 6 hours."
---

## What was the starting point?

For skiers, a *bluebird day* is the first day of bright sunshine after a snowstorm.

## What does it do?

Bluebird helps find them: for each resort in a mountain range, it gives the probability of snow this morning, at midday, this afternoon, this evening, tonight and tomorrow, and the probability of finding powder on the slopes or off-piste.

Resorts are ranked by probability in tiles, the way odds are listed on a sports betting page. Three indicators:

- `snowfall_chance`: will it snow during this time slot?
- `onpiste_powder_chance`: will fresh snow cover the slopes after grooming?
- `offpiste_powder_chance`: will there be untracked powder off-piste?

At the end of the season, a **Rewind** looks back using the archived forecasts: the snowiest resort, the longest snowfall, the best-served slopes and off-piste areas. The first one, *Rewind 25/26*, covers the season from December 1, 2025 to May 1, 2026.

## How did I build it, and why?

The indicators are computed from **ensemble forecasts**: several weather scenarios, which give a real probability rather than a yes or no.

Everything starts from YAML configuration files (mountain ranges, resorts, indicators, tiles, sources). The Python pipeline has four layers:

| Layer | Role | Format |
|---|---|---|
| Bronze | Raw extraction of the ensemble forecasts | `.json.gz` |
| Silver | Clean, typed data | `.parquet` |
| Gold | Indicator computation | `.parquet` |
| Diamond | Files ready for the website | `.json` |

The website (Svelte and Vite) bundles the configuration at build time and only reads the JSON files of the Diamond layer.

## How does it run without me?

A GitHub Action reruns the pipeline **every 6 hours**, with one job per source. The site footer shows the status of every source, transformation, indicator and tile after the latest refresh: if a source goes down, it shows.

## What did I take away from it?

Splitting the work into layers makes every step testable and replayable. Adding a resort or an indicator happens in the configuration, not in the code.
