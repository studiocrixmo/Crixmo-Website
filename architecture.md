# CRIXMO® architecture and design

## Design selection

- Editorial Swiss / digital brutalist studio — probability 0.06. Chosen.
- Quiet luxury portfolio journal — probability 0.08.
- Kinetic culture platform — probability 0.05.

## Design movement

A high-end editorial studio language where Swiss typographic discipline meets restrained digital brutalism: black and paper, hard rules, oversized declarations, open space and graphic marks that behave like a system.

## Core principles

1. **Make the point of view visible.** Every section should sound decisive and look authored.
2. **Use restraint as premium.** Keep the palette tight, motion purposeful and surfaces mostly flat.
3. **Let structure create rhythm.** Repeating labels, indices, lines and asymmetric compositions create a navigable editorial cadence.
4. **Make interaction feel like editing.** Expand, filter and move through the work with clear, quiet affordances.

## Color philosophy

Obsidian #080808 is the conviction and the stage. Paper #F4F2ED makes the space feel tactile and editorial. Concrete #A6A6A6 carries supporting information without competing. Charcoal #242424 creates depth without decoration. A restrained signal lime #C6FF48 is used sparingly for movement, focus and the moment a decision becomes active.

## Layout paradigm

A full-bleed editorial scroll built from a strict 12-column instinct, asymmetric two-part compositions, hard rules, and intentional crops. Major headings occupy the left and middle of the page; supporting copy and action sit in a counterweight column.

## Signature elements

- A geometric C/X gesture used in the logo, hero construction, project art and closing statement.
- Index systems, section labels and hairline rules that make the long page feel navigable.
- CSS-native project visuals made from grids, orbits, diagonals and typographic crops rather than stock photography.

## Interaction and animation

Motion is an entrance, not a distraction: short reveal transitions, a restrained hero art arrival, hover translations and accordion expansion. Respect prefers-reduced-motion globally by removing the motion rather than hiding content. Modal views lock background scroll and close with Escape or a clear button.

## Typography system

A heavy Arial Narrow / Helvetica Neue grotesk stack handles display statements and labels. Times New Roman is used sparingly as an italic editorial counterpoint for words like “glory” and concept descriptors. Body copy uses Helvetica Neue for clarity. Display text is tight and uppercase; text copy is calm and short.

## Brand essence

CRIXMO is an independent creative studio for ambitious people and brands that need a distinctive visual point of view. Personality: **ambitious, precise, independent**.

## Brand voice

Headlines make a declaration. CTAs make a direct invitation. Microcopy is honest and unembellished.

- “Make it worth a second look.”
- “Tell us what you are building.”

## Wordmark and mark

The wordmark is set beside a custom C / X gesture. The C is the open form: making space for an idea. The slash is the decision. X is the crossing point where a brand becomes distinct. The gesture is rendered as a compact typographic mark and reinforced with CSS geometry in the hero and project art.

## Signature brand color

Signal lime #C6FF48 — used only for active states, key emphasis, the mark and high-intent CTAs.

## Architecture

- React + TypeScript + Vite static build, using the initialized web-db-user template with no enabled backend resource because the inquiry form is intentionally a local/download fallback.
- `client/src/pages/Home.tsx` holds the content model and page-level interaction state.
- `client/src/index.css` owns the visual system, responsive rules, CSS-native art and motion.
- `public/manus-routes.json` declares the public route.
- `client/index.html` contains SEO metadata and a no-JavaScript content fallback.
- `app.config.ts` and `public/crixmo-mark.png` provide project logo metadata.
