# True Space Digital (`truespacedigital.com`)

Website for **True Space Digital**, an online digital marketing agency based in India serving businesses in India and the United States.

Built with Next.js (App Router), TypeScript, and Tailwind CSS for deployment on Vercel.

## Contact Form Delivery Setup

Form submissions from `/contact` post to `/api/contact` with field validation, honeypot trap, signed HMAC timing verification, and per-IP rate limiting. Delivery confirmation appears only when an external delivery provider confirms receipt.

Set these environment variables locally (`.env.local`) and in Vercel Project Settings:

### Option 1: Resend (recommended for direct email delivery)

- `RESEND_API_KEY`: API key from [Resend](https://resend.com)
- `CONTACT_FROM_EMAIL`: Verified sender address (for example `True Space Digital <noreply@truespacedigital.com>`)
- `CONTACT_TO_EMAIL`: Destination inbox (defaults to `info@truespacedigital.com`)
- `CONTACT_FORM_SECRET`: Random 32+ character signing string for anti-spam form tokens

### Option 2: HTTPS Webhook (Formspree, Make, Zapier, n8n, or custom backend)

- `CONTACT_WEBHOOK_URL`: Target endpoint URL
- `CONTACT_WEBHOOK_SECRET`: Optional bearer secret sent as `Authorization: Bearer <secret>`
- `CONTACT_TO_EMAIL`: Destination reference included in the JSON payload (defaults to `info@truespacedigital.com`)
- `CONTACT_FORM_SECRET`: Random 32+ character signing string

### Optional Analytics & Site URL

- `NEXT_PUBLIC_SITE_URL`: `https://truespacedigital.com`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID (loads only after visitor explicitly consents to Analytics cookies)

## Temporary Phone Numbers

All contact details live in one place inside `src/lib/site.ts` (`CONTACT_CONFIG`). Update `indiaPhone` and `usPhone` there when final numbers are ready.

## Local Development & Verification

```bash
npm install
npm run dev
npm run lint
npm run build
```
