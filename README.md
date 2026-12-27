# Portfolio Website

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

1. First, set up your environment variables:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` and add your Unsplash API credentials from https://unsplash.com/developers

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. Verify a production build locally:
   ```bash
   npm run build
   ```
   In this repo, local builds automatically run in an isolated `../build-runner` clone so the main workspace `.next` cache does not conflict with an active dev server. CI and isolated build environments still run a direct production build.

5. Check a build before you push. CI runs the same commands:
   ```bash
   npm run check:budgets   # JavaScript, CSS and file-size limits
   npm run check:smoke     # opens every page; accessibility on one page of each kind
   ```
   Both read the `out` folder. After an isolated build, pass its path: `npm run check:smoke -- ../build-runner/out`. The smoke test needs a Chrome: Puppeteer's own, or one named in `CHROME_PATH`.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Design

Plain colour, large type and one accent, without pictures behind the words. Hedvig Letters Serif is for what is large, Schibsted Grotesk for what you read. The values are CSS custom properties in `src/design-system/tokens.css`. The live reference, with every component, is on `/design`.

- [Conventions](src/design-system/CONVENTIONS.md): the rules of the look and the code.
- [Contributing](src/design-system/CONTRIBUTING.md): how to change a token or add a component.
- [Components](src/components/README.md): what to use before writing a new one.

A visitor chooses between four worlds: Original, Nebula, Multiverse and Trisolaris. They share the components and change the tokens (`src/design-system/worlds`), and each has one idea to play with on Home (`src/ideas`).

## Icons and images

**Icons.** The site ships only the icons it uses. The full Font Awesome kit stays in `assets/font-awesome` and is never deployed. After using an icon for the first time, run `npm run icons`; the build fails if one is missing.

**Images.** Use `next/image` with a file from `public/`. After the build, `scripts/optimize-images.js` writes a WebP copy at each width in `next.config.js`, and `src/image-loader.ts` points the page at them. In development you see the original file.

**Prototype previews.** The screenshots on the portfolio cards are in `public/images/previews`. To take them again, start the site and run `node scripts/capture-previews.js http://localhost:3000`.

## Environment Variables

The following environment variables are required:

- `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY`: Your Unsplash API access key
- `NEXT_PUBLIC_BASE_URL`: The base URL of your website (defaults to http://localhost:3000 in development)

## Image Attribution

This project uses images from Unsplash. All images are properly attributed according to the [Unsplash Guidelines](https://unsplash.com/license).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
