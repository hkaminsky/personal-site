# harrisonkaminsky.com

Harrison Kaminsky's personal site: projects, work history and awards.

Built with [Astro](https://astro.build), Tailwind CSS and TypeScript, starting from the [Astro Nano](https://github.com/markhorn-dev/astro-nano) theme by Mark Horn.

## Editing content

Content lives in markdown files under `src/content/`:

| What | Where |
| :--- | :---- |
| Projects | `src/content/projects/[Name]/[Name].md` |
| Project images | `public/project-images/` |
| Blog posts | `src/content/blog/[slug]/index.md` |
| Work history | `src/content/work/` |
| Awards | `src/content/awards/` |
| Site name, description and social links | `src/consts.ts` |
| Home page intro | `src/pages/index.astro` |

Good to know:

- Content filenames must end in `.md`, or they won't appear on the site.
- Add `draft: true` to the top section of a blog post or project to hide it.
- The "writing" menu link, the home page's "Latest writing" section and the `/blog` page only appear when there's at least one published blog post.
- Save project images as WebP, at most 1920px wide, to keep pages fast.
- Describe what each image shows in its square brackets: `![Cruise search results with filters](/project-images/...)`.

## Running it locally

Requires [Node.js](https://nodejs.org) 24 and [pnpm](https://pnpm.io).

| Command | What it does |
| :------ | :----------- |
| `pnpm install` | Installs dependencies |
| `pnpm dev` | Starts the site at `localhost:4321` |
| `pnpm build` | Checks the code and builds the site to `dist/` |
| `pnpm preview` | Previews the built site |
| `pnpm lint` | Checks the code for common mistakes |

## Publishing

Every push to `main` builds and publishes the site to GitHub Pages, using `.github/workflows/deploy.yml`. The `dist/` folder is generated during that build, so it isn't kept in the repo.

See [`agent_context.md`](agent_context.md) for more technical detail. To write or edit a project page, start with [`case_study_guide.md`](case_study_guide.md).
