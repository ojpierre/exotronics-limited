# Exotronics shop plan: accounts, admin and PayHero

**Implementation checkpoint · 20 December 2026 · No live payment or deployment**

The account, admin, stock, quote and payment flows are implemented locally. See [setup and launch checks](./SHOP-SETUP.md) for configuration. The checklists below describe the original scope, not completed production validation. The current release uses flat KES shipping, base-price configurations and separate quote submission. Live Neon, email delivery, scheduled reconciliation and UBA settlement still need verification.

The first milestone is a working sign-in flow and a private admin dashboard with real counts. The first complete sale should then work end to end: a customer orders hardware, approves an M-Pesa prompt, sees a verified receipt, and the shop owner can find, pack and dispatch the order.

## Decisions for review

| Decision | Recommended starting point |
| --- | --- |
| Customer access | Keep guest hardware checkout. Offer sign-in for saved addresses and order history. Preserve the cart across login. |
| Shop management | Keep the existing USER and ADMIN roles. Prioritize orders awaiting action, stock and payment exceptions over charts. |
| Currency | **Decided (21 Dec 2026):** the shop shows prices in USD; M-Pesa charges KES. The owner sets one USD→KES rate in Admin → Products; each product's KES amount is derived from it (rounded up to the shilling) and every order snapshots the KES it was reserved at. Delivery is a flat KES 1,000 within Nairobi. Keep historical USD orders in USD. |
| Collection route | Customer pays by **M-Pesa STK Push**. Target **United Bank for Africa Limited · Bank · channel 16874** from the supplied dashboard. No fallback to the older Till or Paybill. |
| Software and services | Save quote requests separately. Never include an unpriced quote in an STK amount. A quote-only submission needs no payment. |

The screenshot shows an active bank channel, not proof of successful settlement. Confirm channel ownership, STK support, transaction limits, fees and actual credit to UBA before opening checkout. The bank account number is not the channel ID.

## What exists and what needs work

| Area | Finding | Change |
| --- | --- | --- |
| Accounts | [Auth.js](./auth.ts) already checks bcrypt passwords. [Login](./app/login/page.tsx) always sends users to their account. [Registration](./app/api/register/route.ts) checks presence but not the same rules as login. | Keep the forms and credentials provider. Share validation, normalize email and route users to the right destination. |
| Access | [Middleware](./middleware.ts) passes requests through. [Admin layout](./app/admin/layout.tsx) checks the session role. [Settings](./app/account/settings/page.tsx) is client-rendered. | Guard account pages consistently and authorize every protected read and write on the server. |
| Admin | [Dashboard](./app/admin/page.tsx) displays fixed counts. [Hardware catalog](./lib/catalog.ts) is code, not editable inventory. | Query real data and move product management into the database without breaking product URLs. |
| Database | The [initial migration](./drizzle/0000_solid_mentallo.sql) creates users only. The [schema](./lib/db/schema.ts) also expects profile fields, addresses and orders. Separate [scripts](./scripts/) may already have run. | Compare the deployed schema with migration history before applying changes. |
| Checkout | [Checkout](./app/checkout/page.tsx) generates a browser reference and claims an invoice was sent. [Orders API](./app/api/orders/route.ts) requires login and accepts client totals and a Paystack reference. | Replace both paths with one server-owned order flow. Never confirm an unsaved order or claim email delivery without evidence. |

## 1. Finish accounts and open the admin workspace

- [ ] Rehearse migrations on an empty database and a backup of an existing one. Reconcile manual changes without dropping data. Validate server configuration for Neon and Auth.js; public browsing can remain available if private features are unavailable.
- [ ] Apply one email and password policy on the server and in both forms. Check existing case collisions before enforcing normalized uniqueness. Handle simultaneous registrations, invalid credentials, throttling and network failures. Registration always creates USER, regardless of submitted fields.
- [ ] Support sign-out, session expiry and a validated same-site return path. Default admins to `/admin` and customers to `/account`. Make account navigation work on desktop and mobile. Persist supported settings; hide inactive controls.
- [ ] Add shared server guards. Scope profile, address and order queries to the session user. Re-read the current database role for admin operations so demotion takes effect without waiting for a token to expire. Reject unauthorized API access even if the caller bypasses the UI.
- [ ] Replace fixed credentials in [admin seeding](./scripts/seed-admin.ts) with an operator-only, repeatable bootstrap for a verified owner. Rotate any previously used seed password. Never expose public admin registration. Add password recovery with expiring, single-use tokens and a configured mail sender.
- [ ] Replace sample totals with database counts and recent orders, including honest empty and error states.

**Demo:** Register, sign out, sign back in and save an address. A second user cannot read or change it. Direct admin requests fail for customers and demoted admins. The owner signs in and sees the new customer counted once.

## 2. Create reliable orders and inventory

Use the existing Next.js, Drizzle and Neon stack. Keep schema changes additive until old records and storefront reads have been checked.

| Record | Data and rules |
| --- | --- |
| Product / SKU | Stable catalog ID, variant, SKU, images, active flag, integer KES price, installation options, on-hand and reserved units. Import existing IDs once; reruns must not overwrite owner edits. Archive rather than delete sold products. |
| Order / lines | Unique public reference, optional user ID, customer and delivery snapshot, currency, subtotal, installation, shipping, total, payment state and separate fulfilment state. Snapshot SKU, options, name, integer quantity and unit price. Preserve legacy USD and Paystack fields for history only. |
| Payment attempt | Order ID, unique external reference, idempotency key, expected KES amount, channel, protected phone, PayHero reference, checkout request ID, unique receipt when present, state and timestamps. Allow multiple attempts, not multiple fulfilments. |
| Operations | Stock movements, reservation expiry, quote requests, payment events and admin audit entries with actor, reason and time. Redact sensitive data. |

1. Accept SKU, options, quantity, delivery details and a checkout idempotency key. Resolve prices and eligibility on the server, including installation per unit and delivery. Show the final KES breakdown before approval. If prices change, require reconfirmation.
2. Atomically reserve available stock and save the order and lines using a Neon-compatible transaction or batch with enforced stock constraints. Replaying a checkout returns the existing order. Do not hold a database transaction open during a network call.
3. Give guests an unguessable, expiring, order-scoped access token; store only its hash. Never expose an order by reference alone or attach guest purchases to an account by unverified email.
4. For mixed carts, persist quotes independently and show separate outcomes. Clear only successfully handled items. Keep unpaid orders recoverable after refresh.

**Demo:** Two buyers compete for the last unit; only one reserves it. Changing browser prices cannot change the charge. A repeated submit creates one order. A quote-only request creates no payment attempt.

## 3. Connect PayHero to UBA channel 16874

Reuse the Kenyan phone normalization, phone confirmation, Basic auth and reference handling from the local FurnAI project's `furnai.py` (phone helpers around line 555, STK helper 698, callback 3227, checkout 3931). Port the approach to server-side TypeScript, not the Python service. Do not copy credentials, in-memory tracking, raw callback logs or automatic retries with different phone formats.

**Proposed server configuration:** `PAYHERO_API_USERNAME`, `PAYHERO_API_PASSWORD`, `PAYHERO_CHANNEL_ID=16874`, `PAYHERO_CALLBACK_URL` (public HTTPS) and `PAYHERO_ENABLED=false` initially. Keep credentials out of client bundles, source control and logs. Use separate test and production configuration.

| Step | Contract and behavior |
| --- | --- |
| Preflight | With merchant credentials, check [active channels](https://docs.payhero.co.ke/docs/get-payment-channels) for ID 16874, type bank and the expected UBA destination. Follow pagination. Disable initiation on missing or mismatched configuration. |
| Initiate | Proposed `POST /api/orders/:id/payments`: check ownership or guest token, unpaid state, reservation, phone and rate limits. Persist one active attempt before calling [POST /api/v2/payments](https://docs.payhero.co.ke/docs/post-initiate-mpesa-stk-push-request) with integer amount, phone_number, numeric channel_id 16874, provider m-pesa, unique external_reference and callback_url. |
| Await approval | HTTP 201 with success and QUEUED means **prompt requested, not paid**. Save reference and CheckoutRequestID. Show the amount and masked phone, allow refresh and disable repeat prompts while unresolved. Never ask for the M-Pesa PIN on the website. |
| Receive event | Proposed `POST /api/payhero/callback`: validate the [callback](https://docs.payhero.co.ke/docs/payment-callback), durably record a deduplicated event and acknowledge promptly. Match User_Reference, Transaction_Reference, Amount and channel_id; retain MPESA_Reference when provided. Treat the event as a signal, not proof. |
| Verify | Query [GET /api/v2/transaction-status](https://docs.payhero.co.ke/docs/get-transaction-status) with Basic auth and the stored PayHero reference. Require SUCCESS, matching reference, external reference and exact amount. Check channel wherever returned; the documented status example omits it. Quarantine conflicting evidence or unknown references. |
| Finalize | In one guarded database operation, mark paid once, consume reserved stock and enqueue the receipt. Only then allow packing. Never downgrade paid on a late failure. Flag a second successful charge for review rather than shipping twice. |

**Recovery:** An authenticated or guest-authorized status endpoint reads local state. A background job rechecks unresolved attempts with bounded backoff if callbacks are missing. A timeout, temporary 404 or lost initiation response is not proof of failure. Reconcile by merchant reference against PayHero records if the provider reference is missing; never send a second prompt blindly. A verified FAILED attempt permits a deliberate retry with a new reference. Rate-limit by phone, order and IP in line with PayHero's STK abuse limits. Release expired reservations safely; late success after release goes to staff review before fulfilment.

## 4. Give the owner a daily workflow

| Admin view | Actions |
| --- | --- |
| Overview | Show verified KES sales today (Africa/Nairobi), paid orders to pack, unresolved payments, low stock and open quotes. Each count opens its filtered list. Keep legacy USD separate. |
| Orders | Search by reference or customer, filter by date/payment/fulfilment, inspect line items and delivery, record tracking and move paid orders through processing, shipped and delivered. Require a reason for cancellation. Paid cancellations need refund review, not an automatic claim of refund. |
| Payments | Find an attempt by order, PayHero reference or M-Pesa receipt. Show masked phone, amount, channel, timestamps and discrepancies. Recheck with PayHero; no arbitrary “mark paid” button. |
| Products and stock | Create, edit, publish or archive products, set KES prices and installation fees, adjust stock with a reason and see available versus reserved units. Refresh catalog, search and product pages after edits. |
| Customers and quotes | View relevant contact and order history, follow up on quotes and track new, contacted, won or closed. Keep passwords and payment credentials inaccessible. |

**Demo:** The owner edits a price, sees it on the storefront, finds a verified sale by receipt, dispatches it and checks that the customer's order history reflects the change. The audit trail identifies who made each change.

## Release checks

- [ ] Run explicit TypeScript checks, lint and production build. [Next configuration](./next.config.mjs) currently ignores build type errors; a green build alone is insufficient.
- [ ] Test registration, access boundaries, mobile navigation, guest checkout, stale prices, stock races and migration compatibility. Use mocked PayHero responses for queued, cancelled, failed, duplicate, forged, delayed, wrong-channel and wrong-amount events, including a callback arriving before the initiation response.
- [ ] Confirm approved KES prices, shipping thresholds, stock and installation fees. Remove mock success states before exposing checkout.
- [ ] With owner authorization, run a low-value live purchase and match the order, M-Pesa receipt, PayHero record, fees and actual UBA credit. No real charge is needed for development. Enable live initiation only after this check passes.
- [ ] Monitor unresolved attempts, failed callbacks and stock discrepancies. If routing or verification fails, disable new prompts while keeping callbacks, reconciliation and existing order access running.

**Next handoff:** Configure the development Neon branch and bootstrap the owner. Live collection depends on the KES price list and verified UBA routing.
