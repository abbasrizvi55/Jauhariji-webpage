# Jauhari Ji Tilkut Bhandar

Next.js website for Jauhari Ji Tilkut Bhandar Private Limited in Gaya Ji, Bihar.

## Local development

1. Use Node.js 20 or newer.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local` and add the EmailJS IDs and public key.
4. Run `npm run dev` and open `http://localhost:3000`.

## Pages

- `/` — Home, owner video, owner achievement slideshow, and featured mithais.
- `/about` — The owner's story and Gaya heritage notes.
- `/products` — Product list and category filters.
- `/branches` — Shop branch details and directions.
- `/contact` — Order enquiry, contact form, and FAQ.
- `/credits`, `/privacy`, and `/terms` — Image credits and site policies.
- `/orders`, `/gallery`, and `/faq` redirect to the current site pages.

## EmailJS setup

Both enquiry forms send directly from the browser through EmailJS. The deployment values are configured in `netlify.toml`; copy `.env.example` to `.env.local` and add the same values for local development:

```text
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_id_from_emailjs
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=public_key_from_emailjs
NEXT_PUBLIC_EMAILJS_ORDER_TEMPLATE_ID=template_id_for_order_enquiries
NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID=template_id_for_contact_messages
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
```

Both templates receive `to_email`, `form_type`, `from_name`, `from_email`, `reply_to`, `phone`, `city`, `inquiry_type`, `products`, `quantity`, `needed_by`, and `message`. For contact messages, the order-only fields are empty.

Set `{{to_email}}` as the recipient in the EmailJS template. It is set to the shop inbox, `Jauhariji1008@gmail.com`. Use `{{reply_to}}` as the Reply-To address so replies go to the customer when they provided an email. Use `{{from_name}}` in the subject or body. Add the deployed Netlify domain to EmailJS's allowed origins. The EmailJS public key is meant for browser use; do not put an EmailJS private key in this project.

After adding or changing Netlify environment variables, trigger a new deploy. If EmailJS is not configured or returns an error, the forms show a failure message and the shop phone numbers.

## Netlify deployment

Netlify should detect this as a Next.js project and run `npm run build` using the included `netlify.toml`. Do not set a static publish directory; the site uses Next.js route handlers and image optimization.

## Video and image credits

The Home video is served as an H.264/AAC MP4 sized for web delivery. Third-party photography is recorded in `src/content/image-credits.ts` and shown on `/credits`. The owner achievement photos are supplied in `public/img1.jpeg` through `public/img6.jpeg`.
