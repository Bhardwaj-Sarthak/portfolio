# Sarthak Bhardwaj — Portfolio

A one-page portfolio featuring selected software and AI projects, Hugging Face
Spaces, research publications, résumé, and contact links.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Vercel hosting

## Local development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run check
```

This runs ESLint, TypeScript validation, and a production build.

## Updating content

- Portfolio copy, projects, publications, and social links:
  `data/portfolio.ts`
- Profile image: `public/profile.jpg`
- Page sections: `components/sections/`
- Optional Python widget processor template:
  `scripts/widget_processor.py`

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected **Next.js** framework preset and default build settings.
4. Optionally add `NEXT_PUBLIC_SITE_URL` with the final production URL.
5. Deploy. Future pushes to the production branch trigger new deployments.

No secrets are currently required by the site.
