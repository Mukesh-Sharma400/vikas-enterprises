# Vikas Enterprises

Website for **Vikas Enterprises**, an interior design and renovation firm serving Navi Mumbai since 2001.

**Live site:** [vikas-enterprises.vercel.app](https://vikas-enterprises.vercel.app)

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) with React 18
- [styled-components](https://styled-components.com/) and Bootstrap Icons, with Fraunces and Plus Jakarta Sans via `next/font`
- [EmailJS](https://www.emailjs.com/) for the contact form
- AOS (scroll animations), react-countup
- Deployed on [Vercel](https://vercel.com/) with Vercel Analytics

## Getting Started

**Requirements:** Node.js 24.x (see `engines` in `package.json`).

```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script                 | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server                 |
| `npm run build`        | Create a production build (also runs ESLint) |
| `npm start`            | Serve the production build                   |
| `npm run lint`         | Run ESLint                                   |
| `npm run format`       | Format all files with Prettier               |
| `npm run format:check` | Check formatting without changing files      |

## Environment Variables

The contact form sends email through EmailJS. Set these in `.env.local` locally and in **Vercel → Project → Settings → Environment Variables** for deployments:

| Variable                          | Description         |
| --------------------------------- | ------------------- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`  | EmailJS service ID  |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`  | EmailJS public key  |

These values are visible in the browser by design. Restrict the allowed domains in the EmailJS dashboard to prevent misuse.

## Project Structure

```
public/assets/          Images (WebP)
src/app/
├── (root)/             Pages: home, services, projects, gallery, about-us
├── components/         Header (with services menu), footer, page header, contact popup, shared UI (ui.js)
├── sections/           Page sections (hero, services strip and grid, process, about, gallery, call to action)
├── data/site.js        Business details, navigation, services and stats
├── data/pages.js       Page titles, headings and body text
├── data/gallery.js     Gallery photos, with alt text and room
├── colors.js           Colour, shadow and radius tokens (theme.colors / shadows / radii)
├── layout.js           Root layout and site-wide SEO metadata
├── sitemap.js          Generates /sitemap.xml
└── robots.js           Generates /robots.txt
```

### Updating content

Most content lives in **`src/app/data/site.js`**: phone, email, address, social links, navigation, the list of services (name, icon, image, description and what each includes), and the homepage counters (projects, reviews, happy rate). Edit it there and every page that uses it updates. Page titles, headings and body text are in **`src/app/data/pages.js`**. Gallery photos are listed in **`src/app/data/gallery.js`**: add a photo there and it appears on the Gallery page, with its room as a filter.

## Credits

Designed and developed by [Mukesh Sharma](https://mukesh-sharma.vercel.app).
