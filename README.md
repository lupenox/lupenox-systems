# Lupenox Systems

Personal portfolio website for Logan Lapierre.

Built with React + Vite and focused on showcasing projects related to:

- DevOps & Linux
- Automation & Scripting
- Local AI & LLM Workflows
- Backend Development
- Infrastructure & CI/CD
- Debugging & Systems Engineering

## Live Website

https://www.lupenoxsystems.com

## In progress: Xenoxode

Xenoxode is a browser RPG in the Replit project **Xeno Code Quest** (`artifacts/xenocode`). The source is in that workspace, not in this portfolio repo. The dev preview is a temporary `replit.dev` link. It is not published.

The game keeps a programming curriculum. Attacks are answers to real code challenges. The loop is AdventureQuest-shaped: take a writ in Cinderwake, fight, earn XP and loot, equip it, and carry the save across refresh. The look is an original dark science-fantasy: tarnished copper, starlight cyan, and ember light, with a broken copper astrolabe over an obsidian observatory.

Three origins are in the creator:

- **Astral Scribe** — Inkwell Mind. Spells deal extra damage. Affinity with Python, FastAPI, SQL, and JSON.
- **Obsidian Warden** — Gatekeeper. Guard blocks more of a hit. Affinity with Bash, Git, Neovim, Debugging, and C++.
- **Ember Courier** — Signal Fire. Higher critical chance on a correct answer.

### Where it left off

- Landing, creator, town, and battle routes load. The landing shows the astrolabe. The creator shows all three origins, their kits, and a live Three.js hero.
- Switching origin changes stats, silhouette, and gear. Astral Scribe’s staff and lantern stay inside the preview stage after a camera fix in `src/three/HeroPreview.tsx`. That was checked on the desktop-width preview at `/play`.
- `src/three/Observatory.tsx` now varies the town houses in height, width, and spacing. The landing camera is on the astrolabe, so that town change is saved and not yet confirmed on screen.
- An earlier browser playtest covered the core loop. It was not repeated after the art edits.
- The Replit agent stopped because the workspace is out of credits for Max. A payment method is already on the account. Do not publish from the agent.

### Next

- Sculpt the hero so the front reads as a masked or faced figure with layered armor, a cloak, and a weapon that stays distinct per origin and per equipped reward.
- Frame Cinderwake in the landing camera: asymmetric skyline, observatory stair, buttresses, weathered copper ribs, and readable broken rings.
- Play one full chapter and record it: create a hero, read an enemy tell, answer a challenge, win, equip the reward, reload, and also lose and retry.
- Add agent credits only if the Replit agent should keep iterating. Leave the public deploy to the owner.

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Vercel

## Featured Projects

- Local AI Chatbot
- Gamepad2Mouse
- Terminal Diagnostics
- Bash Guardian AI
- Campus Resource Navigator (CRN)

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Author
UWM Computer Science Student  
DevOps / Linux / Infrastructure Focused
