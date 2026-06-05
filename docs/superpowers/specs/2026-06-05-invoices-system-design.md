# Invoices System Design Specification

This document details the design for introducing a client-side Arabic Invoice & Voucher generation system for **Step Fitness Gym**.

## 1. Goal & Success Criteria
1. Add an option (button) next to each payment in the Payments Report page (`/report-payments`) to download a PDF invoice/voucher in Arabic.
2. When a new payment is confirmed on the Subscriber Subscriptions page (`/subscriber-subscriptions`), display the invoice preview inside a modal with an option to download the PDF.
3. The generated PDF must correctly shape Arabic characters (RTL alignment, ligatures) using `html2pdf.js`.
4. File naming convention: `invoice_<PaymentID>.pdf`.

## 2. Approach: Client-Side PDF Generation via html2pdf.js
We use `html2pdf.js` loaded from CDN:
`https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js`

- **Process Flow**:
  1. Construct an off-screen/temporary HTML element.
  2. Populate it with the invoice/voucher data.
  3. Apply CSS styling (Tajawal font, blush-pink accents, RTL layout).
  4. Invoke `html2pdf` with high-resolution canvas capture settings.
  5. Save the generated PDF file directly in the browser.
  6. Remove the temporary HTML element.

---

## 3. Data Layouts

### A. Receipt (سند قبض) - For Customer Payments (`moveType === 'دائن'`)
* **Header**: Logo, Gym Name (Step Fitness Gym / ستيب فتنس جيم), Contact Info.
* **Title**: سند قبض / فاتورة دفع
* **Fields**:
  * رقم الفاتورة / السند: Payment ID
  * التاريخ والوقت: Payment Date
  * إسم المشترك: Subscriber Name (from payment/subscriber)
  * طريقة الدفع: Payment Method (e.g. نقدي, فيزا, كليك)
  * البنك: Bank Name (if visa/clik/check)
  * أضيف بواسطة: Creator/Employee Name
* **Table Columns**:
  * البند / الوصف: e.g. "اشتراك عضوية: [Membership Name]"
  * الفترة: e.g. "([From Date] إلى [To Date])"
  * السعر الإجمالي: Subscription Fee
  * المدفوع الآن: Amount Paid
  * المتبقي كدين: Math.max(Fee - Paid, 0)

### B. Payment Voucher (سند صرف) - For Expense/Salary Payments (`moveType === 'مدين'`)
* **Header**: Logo, Gym Name, Contact Info.
* **Title**: سند صرف / دفع مصروف
* **Fields**:
  * رقم السند: Payment ID
  * التاريخ والوقت: Payment Date
  * الجهة المستفيدة: Payee Name (e.g. Employee Name or Supplier)
  * طريقة الدفع: Payment Method
  * البنك: Bank Name (if visa/clik/check)
  * أضيف بواسطة: Creator/Employee Name
* **Table Columns**:
  * البيان / الوصف: Payment Description (e.g. راتب موظف or expense detail)
  * التصنيف / البند: Payment Type / Category
  * المبلغ المصروف: Amount Paid

---

## 4. UI/UX Changes

### A. Payments Report Page (`/report-payments`)
- Update the table action cell rendering to include the `'print'` button type:
  `actionBtns(['delete', 'print'], 'data-type="payment" data-id="' + esc(r.id || '') + '"')`
- Modify `handleActionClick(btn)` in `dist/part3.js`:
  ```javascript
  else if (action === 'print') {
      if (type === 'payment') {
          downloadInvoicePdf(id);
      } else {
          window.print();
      }
  }
  ```

### B. Subscriber Subscriptions Confirmation Flow (`/subscriber-subscriptions`)
- In `openAddPaymentModalForSubscription()` in `dist/part1.js`, upon successful resolution of `API.addPayment`, we will trigger:
  ```javascript
  showToast('تم تسجيل الدفعة بنجاح', 'success');
  closeModal();
  showInvoiceConfirmationModal(savedPayment);
  ```
- Define `showInvoiceConfirmationModal(payment)`:
  - Renders a compact modal with scrollable invoice details.
  - Buttons:
    - **تحميل الفاتورة (Download PDF)**: Invokes `downloadInvoicePdf(payment.id)`.
    - **إغلاق (Close)**: Closes modal and calls `navigate(state.currentPage)`.

---

## 5. Verification & Testing Plan
1. **Build & Sync**: Run `node build.js` to compile resources and check syntax.
2. **Payments Report Test**: Go to `/report-payments`, verify that a print icon appears, and click it. Confirm the downloaded PDF is generated in Arabic, aligned RTL, and uses the Tajawal font.
3. **Payment Flow Test**: Go to `/subscriber-subscriptions`, confirm a payment, verify the modal pops up showing the receipt preview, download it, and click Close. Verify that the page refreshes to display the updated paid amount.
