# CloudStach website

The CloudStach company website, built with Next.js, TypeScript and Tailwind CSS.

## Run it locally

Requires Node.js 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without the email settings, the contact form shows its "not sent" message.

## Change content

| What | Where |
|---|---|
| Site details, navigation, legal page date | `src/content/site.ts` |
| Product list | `src/content/products.ts` |
| Contact form options and rules | `src/content/contact.ts` |
| Page text | `src/app/<page>/page.tsx` |
| Colors | `src/app/globals.css` |
| Strand artwork and shared layout | `src/app/_strand/` |

## Check changes

```bash
npm run lint
npm run typecheck
npm test
npx playwright install chromium   # first time only
npm run build
npm run test:e2e                  # needs a build
```

Browser tests use a stand-in for Resend and never send real email.

## Deploy to Vercel

1. Verify your domain in [Resend](https://resend.com) and create an API key.
2. Import this repository in [Vercel](https://vercel.com). Use a plan that allows commercial use.
3. Add the variables from `.env.example`, then deploy. Redeploy after changing a `NEXT_PUBLIC_` value.
4. Connect your domain.
5. Send a test message through the live contact form and reply to it.
6. Add a Vercel Firewall rate limit for `POST /contact` and `POST /`, because the contact form is on both pages. The form has a hidden spam trap but no rate limit of its own.

Before launch, have a lawyer review the Privacy Policy and Terms of Use.
