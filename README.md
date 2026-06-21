# Riya Gaud Design Portfolio

A Next.js portfolio site for Riya Gaud, focused on graphic design case studies, brand visuals, social media creatives, print collateral, and marketing design.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis smooth scrolling
- Lucide icons

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Useful Scripts

```bash
npm run dev        # Start the local development server
npm run build      # Create a production build
npm run start      # Run the production build locally
npm run typecheck  # Run TypeScript checks
npm run check      # Run typecheck and production build
```

## Contact Form

The contact form opens the visitor's email client with the project brief pre-filled and addressed to the portfolio email. No backend service or environment variable is required.

## Deploying To Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Keep the framework preset as `Next.js`.
4. Use the default build command: `npm run build`.
5. Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel to the final production URL so sitemap and canonical URLs use the live domain.

## GitHub Checklist

```bash
git init
git add .
git commit -m "Prepare portfolio for launch"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

Generated files such as `.next`, logs, local tooling folders, and `node_modules` are ignored.
