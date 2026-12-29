# Project: Forward Bar Co (Astro)

This is an Astro-based website project for **Forward Bar Co**. It uses modern web technologies to deliver a fast and maintainable site.

## 🚀 Project Overview

*   **Framework:** [Astro](https://astro.build/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v4)
*   **CMS:** [Sanity](https://www.sanity.io/) (Embedded Studio at `/studio`)
*   **Deployment:** (TBD, likely Netlify or Vercel)

## 🧞 Commands

All commands are run from the root of the project:

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro ...` | Run Astro CLI commands |

### Agent-Specific Development
When starting the dev server as an agent, you can use:
```bash
astro dev --background
```
Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## 📂 Project Structure

*   `src/pages/`: Contains the site's pages. `index.astro` is the homepage.
*   `src/pages/studio/[...index].astro`: The embedded Sanity Studio route.
*   `src/components/`: Reusable Astro components.
*   `src/layouts/`: Common page layouts.
*   `src/assets/`: Static assets like images and SVGs used in components.
*   `public/`: Static files that will be served directly (e.g., `favicon.svg`).
*   `studio/`: Sanity Studio configuration and schema definitions.
    *   `schemaTypes/`: Contains document and object schemas (packages, blog, gallery, etc.).
*   `astro.config.mjs`: Astro configuration, including Tailwind, Sitemap, Sanity, and React integrations.

## 🛠 Development Conventions

*   **TypeScript:** The project uses TypeScript (strict mode) for better developer experience and type safety.
*   **CSS:** Tailwind CSS v4 is used for styling. Prefer utility classes over custom CSS where possible.
*   **Components:** Leverage Astro components for UI logic. Use React components (via `@astrojs/react`) primarily for the Sanity Studio or complex client-side interactivity.
*   **Content Management (Sanity):**
    *   All marketing content, packages, and blog posts are managed via Sanity Studio at `/studio`.
    *   Schema changes should be made in `studio/schemaTypes/` and registered in `studio/schemaTypes/index.ts`.
    *   Images from Sanity should be handled using `@sanity/image-url`.

## 📖 Documentation

*   [Astro Documentation](https://docs.astro.build)
*   [Tailwind CSS Documentation](https://tailwindcss.com/docs)
*   [Sanity Documentation](https://www.sanity.io/docs)
