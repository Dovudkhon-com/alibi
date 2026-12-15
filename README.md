# Alibi

An excuse generator built with Next.js App Router, TypeScript, and Tailwind CSS.

## Development

Use Node.js 24.15+ and npm. Run `npm ci` to install dependencies, then `npm run dev` to start the development server.

Run `npm test` for the generator and daily excuse tests, `npm run lint` for lint checks and `npm run build` for a production build.

## Production

Run `npm run build` and `npm start` to preview the production build locally.

For Vercel, import the repository using the Next.js preset and default build settings. The homepage is prerendered and all excuse generation runs in the browser. No API keys or database are required.

The canonical URL and social image use Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL`. To use a custom domain or another host, set `SITE_URL` to the full public origin (including `https://`) before building. Without either variable, local builds omit these links.
