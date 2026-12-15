---
tuile:
  titre: "Morseau"
  resume: "Learn Morse code one flash at a time, by the light of a signal lamp."
fiche:
  titre: "Morseau, learning Morse code through light"
  resume: "A Duolingo-inspired site to learn Morse code one flash at a time: each character is read in the light of a helmsman sending it with a signal lamp. The Morse engine is kept apart from its display, so every section can use it."
---

## What does it do?

A static website inspired by Duolingo for learning Morse code. Each character is read in the flashes of a helmsman's lamp.

## How did I build it, and why?

### Keeping the Morse logic apart from its display

The same engine will power all four sections, so it depends neither on Svelte nor on the DOM:

- `timing.ts`: the durations (dot, dash, gaps) based on the speed in words per minute;
- `morse-engine.ts`: turns a text into a **timeline of lamp events** (on, off);
- `transmission.ts`: plays that timeline and exposes the lamp state to the interface.

### Extending the site: adding an animation

An animation is a component that receives two properties, `lit` (is the lamp on?) and `playing`. It is added to a registry, and joins the random draw with no other change.

### Extending the site: adding a language

"French" Morse covers two separate things: the interface text **and** the characters taught, since accented letters have their own codes. The two are therefore kept apart:

- the interface: one translation file per language;
- the characters: an alphabet that extends the international base and adds its own letters.

The international base (A to Z, digits, punctuation, procedural signals) is never duplicated.

## How does it run without me?

A GitHub Action builds the site and publishes it to GitHub Pages on every push to `main`.

## Where does it stand?

The site is planned in four sections: a reference chart, then guessing a character, a word, a message. The first one is live.
