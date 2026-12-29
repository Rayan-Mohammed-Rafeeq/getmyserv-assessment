# Manual test cases

These steps can be repeated manually. The actual results below come from Codex driving Chrome 159 on Linux with Playwright against the running Vite site and Express API.

## TC-01 — Load and display all providers

**Preconditions**  
Run `npm run dev` and start from a fresh browser page.

**Test steps**

1. Open `http://localhost:5173`.
2. Wait for the directory to load. Count the cards, including any below the fold.
3. Check the result count and inspect a card for its name, category, city, description, and initials.

**Expected result**  
The directory shows ten cards and “10 providers found.” Each card presents the required provider details.

**Actual result**  
The browser received HTTP 200 with ten providers. It rendered ten cards with ten provider headings and displayed “10 providers found.” Desktop and mobile renderings showed the required card details.

**Status**  
Pass.

## TC-02 — Search by name regardless of letter case

**Preconditions**  
The directory has loaded and the category is **All categories**.

**Test steps**

1. Enter `cEdArStAcK` in **Search providers**.
2. Observe the list without pressing Enter.

**Expected result**  
The list immediately shows only Cedarstack IT and “1 provider found.”

**Actual result**  
Typing the mixed-case name displayed Cedarstack IT as the only card, with the count at one.

**Status**  
Pass.

## TC-03 — Filter by category

**Preconditions**  
The directory has loaded. Search is empty and the category is **All categories**.

**Test steps**

1. Select **Accounting** in **Category**.
2. Check the matching cards and count.

**Expected result**  
Only Bayline Accounting and Marlin Ledger appear. The count is two.

**Actual result**  
Both accounting providers appeared and the directory displayed “2 providers found.”

**Status**  
Pass.

## TC-04 — Combine city search and category

**Preconditions**  
The directory has loaded.

**Test steps**

1. Select **IT Services** in **Category**.
2. Enter `Dubai` in **Search providers**.
3. Check the provider and count.

**Expected result**  
Only Cedarstack IT appears because it matches both filters. The count is one.

**Actual result**  
The directory showed only Cedarstack IT and “1 provider found.”

**Status**  
Pass.

## TC-05 — Recover from an empty search

**Preconditions**  
The directory has loaded. The category is **IT Services**.

**Test steps**

1. Enter `zz-no-provider` in **Search providers**.
2. Confirm the empty state and the result count.
3. Use Tab navigation to focus **Clear filters**, then press Enter.
4. Check the search field, category, count, cards, and keyboard focus.

**Expected result**  
The directory shows the empty state and zero matches. Clearing filters empties the search, selects **All categories**, restores all ten cards, and returns focus to search.

**Actual result**  
The zero-match search showed “No providers found” and “0 providers found.” After the focus fix, keyboard activation restored ten cards, cleared both filters, and focused the search input.

**Status**  
Pass on retest. See [GMS-001](bug-report.md).
