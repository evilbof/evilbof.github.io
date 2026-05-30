# Stitch Prompt — Personal Brand Website Prototype

> **Usage:** Copy the prompt block below and paste it into [Google Stitch](https://stitch.withgoogle.com/) to generate a high-fidelity UI prototype.
>
> **Style reference:** [Design Prompts](https://www.designprompts.dev/) — blended from **Modern Dark**, **Minimal Dark**, **Kinetic**, and **Web3** aesthetics, customized with the **Deep Ocean Tech** palette from the product spec.

---

## Prompt (copy from here)

Design a **single-page personal brand website prototype** for an AI / digital-human / AIGC product professional. This is a **wireframe-ready UI prototype** — layout, typography, color, spacing, and interaction states only.

### Critical constraints

- **Do NOT include any photographic images, avatars, profile photos, headshots, illustrations of people, or stock imagery.**
- Use **abstract placeholders** instead: solid color blocks, gradient meshes, geometric shapes, icon-only UI, monospace code snippets, or labeled empty frames (e.g. `"Project thumbnail"`, `"QR code placeholder"`).
- Output a **desktop-first** prototype (1440px width) with a **mobile breakpoint** variant (375px) showing the hamburger navigation state.
- Dark mode is the **default**; include a **light mode toggle** in the top-right of the nav bar.
- All copy may use **placeholder text** (Lorem-style or generic professional labels).

---

### Project overview

| Field | Value |
|---|---|
| **Site type** | Personal brand / portfolio website |
| **Primary audience** | Recruiters (HR, hiring managers, headhunters), industry peers, potential collaborators |
| **Design theme** | Tech-Minimalist — clean, precise, premium dark UI with subtle motion |
| **Color system name** | Deep Ocean Tech (AI / digital-human / 3D-tech aesthetic) |

---

### Visual style reference (from Design Prompts)

Blend the following styles from [designprompts.dev](https://www.designprompts.dev/). Apply their **layout philosophy and interaction quality**, but **override their default accent colors** with the Deep Ocean Tech palette defined below.

#### Primary: Modern Dark
> *"A cinematic, high-precision dark mode design featuring layered ambient lighting through animated gradient blobs, mouse-tracking spotlight effects, and meticulously crafted micro-interactions that feel like premium software."*

- Centered cinematic hero with gradient headline treatment
- Frosted-glass navigation on scroll
- Subtle hover glow on cards and CTAs
- Premium SaaS polish (Linear / Vercel / Stripe energy)

#### Secondary: Minimal Dark
> *"An atmospheric dark mode design system built on deep slate tones. Features ambient glow effects, glass-like translucent cards, geometric typography, and generous breathing room."*

- Glassmorphism cards with generous whitespace
- Soft radial glow behind hero headline
- Calm, breathable section spacing (120–160px vertical padding)

#### Motion influence: Kinetic
> *"Motion-first design with scroll-triggered animations, viewport-scaled typography, and rhythmic movement."*

- Scroll-reveal fade + slide-up on section entry
- Staggered card entrance (100ms delay between items)
- Animated number counters on stat/metric labels

#### Tech accent: Web3
> *"Bold, futuristic aesthetic with deep void backgrounds, glowing elements, and precision data visualization."*

- Subtle grid or mesh gradient in hero background
- Glowing accent borders on hover
- Data-forward, technical visual language

**Do NOT use:** Cyberpunk glitch effects, neon green/magenta palette, or brutalist uppercase marquees — keep the overall tone refined and professional.

---

### Color palette — Deep Ocean Tech

Use these exact tokens. Dark mode is default; light mode should invert sensibly while keeping accent colors.

| Token | Hex | Usage |
|---|---|---|
| **Background primary** | `#0A192F` | Page canvas, hero base |
| **Background secondary** | `#112240` | Cards, panels, nav glass fill |
| **Background hover** | `#233554` | Card hover, input focus bg |
| **Text primary** | `#CCD6F6` | Headlines, body copy |
| **Text muted** | `#8892B0` | Dates, tags, captions, labels |
| **Accent primary** | `#64FFDA` | CTA buttons, links, active nav underline |
| **Accent secondary** | `#00D9FF` | Secondary highlights, gradient end-stop |

**Gradients:**
- Hero background: `linear-gradient(135deg, #0A192F 0%, #112240 50%, #0A192F 100%)` + subtle animated mesh overlay (abstract, no images)
- Primary CTA button: `linear-gradient(90deg, #64FFDA, #00D9FF)` with a light-sweep hover state
- Card border on hover: 1px gradient from `#64FFDA` → `#00D9FF`

**Typography:**
- Headings: geometric sans-serif (Inter, Geist, or SF Pro) — semibold, tight letter-spacing (-0.02em)
- Body: same family, 16px, line-height 1.6
- Code / tags: JetBrains Mono or similar monospace, 13–14px
- Enable antialiased rendering on dark backgrounds

**Global UI tokens:**
- Border radius: 8px (buttons, inputs), 12px (cards)
- Borders: `1px solid rgba(100, 255, 218, 0.1)` default; brighten on hover
- Shadows: avoid heavy drop shadows; use colored glow (`box-shadow: 0 0 20px rgba(100, 255, 218, 0.15)`) on hover
- Icons: 1.5px stroke, Lucide-style minimal line icons

---

### Page structure (single-page, anchor navigation)

Build **one scrollable page** with these sections in order:

#### 1. Sticky Navigation Bar
- **Position:** fixed top, full width
- **Default state:** transparent background, no border
- **Scrolled state:** glassmorphism — `backdrop-filter: blur(12px)`, background `rgba(17, 34, 64, 0.85)`, bottom border `1px solid rgba(100, 255, 218, 0.1)`
- **Left:** Logo text = person's name (placeholder: `"Your Name"`)
- **Center / right:** 5 anchor links — `Home`, `About`, `Experience`, `Projects`, `Contact`
- **Far right:** Primary CTA button `"Download Resume"` (gradient fill) + theme toggle icon (sun/moon)
- **Active link state:** accent underline animation sliding in from left
- **Mobile (375px):** hamburger icon → full-screen overlay menu with staggered link entrance animation

#### 2. Hero Section (`#home`)
- **Layout:** centered, full viewport height (100vh)
- **Background:** Deep Ocean gradient + abstract particle-network pattern (connected dots / neural-network lines — **Canvas-style geometric art, NOT a photo**)
- **Content (top to bottom, centered):**
  - Greeting line (muted text): `"Hi, my name is"`
  - Name (large, bold): `"Your Name"`
  - Dynamic tagline with **typewriter effect indicator** (show 3 rotating role strings separated by `|`):
    - `"AI Product Expert"`
    - `"Digital Human Specialist"`
    - `"AIGC Creator"`
  - One-line positioning statement (muted, max-width 600px)
  - Two CTAs side by side: `"View My Work"` (outline) + `"Download Resume"` (gradient primary)
- **Bottom center:** scroll-down indicator — mouse-icon shape with vertical bounce animation
- **Annotation:** label interaction zones for particle mouse-attraction and custom cursor glow dot (`#64FFDA`, 15% opacity)

#### 3. About / Persona Section (`#about`)
- **Section label:** `"About Me"` (accent monospace prefix: `01.` optional)
- **Layout:** two-column on desktop (60/40) — text left, abstract visual right
- **Left column:**
  - Section heading
  - 2–3 paragraphs of placeholder bio text
  - Skill tag pills (e.g. `AI Products`, `Digital Human`, `AIGC`, `3D`, `Product Strategy`) — monospace, bordered chips
- **Right column:** **NO photo.** Use an abstract card with geometric pattern, stat blocks, or a mini timeline graphic
- **Interaction note:** scroll-reveal — fade in + translateY(20px → 0)

#### 4. Work Experience Section (`#experience`)
- **Section label:** `"Experience"`
- **Layout:** vertical timeline, left-aligned line with accent dots
- **3–4 experience entries**, each containing:
  - Date range (muted monospace)
  - Company name (bold)
  - Role title (accent color)
  - 2–3 bullet points (placeholder text)
- **Hover state:** entry card background shifts to `#233554`, left border accent appears
- **Interaction note:** staggered scroll-reveal, 100ms delay per entry

#### 5. Projects Section (`#projects`)
- **Section label:** `"Projects"`
- **Layout:** responsive grid — 3 columns desktop, 1 column mobile
- **3–6 project cards**, each containing:
  - **Thumbnail area:** solid `#112240` rectangle with centered label `"Project Preview"` — **NO screenshot images**
  - Project title
  - Short description (2 lines max)
  - Tag row (technology tags as pills)
  - `"View Details →"` link (hidden by default, appears on hover with arrow shift +4px)
- **Card default:** bg `#112240`, transparent border
- **Card hover:** translateY(-4px), 1px cyan gradient border, thumbnail area scales 1.02x, colored glow shadow
- **Click behavior annotation:** opens a **slide-in detail panel from the right** (draw  panel overlay state as a second frame) OR modal overlay — no full page navigation

#### 6. Contact Section (`#contact`)
- **Section label:** `"Contact"`
- **Layout:** centered, max-width 600px
- **Content:**
  - Heading: `"Get In Touch"`
  - Subtext (muted): short invitation line
  - Email row: mail icon + `hello@example.com` (accent, underline on hover)
  - WeChat row: `"WeChat"` label + **square QR placeholder box** (empty frame labeled `"QR Code"`, NOT a real QR image)
  - Optional: simple contact form with Name / Email / Message fields + Send button (gradient CTA)
- **Background:** subtle radial glow behind the section

#### 7. Footer
- **Layout:** single row, space-between
- **Left:** `"© 2026 Your Name. All rights reserved."` (muted)
- **Right:** GitHub icon link + `"GitHub"` label — external link indicator (↗ arrow)
- **Top border:** `1px solid rgba(100, 255, 218, 0.1)`

---

### Navigation & interaction specifications

| Interaction | Behavior |
|---|---|
| Anchor scroll | Smooth scroll, 800ms, ease-in-out; update URL hash |
| Active section | Nav link underline tracks current viewport section |
| External links | Open in new tab; show ↗ icon |
| Resume download | Click → show toast notification: `"Resume sent to your email"` + download icon pulse |
| Project card click | Right-side slide-in panel (480px wide) with project title, tags, description, external link button — **no page reload** |
| Theme toggle | Sun/moon icon top-right; 0.3s ease transition across all color tokens |
| Scroll reveal | Intersection Observer: opacity 0→1, translateY 20px→0, 600ms ease |
| Metric counters | Numbers animate from 0 to target value on scroll into view |
| Custom cursor | Soft glow dot follows cursor in Hero + Projects sections; expands to hollow ring on clickable elements |

---

### Component states to show in prototype

Please include visual frames or annotations for these **UI states**:

1. **Nav — top of page** (transparent)
2. **Nav — scrolled** (glassmorphism)
3. **Nav — mobile menu open** (full-screen overlay)
4. **Hero — default**
5. **Project card — default**
6. **Project card — hover**
7. **Project detail panel — open** (right slide-in)
8. **Resume download toast — visible**
9. **Dark mode** (default)
10. **Light mode** (toggle applied — inverted backgrounds, accent colors preserved)

---

### Content placeholders

Use generic professional placeholder copy throughout:

```
Name: Your Name
Tagline: I build AI-powered products at the intersection of digital humans, AIGC, and 3D experiences.
About: Product leader with X years of experience in AI product development, digital human platforms, and generative AI workflows. Passionate about turning cutting-edge research into user-facing products.
Email: hello@example.com
GitHub: github.com/yourname
```

---

### Deliverable format

Generate a **complete single-page website prototype** with:
- All 7 sections visible in one long scrollable artboard
- Consistent Deep Ocean Tech color system applied globally
- Clear visual hierarchy and 8px spacing grid
- Hover and active states annotated or shown as component variants
- Mobile responsive frame (375px) for navigation
- **Zero photographic or avatar imagery** — abstract and typographic visuals only

---

## End of prompt

---

## Style reference quick links

| Style | Design Prompts URL | Role in this project |
|---|---|---|
| Modern Dark | [designprompts.dev/modern-dark](https://www.designprompts.dev/modern-dark) | Primary — cinematic dark UI, micro-interactions |
| Minimal Dark | [designprompts.dev/minimal-dark](https://www.designprompts.dev/minimal-dark) | Glass cards, ambient glow, breathing room |
| Kinetic | [designprompts.dev/kinetic](https://www.designprompts.dev/kinetic) | Scroll motion, staggered reveals, typography scale |
| Web3 | [designprompts.dev/web3](https://www.designprompts.dev/web3) | Futuristic glow, grid backgrounds, data precision |

---

## Notes for iteration

- After the first generation, refine section-by-section: `"Regenerate only the Projects section using the card hover spec above"`.
- If Stitch adds photos, reply: `"Remove all photos and avatars. Replace with abstract geometric placeholders only."`
- To preview light mode separately: `"Generate a light-mode variant using inverted Deep Ocean Tech tokens with #64FFDA accents preserved."`
