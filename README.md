This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Outrank blog integration

The blog keeps the existing repository-managed articles and merges in newly
published Outrank articles at runtime. Existing local slugs remain authoritative
until they are explicitly migrated.

Set this server-only environment variable locally and in Vercel:

```bash
OUTRANK_BLOG_API_KEY=your_rotated_key
```

Do not expose the key with a `NEXT_PUBLIC_` prefix. Outrank content is cached for
one day in production, while a missing key or temporary Outrank failure leaves
the existing local blog available.

## Dependency maintenance

Keep `next` and `eslint-config-next` on the same patched version and commit
`package-lock.json` with dependency changes. Verify updates with `npm audit`,
`npm run lint`, `npm run typecheck`, `npm run build`, and `npm run sanity:validate`.

Security overrides in `package.json` only force patched versions of transitive packages
whose parents pin a vulnerable one. Remove each when its parent accepts the patched
release:

- `next` > `postcss`. Keep it scoped: a top-level `$postcss` override makes npm fail to
  re-resolve the lockfile.
- `@tailwindcss/typography` > `postcss-selector-parser`
- `@oclif/core` > `minimatch` (Sanity CLI)
- `@vercel/frameworks` > `js-yaml` and `smol-toml` (Sanity CLI)
- `@module-federation/dts-plugin` > `ws` (Sanity CLI)

`jsdom` loads ES modules with `require`, which fails on Vercel. Two things keep it from
taking down the site, so do not remove them:

- `transpilePackages: ["jsdom"]` in `next.config.ts` bundles it for the Outrank webhook.
- `/studio` renders in the browser only (`src/app/studio/[[...tool]]/Studio.tsx`), because
  Sanity also loads `jsdom` on the server.

Before merging dependency changes, run the production build without `require` of ES
modules, which matches how the webhook failed on Vercel. An unauthenticated POST to
`/api/outrank/webhook` should return 401, not 500. Also check the webhook and `/studio` on
the Vercel preview.

```bash
NODE_OPTIONS=--no-experimental-require-module npm run start
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
