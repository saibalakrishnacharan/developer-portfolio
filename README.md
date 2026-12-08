# Kovvuru Sai Bala Krishna Charan — Developer Portfolio

**Live website:** https://kovvuru-sai-bala-krishna-charan.vercel.app

Personal portfolio built with **Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion**.

## Pages and features

- Responsive home page with experience, technical skills, education, achievements and contact links
- Five project case studies at `/projects/[slug]` with conceptual architecture diagrams
- Light/dark colour-theme toggle
- SEO metadata, `robots.txt` and sitemap
- Downloadable resume at `/Sai_Bala_Krishna_Charan_Kovvuru_Resume.pdf`
- Platform architecture diagram (NestJS + Python/FastAPI) near the top of the home page

## Edit portfolio information

| File | Edit |
| --- | --- |
| `app/data.ts` | Name, role, profile links, skills, project case studies |
| `components/Portfolio.tsx` | Hero, experience, education, achievements, home page layout |
| `app/projects/[slug]/page.tsx` | Detailed case-study page structure and diagram |
| `app/globals.css` | Colours, spacing, typography and responsive styles |
| `public/Sai_Bala_Krishna_Charan_Kovvuru_Resume.pdf` | Only downloadable resume (download filename matches) |
| `public/diagrams/platform-architecture.png` | Platform architecture diagram shown on home page |
| `app/layout.tsx` | SEO metadata |

## Run locally

Requires Node.js 20 or 22.

```bash
git clone https://github.com/saibalakrishnacharan/developer-portfolio.git
cd developer-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

Before publishing changes, verify the production build:

```bash
npm run build
```

## Publishing future updates

The current Vercel site was **deployed directly**, not from this GitHub repository. This means **committing to GitHub alone will not update your live site** until Git integration is configured.

To enable automatic deployment, open your existing `developer-portfolio` project in the Vercel dashboard, go to **Settings → Git**, and connect the **personal** repository `saibalakrishnacharan/developer-portfolio`. Select the `main` production branch. Avoid importing it as a second project.

Then each push to `main` should trigger a production deployment of this source.

Make sure the Vercel production environment includes:

```bash
NEXT_PUBLIC_SITE_URL=https://kovvuru-sai-bala-krishna-charan.vercel.app
```

> The included resume is a **draft**. Review and replace it with the final approved document before sharing the site with recruiters. Project architecture diagrams are illustrative rather than confidential production diagrams.

No ChatGPT/OpenAI attribution is included in the website.
