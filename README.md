# Rabanandz Eatery — Fresh Redesign

## Publishing
Upload the contents of this folder to the root of the existing GitHub Pages repository. Keep the same repository and site URL.

## Existing records
The app keeps using the existing `mystore_*` localStorage keys for products, sales, employees, expenses, salary, GCash and shift closings. It adds settings and held orders in new keys. Export a backup before publishing.

## New interface
- Redesigned workspace navigation and all management pages
- Dedicated full-screen Cashier / POS page without sidebar navigation
- Separate Sales History page
- Day and Night selling prices per product
- Automatic shift selection based on configurable schedule (default 06:00 / 18:00)
- Held orders
- Bulk inventory import from the supplied XLSX template or CSV. XLSX requires the SheetJS CDN; CSV works without it.

## Important limitations
- Records remain local to the browser/device. This is not multi-device synchronization or server-backed accounts.
- The shift schedule defaults are examples; set them in Settings to match the store handover hours.
- Employee list is not an authenticated permission system.
