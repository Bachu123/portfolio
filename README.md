# Mubashir Buhari | AI Engineer

Personal portfolio. I build production agentic AI systems: multi-agent orchestration, tool use, RAG and agent memory, and human-in-the-loop learning loops.

## What's on the site

- **Hero** with a live orchestration graph shaped like Genie (1 coordinator, 11 specialist agents, 94 tools)
- **Impact** metrics, **experience** timeline, filterable **projects**
- An interactive **terminal** (`help`, `whoami`, `impact`, `projects`, `skills`, `contact`, `resume`, ...)
- Skills, research (HAV-DF, arXiv:2411.15457), education and a contact form

## Stack

React 18, TypeScript, Vite, Tailwind CSS, framer-motion, shadcn/ui.

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```

## Editing content

All text, links and numbers live in [`src/data/profile.ts`](src/data/profile.ts). Components only render that data.
The resume served by the site is `public/Mubashir_Buhari_Resume.pdf`.
The hero photo is `public/images/portrait.webp` (a transparent cut-out) and the small card photo is `public/images/avatar.webp`. Replace both to change the photo; a high-resolution portrait on a plain background gives the sharpest result.

The contact form posts through [FormSubmit](https://formsubmit.co). The first message triggers a one-time activation email to the inbox; confirm it and later messages arrive normally.

## Contact

- Email: mubashirbachu1@gmail.com
- LinkedIn: [mubashir-buhari-8ba363224](https://www.linkedin.com/in/mubashir-buhari-8ba363224)
- GitHub: [Bachu123](https://github.com/Bachu123)
