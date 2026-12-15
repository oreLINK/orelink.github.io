---
tuile:
  titre: "Terminus"
  resume: "The last tram home in Bordeaux Métropole, as a countdown."
fiche:
  titre: "Terminus, planning the trip home on the last tram"
  resume: "At night in Bordeaux Métropole, Terminus answers a single question: when do I have to leave to catch the last tram? It starts from the destination, works back in time and shows a countdown to the moment to leave, with the way to go."
---

## Before

### What was the starting point?

At night, in town, only one question matters: *what time do I need to leave to catch the last tram?* Transit apps answer "how do I get from A to B now", not "how long can I stay".

So the need was a tool that answers that very question, on the Bordeaux Métropole network, and can be checked on a phone, one-handed, outdoors, at night.

## During

### What did I build?

Terminus starts from the destination and works backwards in time: it finds the last possible trip and shows a countdown to the moment you need to leave.

- **The last possible departure**, with up to two connections, and which way to go.
- **Real-time schedules** for the trip shown.
- **Offline** from the second visit.

The choice that drove everything: **no server**. The network data (TBM) is prepared in advance, and the phone only requests live what the displayed trip needs: about 100 KB per calculation, instead of 2.7 MB for the whole network.

## After

### What did it change?

**It runs on its own.** Every Monday, the network data is regenerated, tested and then published automatically. An update that would break a calculation is never published.

**What I take away from it.** A static site can go a long way, with route planning, real-time data and maps, without a server. The real difficulty isn't the code but **the data**: the reliability of schedules, edge cases after midnight and checking the results.

**And beyond Terminus**, the design system created for it (tokens, glass, motion, accessibility) now powers this portfolio.
