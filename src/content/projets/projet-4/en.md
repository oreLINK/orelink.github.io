---
tuile:
  titre: "Pottoka"
  resume: "Learn Basque from French, Duolingo-style, with a pottok pony in a red txapela."
fiche:
  titre: "Pottoka, a Basque language learning app"
  resume: "Learn Basque (Euskara) from French, Duolingo-style: short lessons, exercises and reading lessons, with Pottoka, the pottok pony in a red txapela. No account, no server, and content kept apart from the code."
---

## What was the starting point?

Few tools let French speakers learn Basque.

## What does it do?

Pottoka offers short lessons, exercises and reading lessons, from **French to Basque**.

## How did I build it, and why?

- **No backend, no account**: nothing is saved, every session starts from scratch.
- **Content is kept apart from code**: vocabulary, exercises and lessons are in JSON and Markdown, editable without touching the JavaScript.
- **A single layout** that adapts from phone to desktop, with a sidebar from 900 px.

```text
src/
├─ data/        content: chapter tree, lessons, courses, vocabulary groups
├─ engine/      pure, testable logic, no React
└─ components/  screens and one component per exercise type
```

The engine (`engine/`) does the work:

- it turns a lesson into concrete exercises;
- it checks answers, normalizing case, accents and punctuation;
- it **generates Basque numbers** algorithmically, since Basque counts in base 20 (vigesimal).

## What did I take away from it?

Keeping the content apart from the engine makes it possible to add lessons without risking breaking the app, and to have the content reviewed by someone who doesn't code.

### A challenge: getting the content right

The Basque content shipped is **starter content that still needs to be validated** by a Basque speaker. The points to check are flagged in the lessons. For a learning tool, the quality of the content matters as much as the code.
