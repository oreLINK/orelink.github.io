---
tuile:
  titre: "BI democratization"
  resume: "A centralized Power BI reporting tool to track internal orders, replacing Excel files."
fiche:
  titre: "Democratizing BI, from Excel files to Power BI reporting"
  resume: "End-to-end design and development of a Power BI reporting solution for the periodic monitoring of internal orders at a global leader in industrial solutions for the fashion industry. It replaces fragmented Excel files, halves manual reporting effort and speeds up decisions from days to hours."
stack: [Power BI, DAX, Snowflake, Data Modeling]
---

## What was the starting point?

At a **global leader in industrial solutions for the fashion industry**, the periodic monitoring of **internal orders** relied on **fragmented Excel files** passed between teams.

I started by **gathering business requirements** and **analyzing the existing Data Warehouse architecture**.

## What does it do?

- **Interactive Power BI dashboards** to track internal orders, with business logic tailored to the teams.
- **Centralized reporting** instead of Excel files: a single source, ready to scale.
- **An everyday tool**: operational teams use it every day.

## How did I build it, and why?

- **A star schema**, following BI best practices: a fact table surrounded by its dimensions, easy to understand and fast to query.
- **Tailored DAX measures** to bring business rules into the dashboards.
- **Data from the Data Warehouse (Snowflake)**, rather than manual extracts.

## What did I take away from it?

- **50% less manual reporting effort and fewer Excel file exchanges.**
- **Decisions made in hours** instead of days.

Democratizing a BI tool starts with getting it adopted: a report teams use every day is worth more than a perfect model nobody opens.
