# TCA Market Pulse — Ready-to-deploy

This is a minimal Vite + React template pre-branded for **TCA Market Pulse** (domain: technicalchartanalysis.com).
It includes:
- Branding (📈 TCA Market Pulse)
- SEO-ready meta tags & OG/Twitter tag setup (client-side)
- Default Daily Market Update template in the New Post editor
- 3 professional English dummy posts (Daily, Weekly, Educational)
- LocalStorage persistence for posts & settings

## How to deploy (quick)
1. Install Node.js (v18+ recommended).
2. In the project folder:
```bash
npm install
npm run dev
```
3. To build for production:
```bash
npm run build
```

## Deploy to Vercel
1. Create GitHub repo, push this project.
2. Import repo in Vercel (vercel.com), deploy.
3. Add your custom domain `www.technicalchartanalysis.com` in Vercel dashboard and follow DNS steps.

## Notes
- Posts are stored in browser localStorage (`mpd_posts_v1`). On first load, dummy posts are seeded.
- Replace `defaultSite.author` and `baseUrl` in `src/App.jsx` after deployment for accurate SEO.

