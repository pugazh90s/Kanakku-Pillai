# Kanakku Pillai

A free billing, GST, stock and accounts app for small businesses in India. It is one web page: there is nothing to install on a server, no sign-up and no login.

**Open the app: https://pugazh90s.github.io/Kanakku-Pillai/**

[About the app](https://pugazh90s.github.io/Kanakku-Pillai/about.html) · [Privacy policy](https://pugazh90s.github.io/Kanakku-Pillai/privacy.html)

![Dashboard](screenshots/dashboard.png)

## What it does

- **Sales:** quotations, sales orders, invoices, delivery challans, payments received, price lists
- **Fast counter billing (POS):** barcode scanning with the phone or computer camera or an external scanner, name search, cash / UPI / card / split payment, 58 mm and 80 mm receipts, UPI QR code
- **Purchase:** vendors, purchase orders, goods received notes, bills, payments made
- **Stock:** purchase and sales items, processing and packing with batch codes, low stock alerts
- **GST:** CGST + SGST or IGST worked out from the state, HSN summary, GSTR-1 working sheet in Excel
- **Reports:** profit and loss, profit by product and customer, ageing, stock, cash flow and more, with pivot tables and charts in Excel
- **Loyalty points** (switched off until you turn it on)
- **Cash and bank:** petty cash, bank and payment gateway accounts with your own names, each with its own book
- **Small shop mode:** a simple home page, Cash Book and Credit Book, like a day book
- **Bank statements:** import Excel or CSV into the right account, and match gateway settlements to customer payments
- **Daily backup:** one file with every company and year, to your own Google Drive, a folder or Downloads
- **Many companies, many kinds of business:** small shop, trading, retail, making or packing, services. Each company shows only the menus it needs
- **Services:** rates per hour, month or project without stock, and invoices that repeat
- **Imports:** Tally (Excel, PDF, XML), bank statements, customers and items from Excel
- **Barcode labels:** print price and barcode stickers for one item or many, on A4 / A5 paper, sticker sheets, label printer rolls or a 58 / 80 mm receipt printer, with live preview and PDF
- **Product photos:** shown in POS, item lists and item search, and printed on the documents you choose
- **Documents:** save as PDF, print A4 or A5, share on WhatsApp
- **Made for phones too:** a bottom menu, lists shown as cards, large buttons and a counter billing screen that fits the phone

| Invoice | Counter billing |
|---|---|
| ![Invoice](screenshots/invoice.png) | ![POS](screenshots/pos.png) |

**On a phone**

![Dashboard, invoices, invoice form and POS on a phone](screenshots/mobile.png)

## Start using it

1. Open [the app](https://pugazh90s.github.io/Kanakku-Pillai/), or download `index.html` and double-click it. Chrome or Edge is recommended.
2. Choose the financial year.
3. Press **Open Settings** and fill in your business name, address, state and GSTIN.
4. Add your items and customers, then make your first invoice.

The full steps are in the [user guide](USER-GUIDE.md).

## Please read: your data

- **Everything you enter stays in your own browser, on your own device.** It is not sent to us or to any server.
- **Clearing the browser's site data deletes your records.** So does losing the device. Go to **More > Data Import & Export**, turn on **Daily backup** or press **Download backup** often, and keep the file somewhere safe.
- Another phone or computer starts empty. Move your data by restoring your backup file there. There is no automatic sync between devices.
- There is no password. Anyone who can use your browser can open your accounts.

## Host your own copy

Put all the files in this folder on any web host. With GitHub Pages: fork this repository, then open **Settings > Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.

## Good to know

- Check your tax figures with your accountant before filing. The app comes without any warranty.
- Direct Bluetooth receipt printing needs Chrome and has not been tested with many printers. The normal print window works with any printer set up on your device.
- The first visit needs internet. After that, the hosted app opens without it.

## Other people's work used here

[Dexie.js](https://dexie.org) (Apache-2.0), [SheetJS Community Edition](https://sheetjs.com) (Apache-2.0), [jsPDF](https://github.com/parallax/jsPDF) (MIT), [PDF.js](https://mozilla.github.io/pdf.js/) (Apache-2.0), [Tabler Icons](https://tabler.io/icons) (MIT), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), [ZXing for JavaScript](https://github.com/zxing-js/library) (Apache-2.0), and the [Arimo](https://github.com/googlefonts/arimo) font (SIL Open Font License, see `third-party/arimo-font.txt`).

## Thanks

I learned how to use AI, which helped me build this app, from these YouTube channels:

- **Mr. Manoj Kumar**: [@TheAIDude-Tamil](https://www.youtube.com/@TheAIDude-Tamil)
- **Mr. Thirumurugan**: [@AI_with_Thiru](https://www.youtube.com/@AI_with_Thiru)
- **Arivi by HCL GUVI**: [@ArivibyHCLGUVI](https://www.youtube.com/@ArivibyHCLGUVI)

Thank you for sharing your knowledge. This is a personal thank-you. It does not mean they made, checked or support this app.

## Licence

Kanakku Pillai is free to use, change and share under the [MIT licence](LICENSE).

This is a free, open-source project. It is not connected with Kanakkupillai.com or Gbooks.io.
