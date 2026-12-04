# HORIZON 2046 — Shared project context

## Mission
Nuit de l'Info 2026, team EPI The Last of Us. National subject 1: museum of human achievements between 2006 and 2046. The story starts in 2026: a mysterious AI sends us to 2046, where humanity has found intelligent ways to live and develop despite difficult events. Back in 2026, fading memories motivate us to create an accessible museum that preserves discoveries and inspires future generations. Guided visits, thematic rooms and collections are suggested formats. Clearly distinguish documented achievements from imagined future possibilities; the museum is educational, not just a game.

## Current creative decisions
- Working name: HORIZON 2046 (branding still open to refinement).
- Digital Horizon: dark navy, cyan accents, premium futuristic architecture; restrained holographic effects.
- The 90s theme is no longer required according to the team's update.
- Reference: https://visitpinecourt.com/?lang=en#mountain — inspiration for immersion, environmental detail and navigation, not a source of reusable proprietary assets.
- Latest decision supersedes the original portal-only cinematic mode: first-person camera at eye height in a continuous 3D world. Clicking an accessible floor position walks there automatically, avoiding obstacles. Mouse drag to look and ZQSD/WASD also supported. Smooth cinematic movement is desired, not teleportation.
- Five thematic areas: technology, medicine, environment, space, society. Architecture and exhibitions should reinforce the national mission.

## Baseline V0.8
React / Vite / Three.js / R3F / Drei / CSS. src/FPSMuseum.jsx contains the continuous museum, grid-based pathfinding and basic collisions. src/App.jsx contains exhibit data, UI, accessible catalog and the previous experience. Architecture.jsx, Artifacts.jsx, Gallery.jsx and Exterior.jsx support earlier scenes. There are ten sample exhibits and symbolic procedural models. Prior cinematic mode remains available via Previous experience.
Build previously succeeded; six lint warnings were reported. Browser interactions and visual quality were not independently verified. The current museum is a rudimentary prototype, not Pinecourt-quality. The initial GitHub commit is fcb7791.

## Partner challenges
Selected: Brandak, CGI, AXOPEN, Quicky Prime DocAgent, Kernel Panic Systems penguin. None are implemented yet. Brandak requires actual pack designs integrated into deployed application, at least one creative repurposing and an explanatory note, according to the supplied challenge brief. Pack: https://www.brandak.app/fr/p/chl4UMzBx3zw?sample=n2i . Other challenge details must be checked against official briefs. User is responsible for UI/UX, branding and Brandak; teammates may own other modules.

## Collaboration
Private repository: https://github.com/Sayko-03/horizon-2046 . Local Windows path: C:/Users/user/museum-3d. GitHub is the source of truth. ChatGPT and Codex do not automatically share live conversation context or local files. Keep decisions and progress in these files. Budget target 0 DT. Hardware target includes ordinary laptops; development machine RTX 3050 4GB / 16 GB RAM. 

## MEMENTO production candidate

MEMENTO is the validated visitor-facing name and identity. The current experience has eight independently loaded departments reached through the Temporal Nexus, with continuous first-person navigation inside each department. Every department has ten station records and one interactive guide. Historical dates, future fiction and concept displays are distinguished in the station UI. The three genuine Brandak exports support Welcome, Guide and the missing-memory mission. See [Brandak integration](docs/brandak.md) and [final-polish verification](docs/final-polish/README.md).
