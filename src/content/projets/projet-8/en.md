---
tuile:
  titre: "Automated BI KPIs"
  resume: "Databricks pipelines that automate the KPIs of a global animal health group."
fiche:
  titre: "Standardization and automation of BI metrics"
  resume: "An automated, standardized reporting system for a global animal health group, aligning performance metrics with its strategic objectives. Databricks pipelines built on a medallion architecture feed Power BI from a single source and save business teams more than 50 hours a month."
---

## What was the starting point?

For a **global animal health group**, a Thélio client, performance metrics had to be **aligned with the group's strategic objectives**.

The data came from **JD Edwards (JDE)** and other sources, and business teams spent time **extracting it by hand**.

## What does it do?

- **Standardized, automated KPIs**, up to date for real-time decision-making.
- **Gold tables** as the **single source** for the Power BI dashboards: the same figures across every department.
- **Less manual data extraction** for business teams.

## How did I build it, and why?

- **Databricks pipelines on a medallion architecture** (bronze, silver, gold) process data from JDE and other sources, all the way to gold tables ready for Power BI.
- **Environment parameters** and **a default date** when none is given: the same pipelines run everywhere, with no manual tweaking.
- **Legacy scripts optimized** for maintainability and scalability.

## How does it run without me?

- **Databricks Jobs** orchestrate the pipelines, so the data stays reliable and continuously available.
- **Technical and functional documentation**, aligned with business requirements, makes the system easy to take over and extend.

## What did I take away from it?

Business teams save **more than 50 hours a month** and have reliable KPIs for **real-time decision-making**.

A **single source of truth** matters as much as the dashboards themselves: when every department reads the same gold tables, discussions are about decisions, not about the numbers.
