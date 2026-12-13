---
name: "Extra СПА"
description: "Warm milk, olive and sand; editorial photographs, Lora and quiet Manrope controls."
colors:
  paper: "#f5f0e7"
  ink: "#29362f"
  muted: "#62685c"
  line: "#cfcfc0"
  sand: "#e5decd"
  olive-hover: "#465443"
  sage-display: "#65705d"
  focus: "#647a4d"
  choice-selected: "#e3e8d9"
  choice-border: "#aeb4a3"
  field-border: "#9aa48f"
  gift-paper: "#eee9d9"
  gift-ink: "#344337"
  gift-border: "#b6bc9d"
typography:
  display:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(68px,7.2vw,108px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(38px,4.1vw,60px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "29px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.35
  support:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
spacing:
  control-gap: "10px"
  content-gap: "25px"
  section: "96px"
  section-tablet: "70px"
  section-mobile: "57px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "18px 25px"
  button-primary-hover:
    backgroundColor: "{colors.olive-hover}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "18px 25px"
  button-secondary-hover:
    backgroundColor: "{colors.sand}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "18px 25px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "10px 18px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  choice:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "17px 18px"
  choice-selected:
    backgroundColor: "{colors.choice-selected}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "14px 0"
    width: "100%"
  navigation:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  program-card:
    textColor: "{colors.ink}"
  gift-card:
    backgroundColor: "{colors.gift-paper}"
    textColor: "{colors.gift-ink}"
    padding: "30px"
    width: "75%"
---

# Design System: Extra СПА

## Overview

**Creative North Star: "Тёплая SPA-пауза"**

A warm, tactile SPA world built from milk paper, deep olive, muted sage and sand. Lora provides an unhurried editorial voice; Manrope keeps service selection and forms precise. Genuine Extra СПА photographs carry the physical atmosphere.

This is the user-approved, code-led world. The system is extracted from the final source cascade, including the trailing image and readability overrides. No catalog world seed, world card or composition artifact supplies its authority. Broad breathing space, fine rules and square controls recur across surfaces; water-light motion remains optional; the November 15 interaction extension is documented below.

**Key Characteristics:**
- Milk paper and deep olive with restrained sage and sand.
- Lora headings paired with Manrope interface text.
- Editorial image crops, fine dividers and square controls.
- Optional water-light gift artwork with a still fallback.

Source of truth: `outputs/extraspa/styles.css` (complete cascade), `outputs/extraspa/app.js`, `outputs/extraspa/index.html`, and `work/build/shader-entry.js`, read against `PRODUCT.md` and `.impeccable/surfaces/extraspa.md`. Source-only extraction; no browser or computed-style verification was performed in this pass. Tokens above are normative; source CSS still owns per-context variations. No `world` or `seededFrom` provenance is assigned.

## Colors

The palette is warm paper and vegetal olive, with quiet natural supporting tones.

### Primary
- **Deep olive (`ink`):** body ink, primary controls, selected chips, inverse gift section and footer.
- **Olive hover:** filled primary-button hover, including the light variant through the shared button hover rule.
- **Muted sage display:** selected words in the main display heading.
- **Focus olive:** the visible keyboard outline.

### Neutral
- **Milk paper (`paper`):** page ground, light buttons and text on deep olive.
- **Muted botanical grey:** supporting prose and metadata.
- **Linen divider (`line`):** fine rules, chip and dialog borders.
- **Sand:** secondary-button hover fill.
- **Pale leaf / leaf border:** selected format choices and their unselected border; text fields use a separate muted field border.
- **Gift paper / gift ink / gift border:** the recurring certificate material, separate from the page ground.

The declared `sage` and `white` custom properties are unused by these shipped components and are not promoted to active semantic tokens. Local salon tints and gift gradients remain component materials rather than an invented secondary or tertiary palette.

**The Milk and Olive Rule.** Use milk as the default page ground and deep olive for primary actions and inverse sections; sand and sage support this pairing.

## Typography

**Display Font:** Lora, Georgia, serif; locally served variable font (400–700).
**Body Font:** Manrope, Arial, sans-serif; locally served variable font (200–800).

**Character:** literary, relaxed headings paired with a compact, legible interface. Ordinary body copy stays within (60ch); descriptive blocks usually use (13–15px) with (1.8–1.9) line height.

### Hierarchy
- **Display:** the frontmatter display role; mobile hero explicitly uses (67px / 1.03), tracking (-3px), then (57px) at the narrowest breakpoint. The tablet hero uses (63px).
- **Headline:** the frontmatter headline role; page titles have their own (clamp(43px,5.2vw,72px)), then (45px), then (38px) progression.
- **Title:** the frontmatter title role; programme titles become (24px) at tablet width and (30px) on mobile. Small list, dialog and cart headings vary by context.
- **Body / Label / Support:** frontmatter roles; navigation is (13px), then (17px) in the mobile menu. Buttons use the label role; compact hero buttons stay (11px) even below the narrowest breakpoint.
- **Supporting overrides:** final source rules set the topline, brand descriptor, hero metadata/caption, breadcrumbs, intro facts, source notes, footer bottom and certificate-preview note to the support size. This is not a blanket minimum for every source label: photo tags, for example, already use (11px), while other local selectors retain their own values. The gift certificate's small uppercase label ends at (11px) and (.06em) tracking; the brand descriptor ends at (.035em).

**The Two Voices Rule.** Use Lora for editorial headings and Manrope for body text, navigation and controls.

## Layout

The main container is (91.6%) wide, capped at (1440px), and becomes (89.7%) at mobile width. Header and topline have (4.2%) outer margins; at the wide breakpoint they are also capped at (1440px). Recurring section padding is recorded in the spacing tokens; it progresses from desktop to tablet to mobile without asserting an invented universal spacing scale.

Programme lists use three equal columns with a (25px) gap, reduced to (18px) at tablet widths; mobile uses one column and typically (38px) gaps. Catalog-specific overrides use (48px) desktop row gaps and (35px) mobile gaps. Paired editorial and configuration areas use roughly equal columns with (5–8%) gaps; they stack at mobile width. Sticky detail images and certificate/salon side panels return to normal flow on mobile. The home composition stays in the surface brief rather than becoming a template for every screen.

Breakpoints are inclusive max widths (1150px), (800px), (600px), (360px), plus a min width (1550px) large-screen adjustment. At (800px) the navigation becomes a toggle-controlled panel. At (600px) editorial pairs stack and the intro facts finish as a two-column grid with a full-row text link; superseded flex rules do not describe the final layout.

Images use `object-fit: cover`. Final overrides restore `height: auto` on ordinary images, programme images, story images, salon images and detail images so explicit aspect ratios determine the crop. Programme images use (1.26), then (1.35) on mobile; story imagery uses (1.22), then (1.2); detail imagery uses (.95), (.65) at tablet, then (1.25) on mobile. Hero images retain their more specific height rules and mobile fixed-height image container.

## Elevation & Depth

Most depth comes from tonal sections, photographs and hairline dividers. Programme cards have no surface box, radius or shadow. The certificate is the deliberate physical exception: diffuse shadow (`0 22px 45px #25382f35`) and slight rotation (-7deg). The open mobile navigation has a faint shadow (`0 18px 30px #26352c12`). Selected format choices use an inset underline (`inset 0 -2px var(--ink)`) as state feedback. The dialog dims the page with (`#17271f80`) rather than adding another raised card style.

**The Quiet Depth Rule.** Keep programme cards flat; reserve diffuse lift for the certificate artwork and the open mobile navigation.

## Shapes

Quiet rectangular geometry: no authored border-radius on buttons, chips, inputs, programme containers, dialog or the certificate rectangle. These are unrounded authored styles, not a fabricated radius scale or a browser-default normalization claim. Fine borders are (1px). The certificate alone carries two circular outline details (160px) and (180px), hidden at tablet/mobile widths; these survive separately from the removed repeating radial background decoration. The brand's sun-and-water SVG is an identity asset.

## Components

### Buttons

Compact and assured. Primary uses ink/paper, (56px) minimum height and the frontmatter padding; secondary is transparent with ink border/text and sand hover; light uses paper fill and border over dark sections. Hover changes fill and border to olive for the primary and light variants. State transitions are (.2s ease-out) for background, color and border; active controls shift down (1px). Global keyboard focus is (2px) with (5px) offset. Mobile hero buttons use (51px) minimum height and context-specific compact padding. Icon buttons have (44px) minimum width and height.

### Chips and format choices

Square outlined chips use (44px) minimum height and (12px) type, becoming (11px) with (9px 13px) padding on mobile. Pressed chips invert ink/paper; amount chips use (49px) minimum height and (12px) mobile text. Format choices are larger text-first rectangles with (72px) minimum height; selected fill is pale leaf with ink border and inset underline. Selection is expressed by `aria-pressed`, not a new universal hover fill.

### Cards / Containers

Programme cards are flat editorial groups: image, metadata, Lora title, supporting text, then a fine top rule separating the price/action row. No enclosing border or added internal padding. The gift card is material artwork with the frontmatter palette, padding and width, a (400px) maximum width and (1.63) aspect ratio; its mobile maximum is (310px). It is not the ordinary content-card template.

### Inputs / Fields

Transparent text fields span their column, use a single bottom border and the frontmatter padding, and inherit Manrope. Keyboard outlines keep the common thickness but use a (4px) offset here. The sort control is also transparent with a bottom rule and (44px) minimum height. No designed error or disabled visual variant is evidenced; do not invent one as extracted truth.

### Navigation

Desktop links have (12px 0) padding and a reserved transparent bottom border; the current page makes that border ink through `aria-current=page`. The final generic link-hover override keeps inherited color; footer links retain their specific pale-sage hover (`#c7d6a5`). Mobile navigation uses a paper panel, line border and the documented faint shadow; the toggle is made from two CSS strokes. Focus remains visible.

### Gift water-light artwork

The still material is two radial color washes (not repeating outline rings): (`#aab299` at 15% 90%) and (`#d3d8bf` at 90% 5%) over (`#879c8b`). The canvas has (.55) opacity. Its source uses MeshGradient colors (`#5b7968`, `#e7e4c8`) with speed (.12), plus SimplexNoise scale (3), speed (.09), opacity (.12), soft-light blending. These are component-specific materials, not global accent tokens.

An explicit pause/resume control appears only after successful WebGPU initialization. Motion pauses off-screen and in hidden documents; route changes destroy the instance. Reduced-motion preference, unavailable GPU or initialization failure retain the static CSS artwork; reduced motion also hides the canvas and removes transitions/animations globally. The final gift-art pseudo-element has `background: none`; do not revive its earlier repeating radial texture. Programme-photo hover zoom remains (1.025) over (.4s ease-out), subject to reduced motion.

### Dialog and status

The cart uses a native dialog on paper, line border, (32px) padding, (550px) width, maximum width `calc(100% - 30px)` and maximum height (90dvh); padding becomes (22px) on mobile. The status toast is ink/paper with (.2s) opacity/translation and a (2600ms) visible interval. These do not establish an additional shadow tier.

## Do's and Don'ts

### Do:
- **Do** preserve the approved milk/olive/sand world and Lora/Manrope pairing.
- **Do** use genuine client imagery and preserve the explicit editorial aspect ratios and object-fit crops.
- **Do** retain the final 11px supporting type on location facts, captions, breadcrumbs, source notes, footer legal links and certificate-preview notes.
- **Do** retain visible keyboard focus, pressed states, minimum control heights and the optional still water-light fallback.

### Don't:
- **Don't** replace the pinned palette or typography with another visual world.
- **Don't** turn the flat programme cards and square controls into rounded, raised tiles.
- **Don't** restore the removed repeating radial gift-background rings or the superseded 8–10px sizes on supporting text covered by the final overrides.
- **Don't** require animated artwork to read or operate the interface.

Resolved: directional arrows, FAQ plus/minus indicators and the cart-close icon use authored inline SVGs. Direction and FAQ icons use currentColor strokes (1.35), default directional size (16px), button-direction and FAQ size (20px); opening a FAQ hides its vertical stroke. Unicode glyphs no longer define these controls.

WebGPU verification: Camoufox verified the no-adapter static fallback; Chromium initialized a genuine GPU adapter and the shader effect. These browser results are supplied by the final implementation review; this documentation update did not rerun browser checks. Runtime rendering and contrast were not re-audited in this documentation update.

## Motion extension — 15 November 2026

The user requested richer interaction and motion within the approved world. `experience.css` now supplies the final motion cascade. Keep the same colours, fonts and flat square controls. UI ease-out is cubic-bezier(.23,1,.32,1), fast feedback 160ms, regular transitions around 240ms. Active controls scale to .975. Fine-pointer programme photos scale to 1.045 over 550ms; touch hover is not required. Hero title lines reveal sequentially; sections enter once per route. Card selection uses a sliding filter indicator and a live result count. The certificate card uses a small interruptible pointer tilt and live plain-text personalisation. Reduced motion disables movement; keyboard actions remain immediate. No continuous UI loops. Lucide supplies selected utility icons; directional arrows and FAQ controls remain authored SVG. Cart-icon rotation is applied to its HTML wrapper, never to the SVG transform attribute. Wave paths in the brand mark remain static.

## Scroll and reference extension — 15 November 2026

The user selected motion and interactive effects as the reference priority. Preserve the approved palette and typography. On desktop, a 190svh certificate story uses one 100svh sticky stage; the card changes perspective and scale with native scrolling, and the copy ground switches between existing paper and ink colours. Mobile and reduced motion use an ordinary unpinned section. A button flips the two authored certificate faces, with immediate keyboard/reduced-motion state changes. Programme photography bridges card-to-detail navigation via a temporary, noninteractive FLIP overlay that is always removed on completion or route cleanup. Magnetic motion is limited to arrow children, keeping hit targets fixed. Hero image entry uses a clip mask, followed by a bounded scroll transform.

Context sizes retained from the implementation: supporting UI 11–15px; certificate message 17–25px across mobile/desktop; certificate values 18px; page/scene display 36–66px. Existing line and leaf-border shades support feedback controls. Implementation references: experience.css, experience-source.js, interactive-scenes.js. These intentional context sizes extend the compact documentation ramp rather than changing the brand fonts. No new independent visual world or third-party 3D asset was introduced.

## Typography refinement — version 5

The user rejected the compact type, weak buttons and generic presentation. This supersedes earlier 11px supporting-role guidance. `refinement.css`, loaded after the base and motion styles, owns typography and responsive control geometry. Manrope 600 leads page and section headings; Lora remains on the brand and gift object. Body text is 18px, programme descriptions 17px, primary controls 16px, supporting information 14px and legal text 13px. Small brand signatures are the only 11–12px decorative exceptions.

Primary controls are at least 60px high on desktop and 58px on phones. Hero buttons stack on phones. Programme grids use three columns on wide screens, two below 1100px and one below 700px. Type grows without squeezing cards or certificate options. Labels use normal tracking; heading tracking never falls below -.04em. Existing interactions and reduced-motion behavior remain.

## Пользовательское расширение v8 — цветовые варианты
Новый запрос пользователя разрешает исследовать альтернативные палитры. Исходная палитра остаётся default; ограничения предыдущей редакции о неизменности цветов не запрещают эти варианты. Форма, типографика и функциональность общие, чтобы сравнивать именно цвет. Варианты/обоснование/контраст: COLOUR-DIRECTIONS.md. Токены: palette-tokens.json; CSS: themes.css; интерактивная презентация: palettes.html. Рекомендация для текущих интерьеров — песок/терракота; более контрастная альтернатива — графит/шампань; эмоциональная — бордо/пудра.
