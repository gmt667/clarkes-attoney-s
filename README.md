# Clarkes Attorneys Site

Marketing website for Clarkes Attorneys, built with Next.js (App Router) and hosted as plain files on cPanel.

## Work on it

```bash
npm ci
npm run dev
```

The site runs at http://localhost:3000.

## Publish it

```bash
npm run build
```

This writes the whole site to `out/`. Upload the **contents** of `out/` to `public_html` in cPanel. Keep the `.htaccess` that is already there.

## Contact form, booking and staff login

These use the office system at `system.clarkesattorneys.mw` (the `clarkes-attorney-s-system` repository). The contact form sends each enquiry from the visitor's browser to the system's Appointments page. See `lib/office-system.ts`. The office system only accepts enquiries from the website's own address.

## Gallery

Reception and partners post pictures from the office system. They load at the top of the gallery each time someone opens it, with no new build. The other pictures are in `lib/site-content.ts`.

## Settings

Everything in [.env.example](.env.example) is optional. With Sanity CMS configured, content is read from Sanity when the site is built; otherwise it comes from `lib/site-content.ts`.

## Project structure

- `app/`: pages
- `components/`: shared parts of pages
- `lib/`: content, navigation, CMS and the link to the office system
- `sanity/`: Sanity Studio schema types
