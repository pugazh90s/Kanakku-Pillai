# Kanakku Pillai: user guide

## 1. First day

1. **Choose the financial year.** Each year keeps its own records. The **FY** button at the top changes the year.
2. **Choose what your business does.** Press **Start** at the top, or open **More > Business Type & Menus**. Tick one or more types, such as Retail shop and Services. This sets the menus for you, and you can turn each menu on or off. Turning a menu off only hides it.
3. **Fill in Settings** (**More > Settings**): business name, GSTIN, address, state. Add your logo, bank details and UPI ID if you want them on bills. Press **Save Settings**.
   - Your **state** matters. A customer in the same state is charged CGST + SGST, and one in another state is charged IGST.
4. **Set your bill numbers** in Settings under **Document Numbering**, if you are continuing an old series.
5. **Add items** in **Inventory > Sales Items**: name, price, GST rate, HSN, opening stock. For barcode billing, scan the pack into **Barcode on the pack**.
6. **Add customers** in **Sales > Customers**.

If you already have lists in Excel or Tally, use **More > Data Import & Export** instead of typing them.

## 2. Make a bill

**At the counter:** open **Sales > POS Billing (fast)**.
1. Scan the barcode, or type the item name and press Enter. `3*rice` adds 3.
2. For a known customer, type their phone or name. Leave it empty for a walk-in customer.
3. Choose Cash, UPI, Card or Split, then press **Save and print** (F9).
   - For UPI, a QR code is shown. The app cannot see your bank, so check that the money has arrived before you confirm.

**Invoice or Sales Order in POS**
- When you open POS Billing, it asks what you are billing: **Billing for Invoice** or **Billing for Sales Order**. The two buttons above the customer switch it at any time.
- A Sales Order does not reduce the stock. Press **Save Sales Order** (F9), enter an advance or delivery date if there is one, and it prints in the chosen paper size.
- To bill it later, open **Sales > Sales Orders** and press **Invoice** on that order.
- To stop the question, change **Bill type** at the bottom of the POS bill to always Invoice or always Sales Order. This is kept on that device.

**Printing from POS**
- Press the **Printer** button in POS and choose the paper size: 58 mm or 80 mm receipt, or the full invoice on A5 or A4.
- With A4 or A5, **F9** saves the bill and opens the print window straight away. After printing, POS is ready for the next bill.

**Scanning barcodes in POS**
- **Camera:** tap the green camera button beside the search box and allow the camera. Hold the barcode inside the frame. Each time you show a pack, one is added. Use **+** for more of the same item.
- **External scanner (USB or Bluetooth):** plug it in or pair it, then choose **Scanner > External scanner**. It must type like a keyboard and send Enter after each code, which most scanners already do.
- **A new barcode:** the app asks which item it belongs to. Choose the item once, and it is remembered.
- The **Scanner** button is next to the **Printer** button. It also has a test, so you can check that your scanner works.

**Printing barcode labels**
- In **Inventory > Sales Items**, press the barcode button of an item, or tick several items and press **Bulk Print Barcode**.
- Set the number of labels for each item. **Same as stock** prints one label for each piece in stock.
- Choose what the label shows, its size and the paper. Rows, columns and pages are worked out for you, and the preview shows the printed page.
- Press **Print**. In the print window choose **100%** or **Actual size** as the scale, not **Fit to page**, and set the paper size of a label printer to the label's size. **Save PDF** makes the same pages as a file.
- The label uses the item's barcode, or its SKU when it has none. For items with neither, **Make barcode numbers** creates a number once and saves it on the item.
- Print one label and scan it before you print many.

**Product photos (optional)**
- Add a photo on the item's page, or use **Photos** in **Inventory > Sales Items** to add many pictures at once. A picture named exactly like an item, SKU or barcode is added at once. For other names, the app suggests items with similar names, and you tick every item that should use the photo.
- **More > Settings > Product Photos** (or the **Photos** button in POS) sets the photo size in POS and in lists, the documents that print photos, and the printed size.
- Photos are kept with your records and are part of your backup file.

**A full invoice:** open **Sales > Invoices > New**, choose the customer, add the items and save. Then use **Print**, **Save PDF** or **Share PDF**.

**Quotation or order first:** make a Quotation or Sales Order, then convert it to an invoice or delivery challan from its list. Stock goes out only once.

**Delivery challans:** open **Sales > Delivery Challans & Dispatch**. Every challan is listed, newest number first. On each one, **Edit DC** changes the challan itself, and **Dispatch** opens packed by, dispatched by, courier, tracking number and delivery date. The same dispatch details are inside the challan form.

**Date, time and payment on documents:** in **Settings > Print Settings**, choose the date format, 12-hour (AM / PM) or 24-hour time, and "Date only" or "Date and time" for each document. You can also choose whether A4 and A5 invoices, sales orders and delivery challans show the payment type and paid amount.

## 3. Money received and paid

- **Sales > Payments Received:** record money from customers against their invoices.
- **Purchase > Payments Made:** record money paid to vendors against their bills.
- **Expenses:** record rent, salary, transport and other costs.

### Petty cash, bank and payment gateways

- In the menu below Expenses, press **Add petty cash**, **Add bank account** or **Add payment gateway**. Give each one a name. Add as many as you need.
- **Expenses > Cash & Bank** shows every balance. There you can also choose where money goes by itself, for example UPI to Paytm.
- Payments and expenses then have **Received in** or **Paid from**. You can change it on each one.
- Each account has its own book. In petty cash, use **Add expense**, **Add money** and **Count cash**.
- When a payment gateway pays into your bank, open it and press **Money reached bank**. Enter the charge from the gateway's own report. The app saves the charge as an expense.
- When a payment gateway sends one amount for several customer payments, the app suggests which payments are in it. Check the ticks before you save.

### Import a bank or gateway statement

- Open **Bank > Import Statement** and choose the Excel or CSV file. PDF statements are not read.
- The app finds the account from the file when it can, and asks you to confirm. You can choose any bank, payment gateway or petty cash account, or add a new one there.
- Each line gets a suggestion: payment received, vendor payment, expense, or money moved to another account. Check it, then post it. A transfer that is in both banks' statements is counted once.

### Small shop: Home, Cash Book and Credit Book

- In **More > Business Type & Menus**, tick **Small shop, simple**. The menu becomes short. You can turn on any other menu there when you need it.
- **Home** shows cash in hand, today's balance, what you'll get and what you'll pay.
- **Cash in** is for sales, money from customers and your own money. **Cash out** is for expenses, suppliers, goods and own use. Type `42*200 rice` and the app works out the amount.
- **Credit Book** has one page for each customer or supplier, with **You gave**, **You got** and the balance. When you add a person, enter the **Old balance** from your old book.
- If your company has a GSTIN, sales go through POS or an invoice, so that the tax is recorded.

### Services and repeat invoices

- Turn on **Services and Rates** in **Business Type & Menus**. Add each service with its rate per hour, day, month or project. Services have no stock.
- Turn on **Repeat Invoices** for monthly fees. Choose an invoice to copy, how often, and the next date. When it is due, press **Make draft**, check it, and press **Save & Send**. Nothing goes to the customer by itself.

### More than one company

- **More > My Companies > Add company.** Each company has its own customers, items, bills, accounts, menus and settings.
- To change company, press the company name at the top of the menu.

## 4. Purchases and stock

- **Purchase > Bills** records what you bought. **GRN** records goods that arrived.
- **Inventory > Processing / Packing** turns raw material into finished items, with cost and a batch code.
- **Inventory > Inventory Adj.** corrects stock after a count, damage or loss.

## 5. Reports and GST

- Open **Reports**, choose a report and the dates, then print it or press **Excel**.
- The GST sales working sheet for GSTR-1 is in **More > Data Import & Export**.
- Check the figures with your accountant before you file.

## 6. Loyalty points (optional)

Open **Sales > Loyalty Points**, tick **Loyalty programme is on**, set the percentage and press **Save rules**. One point is worth ₹1 off a later bill.

**Points for old invoices:** press **Add points to old invoices**, choose all, B2C or B2B customers and the dates, check the list and press **Add**. Invoices that already have points are left out, and the points can be taken back from the same window.

## 7. Backup: the most important habit

Your records live only in this browser, on this device.

- **Take a backup:** **More > Data Import & Export > Download backup**. Do it every working day, and copy the file to a pen drive or your own cloud drive. This file holds one financial year of one company.
- **Daily backup:** in the same place, tick **Daily backup** and choose where to save. One file holds all your companies and years.
  - **Google Drive (phone or computer):** choose **Google Drive**, press **Back up now** and sign in with your own Google account. The home page then shows a button once a day. The file goes to the folder **Kanakku Pillai Backup** in your Drive. The app can open only the files it made there. **Restore from Drive** and **Disconnect** are in the same place.
  - **Without signing in, on a phone:** choose **Google Drive app or other app**, press the daily button, choose Drive and press Save.
  - **On a computer:** choose **Folder on this computer** and pick a folder. With Google Drive for desktop, pick a folder inside Google Drive. It saves once a day when you open the app. If your browser asks again, the home page shows a button.
  - The file is not locked with a password, so keep it private.
- **Restore:** use **Restore from backup** in the same place. It replaces everything in the open year. A daily backup file lets you tick which companies and years to bring back.
- **Move to a new phone or computer:** download a backup on the old one, open the app on the new one, and restore it.
- Do not use a private / incognito window. Its data is deleted when you close it.
- Do not use "clear browsing data" for this site without a backup.

## 8. Use it like an app

- **Android / computer (Chrome, Edge):** open the browser menu and choose **Install app** or **Add to Home screen**.
- **iPhone / iPad (Safari):** Share, then **Add to Home Screen**.

## 9. On a phone

The app changes its layout by itself on a small screen. Your records and bills work the same way.

- The **bottom menu** has Home, Invoices, New, Customers and Menu. **New** starts a bill, order, payment or other record from anywhere. **Menu** shows every page.
- Lists are shown as **cards**. Tap a card to open it, or tap the three dots for more actions. The filter button next to the search box filters and sorts the list.
- To change many records together, tap the **tick button** next to the search box, then tap the cards you want.
- In reports and other large tables, **Table view** shows the full table and **Card view** goes back to cards.
- In **POS Billing**, tap the items, then tap **View bill** to choose the payment and save.
- In **Delivery Challans**, the filter button next to the search box has the dates, status, method, Excel and import. Each challan is a small card with its own buttons.

## Common questions

**Which version do I have?** It is shown under the logo at the top of the menu, and in Settings. Tap it to see what changed in each update.

**My records are missing.** Check the **FY** button first; you may be in another year. Check too that you are in the same browser and on the same device as before.

**Can two people use the same data?** No. This version has no sync between devices.

**The bill shows IGST but should show CGST + SGST.** Check the state in Settings and the customer's Place of Supply.
