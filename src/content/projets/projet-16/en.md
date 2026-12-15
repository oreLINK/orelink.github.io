---
tuile:
  titre: "Business data unification"
  resume: "A single template to synchronize business data into two distinct data warehouses."
fiche:
  titre: "Business data unification, a common template for two data warehouses"
  resume: "Implementation of a unified template to synchronize business data into two distinct Data Warehouses, for a large public sector organization. This common technical foundation makes the data more consistent, avoids redundant developments and lets BI teams use it reliably and sustainably."
---

## What was the starting point?

A **large public sector organization** fed **two distinct Data Warehouses** with its business data.

It needed a **unified template** to synchronize them, and **harmonized data management practices** across teams.

## What does it do?

- **Synchronizes business data** into both warehouses from **one template**.
- **Covers several functional workstreams**, each with its **SFDs** and **Talend jobs**.
- **Gives BI teams** consistent, usable data.

## How did I build it, and why?

- **Writing the SFDs** (detailed functional specifications) **then developing the associated Talend jobs**, workstream by workstream.
- **Following the full ETL process**, **anticipating structural changes** so the template holds up over time.
- **Validating continuously with the client's BI lead**, rather than in a single acceptance phase at the end.
- The processing relies on **Talend Open Studio**, **Oracle Database**, **SQL** and **Java**.

## What did I take away from it?

- **A common technical foundation** for both warehouses.
- **More consistent data**, and **fewer redundant developments**.
- **BI teams** that use business data **more reliably and sustainably**.

A common template is decided with the teams who will use it: continuous validation mattered as much as the code.
