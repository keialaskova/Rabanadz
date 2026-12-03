# Rabanandz Eatery — Company & Group Account Pages Update

## Company & Group Accounts
- Company & Group Accounts opens on a dedicated company/group list.
- Selecting a company opens its own full page with the people assigned to it.
- Selecting a person opens a separate individual account page.
- The individual page shows that person's total borrowed, paid, remaining balance, debt records, and payment history.
- New people are added from the company page; new debt is added from the person's page.
- Company totals are summaries only. The company/group itself does not own a shared debt balance.
- Employee records, Employee Utang and Employee Salary remain separate.

## Existing records
The update retains the existing localStorage field names and record shapes (`externalGroups`, `externalPeople`, and `externalDebts`). No migration or data reset is performed. The service-worker cache name is updated so installed browsers can fetch the revised interface.

## Publishing
1. Download a backup from the app before replacing the live files.
2. Extract all files in this ZIP.
3. Upload/replace the files at the root of the existing GitHub Pages repository.
4. Open the published site and refresh it. If an installed PWA still shows the previous screen, close it fully and reopen it after the new service-worker version is installed.
