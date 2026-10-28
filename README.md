# Club de Tenis Alzira — Website

Simple, modern static website for Club de Tenis Alzira (Alzira, Valencia, Spain).

## Current status

**Phase 1:** HTML + CSS + JavaScript marketing homepage  
**Phase 2 (later):** User accounts / member platform — not started

Full scope notes: [PROJECT_PLAN.md](./PROJECT_PLAN.md)

## How to open the site

1. Open the project folder in Finder or in Cursor.
2. Double-click `index.html`, **or**
3. In Cursor, right-click `index.html` → Open with Live Server / preview, **or**
4. From a terminal in this folder:

```bash
open index.html
```

No install, build step or account is required for Phase 1.

## Project files

| File | Role |
|---|---|
| `index.html` | Page content and structure |
| `css/styles.css` | Colours, layout, responsive design, animations |
| `js/main.js` | Mobile menu, smooth scroll, scroll animations, membership form |
| `assets/images/` | Place photos of the club here later |

## Editing placeholders

Search in `index.html` for `PLACEHOLDER` (or look at the contact / reservas / form sections) and replace:

- Phone number for reservations
- Email address for the Hazte socio form (`data-mailto` / form config in `js/main.js`)
- Instagram, restaurant, address, Maps links

## Phase 1 features

- Responsive navigation with mobile menu
- Hero with club branding
- Reservas: court list + call-to-book phone link
- Instalaciones overview
- Hazte socio conditions + interest form (opens the user’s email app via `mailto:`)
- Contact section and footer
- Subtle scroll and hover animations

## Git note

If `git` fails with an `xcode-select` error on this Mac, install tools first:

```bash
xcode-select --install
```

Then:

```bash
git init
git add .
git commit -m "feat: Phase 1 static homepage for Club de Tenis Alzira"
```
