# Rabanad's Eatery — Mobile Load POS Update

This build adds **Mobile Load** under POS → GCash.

## Cashier flow
1. Open POS and select the **GCash** category.
2. Select **Mobile Load**.
3. Enter the load amount and service fee manually. No customer phone number is collected.
4. Add the service to the order. Payment is locked to **Cash**.
5. Complete the sale to print a receipt showing the load principal and service fee separately.

Mobile Load can be combined with store items in a cash checkout. It cannot be combined with a GCash-paid Cash Out because the service is cash-only.

## Accounting
- GCash wallet decreases by the load principal only.
- Cash received increases by load principal plus the service fee.
- Service fee income is recorded separately from the principal.
- A Mobile Load entry is added to GCash Wallet History and Sales History.
- Daily and monthly reports separately show load principal processed, fee income, and cash collected.
- Shift closing includes the Mobile Load cash collected in the expected cash calculation.

The build retains the existing local storage keys and GCash history records. Back up current store data before deploying a new project build.
