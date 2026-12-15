---
tuile:
  titre: "Actual expenses vs. flat rate"
  resume: "Find out whether deducting your actual expenses beats France's flat 10% deduction, without any data leaving the browser."
fiche:
  titre: "Actual Expenses Simulator"
  resume: "Work out your actual employment expenses and compare them with France's flat 10% deduction, for 2025 income. One question at a time, three scenarios compared and a full PDF to download, without any data leaving the browser."
---

## What was the starting point?

Every year, employees in France can deduct their actual work-related expenses instead of the flat 10% deduction. The calculation is tedious, and the question remains: *is it worth it?*

## What does it do?

The simulator answers it for 2025 income (filed in 2026), in four steps:

1. **Home**: the filing deadlines.
2. **Checklist** of the documents to have at hand, in five categories.
3. **Five-step simulator**, one question at a time.
4. **Summary**: three scenarios compared, and a **complete PDF** to download.

## How did I build it, and why?

- **One central file for the tax rules** (`config/fiscalite.js`): every rate and scale of the year in one place, easy to update next year.
- **Legal references** (BOFiP, the official French tax guidance) attached to each rule.
- **A calculation engine made of pure functions**, with no side effects, kept apart from the interface.
- **Global state** managed with `useReducer`.

### Privacy

No backend, no cookies, no `localStorage`: the whole calculation happens in the browser. Audience measurement (GoatCounter) only counts visits, without cookies or personal data, and with no link to the amounts entered.

## How does it run without me?

GitHub Actions checks the build on every pull request and publishes to GitHub Pages on every push to `main`.
