# portfolio-site

Public portfolio site for Eslam Osama. React + Vite public site. Content is served by a separate API (portfolio-api).

Projects are loaded from the API in the `portfolio-api` repo. Projects are managed from the `portfolio-admin` dashboard.

## Run
```
npm install
npm run dev
npm run build
```
The API URL defaults to `https://eslam-osama-api.pages.dev`. Override it with `VITE_API_URL` in a `.env` file.

## Deploy (Cloudflare Pages)
```
npm run build
npx wrangler pages deploy dist --project-name <your-project>
```

## Structure
- `src/Site.jsx` page sections
- `src/ThemeToggle.jsx` light/dark mode
- `src/style.css` styles
- `public/me.jpg` photo
