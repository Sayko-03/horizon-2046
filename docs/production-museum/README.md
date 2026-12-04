# Production museum browser evidence

Production build, headless Chromium with WebGL 2 via SwiftShader. Department captures use a 900 × 540 browser viewport with reduced motion and Low graphics. The separate in-scene robot capture uses Medium. The captures show the default perspective after transfer, plus a close-up and an opened dialogue.

| Location | Capture |
| --- | --- |
| Temporal Nexus | [Nexus](00-nexus.jpg) |
| Technology & AI | [Technology](01-technology.jpg) |
| Medicine & Health | [Medicine](02-medicine.jpg) |
| Environment | [Environment](03-environment.jpg) |
| Space Exploration | [Space](04-space.jpg) |
| Society & Education | [Society](05-society.jpg) |
| Energy | [Energy](06-energy.jpg) |
| Transportation | [Transport](07-transport.jpg) |
| Smart Cities | [Smart Cities](08-smart-cities.jpg) |
| Technology guide dialogue | [Dialogue and reply](09-dialogue.jpg) |
| Technology guide at Robotics Lab | [AX-07 in the scene](10-npc.jpg) |

The Chromium smoke run visited all eight departments through the navigation, exercised all 32 directory dialogues and a reply per dialogue, and returned to the Nexus each time. Separate canvas controls probed all eight gate and return pairs and clicked AX-07 in the scene. Smart Cities was verified separately after a miss during the sequential pointer run. The reduced-motion department map also walked to the rear Ethics Lab stop and back to the Intelligence Core. `npm test` checks routes to every station, exhibit inspection range, collision footprints and both model binaries.
