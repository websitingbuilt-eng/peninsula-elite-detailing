# Arbeed Digital

Production-ready React website for Arbeed Digital, a Bay Area website design agency.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Deploy

The site is configured for Netlify and Vercel. Netlify is recommended because the lead form is configured for Netlify Forms.

- Build command: `npm run build`
- Publish directory: `dist`

### Netlify launch checklist

1. Import the GitHub repository `Arbeedjason/arbeed-digital`.
2. Confirm the production branch is `main`.
3. Deploy the site. Netlify reads the included `netlify.toml` automatically.
4. Open **Forms** in Netlify and confirm the `consultation` form appears.
5. Under form notifications, add the email address that should receive new lead alerts.
6. Submit one real test inquiry from the deployed website and confirm it appears in Netlify Forms.
7. Connect the final domain and update the canonical URL in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if the domain is not `arbeeddigital.com`.
