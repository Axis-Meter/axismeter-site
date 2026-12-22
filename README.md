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

The scoped overrides for `@sanity/runtime-cli` and `@sanity/uuid` keep their
transitive dependencies on patched `adm-zip` and `uuid` releases without upgrading
Sanity's major version. Sanity uses ZIP creation and UUID v4 APIs that remain
compatible with these versions. Remove these overrides when the parent packages
accept patched releases themselves; do not downgrade to their vulnerable ranges.

More overrides that force a version outside the parent's declared range:

- `@sanity/export` 7 replaces `tar` with `modern-tar`. Do not override `tar` to 8
  instead: its `Pack` is no longer a pipeable stream, so `sanity dataset export`
  crashes. Needs Node 22.12 or newer.
- `node-html-parser` 9 brings in patched `css-what`. Sanity only uses it to add the
  import map to the studio HTML.
- Do not override `parse5` to 8 under `jsdom` 26. It is ESM only and `jsdom` loads it
  with `require`, which fails on Vercel and takes down the Outrank webhook and
  `/studio`. `html-to-portable-text.ts` guards against the `parse5` 7 surrogate crash.
- `postcss` is scoped to `next`, the only package that pins an old version. A
  top-level `$postcss` override makes npm fail to re-resolve the lockfile.

Before merging dependency changes, also run the production build without `require` of
ES modules, which matches how the webhook failed on Vercel. An unauthenticated POST to
`/api/outrank/webhook` should return 401. This does not cover `/studio`, which is served
prebuilt locally, so check that page on the Vercel preview.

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
