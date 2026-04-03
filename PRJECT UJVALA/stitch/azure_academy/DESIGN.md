# Design System Strategy: The Intelligent Stratum

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Curator."** 

A Smart Campus Management System should not feel like a static database; it should feel like an ambient, intelligent layer that sits over the physical university environment. We are moving away from the "grid-of-boxes" aesthetic. Instead, we use **Tonal Layering** and **Intentional Asymmetry** to guide the student’s eye. By overlapping cards and using high-contrast typography scales (e.g., a massive `display-lg` header next to a tiny, precise `label-md`), we create a sense of "Technological Editorial"—a vibe that is both academically authoritative and energetically forward-thinking.

## 2. Colors: Depth Over Definition
Color in this system is not a decorative element; it is a structural tool. We use a palette of Sky Blues and Professional Navies to evoke trust and high-tech precision.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` component should sit on a `surface` background. This creates a "soft-edge" UI that feels integrated rather than boxed-in.

### Surface Hierarchy & Nesting
Treat the mobile interface as a series of physical layers.
*   **Base Layer:** `surface` (#f1f7ff) – The canvas.
*   **Secondary Sections:** `surface-container-low` (#e7f2ff) – For grouped content.
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) – Use this for primary interactive elements to make them "pop" against the tinted background.
*   **Accent Tones:** Use `primary-container` (#00bdfd) sparingly for high-energy highlights or status indicators.

### The Glass & Gradient Rule
To achieve a "Technological Advanced" feel, use **Glassmorphism** for floating elements like bottom navigation bars or header overlays. Apply a 20px `backdrop-blur` with a semi-transparent `surface-container-lowest` (80% opacity). 
*   **Signature Texture:** Main Call-to-Actions (CTAs) should use a subtle linear gradient from `primary` (#006386) to `primary-container` (#00bdfd) at a 135-degree angle to provide visual "soul."

## 3. Typography: The Editorial Voice
We utilize a dual-font approach to balance academic rigor with modern energy.

*   **Display & Headlines (`plusJakartaSans`):** These are your "vibe" setters. Use `display-md` for personalized greetings (e.g., "Good morning, Alex") with tight letter spacing (-0.02em). This typeface brings a custom, premium feel that standard Inter cannot achieve alone.
*   **Titles & Body (`inter`):** This is your functional workhorse. `title-sm` should be used for card headers to ensure maximum readability. Use `body-md` for all general campus information.
*   **Labels (`inter`):** Use `label-md` in all-caps with +0.05em tracking for metadata (e.g., "CLASSROOM 402") to provide a "technical blueprint" aesthetic.

## 4. Elevation & Depth: The Layering Principle
We reject the "drop shadow on everything" approach. Hierarchy is achieved through **Tonal Layering.**

*   **Stacking:** To create a sense of lift, place a `surface-container-lowest` card on a `surface-container-low` section. The natural contrast creates a "soft lift" without visual clutter.
*   **Ambient Shadows:** When a card must float (e.g., an urgent notification), use an extra-diffused shadow: `offset: 0, 8px; blur: 24px; color: rgba(4, 50, 76, 0.06)`. Note the use of `on-surface` (#04324c) for the shadow tint—never use pure black.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at 15% opacity. Standard 100% opaque borders are strictly forbidden as they break the fluid "stratified" look.

## 5. Components: Precision & Fluidity

### Cards & Lists
*   **Forbid Dividers:** Do not use horizontal lines to separate list items. Use 12px (`3`) or 16px (`4`) of vertical white space from the Spacing Scale.
*   **Radius:** All cards must use `xl` (1.5rem / 24px) for outer corners and `lg` (1rem / 16px) for internal nested elements.

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), `full` roundedness, and a subtle `on-primary` text shadow for depth.
*   **Secondary:** `surface-container-high` background with `primary` colored text. No border.

### Smart Campus Specific Components
*   **The Live-Status Chip:** A semi-transparent `secondary-container` chip with a pulsing `secondary` dot to indicate ongoing lectures or open facilities.
*   **Course Progress Stratum:** Instead of a standard progress bar, use a wide, 8px height bar with `surface-variant` as the track and a `primary` gradient as the indicator, with rounded `full` caps.
*   **Schedule Overlap:** In the calendar view, allow cards to visually "overlap" by 4px to represent the fluid nature of campus life, using `surface-container-lowest` with a "Ghost Border" to maintain legibility.

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a separator. If in doubt, add more padding from the `8` (2rem) scale.
*   **DO** use `surface-dim` for inactive states to maintain the cool, blue-tinted professional vibe.
*   **DO** prioritize `plusJakartaSans` for any text larger than 24px to ensure the brand feels "custom."

### Don't
*   **DON'T** use 1px grey lines. They make the app look like a legacy web portal.
*   **DON'T** use pure #000000 for text. Always use `on-surface` (#04324c) to maintain the "Professional Navy" tonal depth.
*   **DON'T** use sharp corners. The minimum radius allowed is `sm` (0.25rem) for the smallest of utility icons.