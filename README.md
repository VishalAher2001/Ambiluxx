<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/78b1d60d-db72-47f9-8717-852deb55ce1b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and set the EmailJS service ID, template ID, and public key.
   In PowerShell, run `Copy-Item .env.example .env.local`.
3. Run the app:
   `npm run dev`

## Deployment configuration

Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
`VITE_EMAILJS_PUBLIC_KEY` in your hosting provider's environment settings before
building the site. `VITE_` variables are included in the browser bundle, so only
use EmailJS's public key here; never put private API keys, passwords, or other
secrets in these variables or commit `.env.local` to GitHub.
