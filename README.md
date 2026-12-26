# GreatPort

Great-Anthony Umukoro's DevOps and cloud engineering portfolio. Nightfall moves from a sunset above the clouds to a starry, moonlit contact section. Opening a project highlights the constellation beside its title for the rest of that page view.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Three.js, Lucide icons, and self-hosted Archivo, IBM Plex Mono and Instrument Serif fonts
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

Start at [app/page.tsx](app/page.tsx). [Nightfall styles](app/sky/nightfall.css) control the horizon and moonrise. The sunset and contact section share a [sky renderer](app/sky/sky-motion.ts) and [cloud motion](app/sky/cloud-field.ts). Each sky pauses offscreen. Reduced motion and browsers without WebGL keep a static cloud image.

Sweep the mouse across a bright cloud edge in each sky. The edge should move with the sweep and settle back under a stationary pointer. On a phone, [tap an open patch of sky](app/sky/phone-tap.ts) in the introduction or Contact. Nearby clouds should drift briefly after release. Swipe from the same spot to check native scrolling. Pinching, holding and using links should leave the wind alone. With `playwright-core` and `sharp` available, run `node scripts/verify-cloud-motion.cjs http://localhost:3000/` against the production preview to track this movement in Chromium.

[Project stories](app/sky/project.tsx) pair [diagrams](app/sky/project-diagram.tsx) with evidence and source links. The EKS replay uses a recorded run, ADIA follows a sample finding, Kairos illustrates the hackathon build and Cerebro demonstrates a shared request limit locally. Project images only mount in the viewer. [Media and captions](lib/studio-media.ts) feed the [shared galleries](components/portfolio/studio-galleries.tsx).

Check the homepage on a phone and desktop after a build. Retry the rollback, trace ADIA to its source, explore the Kairos graph and send three requests across the two Cerebro workers. Open a screenshot, press Escape and check that focus returns. Scroll to Contact with project panels open and closed, then repeat with reduced motion.

At 390×844 and 844×390, open Kairos from View projects. Check that Send one event comes into view and that opening an already visible walkthrough leaves the page in place. In About, advance one photo and press Play once. With reduced motion enabled, the photos should only change manually.

Featured work includes StrawHats MLOps, ADIA, Kairos, and Cerebro OSRS. The Kairos row links to the team write-up. The walkthrough includes the waitlist and award photo. Cerebro screenshots show an isolated local test account. Private repositories are not linked.

View Resume opens `/resume`, a responsive HTML reader using the supplied resume's content. Download Resume uses `/resume/download`, which serves the unchanged PDF with an attachment response header. The original PDF is still available at `/assets/Great-Anthony_Umukoro_Resume.pdf` for preview and existing links. Mobile browsers control their own saving interface.

When updating the resume, replace `public/assets/Great-Anthony_Umukoro_Resume.pdf` and update `lib/portfolio-data.ts` and the resume-specific project highlights in `app/resume/page.tsx`. AWS and Terraform certifications are explicitly in progress. Web contact details remain email, LinkedIn, and GitHub.

The [shared horizon mark](app/brand.tsx) appears on the homepage, résumé and [404 page](app/not-found.tsx). The homepage metadata uses [a static preview](public/greatops.jpg) so shared links show the signature and sunset.

Run `pnpm test:resume-http` against a running preview to verify the reader, attachment headers, HEAD support, and unchanged PDF bytes. An alternative base URL can be supplied with `pnpm test:resume-http https://www.greatops.cloud`.

## Vercel Deployment

- Import `GreatlyDev/GreatPort` as a **new** Vercel project.
- Use the repository root (`./`), Next.js, and Node.js 24.
- `vercel.json` pins installation and runs type checking, content checks, and the production build.
- No secrets, database, or GitHub API token are required. Repository links are static, not live API calls.
- Do not select or modify the `taylorjones` project or deploy the parent DesignPortfolio folder.
- After publishing, test the production domain without signing in, open and download the resume, and check the contact links on a phone.
- Generate the career-fair QR code from the stable production domain, not localhost or a protected preview URL.

The Studio release uses Next.js 16.4.3 and React 19.3.1, with dependency patches applied on November 5, 2026. Production dependency auditing reported no known vulnerabilities at verification time. Run `pnpm audit --prod` again for future releases.
