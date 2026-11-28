# THREADLINE

An art-directed editorial fashion storefront built with React and Vite, organized around three recurring moments of the day: **City Hours**, **Slow Mornings**, and **After Dark**.

## Setup & Run Instructions

### Prerequisites
- Node.js 18+ (tested with Node.js `v26.13.1`)

### Install & Start Development Server
```bash
npm install
npm run dev
```

> **Windows PowerShell note:** If `npm` is blocked by PowerShell script execution policy (`npm.ps1 cannot be loaded`), run `npm.cmd install` and `npm.cmd run dev` instead.

### Build for Production
```bash
npm run build
npm run preview
```

## Completed Features

- **Editorial Homepage**
  - Slim interactive announcement dispatch bar
  - Sticky masthead header with `THREADLINE` wordmark, **Home / Shop / The Edit** navigation, mobile menu, and live Search, Wishlist, and Shopping Bag triggers
  - Asymmetric hero (*"Dress for the in-between."*) with **Explore the edit** CTA and chapter index
  - **Choose your moment** editorial triptych (**City Hours**, **Slow Mornings**, **After Dark**) linking directly to filtered views in the Shop
  - **Brand Story** essay and colophon footer with client-side validated newsletter form
- **Shop Archive (`#shop`)**
  - Three **Shop by moment** tabs plus **All moments** reset
  - Category filters (**All**, **Clothing**, **Shoes**, **Accessories**)
  - Live search field and sort menu (**Featured**, **Price: Low to High**, **Price: High to Low**) working together
  - 13 curated products with live matching count, empty-state reset, wishlist save buttons, and **View item** links
- **Product Detail Pages (`#product/<id>`)**
  - Switchable multi-plate image gallery, materiality notes, and moment tag links
  - Color and size selectors (size selection required for Clothing and Shoes before adding to the bag)
  - Quantity stepper, **Add to Bag** confirmation banner, wishlist toggle, and **You may also like** pairings
- **Wishlist & Shopping Bag (`localStorage` persisted)**
  - Header Wishlist and Bag drawers with live counts
  - Saved wishlist items (`threadline_wishlist_v1`) and bag line items (`threadline_bag_v1`) persist across page refreshes
  - Quantity steppers, item removal, live subtotal, and **Continue shopping** action
- **Demo Checkout (`#checkout`)**
  - Order summary with items, tones, sizes, quantities, and subtotal
  - Validated demo shipping form (full name, email, street address, city, postal/ZIP code, country, optional delivery note)
  - Generated confirmation number (`THL-26-XXXX`), itemized receipt, automatic clearing of the shopping bag while keeping wishlist items saved, and a **Return to the Shop** action

## Demo Disclaimer

**Checkout and newsletter subscriptions are front-end demos only.** No credit card or payment details are collected, no real payments are processed, and no external mailing list or fulfillment API is connected.

## GitHub Pages Deployment

The GitHub Actions workflow builds and publishes this project on every push to main.

1. In the repository, open Settings, then Pages.
2. Set Build and deployment Source to GitHub Actions.
3. Open the Actions tab and wait for Deploy THREADLINE to GitHub Pages to finish.

The published site will be available at:
https://iliyasbilal786786-rgb.github.io/fashion-shopping-website/

The project uses Vite's repository base path for GitHub Pages. Checkout is a front-end demo only; it does not process payments.