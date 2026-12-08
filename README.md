# The Resin Reign — React storefront

A mobile-first React + Vite storefront based on the supplied Instagram screenshots and brand details.

## Run locally
```bash
npm install
npm run dev
```
## Build
```bash
npm run build
npm run preview
```

## Before launch
1. Open `src/main.jsx`.
2. Replace `WHATSAPP_NUMBER = '91XXXXXXXXXX'` with the owner's WhatsApp number, digits only (country code included).
3. Review product prices and descriptions. Prices are illustrative sample prices requested for this demo, not verified seller prices.
4. Product images are cropped from the screenshots supplied for this project. Replace with original full-resolution product photos when available.

Each product's WhatsApp button opens a pre-filled message containing that product's name and displayed price. The customer confirms and sends the message in WhatsApp.

## Product images
Stored in `public/products/` as optimized WebP files.
