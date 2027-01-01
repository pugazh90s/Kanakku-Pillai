# Kanakku Pillai

A free billing, GST, stock and accounts app for small businesses in India. It is one web page: there is nothing to install on a server, no sign-up and no login.

**Open the app: https://pugazh90s.github.io/Kanakku-Pillai/**

[About the app](https://pugazh90s.github.io/Kanakku-Pillai/about.html) · [Compare with Tally and Zoho Books](https://pugazh90s.github.io/Kanakku-Pillai/compare.html) · [Privacy policy](https://pugazh90s.github.io/Kanakku-Pillai/privacy.html)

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

## Why use Kanakku Pillai?

- **It costs nothing.** There is no paid plan, so no feature is locked.
- **You can start now.** Open the link and make a bill. There is no sign-up.
- **Your records stay on your own device**, and a backup can go to your own Google Drive.
- **Billing works offline** after the first visit.
- **The shop counter is included:** barcode scanning, receipts, UPI QR code, labels and loyalty points.

### Compared with TallyPrime and Zoho Books

| | **Kanakku Pillai** | TallyPrime | Zoho Books |
|---|---|---|---|
| **Price** | Free. All features included | Silver, one computer: ₹9,000 a year, or ₹22,500 for a lifetime licence | Free plan, or paid plans from ₹749 a month when paid yearly |
| **Invoices in a year** | No limit set by the app | No limit mentioned on its price page | 1,000 on Free, 5,000 on Standard |
| **Start using it** | Open the link. No sign-up, nothing to install | Install on Windows. Other computers use its paid Cloud Access | Create an account, then use the browser or mobile app |
| **Work without internet** | Yes, after the first visit | Yes. GST filing and e-invoices need internet | It is an online service |
| **Use on a phone** | Yes, the full app | Reports in the phone browser. Making entries needs Cloud Access | Yes, Android and iPhone apps |
| **Where your records are** | In your own browser, on your device | On your computer | On Zoho’s servers |
| **Counter billing (POS)** | Included | Included | Zoho POS is a separate product. Its free plan has 50 POS transactions |
| **Loyalty points** | Included | Not mentioned on the pages we checked | In Zoho POS Premium, ₹2,099 a month for each location, paid yearly |
| **GST reports** | GSTR-1 and GSTR-3B working sheets in Excel, and GSTR-2B matching | Yes, and can upload and file GSTR-1 | Yes, with filing |

**Choose Tally or Zoho Books instead** if you need to make e-invoices or e-way bills, file GST returns from the app, share the same records between several people, or print a balance sheet. Kanakku Pillai does not have these today.

Prices are before GST and were checked on 01-01-2027 on the [TallyPrime](https://tallysolutions.com/buy-tally/) and [Zoho Books](https://www.zoho.com/in/books/pricing/) price pages. See the [full comparison](https://pugazh90s.github.io/Kanakku-Pillai/compare.html) for all details and sources. The names belong to their owners, who are not connected with this project.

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
