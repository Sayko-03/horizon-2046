# MEMENTO final polish verification

Base revision `0cf74d2` contains Brandak commit `a0c06e8` with an identical tree. The three genuine Brandak exports are byte-for-byte identical to the baseline.

## Browser captures

Production build in Chromium with WebGL on SwiftShader. Desktop galleries use a 900 × 540 browser viewport with Low graphics and reduced motion. Mobile is Chromium touch emulation at 390 × 760.

| Department | Screenshot |
| --- | --- |
| Technology | [Human Intelligence](01-technology.jpg) |
| Medicine | [Human Health](02-medicine.jpg) |
| Environment | [Planet Earth](03-environment.jpg) |
| Space | [Beyond Earth](04-space.jpg) |
| Society | [Human Together](05-society.jpg) |
| Energy | [Powering Tomorrow](06-energy.jpg) |
| Transport | [Moving Humanity](07-transport.jpg) |
| Smart Cities | [Living Cities](08-smart-cities.jpg) |

[Welcome](brandak-welcome.jpg) · [Explorer Guide](brandak-guide.jpg) · [Memories](brandak-memories.jpg) · [Station model inspector](station-robotics.jpg) · [NOVA](guide-0.jpg) · [Commander Vega](guide-3.jpg) · [Mobile department](mobile-gallery.jpg) · [Mobile catalog](mobile-catalog.jpg)

## Coverage

- Chromium opened all 80 station panels from the 3D directory and checked their titles and descriptions. It opened the Robotics model inspector and rotated the model using the keyboard. A separate run clicked the Intelligence Core directly in the scene.
- All eight guide dialogues and answers opened from the directory. NOVA and Commander Vega also opened by direct canvas clicks. All eight physical entry and return portal pairs passed.
- NOVA activated Idle, Walking, Wave and resumed Walking in an instrumented Chromium run. A separate production capture test verified that the guide region moved in normal motion and stayed still with reduced motion.
- The genuine Welcome, Guide and Memories images decoded in Chromium. Recover Memory navigated to the first missing department. Visiting and inspecting one collection exhibit per department unlocked the Memory Vault. Passport progress, Timeline filtering, Quiz answers, each graphics setting, and keyboard focus restoration in the catalog were checked.
- The 80 station routes, NPC collision footprints, rig files, station record coverage and chronological labels are covered by the automated suite. A per-station physical mouse raycast was not performed.
- Mobile emulation passed tap-to-walk and return at 390 px. Keyboard movement resumed afterward. A secondary browser run visited the unlocked vault from Medicine, arrived in the Nexus, and opened the vault by canvas click.
- The clean smoke run reported no page errors, browser console errors or failed network requests on the exercised routes.

## Performance

Both samples use one Chromium tab, the Technology arrival view, animations enabled, Low graphics, a 600 × 360 WebGL surface and approximately 4.5 seconds on SwiftShader. Instrumentation counts WebGL draw submissions and browser animation callbacks. These are brief cloud measurements. Target RTX 3050 performance remains unverified.

| Measure | Brandak baseline | Final polish |
| --- | ---: | ---: |
| Animation callbacks/s | 6.87 | 14.21 |
| Draw submissions/rendered frame | 157 | 148 |
| Local human rig | 438,044 bytes | 280,764 bytes |

NPCs are based on two shared rigs with custom clothing colors and distinct roles. The two android guides patrol and gesture. Human specialists stay at their posts and gesture with planted feet. A detailed motion-capture review and a real mobile or student-laptop GPU run remain open. Most models are original illustrative geometry, with selective refinements to exhibit silhouettes and finishes. Vite still warns about the main JavaScript chunk size.
