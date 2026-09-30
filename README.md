# GreatPort

Great-Anthony Umukoro's DevOps and cloud engineering portfolio, with an interactive infrastructure galaxy and an automatic photo slideshow.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js 24 and pnpm 11.19.0
- Prerendered Next.js page; no separate application backend

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Verification

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm start
```

The production preview runs at `http://localhost:3000`. While it is running, use a second terminal to run `pnpm test:resume-http`. Close the preview before rebuilding.

## Content

The portfolio content is based on Great-Anthony's resume and selected GitHub work. Contact links include email, LinkedIn, GitHub, and resume.

View Resume opens `/resume`, a responsive HTML reader using the supplied resume's content. Download Resume uses `/resume/download`, which serves the unchanged PDF with an attachment response header. The original PDF is still available at `/assets/Great-Anthony_Umukoro_Resume.pdf` for preview and existing links. Mobile browsers control their own saving interface.

When updating the resume, replace `public/assets/Great-Anthony_Umukoro_Resume.pdf` and update `lib/portfolio-data.ts` and the resume-specific project highlights in `app/resume/page.tsx`. AWS and Terraform certifications are explicitly in progress. Web contact details remain email, LinkedIn, and GitHub.

Run `pnpm test:resume-http` against a running preview to verify the reader, attachment headers, HEAD support, and unchanged PDF bytes. An alternative base URL can be supplied with `pnpm test:resume-http https://www.greatops.cloud`.

## Vercel Deployment

- Import `GreatlyDev/GreatPort` as a **new** Vercel project.
- Use the repository root (`./`), Next.js, and Node.js 24.
- `vercel.json` pins installation and runs type checking, content checks, and the production build.
- No secrets, database, or GitHub API token are required. Repository links are static, not live API calls.
- Do not select or modify the `taylorjones` project or deploy the parent DesignPortfolio folder.
- After publishing, test the production domain without signing in, open and download the resume, and check the contact links on a phone.
- Generate the career-fair QR code from the stable production domain, not localhost or a protected preview URL.

Next.js was updated to 16.3.7 on September 29, 2026. The maintainers announced an additional security release planned for September 30; check the official Next.js security notice and apply the published update when available.
