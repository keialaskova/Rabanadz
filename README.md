# Rabanandz Eatery — Manual Shift Selector Update

This update changes shift selection from automatic time-based detection to manual selection.

## What changed
- Day Shift and Night Shift buttons are shown in the upper cashier header.
- The cashier no longer displays an automatic shift selector in the payment panel.
- Selecting a shift updates product prices using each product’s Day/Night price.
- Shift selection is saved in this browser and is recorded with sales.
- Settings also allows the admin to apply the active shift from a selector; applying it sets the saved default.
- A shift cannot be switched while a cart is open; complete or hold the current order first. Held orders restore their original shift when resumed.
- Existing localStorage keys and business records are preserved; old time-schedule fields remain harmlessly for backward compatibility.

## Publishing
Extract all files and replace the matching files in the root of the existing GitHub Pages repository. Keep the repository and URL unchanged. Back up business data before publishing.
