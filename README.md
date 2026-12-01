<<<<<<< HEAD
# Ashish Prajapati - Developer Portfolio

A production-ready React portfolio built with Vite, TypeScript, Tailwind CSS, Framer Motion, GSAP, React Router, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Where to edit content

All content lives in `src/data/`:

- `site.ts` - name, roles, contact details, social links, education placeholder
- `projects.ts` - every project, filter category, stack, features, links
- `skills.ts` - skill categories and tags
- `experience.ts` - internships and programs
- `achievements.ts` - milestones
- `certifications.ts` - credentials and placeholder links/images
- `journey.ts` - interactive About timeline

Adding a project to `projects.ts` automatically adds it to the grid and filters. Leave `github` and `demo` as `null` until a real URL exists; the UI shows honest placeholders instead of inventing links.

## Contact form

By default the form validates locally and opens the visitor's email client with a prefilled message. It does not claim to send anything from the browser.

To send through a real backend, set `VITE_CONTACT_ENDPOINT` in a `.env` file. The endpoint must accept a JSON POST with `name`, `email`, `subject`, and `message`.

## Resume

`public/Ashish-Prajapati-Resume.pdf` is generated from verified details by `scripts/generate-resume.mjs`. Regenerate it after editing that script:

```bash
node scripts/generate-resume.mjs
```

Replace the PDF with an officially reviewed resume when one is available; the download links point to `/Ashish-Prajapati-Resume.pdf`.

## GitHub section

The GitHub panel fetches public profile, repository, and event data from `https://api.github.com/users/Anticoder03` at runtime. It never hardcodes contribution or repository statistics. If the API is unavailable, the section shows an error state with a retry button rather than fabricated data. Contribution graphs are omitted because they require an authenticated API request.

## Theme and motion

- Theme follows the system preference on first visit and can be toggled in the navbar. The choice is saved in `localStorage`.
- Animations use Framer Motion for component interaction and GSAP ScrollTrigger for scroll-driven sequences.
- All motion is disabled for `prefers-reduced-motion: reduce`.
=======
# Ashish-prajapati-03.github.io
>>>>>>> 44a4aac16a7c8d49e9b6f9c6f80ac14cab79829e
