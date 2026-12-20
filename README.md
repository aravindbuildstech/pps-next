# Patriot Power Services website: Next.js version

A Next.js rebuild of the single-file prototype in `../pps-site/index.html` (v48). That file and the Vercel preview stay untouched. This version has **not** been deployed.

## Stack
- Next.js 16 App Router (Turbopack, `cacheComponents`), React, TypeScript
- Tailwind CSS v4. Theme tokens are in `src/app/globals.css`. One plain CSS file holds the SVG art classes: `src/components/lhb/lhb-art.css`
- GSAP for scroll reveals (`src/components/ScrollReveals.tsx`)
- Forms post to a Server Action (`src/app/actions.ts`, `submitLead`). It is a HubSpot stub for now.

## Run
```sh
npm install
npx next dev -p 3008      # 3005 to 3007 are used by other sites
npx next build            # production build
```
Review mode (shows placeholders and Verify tags): add `?review=1`.

## Routes
The old hash routes are now real paths:

| Path | What it is |
|---|---|
| `/` | Home |
| `/liquid-heat-bank` | Liquid Heat Bank™ |
| `/lhb-one-pager` | One-pager |
| `/case-study` | Case study |
| `/rentals` | Rentals |
| `/commissioning-bundle` | Commissioning bundle |
| `/asset-management` | Asset management |
| `/equipment` | Equipment |
| `/equipment/[liquid-heat-bank\|lc20\|2805]` | One equipment unit |
| `/about` | About |
| `/contact` | Contact |
| `/accessibility` | Accessibility |

Old links like `/#rentals` are sent to the new paths (`HASH_ROUTES` in `src/lib/site.ts`, handled in `ClientEffects.tsx`).

## Flags and content
- `LHB_LIVE` is in `src/lib/flags.ts`. When it is false, the Liquid Heat Bank™ routes get `noindex`, and the Liquid Heat Bank™ content is hidden.
- Equipment units are in `src/lib/units.ts`, leaders in `src/lib/leaders.ts`, and the accessibility report data in `src/lib/a11y-report.ts`.
- The project rules in `../pps-site/CLAUDE.md` still apply: copy, accessibility, brand, and deploy only when Bret says so.

## Not carried over from the prototype
- The Design v2 switch for Home (`?v=2`), the H1 previews, and the review notes toggle
- View Transitions between pages, and the hero zoom on page entry
- The Marker.io feedback widget
