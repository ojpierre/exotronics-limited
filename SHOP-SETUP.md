# Exotronics setup and launch checklist

Start with **Neon and an owner login**. Email and payments can stay off while you check the admin pages. Never paste a password, database URL, API key or authorization token in chat. Use the ignored local environment file and your deployment's secret settings.

**Exotronics deployment:** The linked project is [exotronics](https://vercel.com/ojpierres-projects/exotronics). Its [production site](https://exotronics.vercel.app) uses a separate Neon login, `exotronics_shop`, which cannot assign roles. Keep the database owner connection local for migrations and owner creation. The 19 imported products are drafts that already carry their catalog USD prices. Prices are shown in USD and charged in KES: set the rate under **Admin → Products → Exchange rate** (KES per 1 USD, rounded up to the shilling). Saving the rate reprices every product at once and is logged in Activity; placed orders keep their amounts. Until a rate is set, products cannot be published and customers see the browse-only preview. Prepare stock and publish the first item together.

**Domain:** `exotronics.co.ke` and `www.exotronics.co.ke` are added to the Vercel project. HostPinnacle had no DNS zone for the domain, so the simplest route is to set its nameservers to `ns1.vercel-dns.com` and `ns2.vercel-dns.com` and manage all records (including Resend's) in Vercel DNS. If you keep HostPinnacle DNS instead, add `A @ 76.76.21.21` and `A www 76.76.21.21`, preserving any mail records. After DNS and TLS verify, choose one canonical host, redirect the other, and update both AUTH_URL and PAYHERO_CALLBACK_URL before redeploying.

## 1. Local configuration

Use Node 24. From the repository root, run once in PowerShell:

```powershell
npm.cmd ci
npm.cmd run env:init
```

The initializer copies [.env.example](./.env.example) into `.env.local` and generates separate random `AUTH_SECRET` and `CRON_SECRET` without printing them. It refuses to overwrite existing settings. If a file already exists, add missing keys manually; generate each missing secret with a password manager (at least 32 random bytes). Keep secrets server-only. Restart the development server after changes.

| Variable | Where to get it |
| --- | --- |
| DATABASE_URL | Open the [Neon console](https://console.neon.tech), choose the Exotronics project, then **Connect**. Select the desired branch, database and owner role. Copy the complete Postgres connection string, including SSL parameters. Use a development branch first. A Neon API key is not needed. [Connection guide](https://neon.com/docs/connect/connect-from-any-app) |
| AUTH_URL | Leave as `http://localhost:3000` locally. In production use the canonical HTTPS site origin, without a path. |
| ADMIN_EMAIL | A private address you control. Do not register it through the public form first. |
| ADMIN_PASSWORD | Generate a unique password locally (at least 10 characters, at most 72 UTF-8 bytes). Do not put bootstrap credentials in Vercel. |

Run against the intended Neon branch:

```powershell
npm.cmd run db:setup
npm.cmd run admin:seed
npm.cmd run dev
```

The [setup script](./scripts/setup-shop.ts) applies the shop, PayHero and fulfilment SQL in one transaction and imports catalog entries as **unpublished drafts**. Reruns preserve existing products. Use this command rather than the older individual migration scripts or schema push: the SQL includes constraints and functions not represented by the ORM. A duplicate normalized email stops setup; reconcile the accounts on a backup branch rather than deleting one automatically.

The owner script creates a new admin but never promotes a public account or resets an existing admin. Remove both bootstrap values after seeding. If an earlier deployment used the old hardcoded seed, rotate that password and review all admins before launch.

Sign in at [local login](http://localhost:3000/login). Check [admin](http://localhost:3000/admin), then register a separate shopper and verify they cannot access it. With no database, the old USD catalog is a browse-only preview. Once connected, set the exchange rate, then publish products under **Products** with whole-USD prices, installation fees, on-hand stock and a local image path. Only base-price configurations are carried over; create separate SKUs for upgrades with different prices. `SHIPPING_KES` is the flat delivery fee (1000 within Nairobi), or `0` for free delivery. Blank disables checkout.

## 2. Password reset and receipts

In [Resend Domains](https://resend.com/domains), verify a sender domain using the provided DNS records. Create a sending key in [API Keys](https://resend.com/api-keys) for `RESEND_API_KEY`. Set `AUTH_EMAIL_FROM` to an address on that domain. Test a reset with an inbox you control. Reset links expire after 30 minutes. Receipts are queued only after verified payment and sent by the reconciliation job.

## 3. PayHero and deployment

1. In [PayHero](https://app.payhero.co.ke), open **API Keys → Add new API Key**, create a dedicated Exotronics key and copy its API username and API password to `PAYHERO_API_USERNAME` and `PAYHERO_API_PASSWORD`. Do not use the dashboard login password or paste the combined Basic token. [Authorization reference](https://docs.payhero.co.ke/docs/authorization)
2. Under **Payment Channels → My Payment Channels**, verify the active **United Bank for Africa Limited** row. Keep `PAYHERO_CHANNEL_ID=16874`. Copy that row's account number exactly to `PAYHERO_ACCOUNT_NUMBER`, preserving leading zeros. The server checks both before initiating an STK push. Never substitute the older Till or Paybill.
3. Add runtime variables in Vercel project settings under **Environment Variables**, with separate credentials for each environment. Set `PAYHERO_CALLBACK_URL` to the public HTTPS origin followed by `/api/payhero/callback`. The callback must be reachable by PayHero without a site login. Redeploy after changing settings.
4. [Vercel cron](./vercel.json) runs a daily fallback during the 01:00 UTC hour on Hobby. With payments enabled, catalog visits also release expired stock, and callbacks and customer status checks trigger verification and receipts. For faster unattended recovery, use a scheduler that supports 1–5 minute intervals to GET `/api/payhero/reconcile` with header `Authorization: Bearer <CRON_SECRET>`. Confirm unauthorized requests return 401 and an authorized run returns counts. Monitor failures and review unsent receipt_queue rows with attempts >= 8. Do not put the secret in the URL.
5. Keep `PAYHERO_ENABLED=false` until ready for a controlled, authorized payment on a restricted test storefront. Enabling it uses **real money**, not a sandbox. Check approved prices, shipping, merchant limits and fees. Verify a low-value payment against the order, [PayHero transaction](https://docs.payhero.co.ke/docs/get-transaction-status), M-Pesa receipt and actual UBA credit before public launch. Confirm retries and callbacks never double-deduct stock. If anything disagrees, turn initiation off and leave reconciliation running.

## Operations

- Guest access uses an HTTP-only cookie for 24 hours. Keep the payment page URL and use the same browser. Signed-in shoppers can reopen payment from their order history. Reservations last 20 minutes.
- For a missing prompt, check **Payments** and recheck the existing transaction. Do not send another prompt after an ambiguous timeout. Match the external reference in PayHero before entering a missing provider reference. Late or duplicate payments require manual review. Cancellation does not issue a bank refund.
- Local checks: `npm.cmd test`, `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build`. Tests use embedded PostgreSQL and mocked provider calls, not the configured merchant or Neon account.

## Launch verification (21 December 2026)

Verified live on exotronics.co.ke with two KES 1 payments: STK prompt, PayHero callback, verification, PAID order, stock deduction, confirmation email, admin packing → shipped → delivered with status emails, and order tracking. Account registration, sign-in, profile, addresses, password change, sign-out and the admin/customer boundary pass in a real browser.

- **PayHero callback format:** STK callbacks on the UBA channel arrive with M-Pesa style fields (`ExternalReference`, `CheckoutRequestID`, `ResultCode`, `MpesaReceiptNumber`, `ChannelID`), not the documented `User_Reference` body. Both are accepted. Callbacks are logged as `payhero_callback` (no phone, reference or amount) in Vercel logs.
- **Order emails:** confirmation after verified payment, and updates when an order is packed, shipped (with tracking) or delivered. Set `SHOP_NOTIFY_EMAIL` to a real inbox to get a "New paid order" alert; it is unset until that inbox exists. Customer replies go to that address.
- **Tracking:** every order email links to `/track` with a signed code; anyone can also look an order up with its number and checkout email. Addresses and phone numbers are never shown there.
- **Test item:** `EX-TEST-001` (USD 0.01 = KES 1) is archived. Re-publish it under Admin → Products for future payment checks, then archive it again.

