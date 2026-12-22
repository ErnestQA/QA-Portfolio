# Automation Exercise Product Search Test Plan

## Application Overview

Scope: exercise product-name search on the Automation Exercise product catalog, starting from a fresh browser context at https://automationexercise.com/products. No account, credentials, cart state, or persistent setup is required. Use the Search Product textbox and its adjacent search button; verify rendered product names, prices, and product-detail links. No automated test files are to be generated.

Confirmed behavior observed during live exploration (provisional baseline, not a documented product requirement): submitting “Blue Top” showed a Searched Products section with one Blue Top result priced Rs. 500 and linked to /product_details/1. Submitting “Top” showed 14 result cards. Two displayed product titles did not literally contain “Top” (“Little Girls Mr. Panda Shirt” and “Colour Blocked Shirt – Sky Blue”), so partial-search accuracy needs clarification/verification. A no-match query showed the Searched Products heading and zero cards, with no separate no-results message. Submitting a blank query returned the All Products listing (34 cards observed). Submitting lowercase “blue top” also returned one Blue Top result, suggesting case-insensitive matching for this query.

Assumptions to verify with product requirements: search is intended to match product names by substring, without returning products whose displayed names do not match the query; matching is case-insensitive; blank input resets to the full product catalog; no-match feedback may be an empty Searched Products section unless a message is specified. Treat these as test expectations to confirm, not guaranteed requirements. Product catalog contents may change; prefer stable content assertions over fixed total catalog counts except where comparing the two case variants within the same run.

## Test Scenarios

### 1. Product catalog search

**Seed:** `tests/seed.spec.ts`

#### 1.1. P1 - Search by an existing full product name

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: open /products in a fresh browser context; confirm the catalog and Search Product field are available. Test data: Blue Top.
    - expect: The product catalog page and search field are visible.
  2. Enter the exact query “Blue Top” in Search Product and submit using the adjacent search button.
    - expect: The URL contains the search query and the results section is headed Searched Products.
    - expect: Exactly one product card is shown for Blue Top; its displayed price is Rs. 500 and its product link points to /product_details/1 (observed baseline).

#### 1.2. P2 - Search with a partial product name

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: start from /products in a fresh browser context. Test data: Top (substring of product names such as Blue Top, Winter Top, and Summer White Top).
    - expect: The search field is available and no prior query is active.
  2. Enter “Top” and submit the search.
    - expect: The results heading changes to Searched Products.
    - expect: Products with names containing “Top” are returned, including known examples such as Blue Top and Winter Top.
    - expect: Check results without requiring a fixed result count, since catalog contents may change. Record and investigate any result whose displayed product name does not contain the query; two such titles were observed in the live baseline.

#### 1.3. P1 - Search result accuracy and relevance

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: start from /products in a fresh browser context. Test data: Blue Top, then Top.
    - expect: Search is available and the catalog can be queried independently.
  2. Search “Blue Top”; inspect every visible result card's displayed product name, price, and View Product destination. Then search “Top” and inspect every returned product name.
    - expect: The exact-name query returns only the Blue Top product and its displayed details correspond to that product.
    - expect: For the partial query, every returned card has a displayed product name containing “Top” if product-name substring matching is the intended requirement; no unrelated products are present.
    - expect: Record the live-baseline discrepancy if it persists: “Little Girls Mr. Panda Shirt” and “Colour Blocked Shirt – Sky Blue” appeared for “Top”. Confirm whether category/metadata matching is intended before treating this as a defect.

#### 1.4. P2 - Search with no matching results

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: start from /products in a fresh browser context. Test data: qzx-no-such-product-2026 (a deliberately unique query).
    - expect: The search field is available.
  2. Enter “qzx-no-such-product-2026” and submit the search.
    - expect: The page shows the Searched Products heading and zero product cards (observed baseline).
    - expect: No unrelated products or stale results from a previous query are displayed.
    - expect: Confirm the expected empty-state message, if any, against product requirements; none was visible in the observed baseline.

#### 1.5. P2 - Submit an empty search input

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: start from /products in a fresh browser context. Test data: empty string (clear the field completely before submit).
    - expect: The search field is empty and the search button remains available.
  2. Submit the search without entering any characters.
    - expect: The catalog returns to the All Products listing rather than showing a stale filtered result (observed baseline).
    - expect: A non-empty catalog is displayed. Do not assert an exact total count unless the product inventory is fixed by the test environment; 34 cards were observed during exploration.

#### 1.6. P2 - Verify case-insensitive product search

**File:** `Not generated (plan only)`

**Steps:**
  1. Precondition: start from /products in a fresh browser context. Test data: Blue Top and blue top.
    - expect: The search field is available and both query variants are ready for sequential comparison.
  2. Search “Blue Top”, record the result names, prices, and links; then replace the query with “blue top” and submit again.
    - expect: Both queries return the same matching product set and equivalent displayed details if search is case-insensitive.
    - expect: The observed baseline returned one Blue Top result priced Rs. 500 for each variant.
    - expect: If results differ, record actual case behavior and confirm the intended requirement; case-insensitivity is an assumption pending product specification.
