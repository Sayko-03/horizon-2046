# Development backlog

## Baseline (superseded by the P0 implementation on the feature branch)
- [x] React/Vite/R3F project and private GitHub repository
- [x] Continuous first-person prototype and five exhibition areas
- [x] Basic click-to-move grid pathfinding, keyboard and drag controls
- [x] Ten sample exhibits with historical/future labels and accessible catalog
- [x] Previous cinematic experience preserved

## P0 — next Codex milestone
- [x] Inspect the FPS navigation and scene and run baseline checks. The build passed with a bundle-size warning, lint reported six warnings, and the Chromium smoke test reached the catalog but surfaced a `removeChild` DOM error on leaving the 3D view.
- [x] Create `feature/immersive-museum` from fetched `origin/main` at `b842b5a`.
- [x] Share collision geometry with the scene and validate full walking segments. Smooth routes without snapping to grid centers, preserve the clicked destination, and ease camera turns and arrival. Headless Chromium reached all five galleries and returned to the entrance.
- [x] Build a vestibule, reception, shared concourse and five gallery thresholds with continuous floors. Add procedural stone flooring, illuminated wayfinding, gallery panels, benches, planters and display plinths.
- [x] Add discreet walk feedback, an exhibit list for the current gallery, focus-managed exhibit dialogs, an accessible catalog and a reduced-motion toggle that follows the system preference until overridden.
- [x] Verify build, lint, unit tests and Chromium interaction. Replace DOM-based labels in both 3D modes to resolve the view-switching error.
- [x] Commit and record the P0 changes. Core museum commit `bae3086`, browser branding commit `c2faa3e`, and cinematic view-switch fix `03ea00e`.

### Verification

- `npm ci`, `npm test`, `npm run lint` and `npm run build` passed. The five automated tests cover all 36 pairs of entrance and gallery stops, off-grid destinations, blocked furniture, wall sweeps and keyboard perimeter collision. Lint reports no warnings.
- Headless Chromium with software WebGL verified floor clicks and drag suppression, shortcut arrival in all five galleries, a click on the Environment 3D exhibit, per-gallery exhibit dialogs and the return route. Separate checks passed for ZQSD movement, reduced motion, catalog keyboard access, Escape and focus restoration, 3D remount, touch floor walking at 390px, and switching out of the cinematic canvas without page errors.
- Vite still reports a large JavaScript chunk (about 1.19 MB minified, 325 KB gzip). The Three.js Clock deprecation was observed during browser testing. Mobile was emulated in Chromium. Physical devices, screen readers and laptop GPU performance still need verification.

### Assets and remaining work

The P0 geometry, exhibit illustrations, stone texture, in-world signs and favicon are original project-authored procedural assets and graphics. Rendered by the project with its existing dependencies and the browser's Arial/system font. No third-party art or fonts were added. Pinecourt is a design reference only.

The exhibit models are symbolic. Higher-detail models, exhibit research and citations, guided tours, graphics settings and real-device performance checks remain open. The 2D catalog remains available from the main interface and reduced motion preserves walking while disabling automatic camera turns and exhibit rotation.

## P1 — visual polish after navigation is reliable
- [ ] Add optimized detailed models, materials, architectural lighting and textures; maintain asset license register.
- [ ] Improve exhibit camera focus and human-impact descriptions; verify historical sources.
- [ ] Add minimap, guided tour, reduced motion and graphics settings as time allows.
- [ ] Test mobile and ordinary laptop performance.

## Separate team work
- [ ] Brandak: select genuine templates, customize, repurpose one, integrate and document.
- [ ] CGI, AXOPEN, DocAgent, Penguin: confirm official briefs and integration interfaces with owners.
- [ ] Deployment and final submission evidence.

## Handoff
Update completed tasks with actual evidence; do not mark planned functionality as complete. Do not merge main without approval. 

## Premium design iteration
- Added original procedural curved gallery frames, ceiling ribbons, architectural wall graphics and brighter stone/metal finishes inspired by contemporary future-museum architecture (not a replica).
- Preserved existing collision geometry and FPS navigation. No third-party models or textures added.
- Local navigation tests, lint and build passed before UI polish; visual and GPU checks remain pending. Exterior redesign and photorealistic assets remain open.

## Landmark architecture experiment
- Replaced rectangular FPS floor plan with a radial exhibition promenade, curved shell, central planted void, glass guardrail and procedural studio reflections. Inspired by Killa Design's Museum of the Future concept: https://www.killadesign.com/portfolio/museum-of-the-future/ (original geometry, not a replica).
- Updated navigation bounds and tests to reflect annular floor plan. All six destinations connected in unit tests; visual inspection and browser/GPU performance still pending. The legacy exterior has not been redesigned.

## Visitor experience iteration
- Added live interactive map, local-storage passport/stamps, timeline with year/category filters, symbolic 3D artifact viewer, five memory crystals, scripted narrated guide, five-question quiz, unlockable memory vault interaction, optional synthesized ambient audio, and three render-resolution settings.
- Brandak genuine pack not integrated: pack link inaccessible during implementation. Passport uses original provisional art; challenge remains open.
- Secret vault is an unlocked 3D installation and dialog, not a separate enclosed room. Browser interaction, speech/audio support, visual and real-device GPU checks remain pending. Local unit tests 8/8, lint clean, production build passes with existing chunk warning.

## Expanded museum iteration
- Based on V1.1 visitor-experience, excluding the partner challenge showcase. Added Energy, Transport and Smart Cities; eight departments and sixteen exhibit models authored procedurally, shared by scene and inspector. These are recognizable illustrative models, not photorealistic external assets.
- Updated circular layout, minimap, passport, memory vault, guide, timeline and quiz for eight departments. Shift-to-run and eased automatic walk/turn speeds. All 81 ordered stop pairs checked for collision-safe routes by tests. 8/8 tests pass, lint clean, build succeeds with chunk-size warning. Browser/GPU validation remains pending.

## Immersive departments V1.4
- Eight enclosed themed rooms with entrance openings, shared circular atrium, room-specific finishes, lighting and decorative elements, 32 exhibit entries with original procedural model variants, eight static stylized staff figures, memory capsules. Simplified header to Passport, Timeline, Settings; quiz contextual, guide in navigation, vault hidden until unlocked.
- Added oriented wall collisions and tests for doors/walls. Models and people are procedural illustrations, not imported photorealistic GLBs. All rooms currently render together; browser visual and GPU performance checks and further optimization remain pending.

## Temporal Worlds V1.5
- Added animated Temporal Nexus and eight selectable gates, unique CSS transfer animations, return gates, per-world movement restrictions and conditional mounting of the selected department only. Added lightweight themed animated displays. Reduced-motion fallback retained.
- Existing navigation tests pass (9/9), lint/build checked; actual portal transitions and GPU performance not yet browser-tested. Shared architectural shell and JS bundle remain; departments are conditionally rendered rather than separately downloaded.

## Living Worlds V1.6
- Expanded each department from 12x14 to 18x30 scene units, ceiling 5 to 8. Added eight large animated installations and overhead moving display models. Transport includes moving vehicles on an elliptical demonstration track. Added world-aware collision routing and installation obstacles; 9/9 tests pass. No external assets or browser/GPU visual validation; stylized geometry remains.

## Intelligence Lab iteration
- Technology only: ten named stations, eight equipment platforms, four interactive robot NPCs with scripted dialogues, local CC0 RobotExpressive animated GLB, directory and collision fixtures. Other departments retain previous layout. NPCs reuse one robot model; no realistic human models or walking behaviors integrated. Zone directory and visual interactions still require browser testing. Ten automated tests pass, lint and build verified.

## Production museum upgrade

- Based on `feature/all-departments` (`3b4295e`). Kept the Temporal Nexus, eight worlds, 80 station destinations, 32 interactive guides, Passport, Timeline, Settings, quizzes, guided tours and memory fragments.
- Added stepped floor plans, per-department canopy and finishes, station maps, eight interpretive displays per department and machinery animations. Removed the unrelated overhead duplicate exhibition models. Active rooms retain the shared gallery construction system.
- The guide crew uses two locally hosted rigged assets with independent skeletons and alternating uniforms, plus an observatory helmet, lowered animation culling risk, fallback silhouettes and short patrols inside reserved collision footprints. Dialogue triggers robot gestures. Human idle and conversation use posed movement around the walk cycle. See [model credits](public/models/CREDITS.md).
- Portal transfers now preserve the WebGL canvas. Department displays and GLBs load when needed. Gate lamps are instanced and reduced-motion viewing renders on demand. Graphics presets remain available.
- Remaining work includes a broader licensed character cast, richer walk/idle/talk animation libraries, higher-detail exhibit assets, and profiling on the target RTX 3050 laptop. No partner challenge completion is claimed.
- Verification: `npm ci`, `npm test` (14/14), `npm run lint` and `npm run build` passed. Final Chromium smoke pass exercised all eight departures and returns through navigation and all 32 directory dialogues without page or console errors. Canvas checks covered all eight physical gate and return pairs and one direct 3D NPC interaction. Browser walking reached a rear station and the main installation; the unit suite verifies all 80 destination routes. [Screenshots and test scope](docs/production-museum/README.md).
- Performance: one 4-second sample in Technology with animations enabled recorded 3.9 rAF callbacks per second at Medium (900 × 540 canvas) and 1.5 at Low (675 × 405 canvas) on software-rendered SwiftShader. These short, variable samples measure the cloud browser and do not establish GPU performance or a preset ranking. The entry JavaScript chunk is about 1.31 MB minified (368 KB gzip), so Vite's size warning remains. The lazily loaded department displays add about 84 KB minified (25 KB gzip).

## Brandak MEMENTO
- [x] Two genuine customized Brandak exports integrated in Guide and Memories; search empty state repurposed as a missing memory mission.
- [x] MEMENTO visible branding and explanatory note in docs/brandak.md.
- [x] Third genuine onboarding export integrated in first-visit Welcome dialog, reopenable from header.
- [ ] Browser validation, deployment, public URL and matching evidence.

## MEMENTO final polish

- Created `feature/final-polish` from merged Brandak baseline `0cf74d2`, which is tree-identical to `a0c06e8`. Preserved all three genuine Brandak exports byte for byte and retained the MEMENTO identity.
- Reduced the cast to one interactive guide per department. Added role-specific uniforms, grounded human idle and dialogue poses, and separate android patrol, turn and talking behavior inside reserved footprints. Trimmed the unused embedded texture from the local human GLB and updated the license register.
- Added content panels for every station including orientation points and flagship installations. Middle displays offer an on-demand model preview with a keyboard-operable rotation control. Refined representative models, reused geometry and materials, and instanced repeated model parts.
- Added station access to the 2D catalog, compacted the visitor controls, and restored automatic travel from a department to the unlocked Memory Vault. The active department stays isolated. Reflection quality follows the graphics preset and the legacy experience loads on request.
- `npm ci`, lint, 16 unit tests, and the production build passed. Chromium verified the 80 station panels, guide dialogues, physical portal pairs, mobile floor taps, keyboard movement, the three Brandak integrations, and the vault route. [Evidence and limitations](docs/final-polish/README.md).

## Station viewer interaction fix
- Restored direct orbit drag, scroll zoom and touch pinch for existing station previews. Added automatic model framing, reset and keyboard-operable rotate/zoom buttons. On-demand rendering and lazy loading are retained.
- Verified on local headless Edge (Climate Choices, accessible catalog): drag and wheel changed rendered canvas, Reset view restored identical screenshot, no runtime exceptions. Touch gestures and other station previews not separately browser-tested.

- Simplified model controls to Reset view only, retaining keyboard shortcuts, pointer orbit and wheel zoom. Added educational context for all 64 intermediate exhibits.

## Cinematic introduction and narrative continuity
- Added the project-provided 60-second film as a local first-visit intro with playback controls, autoplay and manual-play paths, skip, replay and an HTML story alternative. The museum bundle loads after the film or story is dismissed. The linked Brandak Welcome resumes the route into the Temporal Nexus.
- Connected the eight story memories to existing stations and their supporting exhibits. Adapted the restoration robot, ocean cleanup, microgrid and vertical-farm models. Story tracking is separate from the eight existing department fragments.
- Preserved the orbit viewer, historical archive, all departments and genuine Brandak exports. [Narrative audit and browser evidence](docs/narrative-audit.md).
