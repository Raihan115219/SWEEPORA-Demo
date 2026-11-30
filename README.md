# SWEEPORA — Everyday Clean. Naturally.

Frontend-only demo of an Indian D2C store for traditional brooms (jharru / jhadu / jhaadu).

> **DEMO DATA** — every product, price, MRP, rating, review count, badge, review and
> contact detail in this project is fictional. No order, payment, shipment or email is
> created. Do not present the sample reviews as verified purchases.

## File structure

```
sweepora-demo/
├── index.html        Home
├── shop.html         Shop All, filters, sorting
├── product.html      Product detail (product.html?id=<product-id>)
├── cart.html         Shopping bag
├── checkout.html     Demo checkout and confirmation
├── style.css         Custom styles and design tokens
├── script.js         Product data, cart, search, UI and page logic
├── broom3d.js        Draggable 3D broom viewer (Home and Product pages)
├── assets/
│   ├── images/       Product, hero and story images (WebP)
│   ├── icons/        favicon.svg
│   └── logo/         sweepora-mark.svg
└── README.md
```

## Run locally

No npm install and no build step. An internet connection is needed for Tailwind CSS
(browser CDN), Lucide icons, Google Fonts (Poppins) and Three.js.

1. Open `index.html` in a modern browser, **or**
2. Run a small local server (recommended, because some browsers restrict `localStorage`
   for files opened directly). From inside `sweepora-demo/`:

```
python -m http.server 5500
```

Then visit <http://localhost:5500>.

## Pages

| Page | Contents |
| --- | --- |
| Home | Draggable 3D hero with five broom choices, trust strip, categories, bestsellers, benefits, family combo, brand story, sample reviews, newsletter, footer |
| Shop | Category, price, material and pack-size filters, five sort options, result count, empty state, mobile filter drawer |
| Product | Four-image gallery with zoom, quantity, Add to Cart, Buy Now, PIN code check, information tabs, Frequently Bought Together, related products |
| Cart | Quantity controls, remove, MRP discount, delivery charge, free delivery progress, recommendations, empty state |
| Checkout | Contact and address validation, UPI / COD / Card options (visual only), demo order ID, confirmation, bag cleared |

## Working interactions

- **3D viewer** (Home hero, and "View in 3D" on every product): drag with mouse or
  finger to rotate, arrow keys or the round buttons also work, Home key resets. The
  bristles swing as you drag. Auto-rotation is off when reduced motion is preferred.
  If WebGL or the CDN is unavailable, the still image is shown. The 3D models are
  generated in code and are illustrative, not scans of real products.
- Shop category shortcuts and removable filter tags; second photo on card hover.
- Sticky Add to Cart / Checkout bar on small screens; one-tap free delivery suggestion.
- Sticky header with live bag count, mobile menu, search overlay, account panel
  (shows demo orders from this browser).
- Search by name, category, material or type ("grass broom", "phool jharru",
  "coconut", "long handle", "combo").
- Filters and sorting are reflected in the URL, so a filtered view can be shared.
- Bag stored in `localStorage` as `{ productId, quantity }`; persists across pages and
  syncs between tabs.
- Toast messages after bag actions.
- Footer Contact, Shipping, Returns, FAQs, Privacy and Terms open information panels.

Cart utilities are exposed for testing as `window.Sweepora`
(`addToCart`, `updateCartQuantity`, `removeFromCart`, `getCart`, `getCartSubtotal`,
`getDeliveryCharge`, `getCartTotal`, `getCartCount`, `clearCart`).

## Business rules

- Currency is INR, formatted with `Intl.NumberFormat("en-IN")`; integer rupees only.
- Discount % is calculated from selling price and MRP.
- Delivery is ₹49 below ₹499 and free at ₹499 or more.
- Maximum 20 units per product.
- The first price filter is labelled **Under ₹200** (₹0–₹199) so that a ₹199 product
  is not left between two ranges.

## Product images

The images are original computer renderings generated for this demo, not photographs.
They contain no third-party or competitor material. Replace them with real product
photography before launch, keeping the same file names:

- `<product-id>.webp` — transparent cut-out, 4:5
- `<product-id>-bristles.webp`, `-binding.webp`, `-scene.webp` — 4:5
- `hero.webp` (6:7), `story.webp` (14:11)

A missing image is replaced automatically by a labelled placeholder.

## Limitations

- No backend, database, user accounts, payment gateway or shipping integration.
- The PIN code checker validates six digits only; it does not check serviceability.
- Newsletter and checkout details are validated but never stored or sent.
- Prices come from client-side data and can be edited by a visitor; a real store must
  price and validate orders on a server.
- Pages are rendered with JavaScript, so product content is not ideal for SEO.
- The Tailwind browser CDN is for development; compile CSS for production.
- Social buttons show a notice because no profiles are linked.
- The announcement bar says "above ₹499" (as briefed) while free delivery starts at
  exactly ₹499. Align the wording before launch.

## Replace before launch (demo data)

- [ ] Product names, descriptions, specifications, care instructions and pack contents
- [ ] Selling prices and MRP (legal MRP must match the product label)
- [ ] Ratings, review counts, bestseller and other badges
- [ ] The three sample reviews and customer names
- [ ] Product, hero and story images
- [ ] "Frequently Bought Together" pairings and "New Arrivals" order (`addedOrder`)
- [ ] Delivery charge, free delivery threshold, serviceable PIN codes and timelines
- [ ] Shipping, Returns, Privacy, Terms, FAQ and Contact content
- [ ] Trust strip claims ("Secure Checkout", "Easy Customer Support") once true
- [ ] Demo email `hello@sweepora.example` and social links
- [ ] Business name, address, phone, GST and other statutory details
- [ ] Brand name check: confirm SWEEPORA is available as a trademark and domain
