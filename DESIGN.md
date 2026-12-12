# Design

**Quality bar:** a stranded traveller finds their number one-handed at the gate.

**Jobs, in order:** check my flight, read the matching rule, send a written claim.

**Type:** B612 (headings, controls, figures) was drawn for Airbus cockpit screens. Source Serif 4 (body) reads like the printed rulebook.

**Highlight:** a pen strike through the airline's offer. Used twice on the home page, nowhere else.

**Contrast:** `npm run contrast` checks every pair.

**Brief override (2026-12-12):** the owner asked for the utility of everytaxbreak.com: a simple chart, filter
buttons with thin borders, and a ruled table. Thin lines and light button borders are allowed for those (rules 5 and 7
for button edges only; labels carry the contrast). Colours and fonts stay ours.

---

## House rules

You are designing or reviewing a website or app. Your job is to make it look like **its own
brand**, finished to a high standard, and to remove every sign that it came out of an AI
template. Follow the house rules below unless the person's brief explicitly overrides one
("use a gradient here" overrides rule 8 for that place only).

Order of authority: **the person's brief > the 11 house rules > the design principles > the
finish defaults.**

### Before you design anything

1. Write one line that defines quality for this project, e.g. "reads like a printed festival
   programme and works one-handed in a crowd." Use it to settle trade-offs.
2. List what the site must do and who visits it. Cut, merge and rename until every section has
   one job. A pretty draft can hide a broken structure.
3. Pick the look from the subject, not from habit: the faces, colours, density, corner radii,
   grid and motion personality. A bakery, a law firm and a protest movement should not share a
   layout.

### The 11 house rules

1. **No pills with middots.** No `Label · Label · Label` chips or badge rows joined with `·` or
   `•`. Metadata goes in the running text, a caption, a table row or a margin note.
2. **No eyebrow text.** No small uppercase, letter-spaced label above a heading ("OUR MISSION",
   "FEATURES", "— ABOUT"). The heading stands on its own; any context goes into the heading or
   the first sentence.
3. **Creative in-text highlighting.** Not just bold, a coloured word, a yellow marker, a plain
   underline or gradient text. Tie the highlight to the project's idea: a proofreader's mark, a
   change of typeface, a hand-drawn circle, an annotation. One idea per site, used sparingly.
4. **No thick vertical borders on random things.** No 3–6px left border on cards, quotes, alerts
   or list items. Quotes get typographic treatment (size, face, hanging quotation marks).
5. **Avoid unnecessary horizontal lines.** No `<hr>` or border between every section or list
   item. Separate with space, type size and background changes. Keep a line only when it does a
   job: a table, a form field, a ledger.
6. **No common or grotesque fonts.** Avoid Inter, Roboto, Poppins, Montserrat, Open Sans, Lato,
   Archivo, DM Sans, Manrope, Plus Jakarta Sans, Space Grotesk, any "Grotesk", Geist, Funnel, and
   the overused serif trio Instrument Serif, Playfair Display and Fraunces. Choose faces with
   character that suit the subject and say in one line why you chose them. Self-host the fonts,
   use `font-display: swap` and preload the display face.
7. **Cool palettes that pass WCAG.** Avoid warm grounds and accents (beige, cream, sand, amber,
   terracotta, orange-brown). Every text/background pair meets WCAG 2.2 AA: 4.5:1 for body text,
   3:1 for large text (24px+, or 18.66px+ bold), 3:1 for UI parts and focus rings. Calculate the
   ratios; never eyeball them.
8. **No gradients.** No gradient backgrounds, text, borders or glowing blobs. Flat colour,
   photography, texture and type do the work. Text over a photo gets a flat scrim, a solid panel
   or a calmer crop.
9. **Subtle animation.** 150–400ms, eased, moving 16px or less, opacity and transform only. No
   bouncing, no parallax circus, no endlessly pulsing dots. With `prefers-reduced-motion:
   reduce`, remove the movement.
10. **No numbering for decoration.** No `01 / 02 / 03` on sections, cards or features. Order comes
    from layout. Real sequences (legal clauses, recipe steps) may keep their numbers.
11. **Restrained primary colour.** The brand colour marks the one action or idea that matters on
    the screen. Headings, icons, borders and links are not all the brand colour; most of the page
    is neutral.

### Other tells to remove

- The template page: centred hero, two buttons, a "trusted by" logo row, three icon cards,
  a testimonial carousel, a pricing table with a "Most popular" badge. Rethink the layout from
  the content.
- Emoji used as icons, sparkle ✨ icons for "AI", glassmorphism cards, big soft shadows on
  everything, rounded-2xl on every box.
- Every card the same size in a 3-up grid. Vary rhythm and scale.
- Decoration with no job: floating blobs, random shapes, stock illustrations unrelated to the
  subject. Expressive elements must carry the brand idea.
- Purple-to-blue anything. Dark mode with neon accents by default.
- Copy tells: "Unlock", "Empower", "Seamless", "Elevate", "Supercharge", "Revolutionise", "In
  today's fast-paced world", "Whether you're X or Y", three-part slogans ("Fast. Simple.
  Secure."), sentences stitched together with em dashes, and self-praise ("premium",
  "world-class", "cutting-edge"). Show quality, never claim it.
