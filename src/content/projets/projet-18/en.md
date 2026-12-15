---
tuile:
  titre: "XML-UBL"
  resume: "A Java library that generates XML files compliant with the UBL 2.1 standard."
fiche:
  titre: "XML-UBL, a Java library for generating UBL 2.1 documents"
  resume: "Design and development of a Java library that creates XML files compliant with the international UBL 2.1 standard, within a legaltech company in south-west France. Invoices, credit notes and other documents are generated automatically, ready to plug into invoicing or electronic document management systems."
---

## What was the starting point?

A **legaltech company in south-west France** needed to produce **electronic documents compliant with tax and European standards**: invoices, credit notes, delivery notes.

The international **UBL 2.1** standard (*Universal Business Language*) describes them in **XML**, with a strict official schema. Writing them by hand was not an option.

## What does it do?

- **Represents UBL structures as Java classes**: documents, modules and elements (invoices, deliveries, etc.).
- **Dynamically generates XML files** with **JAXB**, following the official UBL schema.
- **Automates data insertion** into the documents, so they can be integrated into invoicing or electronic document management systems.

## How did I build it, and why?

- **A modular architecture** that mirrors UBL's: a document contains elements and modules, themselves made of elements. The library stays **scalable** and **easy to integrate**.
- **Classes that match the official schema**, so that every generated file is compliant by design.
- **A user manual** and **code documentation**, to make the library easy for other developers to pick up.

## How does it run without me?

- **Versions and features are tracked on GitHub**, where the code is public, under the MIT license.
- The **README** serves as the manual: document structure, creating modules and elements, code examples.

## What did I take away from it?

- **Generating compliant documents is automated**, ready to plug into other systems.
- Modeling a standard as broad as UBL taught me to **break a problem down into reusable building blocks**.

Compliance is not added at the end: it is built in from the moment the classes are modeled.
