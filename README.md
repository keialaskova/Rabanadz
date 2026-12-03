# Rabanandz Eatery

Static web app for store operations, unified POS, GCash service transactions, inventory, shift pricing, reports and employee management.

## Latest POS redesign

- Dedicated, full-screen cashier interface with no workspace sidebar or admin header while serving customers.
- Tablet-first two-column layout: product menu and order/checkout panel.
- Large product cards with visible shift-specific prices, stock availability, category filters and search.
- Unified checkout for store purchases, GCash cash-in and GCash cash-out.
- Held orders, add-ons, automatic quantity/amount totals, cash drawer checks and receipt printing.
- Sales History is a separate workspace page, with search and shift filters.
- Exit cashier is separate from the customer order flow.

## Other included features

- Automatic Day/Night price selection based on the configured local device time.
- Inventory bulk import from the supplied XLSX/CSV template.
- Shared GCash service-fee ranges for cash-in and cash-out.
- Cash drawer opening float, adjustments and shift handover.
- Employee roles/PINs, activity log, daily/monthly reports, expenses, employee utang and salary tracking.
- Light and dark themes.

## Data and deployment notes

Records are stored in browser local storage on each device. Multi-device synchronization is not included. Export a backup before replacing files or changing devices. Keep the existing hosting URL and repository so the same browser storage origin is retained. After publishing, fully reload the site or clear the old app cache if the previous design remains visible.

Open `index.html` locally or publish this folder to your static host.
