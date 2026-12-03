# Rabanandz Eatery

Static web app for store operations, unified POS, GCash service transactions, inventory, shift pricing, reports and employee management.

## POS redesign
- Full-screen customer-facing cashier screen with no workspace sidebar/header while a sale is being processed.
- Product catalog with search, categories, stock availability and automatic Day/Night shift prices.
- Unified checkout for Store purchases and GCash cash-in/cash-out.
- Quantity and amount totals, held orders, add-ons, cash drawer checks and receipt printing.
- Sales History is a separate workspace page, not part of the cashier screen.

## Operations and management
- Day/Night price schedule is configurable in Settings.
- Bulk inventory import from XLSX/CSV.
- Shared GCash service-fee table for cash-in and cash-out.
- Cash drawer float/adjustments, shift handover, activity log, employee roles/PINs, reports, expenses, employee debt and salary tracking.
- Light and dark themes.

## Data and deployment
Records are stored in browser local storage on each device. Multi-device synchronization is not included. Export a backup before replacing files or moving to another device. Keep the existing repository and website URL to preserve the storage origin.

Read `DEPLOY-INSTRUCTIONS.txt` before publishing. The files in this ZIP are arranged at the repository root; do not upload them inside a new `Rabanadz-main` subfolder.
