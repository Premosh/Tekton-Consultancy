# Tekton Consultancy Website

## Run locally

```powershell
npm install
npm run dev
```

## Current status

### Completed

- React/Vite application scaffolded from the initial construction-site prototype.
- Tekton content loaded from `public/data.json`.
- Services updated to Architecture, Engineering, Interior Design and Project Management.
- Featured projects updated to Hillside Family Residence, Lakeview Resort and Central Business Tower.
- Phone contact added: `01-5422365`.
- Exact Google Maps destination retained through the provided link and displayed with an OpenStreetMap preview centered on the supplied coordinates.
- Black, off-white and red visual system implemented.
- Sora display font and Manrope body font added.
- Homepage redesigned as a full-bleed editorial experience with:
  - image-led hero;
  - automatic 3D hero carousel;
  - manifesto section;
  - image-overlay discipline cards;
  - featured project index;
  - red statement section;
  - location section.
- Inner pages restyled to move away from the Aztec construction-site layout.
- Team, projects, services, about, contact and project-detail pages updated for Tekton positioning.
- Route changes now reset the browser scroll position to the top.
- Responsive mobile layouts retained for hero, cards, navigation and content grids.

## Content source

The initial services, project names, team structure and positioning were taken from the supplied Tekton reference website. Placeholder names and sample figures remain provisional where the source identifies them as draft content.

## Architecture

```text
src/components/layout       Header, Footer
src/components/common       shared utilities such as ScrollToTop
src/components/sections     reusable content sections
src/pages                   route-level pages
src/data/dataSource.js       JSON data loader
src/hooks/useSiteData.js     data loading state
public/data.json             editable site content
```

## Design system

- Background: near-black `#101010`
- Primary text: off-white `#f4f4f1`
- Accent: red `#c62828`
- Display font: Sora
- Body font: Manrope
- Responsive breakpoints: 760px and 1100px
- Spacing base: 8px rhythm

## Validation note

The JSON content has been validated successfully. Dependency installation and Vite build validation still require a working npm registry connection because the local cache does not contain all packages, including `@tailwindcss/vite`.

## Remaining work

1. Replace draft team names, sample statistics and placeholder imagery with approved Tekton assets.
2. Add real email, WhatsApp and office details when supplied.
3. Add form submission handling and server-side validation.
4. Add SEO schema, analytics and production deployment configuration.
5. Add optional insights/news content.
6. Plan the ASP.NET Core CMS/API and admin workflow.
