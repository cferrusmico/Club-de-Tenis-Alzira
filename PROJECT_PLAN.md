# Club de Tenis Alzira — Project Plan

**Status:** Phase 1 static site redesigned to match mockup (forest green + terracotta, real photos). Placeholders pending.  
**Last updated:** 2026-10-27

This document is the source of truth for scope and phases. Distinguish:

- **Confirmed** — agreed for the current phase.
- **Placeholder** — content waiting for real club data.
- **Phase 2** — deferred until after the marketing site is solid.

---

## 1. Project brief

Build a professional website for **Club de Tenis Alzira** (Alzira, Valencia, Spain) in two phases:

1. **Phase 1 (now):** A single-page HTML, CSS and JavaScript site that presents the club, explains how to reserve by phone, and collects membership interest via a simple form.
2. **Phase 2 (later):** User accounts and a member platform (planned separately when you are ready).

### Phase 1 goals

- Modern, responsive look with subtle animations.
- Easy for a beginner to open, read and edit.
- No frameworks, databases or payment systems yet.

---

## 2. Phases

| Phase | Scope |
|---|---|
| **Phase 1** | Static homepage: hero, reservas (phone), instalaciones, hazte socio (conditions + form), contacto, footer |
| **Phase 2** | User accounts / member platform (auth, profiles, later booking if needed) |

### Explicitly out of Phase 1

- Online booking calendar
- User registration / login
- Member vs non-member pricing engine
- Stripe / Supabase / database
- Separate `/hazte-socio` page (membership lives on the homepage)

---

## 3. Sitemap (Phase 1)

Single page: `index.html`

```text
Nav → Hero → Reservas → Instalaciones → Hazte socio → Contacto → Footer
```

Optional short Equipo / Escuela placeholder may appear if useful for navigation; real coach content comes later.

---

## 4. Functional requirements (Phase 1)

| ID | Requirement | Status |
|---|---|---|
| F1 | Responsive layout (desktop, tablet, mobile) | Confirmed |
| F2 | Hero with club name and CTAs | Confirmed |
| F3 | Reservas: list courts + phone to call | Confirmed |
| F4 | Instalaciones overview | Confirmed |
| F5 | Hazte socio: conditions + email/phone form | Confirmed |
| F6 | Form sends via `mailto:` to club email | Confirmed (placeholder address until provided) |
| F7 | Contact details + Instagram + restaurant links | Confirmed (placeholders) |
| F8 | Smooth scroll, mobile menu, scroll-in motion | Confirmed |
| F9 | Respect `prefers-reduced-motion` | Confirmed |

### Reservas content (Confirmed)

- 5 tennis courts  
- 1 padel court  
- 1 football pitch  
- 1 gym  
- Users call a phone number to book (no online calendar in Phase 1)

### Hazte socio (Placeholder copy until club confirms)

- About €50/month (provisional)
- Discounted court reservations
- Gym access year-round
- Pool access in summer season
- Form fields: email, phone, Enviar

---

## 5. Technical approach (Phase 1)

| Layer | Choice |
|---|---|
| Markup | `index.html` |
| Styles | `css/styles.css` |
| Behaviour | `js/main.js` |
| Form delivery | `mailto:` (no backend) |
| Hosting (later) | Any static host (GitHub Pages, Netlify, Vercel static, etc.) |

### File structure

```text
/
  PROJECT_PLAN.md
  README.md
  .gitignore
  index.html
  css/styles.css
  js/main.js
  assets/images/
```

---

## 6. Design notes

- Colours: white base, blue primary, yellow and red as light accents
- Typography: system font stack in Phase 1 (Amulya/Synonym later if licensed files are provided)
- Motion: section fade/slide-in, button hover, smooth scroll; honour reduced motion
- Hero: full-bleed brand-first composition; no booking widgets in the first viewport

---

## 7. Placeholders to replace with real club data

- [ ] Reservation phone number
- [ ] Membership form destination email
- [ ] Club public email
- [ ] Address and Google Maps link
- [ ] Instagram URL
- [ ] Restaurant Vistoso URL
- [ ] Hero and facility photos
- [ ] Final membership price and exact conditions
- [ ] Coach / school content (if kept on the page)

---

## 8. Phase 2 (outline only)

When Phase 1 is approved and you want to continue:

- User registration and login
- Member vs non-member distinction
- Possible online booking and payments (to be planned in detail then)

Do not start Phase 2 until you explicitly ask for it.

---

## 9. Decision log

| Date | Decision |
|---|---|
| 2026-10-27 | Pivot from React/Supabase/Stripe MVP to simple HTML/CSS/JS Phase 1 |
| 2026-10-27 | Reservations = court list + phone call (no calendar) |
| 2026-10-27 | Hazte socio = homepage section + mailto interest form |
| 2026-10-27 | Accounts / booking platform deferred to Phase 2 |
| 2026-10-27 | UI redesigned to mockup: DM Sans, forest/terracotta, hero photo, Equipo/Escuela sections |
