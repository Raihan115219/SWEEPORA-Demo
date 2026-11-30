/* =====================================================================
   SWEEPORA — frontend-only demo store
   All products, prices, ratings, reviews and counts are DEMO DATA.
   Sections: 1 Data · 2 Utilities · 3 Cart · 4 Components · 5 Layout
             6 Search · 7 Page controllers · 8 Boot
   ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. PRODUCT DATA (DEMO DATA)
     ------------------------------------------------------------------ */
  const CATEGORIES = {
    everyday: "Everyday Brooms",
    premium: "Premium Brooms",
    natural: "Natural Brooms",
    convenience: "Convenience Brooms",
    outdoor: "Outdoor Brooms",
    combos: "Cleaning Combos"
  };
  const MATERIALS = { grass: "Natural Grass", coconut: "Coconut Leaf", khajur: "Khajur", mixed: "Mixed Materials" };
  const PACKS = { 1: "Single", 2: "Pack of 2", 3: "Pack of 3" };

  /** Builds a full product record. discountPercentage is always derived, never typed in. */
  function defineProduct(p) {
    const base = "assets/images/" + p.id;
    const product = Object.assign({}, p, {
      slug: p.id,
      category: CATEGORIES[p.categoryKey],
      images: [
        { src: base + ".webp", alt: p.name + " — full product view", fit: "contain" },
        { src: base + "-bristles.webp", alt: p.name + " — close view of the bristles", fit: "cover" },
        { src: base + "-binding.webp", alt: p.name + " — close view of the binding and handle", fit: "cover" },
        { src: base + "-scene.webp", alt: p.name + " leaning against a warm beige wall", fit: "cover" }
      ],
      specifications: {
        "Material": p.material,
        "Handle type": p.handleType,
        "Length": p.length,
        "Pack size": p.packSize + (p.packSize === 1 ? " piece" : " pieces"),
        "Suitable use": p.suitableUse,
        "Care instructions": p.care
      }
    });
    Object.defineProperty(product, "discountPercentage", {
      enumerable: true,
      get() { return Math.round(((this.mrp - this.sellingPrice) * 100) / this.mrp); }
    });
    return Object.freeze(product);
  }

  const CARE_GRASS = "Shake out dust after use. Keep dry and store upright or hanging.";
  const CARE_STIFF = "Tap off dirt after use. Let it dry fully before storing upright.";

  const PRODUCTS = [
    defineProduct({
      id: "classic-phool-jharru", model3d: "classic", name: "Classic Phool Jharru", categoryKey: "everyday",
      material: "Natural grass", materialKey: "grass", handleType: "Traditional natural handle",
      length: "Approximately 65 cm", packSize: 1,
      shortDescription: "A traditional natural grass broom for everyday household floor cleaning.",
      fullDescription: "The Classic Phool Jharru is a traditional natural grass broom for everyday household floor cleaning. Its soft, spreading head suits routine sweeping of rooms, kitchens and passages.",
      sellingPrice: 149, mrp: 199, rating: 4.8, reviewCount: 124, badge: "BESTSELLER",
      isBestSeller: true, isFeatured: true, addedOrder: 1,
      highlights: ["Natural grass head", "Traditional handle", "Suited to daily indoor sweeping"],
      suitableUse: "Everyday indoor floor sweeping", care: CARE_GRASS,
      keywords: "phool jharru jhadu jhaadu grass broom soft floor"
    }),
    defineProduct({
      id: "premium-grass-jharru", model3d: "premium", name: "Premium Grass Jharru", categoryKey: "premium",
      material: "Selected natural grass", materialKey: "grass", handleType: "Traditional handle",
      length: "Approximately 70 cm", packSize: 1,
      shortDescription: "A premium-looking grass broom designed for everyday home cleaning.",
      fullDescription: "The Premium Grass Jharru is a premium-looking broom made with selected natural grass and finished with a wrapped traditional handle. It is designed for everyday home cleaning.",
      sellingPrice: 249, mrp: 349, rating: 4.9, reviewCount: 86, badge: "PREMIUM",
      isBestSeller: false, isFeatured: true, addedOrder: 5,
      highlights: ["Selected natural grass", "Wrapped traditional handle", "Full, wide head"],
      suitableUse: "Everyday indoor floor sweeping", care: CARE_GRASS,
      keywords: "phool jharru jhadu jhaadu grass broom premium"
    }),
    defineProduct({
      id: "heavy-duty-grass-jharru", model3d: "heavy", name: "Heavy Duty Grass Jharru", categoryKey: "everyday",
      material: "Natural grass", materialKey: "grass", handleType: "Reinforced traditional handle",
      length: "Approximately 75 cm", packSize: 1,
      shortDescription: "A heavier-duty broom for a substantial everyday cleaning tool.",
      fullDescription: "The Heavy Duty Grass Jharru is for customers looking for a substantial everyday cleaning tool, with a broader head and additional binding on the handle.",
      sellingPrice: 299, mrp: 399, rating: 4.7, reviewCount: 58, badge: "DURABLE",
      isBestSeller: false, isFeatured: false, addedOrder: 3,
      highlights: ["Broad grass head", "Reinforced traditional handle", "Substantial feel in hand"],
      suitableUse: "Everyday sweeping of larger floor areas", care: CARE_GRASS,
      keywords: "jharru jhadu jhaadu grass broom heavy duty"
    }),
    defineProduct({
      id: "coconut-leaf-jharru", model3d: "coconut", name: "Coconut Leaf Jharru", categoryKey: "natural",
      material: "Coconut leaf", materialKey: "coconut", handleType: "Traditional handle",
      length: "Approximately 60 cm", packSize: 1,
      shortDescription: "A traditional coconut leaf broom for household and outdoor cleaning tasks.",
      fullDescription: "The Coconut Leaf Jharru is a traditional broom made from coconut leaf sticks, tied firmly for household and outdoor cleaning tasks.",
      sellingPrice: 179, mrp: 249, rating: 4.7, reviewCount: 43, badge: "NATURAL",
      isBestSeller: false, isFeatured: true, addedOrder: 4,
      highlights: ["Coconut leaf sticks", "Firm, straight bristles", "Indoor wet areas and outdoor spaces"],
      suitableUse: "Bathrooms, balconies, courtyards and outdoor areas", care: CARE_STIFF,
      keywords: "coconut nariyal jharu stick broom outdoor"
    }),
    defineProduct({
      id: "long-handle-jharru", model3d: "long", name: "Long Handle Jharru", categoryKey: "convenience",
      material: "Natural grass", materialKey: "grass", handleType: "Extended handle",
      length: "Approximately 100 cm", packSize: 1,
      shortDescription: "A long-handle broom for those who prefer an extended reach while cleaning.",
      fullDescription: "The Long Handle Jharru pairs a natural grass head with an extended handle, for customers who prefer more reach while cleaning.",
      sellingPrice: 279, mrp: 399, rating: 4.8, reviewCount: 72, badge: "EASY REACH",
      isBestSeller: true, isFeatured: true, addedOrder: 7,
      highlights: ["Extended handle", "Natural grass head", "Wrapped grip at the top"],
      suitableUse: "Sweeping with an extended reach", care: CARE_GRASS,
      keywords: "long handle grass broom jharu easy grip convenience"
    }),
    defineProduct({
      id: "khajur-outdoor-jharru", model3d: "khajur", name: "Khajur Outdoor Jharru", categoryKey: "outdoor",
      material: "Khajur / date-palm material", materialKey: "khajur", handleType: "Traditional handle",
      length: "Approximately 80 cm", packSize: 1,
      shortDescription: "A traditional broom for outdoor sweeping and general household cleaning.",
      fullDescription: "The Khajur Outdoor Jharru is a traditional date-palm broom with a plaited handle, suitable for outdoor sweeping and general household cleaning.",
      sellingPrice: 199, mrp: 299, rating: 4.6, reviewCount: 38, badge: "OUTDOOR",
      isBestSeller: false, isFeatured: false, addedOrder: 6,
      highlights: ["Date-palm leaf head", "Plaited traditional handle", "Made for open areas"],
      suitableUse: "Courtyards, terraces and outdoor sweeping", care: CARE_STIFF,
      keywords: "khajur date palm outdoor broom jharu"
    }),
    defineProduct({
      id: "daily-essentials-pack-2", model3d: "pack2", name: "Daily Essentials Pack of 2", categoryKey: "combos",
      material: "Natural grass", materialKey: "grass", handleType: "Traditional handle",
      length: "Approximately 65 cm each", packSize: 2,
      shortDescription: "A convenient two-piece pack for households that want an extra broom at home.",
      fullDescription: "The Daily Essentials Pack of 2 gives you two natural grass brooms — keep one for daily use and one for another room or floor.",
      sellingPrice: 279, mrp: 398, rating: 4.8, reviewCount: 95, badge: "VALUE PACK",
      isBestSeller: true, isFeatured: true, addedOrder: 2,
      highlights: ["Two grass brooms", "Traditional handles", "A spare for another room"],
      suitableUse: "Everyday indoor floor sweeping", care: CARE_GRASS,
      keywords: "pack of 2 two combo grass broom jharu value"
    }),
    defineProduct({
      id: "family-cleaning-combo", model3d: "family", name: "Family Cleaning Combo Pack", categoryKey: "combos",
      material: "Mixed natural broom materials", materialKey: "mixed", handleType: "Traditional handles",
      length: "Varies by piece", packSize: 3,
      shortDescription: "A three-piece cleaning essentials bundle for everyday household needs.",
      fullDescription: "The Family Cleaning Combo Pack is a three-piece bundle of mixed natural brooms covering everyday household cleaning needs. Product images are illustrative of the mix.",
      sellingPrice: 499, mrp: 747, rating: 4.9, reviewCount: 142, badge: "FAMILY COMBO",
      isBestSeller: true, isFeatured: true, addedOrder: 8,
      highlights: ["Three-piece bundle", "Mixed broom materials", "Indoor and outdoor tasks"],
      suitableUse: "Indoor and outdoor household sweeping", care: "Keep each broom dry and store upright or hanging.",
      keywords: "family combo pack of 3 three bundle mixed broom jharu"
    })
  ];

  const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.id, p]));

  /* ------------------------------------------------------------------
     2. UTILITIES
     ------------------------------------------------------------------ */
  const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const formatINR = (amount) => inrFormatter.format(amount);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const productURL = (p) => "product.html?id=" + encodeURIComponent(p.id);
  const params = () => new URLSearchParams(window.location.search);
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  const PIN_RE = /^\d{6}$/;

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  const storage = {
    read(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch (e) { return fallback; }
    },
    write(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    }
  };

  /* ------------------------------------------------------------------
     3. CART  (items: { productId, quantity }, integer rupees only)
     ------------------------------------------------------------------ */
  const CART_KEY = "sweepora.cart.v1";
  const ORDERS_KEY = "sweepora.demoOrders.v1";
  const FREE_DELIVERY_FROM = 499;
  const DELIVERY_FEE = 49;
  const MAX_QTY = 20;
  let memoryCart = null; // used only if localStorage is unavailable

  const clampQty = (q) => Math.min(MAX_QTY, Math.max(1, Math.floor(Number(q)) || 1));

  function getCart() {
    const raw = memoryCart || storage.read(CART_KEY, []);
    if (!Array.isArray(raw)) return [];
    const merged = new Map();
    raw.forEach((item) => {
      if (!item || !PRODUCT_MAP.has(item.productId)) return;
      merged.set(item.productId, clampQty((merged.get(item.productId) || 0) + clampQty(item.quantity)));
    });
    return Array.from(merged, ([productId, quantity]) => ({ productId, quantity }));
  }

  function saveCart(items) {
    memoryCart = storage.write(CART_KEY, items) ? null : items;
    document.dispatchEvent(new CustomEvent("cart:change"));
  }

  /** Returns the number of units actually added (0 when the per-item limit is reached). */
  function addToCart(productId, quantity = 1) {
    if (!PRODUCT_MAP.has(productId)) return 0;
    const items = getCart();
    const line = items.find((i) => i.productId === productId);
    const before = line ? line.quantity : 0;
    const after = clampQty(before + clampQty(quantity));
    if (line) line.quantity = after;
    else items.push({ productId, quantity: after });
    saveCart(items);
    return after - before;
  }

  function updateCartQuantity(productId, quantity) {
    const items = getCart();
    const line = items.find((i) => i.productId === productId);
    if (!line) return;
    line.quantity = clampQty(quantity);
    saveCart(items);
  }

  const removeFromCart = (productId) => saveCart(getCart().filter((i) => i.productId !== productId));
  const clearCart = () => saveCart([]);
  const sumCart = (fn) => getCart().reduce((total, i) => total + fn(PRODUCT_MAP.get(i.productId), i.quantity), 0);
  const getCartCount = () => sumCart((p, q) => q);
  const getCartSubtotal = () => sumCart((p, q) => p.sellingPrice * q);
  const getCartMrpTotal = () => sumCart((p, q) => p.mrp * q);
  const getCartDiscount = () => getCartMrpTotal() - getCartSubtotal();
  function getDeliveryCharge() {
    const subtotal = getCartSubtotal();
    return subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  }
  const getCartTotal = () => getCartSubtotal() + getDeliveryCharge();

  /** Adds to the cart and tells the shopper what happened. */
  function addWithFeedback(productId, quantity) {
    const added = addToCart(productId, quantity);
    const product = PRODUCT_MAP.get(productId);
    if (!product) return;
    if (added) toast(product.name + " added to your bag" + (added > 1 ? " (" + added + ")" : "") + ".", true);
    else toast("You can add up to " + MAX_QTY + " of each product.");
  }

  /* ------------------------------------------------------------------
     4. COMPONENTS
     ------------------------------------------------------------------ */
  function toast(message, withLink) {
    const region = $("#toast-region");
    const el = document.createElement("div");
    el.className = "toast";
    const text = document.createElement("span");
    text.textContent = message;
    el.appendChild(text);
    if (withLink && document.body.dataset.page !== "cart") {
      const link = document.createElement("a");
      link.href = "cart.html";
      link.textContent = "View bag";
      el.appendChild(link);
    }
    region.appendChild(el);
    while (region.children.length > 3) region.firstElementChild.remove();
    setTimeout(() => el.remove(), 3800);
  }

  const ratingHTML = (p) =>
    `<p class="rating" aria-label="Demo rating ${p.rating} out of 5 from ${p.reviewCount} demo reviews">
       <span class="rating__star" aria-hidden="true">★</span><strong aria-hidden="true">${p.rating.toFixed(1)}</strong>
       <span aria-hidden="true">(${p.reviewCount})</span></p>`;

  const priceHTML = (p, large) =>
    `<p class="price${large ? " price--lg" : ""}">
       <span class="price__now"><span class="sr-only">Price </span>${formatINR(p.sellingPrice)}</span>
       <s class="price__mrp"><span class="sr-only">MRP </span>${formatINR(p.mrp)}</s>
       <span class="price__off">${p.discountPercentage}% off</span></p>`;

  const imgHTML = (image, label, extra) =>
    `<img src="${image.src}" alt="${escapeHTML(image.alt)}" data-fallback="${escapeHTML(label)}" class="fit-${image.fit}" ${extra || ""}>`;

  function productCard(p) {
    return `<article class="card">
      <a class="card__media" href="${productURL(p)}" tabindex="-1" aria-hidden="true">
        ${imgHTML(p.images[0], p.name, 'loading="lazy" width="1000" height="1250"')}
        <img class="card__alt fit-cover" src="${p.images[3].src}" alt="" data-fallback="${p.name}" loading="lazy" width="1000" height="1250">
        <span class="badge">${p.badge}</span>
      </a>
      <div class="card__body">
        <h3 class="card__title"><a href="${productURL(p)}">${p.name}</a></h3>
        <p class="card__desc">${p.shortDescription}</p>
        ${ratingHTML(p)}
        ${priceHTML(p)}
        <div class="card__actions">
          <button type="button" class="btn btn--primary" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add to Cart</button>
          <a class="card__view" href="${productURL(p)}" aria-label="View details of ${p.name}" title="View details"><span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`;
  }

  const renderGrid = (el, list) => { el.innerHTML = list.map(productCard).join(""); };

  const quantityHTML = (id, qty, name) =>
    `<div class="qty" role="group" aria-label="Quantity for ${escapeHTML(name)}">
       <button type="button" data-qty="-1" data-id="${id}" aria-label="Decrease quantity" ${qty <= 1 ? "disabled" : ""}>−</button>
       <output aria-live="polite">${qty}</output>
       <button type="button" data-qty="1" data-id="${id}" aria-label="Increase quantity" ${qty >= MAX_QTY ? "disabled" : ""}>+</button>
     </div>`;

  function setFieldError(input, message) {
    const error = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
  }

  // Replace any image that fails to load with a neutral, labelled placeholder.
  document.addEventListener("error", (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = "true";
    const label = escapeHTML(img.dataset.fallback || "SWEEPORA");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#eadfca"/><text x="200" y="240" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#244D38">SWEEPORA</text><text x="200" y="278" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#716454">${label}</text></svg>`;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }, true);

  /* ------------------------------------------------------------------
     5. LAYOUT: header, footer, dialogs
     ------------------------------------------------------------------ */
  const NAV = [
    { label: "Home", href: "index.html", key: "home" },
    { label: "Shop All", href: "shop.html", key: "shop" },
    { label: "Everyday Brooms", href: "shop.html?category=everyday", key: "everyday" },
    { label: "Premium", href: "shop.html?category=premium", key: "premium" },
    { label: "Combos", href: "shop.html?category=combos", key: "combos" },
    { label: "Our Story", href: "index.html#our-story", key: "story" }
  ];

  function currentNavKey() {
    const page = document.body.dataset.page;
    if (page === "shop") return params().get("category") || "shop";
    if (page === "home") return window.location.hash === "#our-story" ? "story" : "home";
    return "";
  }

  const navLinks = () => NAV.map((n) =>
    `<a href="${n.href}" data-nav="${n.key}" ${n.key === currentNavKey() ? 'aria-current="page"' : ""}>${n.label}</a>`).join("");

  function markActiveNav() {
    const key = currentNavKey();
    $$("[data-nav]").forEach((a) => {
      if (a.dataset.nav === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  const iconButton = (action, icon, label, cls) =>
    `<button type="button" class="icon-btn ${cls || ""}" data-action="${action}" aria-label="${label}"><i data-lucide="${icon}" aria-hidden="true"></i></button>`;
  const closeButton = '<button type="button" class="icon-btn" data-close aria-label="Close"><i data-lucide="x" aria-hidden="true"></i></button>';

  const SOCIAL_ICONS = {
    Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    Facebook: '<path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h2z"/>',
    YouTube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>'
  };

  function renderLayout() {
    $("#site-header").innerHTML = `
      <div class="announce">Free delivery on orders above ₹499 <span class="announce__demo">· Demo store</span></div>
      <div class="header-bar">
        <div class="container header-row">
          ${iconButton("open-menu", "menu", "Open menu", "header-menu")}
          <a class="wordmark" href="index.html" aria-label="SWEEPORA home">SWEEPORA</a>
          <nav class="main-nav" aria-label="Main">${navLinks()}</nav>
          <div class="header-actions">
            ${iconButton("open-search", "search", "Search products")}
            ${iconButton("open-account", "user-round", "Account", "header-account")}
            <a class="icon-btn bag" href="cart.html"><i data-lucide="shopping-bag" aria-hidden="true"></i><span class="bag__count" data-cart-count></span></a>
          </div>
        </div>
      </div>`;

    const footerCol = (title, items) => `<div><h2 class="footer__title">${title}</h2><ul>${items.map((i) =>
      i.info ? `<li><button type="button" data-info="${i.info}">${i.label}</button></li>`
             : `<li><a href="${i.href}">${i.label}</a></li>`).join("")}</ul></div>`;

    $("#site-footer").innerHTML = `
      <div class="container footer__grid">
        <div class="footer__brand">
          <a class="wordmark wordmark--light" href="index.html"><img src="assets/logo/sweepora-mark.svg" alt="" width="34" height="34">SWEEPORA</a>
          <p>Everyday Clean. Naturally.</p>
          <p class="footer__mail">hello@sweepora.example <span>(demo email)</span></p>
          <div class="socials">${Object.keys(SOCIAL_ICONS).map((name) =>
            `<button type="button" data-social="${name}" aria-label="${name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL_ICONS[name]}</svg></button>`).join("")}</div>
        </div>
        ${footerCol("Shop", [
          { label: "All Products", href: "shop.html" },
          { label: "Everyday Brooms", href: "shop.html?category=everyday" },
          { label: "Premium Brooms", href: "shop.html?category=premium" },
          { label: "Cleaning Combos", href: "shop.html?category=combos" }])}
        ${footerCol("Customer Support", [
          { label: "Contact", info: "contact" }, { label: "Shipping", info: "shipping" },
          { label: "Returns", info: "returns" }, { label: "FAQs", info: "faqs" }])}
        ${footerCol("Company", [
          { label: "Our Story", href: "index.html#our-story" },
          { label: "Privacy", info: "privacy" }, { label: "Terms", info: "terms" }])}
      </div>
      <div class="container footer__base">
        <p>© ${new Date().getFullYear()} SWEEPORA. All rights reserved.</p>
        <p>Demo website with fictional product data. No orders or payments are processed.</p>
      </div>`;

    document.body.insertAdjacentHTML("beforeend", `
      <div id="toast-region" class="toast-region" role="status" aria-live="polite"></div>
      <dialog id="menu-dialog" class="drawer drawer--left" aria-label="Menu">
        <div class="drawer__head"><span class="wordmark">SWEEPORA</span>${closeButton}</div>
        <nav class="drawer__nav" aria-label="Mobile">${navLinks()}
          <button type="button" data-action="open-account">Account</button></nav>
      </dialog>
      <dialog id="search-dialog" class="search-dialog" aria-label="Search products">
        <div class="search-dialog__inner">
          <div class="search-dialog__bar">
            <i data-lucide="search" aria-hidden="true"></i>
            <label class="sr-only" for="search-input">Search products</label>
            <input id="search-input" type="search" maxlength="60" autocomplete="off" placeholder="Search “phool jharru”, “coconut”, “combo”">
            ${closeButton}
          </div>
          <p id="search-status" class="search-dialog__status" aria-live="polite"></p>
          <ul id="search-results" class="search-results"></ul>
        </div>
      </dialog>
      <dialog id="info-dialog" class="info-dialog" aria-labelledby="info-title">
        <div class="info-dialog__head"><h2 id="info-title"></h2>${closeButton}</div>
        <div id="info-body" class="info-dialog__body"></div>
      </dialog>`);

    updateCartCount();
  }

  function updateCartCount() {
    const count = getCartCount();
    $$("[data-cart-count]").forEach((el) => {
      el.textContent = count > 99 ? "99+" : String(count);
      el.parentElement.setAttribute("aria-label", "Shopping bag, " + count + (count === 1 ? " item" : " items"));
    });
  }

  const INFO = {
    contact: ["Contact", `<p>This is a demo store, so no support team is connected yet.</p><p>Demo email placeholder: <strong>hello@sweepora.example</strong></p>`],
    shipping: ["Shipping", `<p>Demo delivery rules:</p><ul><li>Orders below ₹499: ₹49 delivery charge.</li><li>Orders of ₹499 or more: free delivery.</li></ul><p>Delivery areas and timelines have not been set up. No real shipment is made.</p>`],
    returns: ["Returns", `<p>A returns policy has not been finalised for this demo. Before launch, publish the return window, product condition requirements, pickup process and refund method here.</p>`],
    faqs: ["FAQs", `<details><summary>Can I place a real order?</summary><p>No. Checkout is a demonstration and no order or payment is created.</p></details><details><summary>When is delivery free?</summary><p>When your bag subtotal is ₹499 or more.</p></details><details><summary>Where is my bag saved?</summary><p>In this browser only, so it stays after a refresh.</p></details><details><summary>Are the reviews real?</summary><p>No. All ratings, review counts and reviews are sample demo content.</p></details>`],
    privacy: ["Privacy", `<p>This demo does not send your details anywhere. Your bag and demo order numbers are stored in your browser’s local storage. Checkout and newsletter entries are not saved.</p><p>Fonts, icons and styling tools load from third-party CDNs. A full privacy policy is required before launch.</p>`],
    terms: ["Terms", `<p>This website is a demonstration. Products, prices and offers are fictional and no contract of sale is formed. Full terms of sale are required before launch.</p>`]
  };

  function openDialog(dialog) {
    $$("dialog[open]").forEach((d) => d !== dialog && d.close());
    if (!dialog.open) dialog.showModal();
  }

  function showInfo(title, html) {
    $("#info-title").textContent = title;
    $("#info-body").innerHTML = html;
    openDialog($("#info-dialog"));
  }

  function showAccount() {
    const stored = storage.read(ORDERS_KEY, []);
    const orders = (Array.isArray(stored) ? stored : []).filter((o) => o && typeof o.id === "string");
    const list = orders.length
      ? `<ul class="order-list">${orders.map((o) => `<li><span>${escapeHTML(o.id)}<br><small>${escapeHTML(o.date)}</small></span><strong>${formatINR(Number(o.total) || 0)}</strong></li>`).join("")}</ul>`
      : "<p>No demo orders yet.</p>";
    showInfo("Your account", `<p>Sign-in is not part of this demo. Demo orders placed in this browser appear below.</p>${list}<a class="btn btn--primary" href="shop.html">Continue shopping</a>`);
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (event) => {
      const t = event.target;
      const add = t.closest("[data-add]");
      if (add) addWithFeedback(add.dataset.add, 1);

      const action = t.closest("[data-action]");
      if (action) {
        if (action.dataset.action === "open-menu") openDialog($("#menu-dialog"));
        if (action.dataset.action === "open-search") { openDialog($("#search-dialog")); renderSearch($("#search-input").value); $("#search-input").focus(); }
        if (action.dataset.action === "open-account") showAccount();
      }

      const info = t.closest("[data-info]");
      if (info && INFO[info.dataset.info]) showInfo(...INFO[info.dataset.info]);

      const social = t.closest("[data-social]");
      if (social) toast("Demo store: the " + social.dataset.social + " page is not linked yet.");

      // Close dialogs from the close button, a backdrop click, or an in-page link
      const dialog = t.closest("dialog");
      if (dialog) {
        const backdrop = t === dialog && (() => {
          const r = dialog.getBoundingClientRect();
          return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
        })();
        if (backdrop || t.closest("[data-close]") || t.closest("a[href]")) dialog.close();
      }
    });

    $("#search-input").addEventListener("input", (e) => renderSearch(e.target.value));
    $("#search-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { const first = $("#search-results a"); if (first) first.click(); }
    });

    document.addEventListener("cart:change", updateCartCount);
    // Keep other tabs and back/forward cached pages in step with storage
    window.addEventListener("storage", (e) => { if (e.key === CART_KEY || e.key === null) document.dispatchEvent(new CustomEvent("cart:change")); });
    window.addEventListener("pageshow", (e) => { if (e.persisted) document.dispatchEvent(new CustomEvent("cart:change")); });
    window.addEventListener("hashchange", markActiveNav);
  }

  /* ------------------------------------------------------------------
     6. SEARCH
     ------------------------------------------------------------------ */
  const words = (text) => String(text).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const SEARCH_INDEX = PRODUCTS.map((p) => ({
    product: p,
    words: words([p.name, p.category, p.material, MATERIALS[p.materialKey], p.keywords, p.badge].join(" "))
  }));

  /** Every word typed must match the start of a word in the product's searchable text. */
  function searchProducts(query) {
    const terms = words(query);
    if (!terms.length) return [];
    return SEARCH_INDEX.filter((entry) => terms.every((t) => entry.words.some((w) => w.startsWith(t)))).map((e) => e.product);
  }

  function renderSearch(query) {
    const hasQuery = words(query).length > 0;
    const matches = hasQuery ? searchProducts(query) : PRODUCTS.filter((p) => p.isBestSeller);
    $("#search-status").textContent = !hasQuery ? "Popular picks"
      : matches.length ? matches.length + (matches.length === 1 ? " product found" : " products found")
      : "No products match “" + query.trim() + "”. Try “grass broom”, “coconut” or “combo”.";
    $("#search-results").innerHTML = matches.map((p) => `
      <li><a href="${productURL(p)}">
        ${imgHTML(p.images[0], p.name, 'width="64" height="80"')}
        <span><strong>${p.name}</strong><small>${p.category}</small></span>
        <span class="search-results__price">${formatINR(p.sellingPrice)}</span>
      </a></li>`).join("");
  }

  /* ------------------------------------------------------------------
     7. PAGE CONTROLLERS
     ------------------------------------------------------------------ */
  const mount3D = (host, options) => (window.Sweepora3D && window.Sweepora3D.supported ? window.Sweepora3D.mount(host, options) : null);

  function bindViewerTools(toolbar, viewer) {
    toolbar.addEventListener("click", (e) => {
      const button = e.target.closest("[data-spin]");
      if (!button) return;
      const direction = Number(button.dataset.spin);
      if (direction) viewer.nudge(direction);
      else viewer.reset();
    });
  }

  /** Fade sections in as they scroll into view. Content already on screen is never hidden. */
  function initReveal() {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }), { rootMargin: "0px 0px -6% 0px" });
    $$("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const siblings = $$(":scope > [data-reveal]", el.parentElement);
      el.style.setProperty("--delay", (Math.max(0, siblings.indexOf(el)) % 5) * 70 + "ms");
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /** Pins a compact action bar on small screens once the main button scrolls away. */
  function watchBuyBar(bar, target) {
    const update = () => {
      const show = target.getBoundingClientRect().bottom < 0 || (bar.dataset.until === "visible" && target.getBoundingClientRect().top > window.innerHeight);
      bar.classList.toggle("is-visible", show);
      bar.inert = !show;
      document.body.classList.toggle("has-buybar", show);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return update;
  }

  const HERO_IDS = ["premium-grass-jharru", "coconut-leaf-jharru", "khajur-outdoor-jharru", "long-handle-jharru", "family-cleaning-combo"];
  const HERO_LABELS = { premium: "Grass", coconut: "Coconut", khajur: "Khajur", long: "Long handle", family: "Combo" };

  function initHero() {
    $("#hero-from").textContent = formatINR(Math.min(...PRODUCTS.map((p) => p.sellingPrice)));
    $("#hero-count").textContent = String(PRODUCTS.length);
    const card = $("#hero-card");
    const showCard = (p) => {
      card.href = productURL(p);
      card.innerHTML = `<span class="hero__card-name">${p.name}</span>
        <span class="hero__card-price"><strong>${formatINR(p.sellingPrice)}</strong> <s>${formatINR(p.mrp)}</s> <em>${p.discountPercentage}% off</em></span>
        <span class="hero__card-link">View details →</span>`;
    };
    showCard(PRODUCT_MAP.get(HERO_IDS[0]));
    const viewer = mount3D($("#hero-viewer"), { type: "premium" });
    if (!viewer) return; // the still image stays in place
    const tools = $("#hero-tools");
    const variants = $("#hero-variants");
    tools.hidden = false;
    variants.hidden = false;
    bindViewerTools(tools, viewer);
    variants.innerHTML = HERO_IDS.map((id, i) => {
      const p = PRODUCT_MAP.get(id);
      return `<button type="button" data-hero="${id}" aria-pressed="${i === 0}">${HERO_LABELS[p.model3d]}</button>`;
    }).join("");
    variants.addEventListener("click", (e) => {
      const button = e.target.closest("[data-hero]");
      if (!button) return;
      const p = PRODUCT_MAP.get(button.dataset.hero);
      $$("button", variants).forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      viewer.setType(p.model3d);
      showCard(p);
    });
  }

  function initHome() {
    initHero();
    renderGrid($("#bestseller-grid"), PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4));

    const combo = PRODUCT_MAP.get("family-cleaning-combo");
    $("#combo-price").innerHTML = priceHTML(combo, true);
    $("#combo-saving").textContent = "You save " + formatINR(combo.mrp - combo.sellingPrice);

    const form = $("#newsletter-form");
    const input = $("#newsletter-email");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = $("#newsletter-success");
      success.textContent = "";
      if (!EMAIL_RE.test(input.value.trim())) {
        setFieldError(input, "Enter a valid email address, like name@example.com.");
        input.focus();
        return;
      }
      setFieldError(input, "");
      form.reset();
      success.textContent = "Thank you! This is a demo, so your email was not saved or sent.";
    });
    input.addEventListener("input", () => setFieldError(input, ""));
  }

  /* ---------- Shop ---------- */
  const PRICE_BANDS = {
    "under-200": { label: "Under ₹200", min: 0, max: 199 },
    "200-299": { label: "₹200–₹299", min: 200, max: 299 },
    "300-499": { label: "₹300–₹499", min: 300, max: 499 },
    "500-up": { label: "₹500 and above", min: 500, max: Infinity }
  };
  const SORTS = {
    recommended: (a, b) => (b.isBestSeller - a.isBestSeller) || (b.isFeatured - a.isFeatured) || (b.reviewCount - a.reviewCount),
    "price-asc": (a, b) => a.sellingPrice - b.sellingPrice,
    "price-desc": (a, b) => b.sellingPrice - a.sellingPrice,
    rating: (a, b) => (b.rating - a.rating) || (b.reviewCount - a.reviewCount),
    newest: (a, b) => b.addedOrder - a.addedOrder
  };

  function initShop() {
    const query = params();
    const readSet = (key, allowed) => new Set((query.get(key) || "").split(",").filter((v) => Object.prototype.hasOwnProperty.call(allowed, v)));
    const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
    const state = {
      category: own(CATEGORIES, query.get("category")) ? query.get("category") : "all",
      price: readSet("price", PRICE_BANDS),
      material: readSet("material", MATERIALS),
      pack: readSet("pack", PACKS),
      sort: own(SORTS, query.get("sort")) ? query.get("sort") : "recommended"
    };
    const containers = [$("#filters-desktop"), $("#filters-mobile")];

    const option = (prefix, group, type, value, label) =>
      `<label class="check"><input type="${type}" name="${prefix}-${group}" data-group="${group}" value="${value}"><span>${label}</span></label>`;
    const fieldset = (title, html) => `<fieldset class="filter-group"><legend>${title}</legend>${html}</fieldset>`;

    containers.forEach((el) => {
      const prefix = el.id;
      const checks = (group, entries) => entries.map(([v, l]) => option(prefix, group, "checkbox", v, l)).join("");
      el.innerHTML =
        fieldset("Category", [["all", "All Products"]].concat(Object.entries(CATEGORIES)).map(([v, l]) => option(prefix, "category", "radio", v, l)).join("")) +
        fieldset("Price", checks("price", Object.entries(PRICE_BANDS).map(([k, b]) => [k, b.label]))) +
        fieldset("Material", checks("material", Object.entries(MATERIALS))) +
        fieldset("Pack size", checks("pack", Object.entries(PACKS))) +
        '<button type="button" class="text-link" data-clear>Clear all filters</button>';
      el.addEventListener("change", (e) => {
        const { group } = e.target.dataset;
        if (!group) return;
        if (group === "category") state.category = e.target.value;
        else state[group][e.target.checked ? "add" : "delete"](e.target.value);
        apply();
      });
    });

    const chipImage = { all: "family-cleaning-combo", everyday: "classic-phool-jharru", premium: "premium-grass-jharru", natural: "coconut-leaf-jharru", convenience: "long-handle-jharru", outdoor: "khajur-outdoor-jharru", combos: "daily-essentials-pack-2" };
    const chips = $("#category-chips");
    chips.innerHTML = [["all", "All"]].concat(Object.entries(CATEGORIES)).map(([key, label]) =>
      `<button type="button" data-chip="${key}"><span><img src="assets/images/${chipImage[key]}.webp" alt="" data-fallback="" width="64" height="80"></span>${label.replace(" Brooms", "")}</button>`).join("");
    chips.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (!chip) return;
      state.category = chip.dataset.chip;
      apply();
    });

    const LABELS = { price: (v) => PRICE_BANDS[v].label, material: (v) => MATERIALS[v], pack: (v) => PACKS[v] };
    $("#active-filters").addEventListener("click", (e) => {
      const tag = e.target.closest("[data-drop]");
      if (!tag) return;
      state[tag.dataset.drop].delete(tag.dataset.value);
      apply();
      $("#shop-count").focus();
    });
    $("#shop-count").tabIndex = -1;

    const matches = (p) =>
      (state.category === "all" || p.categoryKey === state.category) &&
      (!state.price.size || Array.from(state.price).some((k) => p.sellingPrice >= PRICE_BANDS[k].min && p.sellingPrice <= PRICE_BANDS[k].max)) &&
      (!state.material.size || state.material.has(p.materialKey)) &&
      (!state.pack.size || state.pack.has(String(p.packSize)));

    function apply() {
      const list = PRODUCTS.filter(matches).sort(SORTS[state.sort]);
      renderGrid($("#shop-grid"), list);
      $("#shop-empty").hidden = list.length > 0;
      $("#shop-count").textContent = list.length + (list.length === 1 ? " product" : " products");
      $("#drawer-apply").textContent = "Show " + list.length + (list.length === 1 ? " product" : " products");

      containers.forEach((el) => $$("input", el).forEach((input) => {
        const g = input.dataset.group;
        input.checked = g === "category" ? state.category === input.value : state[g].has(input.value);
      }));
      const active = state.price.size + state.material.size + state.pack.size + (state.category === "all" ? 0 : 1);
      $("#filter-badge").textContent = active ? "(" + active + ")" : "";
      $("#sort-select").value = state.sort;
      $$("[data-chip]", chips).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.chip === state.category)));
      $("#active-filters").innerHTML = ["price", "material", "pack"].map((group) => Array.from(state[group]).map((v) =>
        `<button type="button" data-drop="${group}" data-value="${v}" aria-label="Remove filter ${LABELS[group](v)}">${LABELS[group](v)} <span aria-hidden="true">×</span></button>`).join("")).join("");
      $("#shop-heading").textContent = state.category === "all" ? "Shop All Brooms" : CATEGORIES[state.category];

      const next = new URLSearchParams();
      if (state.category !== "all") next.set("category", state.category);
      ["price", "material", "pack"].forEach((k) => state[k].size && next.set(k, Array.from(state[k]).join(",")));
      if (state.sort !== "recommended") next.set("sort", state.sort);
      const qs = next.toString();
      try { history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "")); } catch (e) { /* file:// restriction */ }
      markActiveNav();
      refreshIcons();
    }

    $("#sort-select").addEventListener("change", (e) => { state.sort = e.target.value; apply(); });
    $("#filter-open").addEventListener("click", () => openDialog($("#filter-dialog")));
    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-clear]")) return;
      state.category = "all";
      state.price.clear(); state.material.clear(); state.pack.clear();
      apply();
    });
    apply();
  }

  /* ---------- Product detail ---------- */
  function relatedProducts(product, limit) {
    const score = (p) => (p.categoryKey === product.categoryKey ? 2 : 0) + (p.materialKey === product.materialKey ? 1 : 0);
    return PRODUCTS.filter((p) => p.id !== product.id).sort((a, b) => score(b) - score(a) || b.reviewCount - a.reviewCount).slice(0, limit);
  }

  const PAIRINGS = {
    "classic-phool-jharru": ["coconut-leaf-jharru", "khajur-outdoor-jharru"],
    "premium-grass-jharru": ["coconut-leaf-jharru", "long-handle-jharru"],
    "heavy-duty-grass-jharru": ["coconut-leaf-jharru", "classic-phool-jharru"],
    "coconut-leaf-jharru": ["classic-phool-jharru", "khajur-outdoor-jharru"],
    "long-handle-jharru": ["coconut-leaf-jharru", "classic-phool-jharru"],
    "khajur-outdoor-jharru": ["classic-phool-jharru", "coconut-leaf-jharru"],
    "daily-essentials-pack-2": ["coconut-leaf-jharru", "khajur-outdoor-jharru"],
    "family-cleaning-combo": ["long-handle-jharru", "premium-grass-jharru"]
  };

  function initProduct() {
    const product = PRODUCT_MAP.get(params().get("id"));
    if (!product) {
      $("#product-content").hidden = true;
      $("#buybar").hidden = true;
      $("#product-missing").hidden = false;
      renderGrid($("#missing-grid"), PRODUCTS.filter((p) => p.isBestSeller));
      document.title = "Product not found | SWEEPORA";
      return;
    }
    document.title = product.name + " | SWEEPORA";
    const meta = $('meta[name="description"]');
    if (meta) meta.content = product.shortDescription;

    // Gallery
    const zoom = $("#zoom");
    const thumbs = $("#thumbs");
    const stage3d = $("#p-viewer");
    const toggle3d = $("#view-3d");
    let viewer = null;
    function show3D(on) {
      stage3d.hidden = !on;
      zoom.hidden = on;
      toggle3d.setAttribute("aria-pressed", String(on));
      $("span", toggle3d).textContent = on ? "View photos" : "View in 3D";
      if (on && !viewer) {
        viewer = mount3D(stage3d, { type: product.model3d, tilt: product.packSize > 1 ? 0 : -0.24 });
        if (!viewer) { show3D(false); toggle3d.hidden = true; toast("3D view is not available on this device."); return; }
        bindViewerTools($("#p-tools"), viewer);
      }
    }
    toggle3d.hidden = !(window.Sweepora3D && window.Sweepora3D.supported);
    toggle3d.addEventListener("click", () => {
      show3D(stage3d.hidden);
      if (!stage3d.hidden) $$("button", thumbs).forEach((b) => b.setAttribute("aria-pressed", "false"));
      else showImage(0);
    });
    function showImage(index) {
      show3D(false);
      const image = product.images[index];
      zoom.classList.remove("is-zoomed");
      zoom.setAttribute("aria-pressed", "false");
      zoom.innerHTML = imgHTML(image, product.name, 'width="1000" height="1250"') +
        '<span class="zoom__hint"><i data-lucide="zoom-in" aria-hidden="true"></i> Hover or tap to zoom</span>';
      $$("button", thumbs).forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
      refreshIcons();
    }
    thumbs.innerHTML = product.images.map((image, i) =>
      `<button type="button" data-thumb="${i}" aria-label="Show image ${i + 1}: ${escapeHTML(image.alt)}">${imgHTML(image, product.name, 'width="100" height="125"')}</button>`).join("");
    thumbs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-thumb]");
      if (b) showImage(Number(b.dataset.thumb));
    });

    const setOrigin = (e) => {
      const img = $("img", zoom);
      const r = zoom.getBoundingClientRect();
      img.style.transformOrigin = ((e.clientX - r.left) / r.width) * 100 + "% " + ((e.clientY - r.top) / r.height) * 100 + "%";
    };
    const setZoom = (on) => { zoom.classList.toggle("is-zoomed", on); zoom.setAttribute("aria-pressed", String(on)); };
    zoom.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { setOrigin(e); setZoom(true); } });
    zoom.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") setZoom(false); });
    zoom.addEventListener("pointermove", setOrigin);
    zoom.addEventListener("click", (e) => {
      const keyboard = e.detail === 0;
      if (!keyboard) setOrigin(e);
      setZoom(!zoom.classList.contains("is-zoomed"));
    });
    zoom.addEventListener("blur", () => setZoom(false));
    showImage(0);

    // Summary
    $("#crumbs").innerHTML = `<ol><li><a href="index.html">Home</a></li><li><a href="shop.html?category=${product.categoryKey}">${product.category}</a></li><li aria-current="page">${product.name}</li></ol>`;
    $("#p-badge").textContent = product.badge;
    $("#p-name").textContent = product.name;
    $("#p-rating").innerHTML = ratingHTML(product) + '<span class="demo-tag">Demo rating</span>';
    $("#p-price").innerHTML = priceHTML(product, true);
    $("#p-saving").textContent = "You save " + formatINR(product.mrp - product.sellingPrice) + " on MRP";
    $("#p-desc").textContent = product.shortDescription;
    $("#p-highlights").innerHTML = product.highlights.map((h) => `<li>${h}</li>`).join("");

    // Quantity, add to cart, buy now
    let qty = 1;
    const qtyBox = $("#p-qty");
    const drawQty = () => { qtyBox.innerHTML = quantityHTML(product.id, qty, product.name); };
    qtyBox.addEventListener("click", (e) => {
      const b = e.target.closest("[data-qty]");
      if (!b) return;
      const step = b.dataset.qty;
      qty = clampQty(qty + Number(step));
      drawQty();
      const again = $(`[data-qty="${step}"]`, qtyBox);
      if (!again.disabled) again.focus();
    });
    drawQty();
    $("#p-add").addEventListener("click", () => addWithFeedback(product.id, qty));
    $("#p-buy").addEventListener("click", () => {
      addToCart(product.id, qty);
      window.location.href = "checkout.html";
    });

    $("#bar-name").textContent = product.name;
    $("#bar-price").innerHTML = `<b>${formatINR(product.sellingPrice)}</b> <s>${formatINR(product.mrp)}</s>`;
    $("#bar-add").addEventListener("click", () => addWithFeedback(product.id, qty));
    watchBuyBar($("#buybar"), $("#p-add"));

    // PIN code checker (format check only — no serviceability lookup)
    const pin = $("#pin-input");
    pin.addEventListener("input", () => { setFieldError(pin, ""); $("#pin-result").textContent = ""; });
    $("#pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const value = pin.value.trim();
      const result = $("#pin-result");
      result.textContent = "";
      if (!PIN_RE.test(value)) { setFieldError(pin, "Enter a valid 6-digit PIN code using numbers only."); return; }
      setFieldError(pin, "");
      result.textContent = "PIN code " + value + ": delivery availability will be confirmed for your PIN code. (Demo message)";
    });

    // Information tabs
    $("#tab-details").innerHTML = `<p>${product.fullDescription}</p><ul>${product.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>`;
    $("#tab-specs").innerHTML = `<table class="specs"><tbody>${Object.entries(product.specifications).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table><p class="note">Natural materials can vary in colour, texture and size.</p>`;
    const tabs = $$('[role="tab"]');
    function selectTab(tab, focus) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (e) => {
        const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (move) { e.preventDefault(); selectTab(tabs[(i + move + tabs.length) % tabs.length], true); }
      });
    });

    // Frequently bought together
    const bundle = [product].concat((PAIRINGS[product.id] || []).map((id) => PRODUCT_MAP.get(id)));
    $("#fbt-list").innerHTML = bundle.map((p, i) => `
      <li><label>
        <input type="checkbox" value="${p.id}" checked>
        ${imgHTML(p.images[0], p.name, 'width="80" height="100" loading="lazy"')}
        <span><strong>${i === 0 ? "This item: " : ""}${p.name}</strong><span>${formatINR(p.sellingPrice)}</span></span>
      </label></li>`).join("");
    const chosen = () => $$("#fbt-list input:checked").map((i) => PRODUCT_MAP.get(i.value));
    function updateBundle() {
      const list = chosen();
      $("#fbt-total").textContent = formatINR(list.reduce((s, p) => s + p.sellingPrice, 0));
      $("#fbt-add").disabled = !list.length;
      $("#fbt-add").textContent = list.length ? "Add " + list.length + " to Cart" : "Select a product";
    }
    $("#fbt-list").addEventListener("change", updateBundle);
    $("#fbt-add").addEventListener("click", () => {
      const added = chosen().reduce((n, p) => n + addToCart(p.id, 1), 0);
      toast(added ? added + (added === 1 ? " item" : " items") + " added to your bag." : "These products are already at the quantity limit.", added > 0);
    });
    updateBundle();

    renderGrid($("#related-grid"), relatedProducts(product, 4));
  }

  /* ---------- Cart ---------- */
  function summaryRows() {
    const delivery = getDeliveryCharge();
    return `
      <div><dt>Total MRP</dt><dd>${formatINR(getCartMrpTotal())}</dd></div>
      <div class="is-saving"><dt>Discount on MRP</dt><dd>−${formatINR(getCartDiscount())}</dd></div>
      <div><dt>Subtotal</dt><dd>${formatINR(getCartSubtotal())}</dd></div>
      <div><dt>Delivery charge</dt><dd>${delivery ? formatINR(delivery) : "Free"}</dd></div>
      <div class="is-total"><dt>Grand total</dt><dd>${formatINR(getCartTotal())}</dd></div>`;
  }

  function initCart() {
    const checkoutLink = $(".cart-aside .btn");
    $("#cart-bar").dataset.until = "visible";
    let updateBar = null;
    function render() {
      const items = getCart();
      $("#cart-filled").hidden = !items.length;
      $("#cart-empty").hidden = items.length > 0;
      $("#cart-bar").hidden = !items.length;
      if (!items.length) document.body.classList.remove("has-buybar");
      $("#cart-count-label").textContent = items.length ? getCartCount() + (getCartCount() === 1 ? " item" : " items") : "";
      if (!items.length) {
        renderGrid($("#empty-grid"), PRODUCTS.filter((p) => p.isBestSeller));
        return;
      }
      $("#cart-lines").innerHTML = items.map(({ productId, quantity }) => {
        const p = PRODUCT_MAP.get(productId);
        return `<li class="line">
          <a class="line__media" href="${productURL(p)}">${imgHTML(p.images[0], p.name, 'width="110" height="138"')}</a>
          <div class="line__info">
            <h2><a href="${productURL(p)}">${p.name}</a></h2>
            <p>Unit price: ${formatINR(p.sellingPrice)} <s>${formatINR(p.mrp)}</s></p>
            ${quantityHTML(p.id, quantity, p.name)}
          </div>
          <div class="line__end">
            <p class="line__total"><span class="sr-only">Item subtotal </span>${formatINR(p.sellingPrice * quantity)}</p>
            <button type="button" class="text-link" data-remove="${p.id}" aria-label="Remove ${p.name}">Remove</button>
          </div>
        </li>`;
      }).join("");

      const subtotal = getCartSubtotal();
      const remaining = Math.max(0, FREE_DELIVERY_FROM - subtotal);
      $("#ship-message").textContent = remaining ? "Add " + formatINR(remaining) + " more to unlock free delivery." : "You unlocked free delivery!";
      const bar = $("#ship-bar");
      bar.value = Math.min(subtotal, FREE_DELIVERY_FROM);
      $("#summary-rows").innerHTML = summaryRows();
      $("#cart-saving").textContent = "You are saving " + formatINR(getCartDiscount()) + " on MRP";
      $("#cart-bar-total").textContent = formatINR(getCartTotal());
      $("#cart-bar-count").textContent = getCartCount() + (getCartCount() === 1 ? " item" : " items") + (remaining ? " · incl. delivery" : " · free delivery");
      $("#cart-filled .ship").classList.toggle("is-unlocked", !remaining);
      // Suggest the cheapest product not yet in the bag that unlocks free delivery on its own
      const chosen = new Set(items.map((i) => i.productId));
      const unlock = remaining && PRODUCTS.filter((p) => !chosen.has(p.id) && p.sellingPrice >= remaining).sort((a, b) => a.sellingPrice - b.sellingPrice)[0];
      $("#ship-suggest").innerHTML = unlock ? `<div class="suggest">${imgHTML(unlock.images[0], unlock.name, 'width="48" height="60"')}<span><strong>${unlock.name}</strong><small>${formatINR(unlock.sellingPrice)} · unlocks free delivery</small></span><button type="button" class="btn btn--outline" data-add="${unlock.id}" aria-label="Add ${unlock.name} to bag">Add</button></div>` : "";
      if (updateBar) requestAnimationFrame(updateBar);

      const inCart = new Set(items.map((i) => i.productId));
      const extras = PRODUCTS.filter((p) => !inCart.has(p.id)).sort((a, b) => a.sellingPrice - b.sellingPrice).slice(0, 4);
      $("#upsell-section").hidden = !extras.length;
      renderGrid($("#upsell-grid"), extras);
    }

    $("#cart-lines").addEventListener("click", (e) => {
      const step = e.target.closest("[data-qty]");
      const remove = e.target.closest("[data-remove]");
      if (step) {
        const { id, qty } = step.dataset;
        const line = getCart().find((i) => i.productId === id);
        if (!line) return;
        updateCartQuantity(id, line.quantity + Number(qty));
        const again = $(`[data-qty="${qty}"][data-id="${id}"]`);
        if (again && !again.disabled) again.focus();
        toast("Quantity updated.");
      }
      if (remove) {
        const product = PRODUCT_MAP.get(remove.dataset.remove);
        removeFromCart(product.id);
        toast(product.name + " removed from your bag.");
        $("#cart-heading").focus();
      }
    });
    document.addEventListener("cart:change", () => { render(); refreshIcons(); });
    render();
    updateBar = watchBuyBar($("#cart-bar"), checkoutLink);
  }

  /* ---------- Checkout (demo only) ---------- */
  const STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];

  const normaliseMobile = (v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  const RULES = {
    email: (v) => EMAIL_RE.test(v) ? "" : "Enter a valid email address.",
    mobile: (v) => /^[6-9]\d{9}$/.test(normaliseMobile(v)) ? "" : "Enter a valid 10-digit Indian mobile number.",
    fullname: (v) => v.length >= 2 && /\p{L}/u.test(v) ? "" : "Enter your full name.",
    address: (v) => v.length >= 8 ? "" : "Enter your house number, street and area.",
    city: (v) => v.length >= 2 && /\p{L}/u.test(v) ? "" : "Enter your city.",
    state: (v) => STATES.includes(v) ? "" : "Select your state or union territory.",
    pin: (v) => PIN_RE.test(v) ? "" : "Enter a 6-digit PIN code."
  };

  function initCheckout() {
    const form = $("#checkout-form");
    const button = $("#place-order");
    let placing = false;
    $("#state").insertAdjacentHTML("beforeend", STATES.map((s) => `<option>${s}</option>`).join(""));

    function renderSummary() {
      if (placing) return;
      const items = getCart();
      $("#checkout-content").hidden = !items.length;
      $("#checkout-empty").hidden = items.length > 0;
      $("#order-items").innerHTML = items.map(({ productId, quantity }) => {
        const p = PRODUCT_MAP.get(productId);
        return `<li>${imgHTML(p.images[0], p.name, 'width="56" height="70"')}<span><strong>${p.name}</strong><small>Qty ${quantity} × ${formatINR(p.sellingPrice)}</small></span><span>${formatINR(p.sellingPrice * quantity)}</span></li>`;
      }).join("");
      $("#summary-rows").innerHTML = summaryRows();
      button.textContent = "Place Demo Order · " + formatINR(getCartTotal());
    }

    const validate = (input) => {
      const message = RULES[input.name](input.value.trim());
      setFieldError(input, message);
      return !message;
    };
    const fields = Object.keys(RULES).map((name) => form.elements.namedItem(name));
    fields.forEach((input) => {
      input.addEventListener("blur", () => input.value && validate(input));
      input.addEventListener("input", () => input.getAttribute("aria-invalid") === "true" && validate(input));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (placing || !getCart().length) return;
      const invalid = fields.filter((input) => !validate(input));
      const payment = form.querySelector('input[name="payment"]:checked');
      $("#payment-error").textContent = payment ? "" : "Choose a payment method.";
      const status = $("#form-status");
      if (invalid.length || !payment) {
        const count = invalid.length + (payment ? 0 : 1);
        status.textContent = "Please correct " + count + (count === 1 ? " field." : " fields.");
        (invalid[0] || form.querySelector('input[name="payment"]')).focus();
        return;
      }
      status.textContent = "";
      placing = true;
      button.disabled = true;
      button.textContent = "Creating demo order…";

      setTimeout(() => {
        const order = {
          id: "SWP-DEMO-" + Date.now().toString(36).toUpperCase().slice(-6),
          total: getCartTotal(),
          date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
        };
        const previous = storage.read(ORDERS_KEY, []);
        storage.write(ORDERS_KEY, [order].concat(Array.isArray(previous) ? previous : []).slice(0, 5));
        $("#confirm-id").textContent = order.id;
        $("#confirm-total").textContent = formatINR(order.total);
        $("#confirm-method").textContent = payment.value;
        $("#confirm-name").textContent = form.elements.namedItem("fullname").value.trim();
        clearCart();
        form.reset();
        $("#checkout-content").hidden = true;
        $("#checkout-heading-block").hidden = true;
        $("#order-confirmation").hidden = false;
        window.scrollTo(0, 0);
        $("#confirm-heading").focus();
      }, 900);
    });

    document.addEventListener("cart:change", renderSummary);
    renderSummary();
  }

  /* ------------------------------------------------------------------
     8. BOOT
     ------------------------------------------------------------------ */
  const PAGES = { home: initHome, shop: initShop, product: initProduct, cart: initCart, checkout: initCheckout };

  renderLayout();
  bindGlobalEvents();
  const init = PAGES[document.body.dataset.page];
  if (init) init();
  initReveal();
  refreshIcons();

  // Content is rendered by script, so jump to the #anchor once it exists
  if (window.location.hash.length > 1) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  // Public cart utility (also handy for testing from the console)
  window.Sweepora = Object.freeze({
    products: PRODUCTS, formatINR, searchProducts,
    addToCart, updateCartQuantity, removeFromCart, getCart, getCartSubtotal,
    getDeliveryCharge, getCartTotal, getCartCount, clearCart
  });
})();
