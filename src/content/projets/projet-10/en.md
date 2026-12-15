---
tuile:
  titre: "Contract model redesign"
  resume: "Incremental pipelines in a medallion architecture for the contract management model."
fiche:
  titre: "Contract management model redesign, delta pipelines in a medallion architecture"
  resume: "Development of incremental data pipelines, in a medallion architecture, to optimize data integration for a global leader in technology applied to the fashion industry. The result: a robust, shared data foundation, 30% shorter processing times and faster deployment of BI projects."
---

## What was the starting point?

At a **global leader in technology applied to the fashion industry**, the **contract management model** needed a redesign to **optimize data integration**.

I started by **defining the technical specifications** of the new data flows.

## What does it do?

- **Incremental pipelines**: only the data that changed since the last load is processed (delta logic).
- **Three layers, bronze, silver and gold**: scalable data flows that are easy to maintain.
- **A shared foundation for BI projects**: quality, consistent data, continuously available to the projects that depend on it.

## How did I build it, and why?

- **Delta logic** rather than full reloads, to process only what changes.
- **The medallion architecture**: each layer has its own role, from raw data (bronze) to data ready for BI (gold).
- **Stored procedures** in PL/SQL, and **optimization of existing processes** for performance and reliability.
- The flows run on **Azure Data Factory**, **Snowflake** and **Oracle Database**.

## What did I take away from it?

- **30% shorter processing times.**
- **More consistent data** across systems.
- **Faster deployment of BI projects**, on a shared foundation.

A well-built data foundation is barely visible: it shows in the projects it makes simpler.
