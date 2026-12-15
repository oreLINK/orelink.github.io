---
tuile:
  titre: "Sales data synchronization"
  resume: "Generic data flows that centralize sales from more than 20 subsidiaries in the Salesforce CRM."
fiche:
  titre: "Sales data synchronization, generic data flows for a global CRM rollout"
  resume: "Implementation of generic, scalable data flows to synchronize sales data, as part of the global rollout of a leading CRM solution for a multinational in the animal health sector. Sales from more than 20 subsidiaries are centralized in Salesforce, with over 50% less manual preparation."
---

## What was the starting point?

A **multinational in the animal health sector** was rolling out a **leading CRM solution** worldwide.

For each subsidiary to find its sales there, it needed **generic, scalable data flows**, built from **sales files coming from multiple sources**, in different formats.

## What does it do?

- **Consolidates sales files** from several sources and **standardizes their formats** for integration.
- **Keeps a history of the data** and **calculates average product prices**.
- **Centralizes sales in Salesforce** for more than 20 subsidiaries.

## How did I build it, and why?

- **Generic flows** rather than one flow per subsidiary: the same processing serves every country, which allows a **cost-effective, country-by-country rollout**.
- **A multi-criteria, multi-level pricing repository**, to keep prices consistent across subsidiaries.
- The flows run on **Talend**, **PL/SQL**, **Java**, **Google BigQuery** and **GCP**.

## What did I take away from it?

- **Over 50% less manual preparation**, several hours saved every month in each subsidiary.
- **Better-quality sales data** for analytics.
- **A seamless international CRM rollout.**

A generic flow takes more thought up front, but it is what makes a rollout across more than twenty countries possible.
