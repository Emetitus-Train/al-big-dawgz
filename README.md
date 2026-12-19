# AL BIG DAWGZ website

One-page site for AL BIG DAWGZ, a mobile mechanic in Jacksonville, FL.
Built with React, Vite, Tailwind CSS and TypeScript.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## What to edit

| What | Where |
| --- | --- |
| Phone, hours, address, motto, services, counties | `src/data/site.ts` |
| Customer reviews | `src/data/reviews.ts` (section stays hidden until you add one) |
| Photos of your work | `src/assets/gallery/`. Drop `.jpg`, `.png` or `.webp` files in and they appear in the Our work section. Files show in alphabetical order, so start names with `01-`, `02-` and so on. The first photo is also the hero image, and the file name becomes the photo's alt text (for example `03-brake-job.jpg` reads as Brake job) |
| Logo | `public/logo.jpg` (cropped from the business card). Replace that file, or point `logoSrc` in `src/data/site.ts` at another one |
| Colors | `tailwind.config.js`. The palette comes from the business card: `brand` is the lettering red, `skyblue` is the light blue wash, `asphalt` and `panel` are the card's dark navy-black |
| Page title, description, search info | `index.html` |

While running `npm run dev`, empty Our work and Reviews sections show placeholders so you can see the layout. They do not appear on the live site.

## Quote form

The form builds a text message to the business number with the customer's details filled in, and opens their phone's messaging app. No server or form service is needed. On a computer without a messaging app it shows a note telling the visitor to call or text instead.

## Maps

Google Maps is embedded. Apple Maps cannot be embedded without a developer key, so the site has an "Open in Apple Maps" button that opens the Maps app on iPhone and Mac. If the pin is wrong, adjust `mapQuery` in `src/data/site.ts`.

## Deploy

**Vercel:** push to GitHub, import the repo at vercel.com/new. `vercel.json` already sets the build settings.

**Netlify:** push to GitHub and import the repo, or drag the `dist` folder (after `npm run build`) into Netlify. `netlify.toml` already sets the build settings.

**Lovable:** Lovable syncs projects through GitHub. Push this folder to a GitHub repo, then connect or import that repo from Lovable. Check Lovable's current import options in its docs, since they change.

**Any other host (cPanel, shared hosting, VPS, S3, etc.):** run `npm run build`, then upload the contents of the `dist` folder to the web root (`public_html` on most hosts).

After going live, add your domain in the host's settings, and consider adding a `<link rel="canonical">` with your domain to `index.html`.
