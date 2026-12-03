# Rabanad’s Eatery — Brand Refresh and POS Update

## Brand refresh
- Uses the approved storefront-style Rabanad’s Eatery logo in the app header, sidebar, dashboard, POS cashier header, sales receipt, and home-screen app icons.
- Applies the espresso-brown, warm-cream, and toasted-gold palette across light and dark themes.
- Updates the PWA name, browser theme color, and app icons to match the approved branding.

## POS: GCash category
- The cashier category filter includes a dedicated **GCash** option.
- Selecting it displays **Cash In** and **Cash Out** as service tiles.
- Either service can be added to the same order as food and drink products.
- The customer completes one checkout and receives one receipt for the combined order.
- Cash In uses Cash payment; Cash Out uses GCash payment. The payment method is selected automatically while a GCash service is in the order. Opposite service types cannot be combined in one order because they use different payment flows.
- Cash In and Cash Out service fees are calculated from one shared fee-rate schedule. Manage the ranges under **Settings → GCash service fee rates**. The starting ranges (₱5–₱99 = ₱5 and ₱100–₱299 = ₱10) are editable examples. Add more ranges to cover other amounts.
- POS GCash service entries also appear in Sales History and GCash Tracker. Food sales remain separate from GCash principal for sales and inventory reporting.

## Other existing features retained
- Manual Day Shift / Night Shift selection and separate product prices.
- Separate Sales History page.
- Company & Group Accounts: each company has its own page, each person has an individual account page, and debts remain assigned to individuals.
- Employee records, Employee Utang and Employee Salary remain separate from Company & Group Accounts.

## Existing records
- Existing `mystore_` localStorage data field names and record schemas are unchanged by this brand refresh.
- The app continues to use the existing local-first storage model. Download a backup before replacing live files.
- The service-worker cache is versioned `rabanads-brand-pos-v4` so installed browsers can fetch the new logo, icons, and interface.

## Publishing
1. Download a backup from the app before replacing the live files.
2. Extract this ZIP. Its contents are already arranged for the **root of your existing GitHub repository**.
3. Upload/replace the files at the repository root. Do not upload an enclosing folder as a subfolder.
4. Commit the changes to the branch/folder configured for GitHub Pages.
5. Open the published site and do a full reload. If an installed PWA still shows the previous screen, close it fully and reopen it after the new service-worker version is installed.

Do not delete the repository or change its URL. Do not clear site data/local storage when troubleshooting the app cache, because that can remove locally stored records.
