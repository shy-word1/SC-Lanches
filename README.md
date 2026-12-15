# SC Lanches

Delivery storefront built with React + Vite, Supabase-ready, with responsive layout, category filters, search, favorites, cart, light/dark theme, account UI and checkout flow.

## Run locally
```bash
npm install
npm run dev
```

## Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Copy `.env.example` to `.env.local` and add the project URL and anon key.
4. Configure email authentication in Supabase.

## Environment
```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Production payment checklist
The current checkout is a UI scaffold and does not charge customers. For real payments, add a server-side integration with a supported payment provider, create payment intents from trusted server code, validate provider webhooks, and only mark an order as paid after verified webhook confirmation. Never store raw card numbers or CVV. Keep private keys and service-role credentials on the server only. Configure the PIX key in the payment provider dashboard, not in client-side source code.

## Deployment
Import this repository into Vercel. Framework preset: Vite. Build command: `npm run build`; output directory: `dist`. Add the two Supabase environment variables in Vercel project settings.


## PIX QR Code (Supabase Edge Function)
The checkout can request a PIX BR Code payload from `supabase/functions/create-pix`. Deploy it with the Supabase CLI (`supabase functions deploy create-pix`) after linking the project. Configure these Edge Function secrets in Supabase Dashboard > Edge Functions > Secrets: `PIX_KEY` (the receiving PIX key), `PIX_MERCHANT_NAME` (registered recipient name, up to 25 characters), and `PIX_MERCHANT_CITY` (recipient city, up to 15 characters). The PIX key is deliberately not committed to GitHub or exposed as a frontend environment variable. The function returns a QR payload and copy-and-paste code with the order amount. This basic static-key BR Code does not verify receipt or reconcile payments; check the bank account manually or integrate a payment provider and verified webhook before marking orders paid.
