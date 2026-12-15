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
