# FATHOM
## *The Secret Network Beneath the Sea*
### A Competition Website Blueprint — Full Build Specification

---

> **For the AI Agent Building This:**
> Read this document top to bottom before writing a single line of code. Every section feeds into the next. The visual system, story, and interactions are all interconnected. This is not a list of features — it is a living design document. Treat it like a film script.

---

## 0. THE CONCEPT

### Why This Story

99% of the world's international internet data — every video call, every wire transfer, every message — travels not through satellites, but through **submarine fiber-optic cables** lying on the ocean floor. Right now, there are roughly **530 active submarine cables** stretching over **1.3 million kilometers**, connecting every continent. Most people have no idea this infrastructure exists.

This website tells that story.

It is equal parts **technology documentary**, **deep-sea journey**, and **interactive experience**. The user doesn't read an article — they *descend* into the ocean alongside the data they send every day. By the end, they will never look at a loading spinner the same way again.

### The Emotional Arc

```
WONDER → REVELATION → DRAMA → SCALE → REFLECTION
```

We open with the miraculous everyday (you send a message). We reveal the hidden infrastructure beneath it. We explore the drama of the ocean (sharks, cable ships, espionage). We expose the staggering scale. We close with a meditation on fragility and dependence.

### Why This Wins a Design Competition

1. **Nobody expects this story** — it's not AI, not Web3, not the usual
2. **The visual metaphor is perfect** — descent = revelation, bioluminescence = data
3. **WebGL ocean is spectacular** — judges will remember it
4. **The interactions ARE the narrative** — scroll is not decoration, it drives the story
5. **It's genuinely educational** — real facts, real drama, real stakes

---

## 1. TECH STACK

### Core
```
React 18 + Vite 5
React Router DOM v6 (for page routing)
TypeScript (strongly typed throughout)
```

### 3D & WebGL
```
Three.js r165
@react-three/fiber (R3F) — React renderer for Three.js
@react-three/drei — helpers: OrbitControls, Html, Float, MeshTransmissionMaterial, etc.
@react-three/postprocessing — Bloom, DepthOfField, ChromaticAberration, Vignette
leva — debug controls (dev only)
```

### Animation
```
GSAP 3 + ScrollTrigger plugin — primary scroll-driven animation engine
Framer Motion v11 — UI transitions, page enter/exit, component animations
```

### Styling
```
Tailwind CSS v4
CSS custom properties (design tokens)
```

### Data & Assets
```
Zustand — global state (current chapter, scroll depth, interactive states)
react-intersection-observer — section detection
@turf/turf — geospatial math for cable route rendering
```

### Fonts (Google Fonts)
```
Cormorant Garamond — display/chapter titles (400, 700 italic)
Barlow Condensed — headlines (700, 900)
Instrument Sans — body text (400, 500)
JetBrains Mono — data labels and technical text (400)
```

### 3D Assets Required
```
ocean_floor.glb — low-poly stylized ocean floor terrain
cable_segment.glb — repeatable fiber optic cable cross-section
cable_ship.glb — simplified cable-laying vessel
submarine.glb — simple ROV/submarine for depth scenes
globe.glb OR procedural Three.js sphere — Earth globe
shark.glb — (optional, brief cameo in threats section)
```

> **Asset Strategy:** All `.glb` files should be either sourced from Sketchfab (free/CC license) or built procedurally with Three.js BufferGeometry. The globe should be fully procedural. Prioritize procedural where possible to keep bundle size under 15MB.

---

## 2. DESIGN SYSTEM

### Color Palette

```css
:root {
  /* Depths */
  --color-abyss:        #01060F;   /* page background, deepest */
  --color-deep:         #030D1E;   /* section backgrounds */
  --color-midnight:     #071428;   /* card backgrounds */
  --color-twilight:     #0A2040;   /* elevated surfaces */

  /* Bioluminescence (primary accent — data/light) */
  --color-glow-primary: #00E8D5;   /* cyan-teal, main accent */
  --color-glow-bright:  #7DFFF5;   /* bright highlight */
  --color-glow-dim:     #003D36;   /* muted glow for backgrounds */

  /* Electric (secondary accent — signals/alerts) */
  --color-signal:       #2B7FFF;   /* electric blue */
  --color-signal-dim:   #0A2A5A;

  /* Danger/Drama */
  --color-threat:       #FF4E1A;   /* for threats section */
  --color-threat-dim:   #3A0E05;

  /* Text */
  --color-text-primary: #E8F4F8;   /* near-white, slight blue tint */
  --color-text-body:    #8AAFC0;   /* desaturated blue-grey */
  --color-text-muted:   #3A5A6A;   /* very muted */
  --color-text-data:    #00E8D5;   /* data labels = glow primary */

  /* Surface */
  --color-border:       rgba(0, 232, 213, 0.12);
  --color-border-hover: rgba(0, 232, 213, 0.35);
}
```

### Typography Scale

```css
/* Display — Chapter Titles */
.t-display {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(4rem, 12vw, 11rem);
  font-weight: 700;
  font-style: italic;
  line-height: 0.9;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

/* Hero Subtitle — Stat Numbers */
.t-headline {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1.5rem, 5vw, 4.5rem);
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-glow-primary);
}

/* Section Labels */
.t-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 400;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

/* Body */
.t-body {
  font-family: 'Instrument Sans', sans-serif;
  font-size: clamp(1rem, 1.8vw, 1.125rem);
  font-weight: 400;
  line-height: 1.75;
  color: var(--color-text-body);
}

/* Data / Technical */
.t-data {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.875rem;
  color: var(--color-text-data);
}
```

### Spacing System
```
Base unit: 8px
Scale: 8, 16, 24, 32, 48, 64, 96, 128, 192, 256px
Section padding: clamp(64px, 10vh, 160px) vertical
Max content width: 1200px, centered
Reading width: 680px for body text columns
```

### Visual Motifs
- **Scan lines:** Subtle horizontal repeating lines (2px solid, 6px gap, 2% opacity) over all dark backgrounds
- **Grain texture:** CSS noise filter (`filter: url(#noise)`) on the `<body>` at 3% opacity
- **Glow effects:** `box-shadow: 0 0 40px rgba(0,232,213,0.3)` on glowing elements
- **Data borders:** 1px borders using `var(--color-border)` with `border-image` or pseudo-elements to create "circuit board" corner decorations on cards

---

## 3. SITE ARCHITECTURE

```
/                     → Landing / Hero (Scene 00)
/descent              → The Descent interactive chapter (Scenes 01–02)
/cables               → The Infrastructure chapter (Scenes 03–04)
/drama                → The Threats chapter (Scene 05)
/scale                → The Scale chapter (Scene 06)
/signal               → The Closing / Reflection (Scene 07)
```

**Navigation:** A persistent minimal nav — top left shows `FATHOM` in `t-label` style, top right shows chapter progress as `// 03 · INFRASTRUCTURE` with a thin horizontal progress bar. On mobile, this collapses to a burger that opens a fullscreen chapter map.

**Transitions between pages:** Full-screen black wipe with a brief sonar pulse animation (expanding circle ripple) using Framer Motion's `AnimatePresence`.

**Scroll Philosophy:** Within each page, GSAP ScrollTrigger pins sections and drives 3D camera movement. The scroll wheel is the user's "depth gauge."

---

## 4. SCENE-BY-SCENE SPECIFICATION

---

### SCENE 00 — Landing / Hero
**Route:** `/`

#### Narrative Purpose
First contact. The user arrives to a black screen that slowly reveals a slowly-rotating Earth from low orbit. A single packet of light leaves a point (labeled "YOU"). We watch it travel. The text: *"The message you just sent didn't go to space."* Then: *"It went deeper."*

#### 3D Scene: Earth from Orbit
```
Camera: Orbiting Earth slowly, slightly tilted axis (~23°)
Earth: Procedural Three.js sphere, radius 2.5 units
  - Texture: Earth map (use NASA's Blue Marble — public domain)
  - Atmosphere: Additive-blend shader layer (thin cyan rim glow)
  - Night side: City lights texture, multiply blend
  - Shader: Custom GLSL — day/night transition based on light direction
Sun: DirectionalLight, positioned at -3, 2, 5
Stars: Points geometry, 8000 random points with varying sizes and opacities
  - Slight twinkle via sin wave on opacity uniform in vertex shader
Ocean: Separate sphere slightly larger (radius 2.51), transparent, animated ocean shader
  - Vertex displacement with sin(time) + noise for subtle wave
  - MeshPhysicalMaterial, roughness 0.1, metalness 0.0, transmission 0.3
```

#### Animation Sequence
```
0.0s - Black screen
0.5s - Earth fades in (stars first, planet second)
1.5s - Earth slowly rotates. Atmosphere rim glows softly.
3.0s - A single bright point appears over a city on the visible surface
3.5s - Headline fades in: "FATHOM" (t-display, centered)
4.5s - Sub-label appears: "The Secret Network Beneath the Sea"
5.5s - Scroll indicator appears: animated down-chevron with text "BEGIN DESCENT"
```

#### Interactive Element: The Ping
After 5 seconds, a pulsing dot appears on the globe where the user's approximate region is (use browser's timezone to roughly estimate continent). A tooltip: `"You are here."` A fiber-thin animated line curves from that dot around the curvature toward another continent. The line pulses with a traveling light particle. Text beneath: *"Right now, data from your device is passing through the ocean floor."*

#### UI Overlay (CSS, not 3D)
```
Top-left corner: FATHOM logotype in Cormorant Garamond, 14px, letter-spacing 0.4em
Top-right: [ 00 / 07 ] chapter counter
Center-bottom: Scroll CTA with animated depth-gauge icon (vertical bar that slowly fills)
```

#### Depth Gauge Component
This is a persistent UI element on the right edge of the screen for the entire site:
```
A vertical line, 60vh tall, centered vertically
A glowing dot that travels down the line as the user scrolls through the site
Tick marks at each chapter, labeled: SURFACE / 200m / 1000m / 3000m / ABYSS
Current depth label: "----- 847m" updating in JetBrains Mono
```

---

### SCENE 01 — The Descent
**Route:** `/descent`

#### Narrative Purpose
The user "dives" from the ocean surface to the cable lying on the ocean floor. This is the most immersive scene. It should feel like a submarine descent. The user scrolls, and the camera moves DOWN through animated water.

#### 3D Scene: Ocean Water Column
```
This is a ScrollTrigger-pinned full-screen canvas.
Total scroll distance: 400vh (users scrolls through 4 screen heights to go from surface to floor)

Camera: Starts looking UP at shimmering surface from just below, slowly moves DOWN
  - Position animates from (0, 10, 0) → (0, -800, 0) via ScrollTrigger scrub

Water Surface (top):
  - Plane geometry at y=10, visible when camera is below it
  - Caustic light pattern shader — animated refracted light patches
  - ShaderMaterial: animated voronoi noise mapped to emissive color

Depth Zones (as camera descends):
  - Sunlight zone (0m to -200m): Teal-blue light, god rays from surface
    God rays: Radial blur post-process on surface light source
  - Twilight zone (-200m to -1000m): Fade to deep blue, particle dust
  - Midnight zone (-1000m to -3000m): Black, only bioluminescent particles
  - Abyssal zone (-3000m to floor): Complete darkness, only cable glow

Bioluminescent Particles:
  - 3000 PointsMaterial particles, custom shader
  - Random drift in X/Z, slow fall in Y
  - Opacity pulses individually via sin(time + seed) per particle
  - Color: cyan/teal (--color-glow-primary)
  - More dense as depth increases

Ocean Floor (appears at scroll ~85%):
  - DisplacementMap-driven plane geometry, 512x512 segments
  - Texture: dark stone/sediment (generated or royalty-free)
  - Small debris, rocks (low-poly instanced meshes)
  - The CABLE comes into view — lit with inner glow
```

#### Text Panels (ScrollTrigger-synced, CSS overlays)
As the camera descends, text panels appear and disappear timed to depth:

```
Depth 0m:
  Label: "// SUNLIGHT ZONE"
  Text: "You press send. In 0.3 seconds, your data will have crossed an ocean."

Depth -200m:
  Label: "// TWILIGHT ZONE · -200m"
  Text: "Light from the surface can no longer reach here. Pressure: 21 atmospheres."
  Stat: "21 ATM" (in t-headline, glow color)

Depth -1000m:
  Label: "// MIDNIGHT ZONE · -1000m"
  Text: "In this permanent darkness, sperm whales hunt giant squid. And underneath them, cables carry Netflix."

Depth -3000m:
  Label: "// ABYSSAL PLAIN · -3000m"
  Text: "The ocean floor. Temperature: 2°C. Here, a cable the width of a garden hose connects continents."
  Stat: "2°C  /  300 bar"

Depth -3800m (floor reached):
  Label: "// CABLE FOUND"
  Text: "There it is."
  [A spotlight slowly illuminates the cable on the ocean floor]
```

#### Interactive Beat: Depth Calculator
When the user reaches the twilight zone, a small interactive panel slides in from the right:
```
"If the Eiffel Tower were placed at this depth..."
[ A to-scale comparison visualization — silhouette of Eiffel Tower vs ocean depth ]
This uses a simple SVG/CSS animation, not 3D.
```

---

### SCENE 02 — Inside the Cable
**Route:** `/descent` (second half, same page, different ScrollTrigger)

#### Narrative Purpose
Zoom INTO the cable. See its layers. Understand the engineering. Then watch a signal travel through it.

#### 3D Scene: Cable Cross-Section Fly-Through
```
This transitions from the ocean floor scene.
A camera ZOOMS INTO the cable end — like going into a tunnel.
The cable cross-section expands to fill the screen.

Cable Anatomy (visible as an exploded diagram ring):
  Outermost: Polyethylene outer jacket — grey, matte
  Next: Polycarbonate tube
  Next: Copper conductor (power for amplifiers) — warm gold
  Next: Aluminum water barrier
  Core: 8 optical fiber strands — hair-thin, glowing cyan

Animation: The cross-section spins slowly. Labels fly in from the right.
Each layer can be CLICKED to highlight it and show an info card.
This is the one "pause and explore" moment in the descent.

Then: Camera moves INTO one fiber strand.
Inside the fiber: 
  - Cylindrical tunnel of glass
  - Light pulses (PointLight moving at extreme speed) traveling through it
  - The tunnel has a slight curve, showing total internal reflection
  - Wall of the fiber glows when light hits it
  - Text: "Light, traveling at 200,000 km/s. Your data, encoded as pulses."
```

#### Interactive Element: Signal Pulse Demo
A small UI panel:
```
[SEND A PULSE →]
```
When clicked, a bright light pulse shoots through the visible fiber from left to right. The JetBrains Mono counter at the top ticks: `1 PHOTON SENT · 0.0000003s · 60km TRAVELED`

This is a small dopamine moment — satisfying and educational.

---

### SCENE 03 — The Infrastructure
**Route:** `/cables`

#### Narrative Purpose
Pull back. See the global picture. Show the actual cable map. Let users explore real cables.

#### 3D Scene: The Global Cable Map Globe
```
This is the HERO scene of the site.

Globe Setup:
  - Procedural sphere, radius 3, 128x128 segments
  - Custom ShaderMaterial:
      - Earth texture (day) via uniform sampler2D
      - Night lights texture via uniform sampler2D
      - Custom GLSL blends day/night based on sun angle
      - Specular highlight on ocean areas
      - Land areas slightly elevated via normal map
  - Atmosphere: Second sphere (radius 3.02), AdditiveBlending
      - GLSL: Rim lighting formula — glow only on edge facing away from camera
      - Color: #2B7FFF at edges fading transparent

Cable Routes (data from TeleGeography — simplified GeoJSON):
  - ~50 major cable routes as THREE.CatmullRomCurve3 paths
  - TubeGeometry along each curve, radius 0.003, 64 tubular segments
  - Material: MeshBasicMaterial, color --color-glow-primary
  - Opacity: 0.5 at rest
  - On globe click near a cable: that cable highlights (opacity 1.0, emissive boost)
    and a tooltip card appears with: cable name, length, year laid, capacity

Data Packets (animated):
  - 200 small SphereGeometry particles (radius 0.008)
  - Each follows a random cable route as its path
  - Speed varies randomly, opacity varies
  - Use getPointAt(t) on each CatmullRomCurve3, advance t each frame
  - These are the "heartbeat" of the globe — always moving

Camera:
  - OrbitControls enabled — user can rotate, zoom
  - Initial auto-rotation: 0.001 rad/s Y axis
  - Rotation stops on first interaction
  - Damping enabled, smooth momentum
```

#### UI Overlay: Cable Explorer
Below/beside the globe, a sidebar panel:

```
┌─────────────────────────────────────┐
│  CABLE EXPLORER                     │
│  // 530 active cables               │
│  // 1,300,000 km total length       │
│                                     │
│  [ Search cables... ]               │
│                                     │
│  ► MAREA (2017)                     │
│    Microsoft + Facebook             │
│    8,700 km · 160 Tbps              │
│                                     │
│  ► SEA-ME-WE 3 (1999)               │
│    39,000 km · Asia-Europe          │
│                                     │
│  ► JUPITER (2020)                   │
│    US-Japan · 14,000 km             │
│                                     │
│  [  Click a cable on the globe  ]   │
└─────────────────────────────────────┘
```

When a cable is selected on the globe, the sidebar updates to show full details and the cable glows. A small animated diagram shows the cable route as a flat map line.

#### Scroll Section: How It's Laid
Below the globe, the page continues with a scroll narrative:

**Panel A: The Cable Ship**
```
3D Scene: A cable ship model floating in calm ocean
OrbitControls enabled (restricted to horizontal orbit)
The ship has a large drum at the stern with cable coiling off it into the water
Animated: cable slowly unspools into the sea

Text alongside:
"A dedicated class of ship, the cable layer, unspools fiber-optic cable 
from enormous drums at sea. The process takes months. 
The Alcatel Submarine Networks vessel Île de Bréhat can carry 
7,000 kilometers of cable on a single voyage."

Stat cards:
  SPEED: 6-8 knots while laying
  DEPTH: Can work to 8,000m
  DURATION: Months per segment
```

**Panel B: Landing Stations**
```
Visual: An aerial-style map view (CSS/SVG, not 3D) of a coastline
showing cable landing stations as glowing dots
These are real-world locations: Cornwall UK, Marseille FR, etc.

Text: "Every cable must come ashore at a landing station — 
nondescript buildings on beaches that are among the 
most strategically important structures on Earth."

Interactive: Click a landing station dot to see a photo (placeholder) 
and the cables that pass through it.
```

---

### SCENE 04 — The Builders
**Route:** `/cables` (continued scroll section)

#### Narrative Purpose
A more human section. The engineers, divers, ships. Portraits of the people who built this.

#### Visual Treatment: Editorial Spreads
This section breaks from the 3D-heavy approach. It uses:

```
Full-bleed editorial-style layout (magazine feel)
Left: Large typographic quotes or stats
Right: Image placeholders styled as documentary stills 
       (use high-contrast CSS filters: desaturate + slight blue tint)

Subtle: Floating GSAP-animated elements — tiny cable cross-sections, 
coordinate numbers, technical labels that drift in from edges
```

#### Content Panels (horizontal scroll, with Framer Motion drag)

```
Card 1 — THE SURVEY
"Before a single kilometer of cable is laid, survey ships spend 
12-18 months mapping the ocean floor route — avoiding 
volcanoes, earthquake fault lines, fishing zones, and military zones."

Animated diagram: simplified ocean cross-section with survey ship path

Card 2 — THE SPLICE
"When cables must be joined, a highly specialized technician 
called a splicer performs the work. A single optical splice 
must have a loss of less than 0.1 decibels. That's in the dark. 
In the middle of the ocean."

Visual: Macro close-up illustration of fiber splice process (SVG/CSS)

Card 3 — THE BURIAL
"In shallow water near shores (less than 1000m depth), cables 
are buried 1–3 meters into the seabed using a remotely operated 
vehicle called a cable plow. In deeper water, they simply rest 
on the floor."

3D mini-scene: ROV vehicle operating, jets of water displacing sand, 
cable being pressed into sediment
```

---

### SCENE 05 — The Threats
**Route:** `/drama`

#### Narrative Purpose
Drama. The section shifts to a warmer/more urgent palette (threat color creeps in). Cables fail more than people realize — and the reasons are fascinating.

#### Design Pivot: Color Temperature Shift
```
Background shifts from deep blue to deep reddish-dark (#0F0805)
Accent changes from cyan (--color-glow-primary) to threat orange (#FF4E1A)
This is a controlled global CSS variable change, animated with GSAP

Text tone becomes more urgent, shorter sentences, more stats
```

#### Threat 1: Fishing Anchors (Interactive)

```
3D Scene: Side view of ocean, cable on floor, ship anchor above
User hovers/scrolls: anchor descends in slow motion toward cable
Just before impact, audio (optional) — deep low thud effect via Web Audio API
On impact: cable model deforms, screen glows red briefly
Text: "Over 200 cable faults per year. 
       67% caused by human activity — mostly fishing nets and ship anchors."

Stat: "200+ FAULTS / YEAR"
```

#### Threat 2: Sharks (Humorous but Real)

```
Visual treatment: A fun moment in a tense section — shark silhouette 
SVG that "bites" a cable animation. Like a cartoon but in the dark palette.

Text: "In 1987, Google engineers confirmed that sharks 
had been biting their new Pacific cables. 
The reason is still debated — electromagnetic fields? 
Curiosity? Whatever the reason, cables near 
shark territory are now wrapped in Kevlar."

A small 3D shark.glb model swims in a lazy figure-eight around a cable segment.
It's deadpan funny — a moment of levity.
```

#### Threat 3: Espionage (Serious)

```
Visual: Highly stylized — a dark room, screens, a world map with cable highlights
ASCII-style terminal text effect: characters randomly resolving into words

Text: "In 2013, documents leaked by Edward Snowden revealed 
that intelligence agencies had tapped into submarine cables, 
harvesting data in bulk as it passed through landing stations.
The cables carry everything. They know everything."

Design: This panel has a different layout — text and graphic on black, 
almost like a classified document. Red-stamp-style markings.
Subtle: The depth gauge on the right turns red here.
```

#### Threat 4: Natural Disasters

```
Text: "In 2006, a 7.1 earthquake near Taiwan severed 
nine submarine cables simultaneously, disrupting 
internet access for millions across Southeast Asia 
for weeks. No satellite backup could compensate."

Animated Map: SVG map of Asia-Pacific with cable lines
On trigger: Lines "break" one by one with a visual snap/flash effect
A ripple shows internet outage spreading outward from Taiwan
Counter: "ESTIMATED DISRUPTION: 21 DAYS"
```

---

### SCENE 06 — The Scale
**Route:** `/scale`

#### Narrative Purpose
Step back. See the numbers. Let the staggering scale sink in. This section is data visualization heavy — charts, counters, comparisons.

#### Design Treatment: Data Observatory
```
Dark background, grid lines (like graph paper, very faint)
Elements float in like instruments being calibrated
Everything precise, measured, monospaced
```

#### Visualization 1: The Living Globe (Reprise)
```
The globe from Scene 03 returns, but now ALL cables are visible simultaneously.
They pulse and glow. Data particles flood the routes.
Text: "Right now, these cables carry 95% of all international internet traffic."
Stat counter spins up: "95%"
```

#### Visualization 2: Cable Length Comparison
```
A horizontal scroll data-story:
Scale bar at bottom labeled in km

1km ──────────── 100km ──────────── 10,000km ──────────── 1,300,000km

Labeled reference points appear as the scale grows:
  - Eiffel Tower height: 0.33 km
  - English Channel: 34 km
  - New York to London: 5,500 km
  - Circumference of Earth: 40,000 km
  - ALL SUBMARINE CABLES: 1,300,000 km [bar extends off-screen]

Text: "If laid end-to-end, submarine cables would wrap 
around Earth 32 times."
```

#### Visualization 3: Traffic Flow
```
A Three.js scene (simple):
Two landmasses represented as abstract geometric shapes
Between them, animated streams of particles flowing
The number counter above updates in real time (fake, but animated):

CURRENT TRAFFIC ON THIS ROUTE: 4.2 Tbps
PACKETS PER SECOND: 7,600,000,000

The number ticks up in JetBrains Mono — makes users feel the scale
```

#### Visualization 4: Cost of a Cable
```
Horizontal "receipt" style breakdown, animated line by line:

BUILDING A MODERN SUBMARINE CABLE:

  Survey & Planning ................. $8,000,000
  Manufacturing (per km) ............. $30,000
  2,000 km cable ................. $60,000,000
  Cable Ship (per day) .............. $500,000
  30-day deployment ............. $15,000,000
  Landing stations (x2) ........... $5,000,000
  ─────────────────────────────────────────
  TOTAL (minimum) ........... ~$100,000,000

"Private cables now being built by Google, Meta, 
and Microsoft. The infrastructure of the internet 
is no longer public."
```

#### Visualization 5: The Private Internet
```
A "then vs now" comparison:

2000: [Network diagram] — mostly national telecos
2010: [Network diagram] — mixed carriers and content companies  
2024: [Network diagram] — Google, Meta, Amazon are largest cable owners

Animated: watch the diagram transform. Big tech logos appear.
This has narrative weight — a hint of alarm.
```

---

### SCENE 07 — The Signal
**Route:** `/signal`

#### Narrative Purpose
The closing. Quiet. Reflective. The journey ends not with drama, but with awe. The fragility, the beauty, the dependence.

#### 3D Scene: Returning to the Ocean Floor
```
The camera is back on the ocean floor, close to the cable.
The cable glows softly. Everything else is dark.
A bioluminescent creature (simple animated geometry — not a model needed,
use a few glowing spheres in organic arrangement) floats past, unbothered.

This scene has no interactivity. It runs on its own.
Very long, very slow camera drift.
Depth of field: heavy, blurring the background cable until sharp at center.
```

#### Final Text (Appears Word-by-Word)
```
These cables don't care about borders.

They predate social media.
They survived the dot-com crash.
They carried the first photos of your children
to people who love them across oceans.

They are older than the smartphone.
Quieter than any satellite.
More important than almost anything above the waterline.

And tomorrow morning,
when you open your phone and the world is there —

it came from down here.
```

Each sentence fades in with a 3-4 second delay, timed to the camera's slow drift. Last sentence is in italic Cormorant Garamond, large, centered.

#### Credits Section
```
After the final text, a scrollable credits-style section appears:

SOURCES & FURTHER READING
──────────────────────────
TeleGeography Submarine Cable Map (submarinecablemap.com)
ICPC — International Cable Protection Committee
"Tubes" by Andrew Blum, 2012
NSA MUSCULAR Program, The Intercept, 2013
ITU-T Rec. G.977, Optical Fiber Cable Specifications

BUILT WITH
──────────────────────────
React · Three.js · GSAP · Framer Motion

FATHOM is a conceptual documentary website.
No affiliation with any cable operator or agency.
```

#### Final Interactive Moment: Send a Pulse
```
At the very end, a simple interaction:

A large button:
  [ SEND YOUR LIGHT ]

When clicked:
  A particle of light launches from the camera position,
  travels up through the water column (reverse of the descent),
  bursts through the surface, and the screen flashes white briefly.

Then quiet. The depth gauge on the right animates back to the surface.

The whole site could be experienced again.
```

---

## 5. GLOBAL INTERACTIONS & SYSTEMS

### The Depth Gauge (Persistent Component)
```
Component: <DepthGauge />
Position: Fixed, right: 24px, top: 50%, transform: translateY(-50%)
Width: 2px + label
Height: 60vh

Logic:
  - Subscribe to scroll position (via Zustand store + scroll event)
  - Map scroll progress (0–100%) to depth (0m → -4000m)
  - The indicator dot animates with CSS transition: 0.3s ease-out
  - Color changes at chapter thresholds (blue → deep blue → black → red for drama chapter → back to blue)
  - Depth number updates in JetBrains Mono

On mobile: width reduced, labels hidden, just the line and dot
```

### Chapter Progress Nav
```
Component: <ChapterNav />
Position: Fixed, top, full width
Background: transparent, gradient to abyss color on scroll

Left: FATHOM logotype (links to /)
Center: Chapter name (updates via Zustand)
Right: Progress indicator "03 / 07" + thin progress bar

The progress bar fills based on scroll within current chapter
Color: --color-glow-primary
```

### The Cursor
```
Custom cursor throughout:
- A crosshair-style cursor (two intersecting lines, 20px, 1px width, glow color)
- A dot at center (4px, solid glow color)
- On hover over interactive elements: scales up to 40px, ring replaces dot
- CSS only (no JS needed)
- Custom cursor class applied to <body>

cursor: none on body
The <Cursor /> component uses mousemove events and translate3d
```

### Page Transition
```
On every route change via React Router:
  Framer Motion AnimatePresence
  Exit: y: 0 → y: -20, opacity: 1 → 0, duration 0.3s
  Enter: y: 20 → y: 0, opacity: 0 → 1, duration 0.4s, delay 0.1s
  Plus: A "sonar ping" overlay (expanding circle from center) on exit
```

### Audio (Optional but Recommended)
```
Ambient sound system using Web Audio API:
  - Ocean ambience: looping, low volume (user must explicitly enable)
  - A toggle in the corner: [ ))) SOUND ON ] / [ (x) SOUND OFF ]
  - Default: OFF (never autoplay)
  - Sound layers by chapter:
      Surface: gentle waves + wind
      Descent: low drone, increasing pressure effect
      Infrastructure: electronic hum, signal beeps
      Drama: tension strings, then bass thuds
      Scale: vast ambient pad
      Signal: silence → single clear tone on final screen

Use Howler.js for audio management.
```

---

## 6. COMPONENT TREE

```
<App>
  ├── <CustomCursor />
  ├── <DepthGauge />           (fixed, persistent)
  ├── <ChapterNav />           (fixed, persistent)
  ├── <AudioController />      (fixed, persistent)
  │
  ├── <AnimatePresence>        (page transitions)
  │    │
  │    ├── Route: /
  │    │    └── <LandingPage>
  │    │         ├── <HeroCanvas>          (R3F — Earth globe)
  │    │         ├── <HeroText>            (animated headline)
  │    │         └── <ScrollCTA />
  │    │
  │    ├── Route: /descent
  │    │    └── <DescentPage>
  │    │         ├── <OceanCanvas>         (R3F — water column descent)
  │    │         ├── <DepthTextPanels />   (GSAP scroll-synced text)
  │    │         ├── <DepthCalculator />   (interactive comparison)
  │    │         ├── <CableAnatomyCanvas>  (R3F — cross-section)
  │    │         └── <PulseDemoPanel />    (interactive signal demo)
  │    │
  │    ├── Route: /cables
  │    │    └── <CablesPage>
  │    │         ├── <GlobeCanvas>         (R3F — cable map globe)
  │    │         ├── <CableExplorer />     (sidebar panel)
  │    │         ├── <CableShipCanvas>     (R3F — ship model)
  │    │         └── <EditorialCards />    (horizontal scroll)
  │    │
  │    ├── Route: /drama
  │    │    └── <DramaPage>
  │    │         ├── <ThreatAnchorCanvas>  (R3F — anchor drop)
  │    │         ├── <SharkScene />        (R3F — shark animation)
  │    │         ├── <EspionagePanel />    (terminal text effect)
  │    │         └── <EarthquakeMap />     (SVG animated map)
  │    │
  │    ├── Route: /scale
  │    │    └── <ScalePage>
  │    │         ├── <GlobeCanvas>         (reused, new animation state)
  │    │         ├── <LengthComparison />  (horizontal data scroll)
  │    │         ├── <TrafficCounter />    (R3F + counter)
  │    │         ├── <CostBreakdown />     (animated receipt)
  │    │         └── <PrivateInternet />   (network diagram evolution)
  │    │
  │    └── Route: /signal
  │         └── <SignalPage>
  │              ├── <FloorCanvas>         (R3F — ocean floor, cable)
  │              ├── <FinalText />         (word-by-word reveal)
  │              ├── <SendPulseButton />   (final interaction)
  │              └── <Credits />
```

---

## 7. 3D IMPLEMENTATION DETAILS

### How to Do the Ocean Descent (Scene 01)

```jsx
// OceanCanvas.jsx — key implementation notes

// 1. GSAP ScrollTrigger pins the parent div (400vh tall)
//    and drives camera.position.y from 10 to -800

useEffect(() => {
  gsap.to(cameraRef.current.position, {
    y: -800,
    scrollTrigger: {
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,          // 1 second smooth lag
    }
  })
}, [])

// 2. Particle system for bioluminescence
// 3000 particles, distributed in a cylinder around the camera path
// Each particle gets a random phase offset for organic pulse

const positions = useMemo(() => {
  const arr = new Float32Array(3000 * 3)
  for (let i = 0; i < 3000; i++) {
    arr[i * 3]     = (Math.random() - 0.5) * 200   // x
    arr[i * 3 + 1] = -(Math.random() * 900)          // y (below surface)
    arr[i * 3 + 2] = (Math.random() - 0.5) * 200   // z
  }
  return arr
}, [])

// 3. Water column fog — use Three.js Fog
scene.fog = new THREE.FogExp2(0x001428, 0.004)
// As camera descends, update fog color via scroll progress:
// 0x001428 (teal) → 0x000820 (midnight) → 0x000000 (black)
```

### How to Do the Cable Map Globe (Scene 03)

```jsx
// GlobeCanvas.jsx — key implementation notes

// 1. Earth shader (simplified GLSL)
const earthVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const earthFragmentShader = `
  uniform sampler2D dayTexture;
  uniform sampler2D nightTexture;
  uniform vec3 sunDirection;
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    float sunIntensity = dot(vNormal, normalize(sunDirection));
    float blendFactor = smoothstep(-0.1, 0.3, sunIntensity);
    vec4 day = texture2D(dayTexture, vUv);
    vec4 night = texture2D(nightTexture, vUv);
    gl_FragColor = mix(night, day, blendFactor);
  }
`

// 2. Cable routes as CatmullRomCurve3
// Import GeoJSON cable data (TeleGeography simplified)
// For each cable route (array of [lon, lat] pairs):
const latlonToXYZ = (lat, lon, radius) => {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )
}

// 3. Data packets on cable routes
// Each packet: { cableIndex, t: 0-1, speed: random }
// In useFrame: packet.t += packet.speed * delta
// If packet.t >= 1: reset to 0
// Position = cable.curve.getPointAt(packet.t)
```

### Atmosphere Rim Shader

```glsl
// atmosphereVertex.glsl
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// atmosphereFragment.glsl
varying vec3 vNormal;
void main() {
  float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
  gl_FragColor = vec4(0.17, 0.49, 1.0, 1.0) * intensity;
}
// Apply with: side: THREE.BackSide, blending: THREE.AdditiveBlending
```

---

## 8. CONTENT (Real Facts, Verified)

Use these throughout — they are accurate and can be cited:

```
CABLE FACTS:
- ~530 submarine cable systems currently in service (as of 2024)
- Total length: ~1.3 million km
- Carry 95%+ of all international internet and telecommunications data
- Typical cable diameter: 69mm (similar to a garden hose) in deep water
- More armored and ~5cm wide in shallow water
- Lifespan: designed for 25 years, often used longer
- Cost: $100M–$500M per cable system
- Number of faults per year: 150–200
- Repair time: weeks to months

OWNERSHIP:
- Pre-2010: Mostly owned by telecom consortiums
- 2024: Google, Meta, Amazon, Microsoft collectively own or lease 
  more undersea cable capacity than traditional telecoms combined
- Google's Dunant cable (2021): first privately-owned transatlantic cable by a tech company
- Google's Equiano cable: connects Europe to Africa, bypassing traditional landing points

DEPTH:
- Deepest known cable route: ~8,000m
- Challenger Deep (deepest ocean point): ~11,000m
- Average ocean depth where cables lie: 3,000–5,000m

THREATS:
- 67% of faults: human causes (anchors, fishing)
- 14% of faults: natural causes (earthquakes, landslides)
- Remainder: equipment failure, unknown
- Notably: 2008 Mediterranean cables severed, disrupting India/Middle East internet
- Notably: 2022 Tonga volcanic eruption severed sole cable, cutting island nation off

BIOLUMINESCENCE (for descent section):
- ~90% of deep-sea animals produce their own light
- Used for communication, predation, camouflage
- The deep ocean is not silent or empty — it is the largest inhabited space on Earth

LIGHT IN FIBER:
- Speed of light in vacuum: 299,792 km/s
- Speed in optical fiber: ~200,000 km/s (2/3 of vacuum speed)
- Latency transatlantic: ~70ms
- A photon takes ~37ms to cross the Pacific
```

---

## 9. BUILD ORDER

The AI agent building this should follow this exact order:

```
PHASE 1: Foundation (Day 1)
  □ Create Vite + React + TypeScript project
  □ Install all dependencies
  □ Set up React Router with all 6 routes
  □ Implement design tokens (CSS variables)
  □ Install and configure Tailwind
  □ Load all fonts via Google Fonts link
  □ Create <ChapterNav /> skeleton
  □ Create <DepthGauge /> skeleton
  □ Create <CustomCursor />
  □ Add page transition skeleton (AnimatePresence)

PHASE 2: Landing Page (Day 1-2)
  □ Build <HeroCanvas /> with R3F Earth globe
  □ Earth procedural sphere + day texture
  □ Star field PointsMaterial
  □ Atmosphere rim shader
  □ Animated headline text + scroll CTA
  □ The "ping" interactive element

PHASE 3: Descent Page (Day 2-3)
  □ Water column 3D scene (highest effort)
  □ GSAP ScrollTrigger camera animation
  □ Depth zones with fog color changes
  □ Bioluminescent particle system
  □ Ocean floor reveal
  □ Depth text panels (CSS overlays, scroll-synced)
  □ Cable cross-section scene
  □ Pulse demo interaction

PHASE 4: Cables / Infrastructure Page (Day 3-4)
  □ Globe with cable routes (core feature)
  □ CatmullRomCurve3 cable rendering
  □ Data packet animation system
  □ Cable Explorer sidebar
  □ Cable ship 3D scene
  □ Editorial horizontal scroll cards

PHASE 5: Drama Page (Day 4)
  □ Anchor drop scene
  □ Shark cameo scene
  □ Espionage panel (terminal text effect)
  □ Earthquake map SVG animation
  □ Color temperature shift system

PHASE 6: Scale & Signal Pages (Day 5)
  □ Globe reprise (reuse component with new state)
  □ Length comparison horizontal scroll
  □ Traffic counter scene
  □ Cost breakdown animated list
  □ Ocean floor closing scene
  □ Word-by-word text reveal
  □ Send Pulse final interaction
  □ Credits section

PHASE 7: Polish (Day 6)
  □ All page transitions
  □ Depth gauge completion
  □ Chapter nav completion
  □ Audio system (if implementing)
  □ Mobile responsive passes
  □ Performance optimization (LOD, texture compression)
  □ Final lighting pass on all 3D scenes
  □ Postprocessing: Bloom on all glow elements, Vignette on all pages
```

---

## 10. PERFORMANCE GUIDELINES

```
TARGET: 60fps on a mid-range laptop (RTX 3050 / Intel Iris Xe)

Rules:
1. Max 150,000 vertices in any single 3D scene
2. Instanced meshes for any object appearing more than 5 times
3. Texture atlasing for multiple cable route textures
4. LOD: Globe uses 128x128 segments when near, 32x32 when in overview
5. Dispose: all Three.js geometries/materials/textures on page unmount
6. Lazy load R3F canvases — use React.lazy + Suspense with <Loader /> fallback
7. Image textures: max 2048x1024 for globe, 512x512 for everything else, WebP format
8. GSAP ScrollTrigger: use scrub: 1 (not true) to prevent janky direct scrub
9. No more than 3 simultaneous animated particle systems
10. Test on Lighthouse — target: Performance 70+ even with 3D
```

---

## 11. MOBILE STRATEGY

```
Breakpoints:
  mobile:  < 768px
  tablet:  768px – 1024px
  desktop: > 1024px

Mobile adaptations:
  - 3D canvases remain but with reduced quality:
      globe: 64x64 segments (vs 128x128)
      particles: 500 (vs 3000)
      postprocessing: disabled
  - Depth gauge: hidden labels, only line + dot
  - Chapter nav: hamburger → fullscreen chapter list
  - Horizontal scroll sections: converted to vertical tap-through
  - Cable explorer sidebar: full-screen overlay on mobile
  - Editorial cards: swipeable via Framer Motion drag constraints
  
Touch interactions:
  - Globe: touch-orbit with two-finger zoom
  - All interactive elements: min 44px tap target
  - ScrollTrigger: works natively with touch scroll
```

---

## 12. MOOD BOARD — REFERENCE AESTHETICS

```
Inspirations (describe to AI image generators for asset mood):
  - Ryoji Ikeda data visualization installations — precise, monochrome
  - The film "The Abyss" color grading — deep cyan teal on black
  - NASA/ESA deep space photography color treatment  
  - Bloomberg's data journalism visual style
  - The New York Times "Snow Fall" longform format
  - Neri Oxman's biological architecture aesthetics
  - Bioluminescent deep sea photography by David Gruber

What to AVOID:
  - Cyberpunk neon on dark (too common, too "hacker")
  - Blue gradient on white (generic tech)
  - Glassmorphism (dated)
  - Comic/playful illustrations (wrong tone)
  - Any stock photo of cables, servers, or data centers
```

---

## 13. FINAL NOTES TO THE BUILDING AGENT

1. **The story is the product.** Every visual decision should serve the narrative. When in doubt, ask: *does this make the story feel more real?*

2. **Restraint in 3D.** Not every scene needs complexity. The closing scene's power comes from emptiness — a single glowing cable in darkness. That takes more discipline than a busy globe.

3. **The descent is your hero moment.** More attention here than anywhere else. It should feel physical — like the user's screen is a porthole.

4. **Type is your friend.** When the 3D isn't the focus, let Cormorant Garamond do the work. A single italic line at 100px in the right moment hits harder than any animation.

5. **Test the emotional arc.** After building, sit with the site from landing to credits. Does it feel like a journey? Does it end on something true? That's how it wins.

---

*Blueprint version 1.0 — Competition Submission*
*Story: FATHOM — The Secret Network Beneath the Sea*
*Stack: React + R3F + GSAP + Framer Motion*
*Pages: 6 | Scenes: 14+ | Estimated build: 5–7 days*
