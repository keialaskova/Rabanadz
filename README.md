# Rabanad’s Eatery — Full Redesign + GCash Wallet Ledger

This update keeps the approved brown-and-cream redesign and replaces the standalone GCash Cash In/Cash Out tracker form with a wallet ledger. The POS remains responsible for customer Cash In and Cash Out services and automatically records their wallet movements.

## GCash Wallet
- Starting GCash balance can be set from the wallet page.
- Add Balance and Remove Balance forms record amount, date, shift, and reason/reference.
- Remaining balance is calculated from the starting balance, manual additions/removals, POS customer services, and product sales paid using GCash.
- History supports transaction type, shift, date-range, and text filters.
- Existing GCash entry and sales storage keys are preserved. Legacy Cash In/Cash Out entries remain in the ledger.

## Deploy
1. Export a backup from the current app.
2. Extract the ZIP.
3. Upload the files directly to your repository root (not the enclosing folder).
4. Commit and allow GitHub Pages to deploy.
5. Reload the app. Do not clear site data.

This is a local-first app. Browser localStorage is not a replacement for a secure multi-user database or server-side audit log.


## Circular animated brand mark
The supplied circular Rabanad's Eatery GIF is used in the global header, sidebar, dashboard,
cashier/POS, receipt, and as a compact mark alongside every section heading. The PWA home-screen
icons use a still frame of the same artwork for compatibility.


ANIMATED BACKGROUND WATERMARK UPDATE
A large circular animated Rabanad’s logo now sits behind every app page as a low-opacity watermark. The POS uses a lower opacity for readability. The watermark respects reduced-motion settings by using the still logo image.


## Appearance settings update
- Background logo watermark can be switched on/off.
- Watermark size options: Small, Medium, Large.
- Watermark opacity is adjustable; POS opacity remains lower for cashier readability.
- Background logo animation can be enabled/disabled.
- App-wide text size options: Small, Medium, Normal, Large, Extra Large.
- Appearance preferences save automatically in local storage and are included in backup exports.
- Receipt print typography is intentionally kept at its dedicated paper-friendly sizing.
