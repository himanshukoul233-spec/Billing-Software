VYAPAR BOOK BAZAAR — ONE APP TEST PACKAGE

Upload ALL files in this folder together to a NEW test folder/repository path first. Do not delete or overwrite the current live app until testing is complete.

Main files:
- index.html: one role chooser; customer and shopkeeper screens are embedded from the latest supplied HTML files.
- bazaar-catalog.js and bazaar-product-images.js: shared Bazaar catalog and image resolver.
- manifest.json, service-worker.js, icon-192.png, icon-512.png: one top-level PWA install setup.

This package keeps the existing Supabase project/configuration and existing account login flows. It does not change database tables, policies, or existing records. Customer and shopkeeper role selection is a screen choice, not a new server-side role-security system. Existing RLS remains the actual data boundary.

TEST BEFORE LIVE REPLACEMENT:
1. Open the test URL in Chrome on Android.
2. Check both role buttons.
3. Sign in using a test customer account and check nearby shops, product photos, cart and pickup order.
4. Sign in using a test shopkeeper account and check billing, stock, sales and Bazaar orders.
5. Check that only the correct shop can see/manage its own orders and stock.
6. Check PWA install from the top bar / Chrome menu.
7. Test notifications while the dashboard remains open.

IMPORTANT: No live login/order/payment test has been performed by this build process. Use test accounts and a low-value test order. Do not test payment twice on a real order. Offline operation is limited; third-party Supabase/CDN/API features still need internet.
