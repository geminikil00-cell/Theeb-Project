# Subscription Visits and Dates Design Spec

This document details the changes required to ensure that subscription visits are always active, visits count inputs are visible in all relevant workflows (creating, editing, renewing, and adding subscriptions), and end dates are dynamically computed based on subscription starting date and total days.

## 1. Objectives
- Remove "Allow visits" checkbox/toggle in all membership management interfaces.
- Make visits count permanently visible and default to `12`.
- Ensure visits count shows when creating a subscriber or manually renewing/adding a subscription.
- Dynamically calculate the subscription end date based on the start date and the subscription duration (total days) whenever either is updated.
- Provide instant calculation updates as the user types values (using the `input` event).

## 2. Target Files
- [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js)

## 3. Detailed Modifying Tasks

### A. Add Membership UI (`openAddMembershipModal`)
- Remove checkbox `#mbf_allow_visits` and wrapping wrapper `#mbf_visits_wrap`.
- Make the visits count input field `#mbf_visits_count` permanently visible and default to `12`.
- Save logic updates:
  - Hardcode `allow_visits: true`.
  - Read visits count from `#mbf_visits_count`.

### B. Edit Membership UI (`openEditMembershipModal`)
- Remove checkbox `#embf_allow_visits` and wrapping wrapper `#embf_visits_wrap`.
- Make the visits count input field `#embf_visits_count` permanently visible and set its value to `m.visits_count || 12`.
- Save logic updates:
  - Hardcode `allow_visits: true`.
  - Read visits count from `#embf_visits_count`.

### C. Manual Renewal UI (`openManualRenewModal`)
- Add a visits count field `#rf_visits` next to the Price (`#rf_fee`) inside `#rf_details_wrap`.
- Update `syncRenewFormFromMembership` to pre-fill `#rf_visits` with `selected.visits_count || 12`.
- Pass `total_visits: Number(document.getElementById('rf_visits').value || 0)` into `API.renewSubscription` in the save handler (`rf_save`).

### D. Automatic Renewal Logic (`renewSubscriptionAutomatically`)
- Pass `total_visits: membership ? (membership.visits_count != null ? membership.visits_count : 12) : 12` explicitly in the payload to `API.renewSubscription`.

### E. Instant End-Date Calculation in Add Subscriber Form (`openAddSubscriberModal`)
- Enhance the event listener on `rowsWrap` to trigger on both `change` and `input` events for `.mf_days`.

## 4. Verification Plan
- Run `node build.js` in the project root to compile the JavaScript modifications into `dist/app.js` and sync to target directories.
- Check syntax correctness of the compiled code using `node -c dist/app.js`.
