# Velocity Architects — Premium Portfolio & Bespoke Architecture Portal

A premium, modern single-page website built for **Velocity Architects**, showcasing high-end interior design and timeless structural architecture. This landing page is designed with rich typography, glassmorphism, responsive elements, and dynamic interactive features that feel alive, refined, and premium.

Live Local Server: `http://localhost:8080`

---

## ✨ Design System & Aesthetics

The website is crafted using a custom-tailored **Japandi-inspired Design System** that balances warm minimalist tones with bold modern architecture:

- **Palette**:
  - **Cream Tint (`#FAF6F0`)**: A soft warm cream base representing natural plaster and breathing room.
  - **Deep Charcoal (`#252524`)**: High-contrast, premium body text color ensuring excellent readability.
  - **Muted Earthy Gray (`#7A756F`)**: Subtle color for secondary descriptions and labels.
  - **Accent Bronze (`#B89C79`)**: Muted refined bronze highlighting key details, taglines, and active indicators.
- **Typography**:
  - **Cormorant Garamond**: An elegant, classic serif font for headers and quotes, giving an organic luxury feel.
  - **Outfit**: A clean, geometric sans-serif body font that looks modern, architectural, and highly legible.
- **Micro-Animations & Depth**:
  - **Glassmorphic Header**: The sticky navigation bar starts as a frosted glass pane with a `30px` backdrop filter blur and high-contrast whitish text overlays, transitioning smoothly to an opaque cream background with charcoal text upon scrolling.
  - **Custom Premium Cursor**: A desktop-specific custom cursor dot and trailing follower ring that smoothly reacts to interactive hover states.
  - **Scroll Reveal**: Sections fade and slide into view organically as they are scrolled into the viewport.
  - **Text Readability Shadows**: Text-shadow drop-shadows on hero overlays preserve contrast against bright photographic backdrops.

---

## 🚀 Key Features

1. **Animated Hero Slideshow**:
   - Slideshow rotating through custom architectural backdrops (`Images/Scene 1.jpeg`, `Scene 2.jpeg`, `Scene 3.jpeg`).
   - Dynamic slide indicators (pagination dots) and next/prev controls.
   - Text overlays featuring staggered entrance animations.

2. **Refined Philosophy & Stats**:
   - An narrative overview of the architecture studio's design principles.
   - A layered visual stack displaying multiple custom renders with an established badge (`Est. 2022`).
   - Clean statistics counters showing key milestones (120+ Sanctuaries, 15+ Awards, 100% Bespoke).

3. **Curated Services Grid**:
   - Modern cards for the core service pillars: *Residential Architecture*, *Bespoke Interior Curation*, *Bespoke Furniture Design*, and *Bespoke Turnkey Execution*.
   - Responsive flex/grid cards with custom SVG iconography and elegant hover states.

4. **Dynamic Spaces Gallery (Portfolio)**:
   - Dynamic JavaScript portfolio displaying **24 custom architectural spaces** (Living Rooms, Kitchens, Bedrooms, Commercial).
   - Instant filtering buttons allowing seamless category filtering.
   - **Bespoke Lightbox Gallery**: Fully responsive, immersive overlay modal displaying high-resolution images, descriptive captions, and layout counts. Includes full slide-navigation support (Next/Prev buttons and Keyboard Arrow Keys navigation).

5. **Collaborative Journey Timeline**:
   - A step-by-step progress guide (*Consultation, Concept, Detailing, Turnkey Execution*) visualized through a clean timeline design.

6. **Interactive Contact & Map Integration**:
   - Displays essential studio contact info (Address: **JCX Business Tower, Dhaka**, Phone: **+880 17 1321 2878**, Email: **contact@velocity-architects.com**).
   - Contains a real, interactive **Google Maps iframe** pinpointing JCX Business Tower.
   - The map card footer links directly to the verified Google Maps URL (`https://share.google/YvBiW9MyzgjLf6DNd`).

7. **Sleek Footer**:
   - Clean two-column grid.
   - Removed legacy cluttered social media links, leaving a modern signature brand quote and site navigation structure.

---

## 📁 File Structure

```files
├── Images/
│   ├── Scene 1.jpeg    # Hero backdrop 1
│   ├── Scene 2.jpeg    # Hero backdrop 2
│   ├── Scene 3.jpeg    # Hero backdrop 3
│   ├── Scene 5.jpeg    # About section main image
│   ├── Scene 6.jpeg    # About section overlay image
│   └── ...             # 24 custom portfolio and asset images
├── index.html          # Semantic HTML5 layout and SEO structure
├── style.css           # Core design system stylesheet (cached as ?v=6.0)
├── script.js          # Main interaction controller & portfolio generator
└── README.md           # Project documentation
```

---

## 🛠️ Installation & Local Development

No compiler or bundler is needed. The website is built using **Vanilla HTML5, Vanilla CSS3, and Vanilla JavaScript**.

To run the project locally:

1. **Clone or navigate** to the project folder:
   ```bash
   cd c:/myProjects/velocity-architects
   ```

2. **Serve the project** using a local static file server to ensure Google Fonts, Google Maps iframe, and asset resources load seamlessly:
   ```bash
   # Using Node.js (http-server)
   npx http-server -p 8080

   # Or using Python 3
   python -m http-server 8080
   ```

3. **Open the browser** and navigate to:
   ```url
   http://localhost:8080
   ```

---

## 📝 Performance & Maintenance Notes

- **Cache-Busting**: When making changes to `style.css`, make sure to increment the version parameter query in `index.html` (e.g., `<link rel="stylesheet" href="style.css?v=6.0">`) to ensure user browsers fetch the updated styles instantly.
- **Image Optimization**: All images utilize the HTML5 `loading="lazy"` attribute (with the exception of above-the-fold hero slides) to ensure blazing-fast initial load times.
- **Responsive Geometry**: Layouts are fully responsive and utilize CSS Grid, Flexbox, and fluid typography (`clamp()`) to render beautifully on mobile, tablet, and ultra-wide desktop viewports.
