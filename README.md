# Ryno Mobility

A calm, responsive concept website for an on-demand goods delivery platform, with an illustrative city scene and an operations dashboard.

**Live demo:** [Add deployment URL]  
**Repository:** [Add repository URL]

## Screenshots

_Add desktop and mobile screenshots here._

## What this is

This is a concept website created for a take-home assignment. All operational figures, driver details, routes and fares are illustrative sample data; the forms do not send information. This project is not affiliated with Ryno Mobility.

## Tech stack

- **React, TypeScript and Vite** — component-based UI, typed data and a fast development/build workflow.
- **Tailwind CSS** — utility-first styling alongside focused component styles and design tokens.
- **React Three Fiber and Three.js** — a city scene made from original geometric primitives.
- **Framer Motion** — restrained interface transitions with reduced-motion support.
- **Recharts** — responsive operational charts.
- **Lucide React** — consistent interface icons.

## Run locally

```sh
npm install
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`. `npm run lint` runs Oxlint, and `npm run format:check` checks formatting.

## Project structure

```text
src/
  components/
    dashboard/  KPI cards, charts, tooltips and shipments
    forms/      Client-side business and driver forms
    layout/     Navigation and footer
    sections/   Hero, fleet, process, operations and trust sections
    three/      Lazy-loaded city scene and static fallback
    ui/         Shared accessible UI components
  data/         Typed sample content and dashboard data
  hooks/        Viewport, motion and timing helpers
  lib/          Formatting, validation and theme helpers
  styles/       Theme tokens and global styles
public/         Favicon and static assets
```

## Design and implementation decisions

- The interface is light-first, with a soft dark alternate theme, indigo accents, mint highlights and Plus Jakarta Sans.
- The identity and illustrations are original; the site does not reproduce the real brand.
- The hero city is assembled from primitive geometry. It is lazy-loaded, caps device pixel ratio, pauses when off-screen or the tab is hidden, and uses a static fallback for reduced motion or unsupported WebGL.
- Charts are lazy-loaded and reserve their space. Data is clearly identified as sample data.
- Sections support narrow screens, keyboard operation and visible focus states. Motion-sensitive behavior respects `prefers-reduced-motion`.
- The enquiry forms validate locally and confirm that no submission was sent; they make no network requests.

## Ops Pulse metrics

All metrics are mock values. Percentage rates are represented as percentages, and changes compare the selected period with its supplied previous-period baseline: `(current - previous) / previous`. Counts are formatted for the Indian numbering system.

| Metric                    | Definition / calculation                                      | Why it matters                                      |
| ------------------------- | ------------------------------------------------------------- | --------------------------------------------------- |
| Deliveries completed      | Count of completed handovers in the period.                   | Describes fulfilled delivery volume.                |
| On-time delivery rate     | On-time handovers ÷ completed handovers × 100.                | Indicates reliability against estimated windows.    |
| Average delivery time     | Average time from booking to handover, in minutes.            | Helps set realistic route expectations.             |
| Fleet utilisation         | Online driver time spent on trips ÷ online driver time × 100. | Shows how available capacity is being used.         |
| Booking-to-match time     | Average seconds from booking to driver match.                 | Highlights how quickly requests find capacity.      |
| Average pickup ETA        | Average estimated minutes from booking to pickup.             | Supports dispatch planning and customer updates.    |
| Driver acceptance rate    | Accepted trip offers ÷ offers made × 100.                     | Helps assess matching fit and availability.         |
| Cancellation rate         | Cancelled bookings ÷ bookings × 100.                          | Indicates disruption before delivery completion.    |
| Trip completion rate      | Completed trips ÷ matched trips × 100.                        | Tracks end-to-end execution after matching.         |
| Average rating            | Mean post-delivery feedback score, out of 5.                  | Offers a sample signal of the handover experience.  |
| Demand vs. supply by hour | Illustrative hourly requests compared with active drivers.    | Makes periods of tighter driver capacity visible.   |
| Vehicle mix               | Completed trips grouped by vehicle category.                  | Shows the balance of vehicle capacity in use.       |
| Performance by area       | Area-level on-time percentage or average match time.          | Helps compare service patterns across sample areas. |

## Accessibility and responsiveness

The page uses semantic landmarks and headings, labelled controls, keyboard-operable tabs and accordions, text alternatives for chart data, visible focus rings and responsive layouts. Reduced-motion preferences disable animated updates and the animated city. The design is intended to work from small mobile screens through desktop widths.

## Known limitations and next steps

- The dashboard, shipments and fares use static sample data rather than a live service.
- Forms are demonstration-only and do not submit or persist information.
- A production version could connect a validated data API, add authenticated access for an operations view, and provide a live map with privacy-aware tracking.
- Deployment URLs and screenshots are placeholders to be filled in after publishing.

## Deploy

The included `vercel.json` configures the SPA rewrite and long-lived caching for built assets. From the project root:

```sh
npm install
npm run build
```

Deploy the generated `dist/` directory to a static host configured for SPA fallback. For Vercel, import the repository or run `npx vercel --prod`; use `npm run build` as the build command and `dist` as the output directory. The app expects to be served from the domain root.
