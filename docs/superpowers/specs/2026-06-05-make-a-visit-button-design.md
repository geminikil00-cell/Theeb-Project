# Make a Visit Button & Check-In Updates Design

This design document outlines the additions and changes required to implement a "Make a Visit" button in the subscription list, remove checkout (exit) dates, and support precise visit deduction in the database.

## Requirements

1. **"Make a Visit" Button**:
   - Add a button next to each subscription in the subscriber's subscriptions list page (`subscriber-subscriptions`).
   - The button should trigger a modal asking for the check-in date/time.
   - Submitting the check-in registers the visit in the database.
   - The visit is deducted from the remaining visits of that specific subscription record.
   - Registered check-ins are automatically visible on the check-ins page (`subscribers-checkin`).

2. **Remove Checkout Dates**:
   - Delete references to the checkout/exit date ("تاريخ الخروج") from the following check-in interfaces:
     - Add Checkin Modal
     - Edit Checkin Modal
     - Checkin Details Modal

## Architecture & Changes

### 1. Styles (`dist/styles.css`)
Add custom CSS for `.btn-visit` using a soft lavender design to match the existing theme:
```css
.btn-visit {
  background: #F3E8FF !important;
  color: #8B5CF6 !important;
  border-color: #E9D5FF !important;
}
.btn-visit:hover {
  background: #8B5CF6 !important;
  color: #FFFFFF !important;
}
```

### 2. Common Action Mappings (`dist/part1.js`)
- Add `'visit'` to the action button configuration map inside `actionBtns()`:
  ```javascript
  'visit': ['btn-visit', '🚶', 'تسجيل زيارة']
  ```
- Implement the modal function `openAddCheckinForSubscriptionModal(subscriptionId)`.

### 3. Check-In Modals (`dist/part1.js`)
- Modify `openAddCheckinModal()`:
  - Remove "تاريخ الخروج" input field.
  - Set `exit_date: ''` in the payload sent to `API.addCheckin`.
- Modify `openEditCheckinModal()`:
  - Remove "تاريخ الخروج" input field.
  - Set `exit_date: ''` in the payload sent to `API.updateCheckin`.

### 4. Subscription List View (`dist/part2.js`)
- Modify `renderSubscriberSubscriptionsPage()` to render the `visit` button on each subscription row.

### 5. Check-In Details & Routing (`dist/part3.js`)
- Modify `handleActionClick()`:
  - Remove "تاريخ الخروج" line from the info modal for check-ins.
  - Route `action === 'visit' && type === 'subscription'` to `openAddCheckinForSubscriptionModal(id)`.

### 6. API Logic (`dist/api.js`)
- Update `API.addCheckin(data)` to check for an optional `subscriptionId` in `data`. If present, match the subscription record directly by ID, and verify its visit-based eligibility before tracking it for visit decrement.

## Testing Strategy

1. **Check-In Registration**:
   - Click "Make a Visit" (🚶) on a subscriber's subscription row.
   - Enter a date and click Save.
   - Verify that the visit appears in `subscribers-checkin`.
   - Verify that `remaining_visits` for that subscription is decremented by 1.

2. **Checkout Field Absence**:
   - Verify that the "تاريخ الخروج" field is no longer present when adding or editing check-ins.
   - Verify that the Check-In details modal no longer shows "تاريخ الخروج".
