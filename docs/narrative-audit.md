# MEMENTO cinematic narrative audit

## Source and delivery

The project-provided `memento-intro (4).mp4` is the compressed copy supplied for this branch. The larger WhatsApp attachment exceeded the workspace transfer limit. The delivered copy keeps the original French narration and soundtrack, the 60.01-second duration, 16:9 framing, and 1280 × 720 video at 30 fps. English tracks cover narration and on-screen story text. Read the story offers an HTML alternative to both tracks.

| Input or output | Encoding | Size |
| --- | --- | ---: |
| Supplied compressed copy | 720p H.264 and stereo AAC | 22,125,601 bytes |
| Hosted museum asset | 720p H.264 and stereo AAC with the MP4 index before the media | 13,248,599 bytes |

The film was reviewed across its duration using two-second frame samples, finer frame checks around the memory sequence, full-track local French speech recognition, and comparison of the chapter text with the narration. The film starts in Tunisia before Nuit de l’Info, travels from 2026 to a planted 2046 city, shows the fictional 2027–2038 archive and eight memory cards, loses the temporal connection, and returns to 2026. The localized tracks add English text without replacing the AAC recording. A full-frame comparison of the compressed input and encoded output measured SSIM 0.982. No external runtime service is used. Encode a replacement source with `scripts/encode-intro.sh`.

## Eight story memories

The time in the first column is a verified on-screen sample within each card rather than an exact cue boundary. Every primary station and the film's 2046 timeline entries are labeled **Future fiction**. Related stations retain their own historical, concept, or fictional labels. Opening a story station records story discovery without changing the existing department fragment and Vault requirements.

| Memory in the film | Department and exact primary station | Associated 3D model | Available interaction | Implementation and verification |
| --- | --- | --- | --- | --- |
| 01 Responsible AI · 0:29 | Technology · Ethics Lab | Balance scales | Open from Memories or Timeline, orbit the scales, and follow the link to Human-AI Collaboration | Audits, explainability, human override and disinformation response added; station and preview checked in Chromium |
| 02 Restoration Robots · 0:31 | Environment · Habitat Restoration Robots | Tracked planting rover with a sensor mast, planting tool and seedlings | Inspect the model or walk to the station | Existing biodiversity station adapted; native species, monitoring and field oversight explained; station and preview checked |
| 03 Shared Energy · 0:33 | Energy · Smart Grid | Neighborhood microgrid with solar array, wind turbine, battery, distribution lines and homes | Orbit the system, and follow links to Wind Laboratory, Solar Array and Battery Storage | Distribution model added; storage, essential services and communal allocation explained; station and preview checked |
| 04 Healthcare for Everyone · 0:35 | Medicine · Diagnostic Imaging | Scanner ring and patient bed | Inspect the scanner and open Remote Care, Welcome Clinic and Genome Lab | Connected clinical follow-up, accessible screening and service access; station and preview checked |
| 05 Vertical Farms · 0:37 | Smart Cities · Vertical Farms | Three stacked growing trays, lamps and a shared water line | Orbit the rack and follow the link to Water Systems | Replaced horizontal greenhouse model; recirculation, light and resource trade-offs explained; station and preview checked |
| 06 Restored Oceans · 0:39 | Environment · Ocean Restoration | Surface cleanup vessel with guide booms and a debris basket | Orbit the vessel and read how cleanup and habitat restoration work together | Surface collection replaces the generic submersible; separate habitat assessment and restoration described; station and preview checked |
| 07 Inclusion and Education · 0:41 | Society · Accessible Design | Adaptive workstation | Inspect the model and open Open Education, Immersive Learning and Language Exchange | Added offline, language and disability access context; station and preview checked |
| 08 Connected Communities · 0:42.5 | Society · Collaborative Studio; Smart Cities · Urban Design Desk | Shared worktable and neighborhood planning table | Inspect both stations and follow the link to Knowledge Network | Cooperative planning, mutual aid and accessible participation explained; primary preview and Smart Cities link checked |

## Crises and corresponding stations

- **Record heatwaves:** Smart Grid explains power for essential cooling; Smart Cities’ Green Roofs and Environment’s Climate Choices cover adaptation.
- **Flooding and water shortages:** Habitat Restoration Robots explains post-flood monitoring; Water Cycle covers runoff and storage, and Water Systems and Vertical Farms cover retention, water reuse and plant production.
- **Disinformation:** Ethics Lab and Human-AI Collaboration connect source checks, explainability and accountability to human review.
- **Digital divides:** Accessible Design, Open Education, Immersive Learning and Language Exchange connect accessible and adaptable resources to practical learning. Remote Care also explains alternatives when digital access is limited.

## Browser evidence

Captured using the production build in Chromium. The [cinematic evidence folder](cinematic-intro/) contains the city reveal, temporal transition, Brandak Welcome, and the eight station model panels. Each model keeps the existing direct orbit controls and Reset view. No Brandak export files changed.

- `npm ci`, `npm run lint`, all 18 automated tests, and `npm run build` passed. Vite still warns about the separately loaded museum chunk.
- Desktop Chromium checked first-visit playback, mute/unmute, native media controls, regular end-of-video handoff after seeking near the end, Escape, Skip, replay, injected autoplay denial and the manual Play fallback, and immediate access after an intentionally blocked video request. No museum bundle or canvas loaded during the first-visit intro.
- At a 390 × 760 emulated mobile viewport, Chromium played all 60.01 seconds without seeking, loaded the English narration captions, and opened Welcome automatically. The HTML story alternative works with touch and without a museum canvas. Native iOS Safari and Android devices were not tested.
- Browser coverage includes all eight story links and model previews, a cross-department route, drag and wheel contrast plus exact Reset view on the Ethics Lab model, Timeline filtering, Passport story totals, saved fragment preservation, and the genuine Brandak images and Recover Memory entry point. No uncaught page errors were recorded in the exercised routes.
