# WebCharged Web Solutions. Business Website



<br>
<img src="public/images/webcharged-logo-black.svg" alt="WebCharged Web Solutions Logo" width="300">
<br>
<br>

The official website for **WebCharged Web Solutions**, a web design and development agency building custom websites for small businesses.

**Live site:** [webchargedsolutions.com](https://webchargedsolutions.com)

***

## About This Project

Source code for the WebCharged Web Solutions agency website. Built with Astro and Tailwind CSS v4, with a focus on performance and conversion.

***

## Performance

The website is built to be fast. And since it is a static website, it produces excellent peformance scores.

<figure>
 <p>
  <img src="public/images/website-speed.jpg" alt="PageSpeed Insights report showing 99 on performance">
  <i>Performance Report</i>
 </p>
</figure>

***

## Pages

| Page | Description |
|------|-------------|
| **Home** | Agency overview, value proposition, and primary CTAs |
| **About Us** | Agency background and philosophy |
| **Website Design & Development** | Core service offering and what's included |
| **Website Support** | Ongoing maintenance and support plans |
| **Contact Us** | Contact form connected to a Cloudflare Worker email handler |
| **Project Planning Call** | Embedded Cal.com booking calendar for discovery calls |

***

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | [Astro](https://astro.build) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) |
| **Scripting** | Vanilla JavaScript (no frontend framework) |
| **Form Handling** | Astro Actions through [Cloudflare Workers](https://workers.cloudflare.com) |
| **Call Booking** | [Cal.com](https://cal.com) embed |
| **Analytics** | [Umami](https://umami.is/) |
| **Hosting** | [Cloudflare](https://workers.cloudflare.com) |

***

## Project Structure

Standard Astro project structure:

```
webcharged-website/
├── public/             # Static assets (images, fonts, favicons)
├── src/
│   ├── components/     # Reusable UI components
│   ├── actions/        # Server-side Astro Actions
│   ├── layouts/        # Page layout templates
│   ├── pages/          # One file per route
│   ├── scripts/        # Vanilla JS for interactivity and form handling
│   └── styles/         # Tailwind stylesheet + custom CSS
├── astro.config.mjs    # Astro configuration
└── package.json
```

***

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org)
- [npm](https://www.npmjs.com)

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:4321` by default.

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder.

***

## Deployment

Hosted on **Cloudflare Workers** using the Astro Cloudflare adapter. Static pages are prerendered at build time; Astro Actions run on the Worker. Build with `npm run build` and deploy with `npx wrangler deploy`.

The estimate form sends email through Brevo from an Astro Action. Configure `BREVO_API_KEY` and `TO_EMAIL` as Worker secrets/environment variables in Cloudflare. For local development, put these values in `.dev.vars` at the project root.

***

## License

**All rights reserved.** This source code is the private intellectual property of WebCharged Web Solutions. You may not copy, reproduce, distribute, or use any part of this codebase without explicit written permission from the owner.