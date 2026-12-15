---
tuile:
  titre: "Interactive contest"
  resume: "A full stack web application running a contest at an international fine wine event."
fiche:
  titre: "Interactive contest, a web application for a fine wine event"
  resume: "Development of a full stack web application for the interactive contest of a Bordeaux wine merchant, at an international event dedicated to fine wines. Deployed on touch kiosks and iPads in front of very large crowds, it made the stand more attractive during the Week-end des Grands Crus de Bordeaux 2019."
stack: [React, CSS, REST API, JWT, JavaScript]
---

## What was the starting point?

A **Bordeaux wine merchant** was running an **interactive contest** on its stand during the **Week-end des Grands Crus de Bordeaux 2019**, an international event dedicated to fine wines.

It needed a **stable**, **secure** and **engaging** application, able to cope with **very large crowds**.

## What does it do?

- **A participant interface**: sign-up form, **360° animations** and intuitive game logic.
- **An admin area** to manage participants and the game, and **export the data**.
- **Runs on touch kiosks and iPads**, throughout the event.

## How did I build it, and why?

- **A React application connected to a JSON REST API**, which **handles server statuses** (for example, an email address already in use) to guide participants.
- **Password protection with two access levels**, participant and admin, using **JWT**.
- **Cookie management and GDPR compliance**, since the application collects personal data.

## What did I take away from it?

- **A stable, secure application** that held up throughout the event.
- **A more attractive stand**, thanks to an engaging game experience.

An event application gets no second chance: it has to work from the first participant to the last.
