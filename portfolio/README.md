# odulapalli1414.github.io

Personal portfolio of Odulapalli Hitesh, built with Next.js, React Three Fiber and Tailwind CSS. It is exported as static HTML and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit content

All text (intro, work case studies, skills, projects, links) lives in `lib/content.ts`.

- Add a side project: add an entry to the `projects` array.
- Add a resume: put `resume.pdf` in `public/` and set `resume: "/resume.pdf"` in `profile`.

## Structure

- `components/experience/ParticleField.tsx`: the WebGL particle field. 16,000 particles morph between nine shapes (your name, an AI core, the connector network, microservices, the agent pipeline, a galaxy, a wave, a torus knot and an @) as you scroll, using a custom GLSL shader.
- `lib/shapes.ts`: the point clouds for each shape.
- `lib/scenes.ts`: the scene order and where each shape sits on screen.
- `components/experience/`: smooth scrolling (Lenis), the loading intro, custom cursor, section rail and the Ctrl+K command palette.
- `components/*.tsx`: page sections, including the interactive terminal and the work demos.
