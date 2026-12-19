# NovaSaaS — Work in perfect motion.

An original, responsive SaaS portfolio concept by Sarfraz Saeed, redesigned with AI assistance. The product demonstrates workflow automation through a local, interactive frontend. It is not a live automation service.

## Preview

https://novasaas-landing-page-hazel.vercel.app/

## Highlights

- Three selectable workflow examples with an animated step-by-step simulation, selectable step inspector, collapsible sample payload, reset and run feedback.
- Cinematic responsive editorial layout, original AI-generated orbital artwork optimized as a 66 KB WebP, visual workflow studio, custom design tokens and composable React components.
- Monthly/annual pricing comparison, keyboard-operable FAQ, mobile navigation and validated signup demo.
- Clear demo labeling, keyboard focus and reduced-motion preferences. All reporting and pricing data are illustrative; no external integrations, subscriptions, email collection or backend are included.

## Run locally

Use a Node.js version compatible with the lockfile (Node 22.12+ or Node 24 recommended).

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
```

## Source structure

- `src/App.tsx` — page structure, product sections, pricing, FAQs and navigation.
- `src/components/sections/WorkflowPreview.tsx` — selectable local workflow simulator.
- `src/components/forms/WaitlistForm.tsx` — validated mock signup, failure handling and success state.
- `src/index.css` — responsive layout, component design and accessibility preferences.

The earlier design is preserved in Git history. To turn this concept into a production service, connect authenticated backend APIs, replace illustrative claims and pricing with verified product information, and implement actual billing and privacy controls. The portfolio owner should review the code and disclose AI assistance as required by any creator program.
