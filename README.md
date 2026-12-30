# Jauhari Ji Tilkut Bhandar

Next.js website for Jauhari Ji Tilkut Bhandar Private Limited in Gaya Ji, Bihar.

## Local development

1. Use Node.js 20 or newer.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local` and set the Gmail SMTP credentials before testing email delivery.
4. Run `npm run dev` and open `http://localhost:3000`.

## Pages

- `/` — Home, owner video, owner achievement slideshow, and featured mithais.
- `/about` — The owner's story in Hindi and English, achievement slideshow, and Gaya heritage notes.
- `/products` — Product list and category filters.
- `/branches` — Shop branch details and directions.
- `/contact` — Order/contact form and FAQ.
- `/credits`, `/privacy`, and `/terms` — Image credits and site policies.
- `/orders`, `/gallery`, and `/faq` redirect to the current site pages.

## Email configuration

The order and contact forms use the Next.js Node.js route handlers at `/api/order` and `/api/contact`. They send through Gmail SMTP to the shop. Set these variables in `.env.local` for local development and in 1's environment variable settings for deployment:

```text
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=the-sending-gmail-account
SMTP_PASS=the-google-app-password
NEXT_PUBLIC_SITE_URL=https://your-1-site.1.app
```

Create a Google App Password for `SMTP_PASS`; do not use a normal Gmail password. Never put `.env.local` or SMTP credentials in the deployment ZIP. The shop inbox is configured in the server code and is not a deploy variable. If SMTP is not configured, forms return a delivery error with the shop phone numbers.

The rate limit uses per-process memory, so it is best-effort across serverless instances. Keep the existing validation, honeypot, and timing checks enabled.

## Video

The Home video is served as an H.264/AAC MP4 sized for web delivery. The original full-quality file is kept locally in `source-media/` and is not included in the 1 package. The compressed public copy is under 10 MB to avoid 1's warning about large individual assets.

## 1 deployment

This is a Next.js App Router site with server route handlers. Deploy the project source ZIP while signed in to 1 so 1 can detect Next.js and run its framework adapter. Do not upload only `public/` or set a static publish directory. 1's adapter provides the runtime for the forms and `next/image`.

After creating the site, add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `NEXT_PUBLIC_SITE_URL` in the site's environment variable settings, then redeploy. Real email delivery requires valid SMTP credentials.

Run the checks before deployment:

```text
npm run lint
npm run typecheck
npm run build
```

## Content and image credits

Business content and owner-written story text are under `src/content/`. Third-party photography is recorded in `src/content/image-credits.ts` and shown on `/credits`. Product images are labeled as representative where appropriate. The owner achievement photos are supplied in `public/img1.jpeg` through `public/img6.jpeg`.
