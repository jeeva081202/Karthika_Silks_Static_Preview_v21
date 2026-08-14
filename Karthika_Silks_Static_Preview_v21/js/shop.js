// ===== Karthika Silks — Shared Product Data & Cart Engine =====
// Used across index, product, cart, checkout and order-success pages.

/* Real category taxonomy given by the owner */
const CATEGORIES = ["Cotton Sarees", "Silk Sarees", "Tissue Sarees", "Mageshwari Cotton Sarees", "Silk Cotton Sarees"];

/* All real owner-supplied products (village.zip), priced 500-999 per owner's instruction */
const PRODUCTS = [
  /* ---------- Cotton Sarees ---------- */
  {
    id: 1,
    name: "Mustard Yellow Checkered Cotton Saree",
    tag: "bestseller",
    pattern: "pattern-4",
    image: "images/village/products/cotton/cotton-mustard-checkered.jpg",
    price: 550, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear",
    blousePiece: false, colors: ["Mustard Yellow"], stock: 12,
    description: "Handwoven mustard yellow cotton saree with a checkered body and a rich green temple border finished in gold jari.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 2,
    name: "Beige Checkered Cotton Saree",
    tag: "",
    pattern: "pattern-4",
    image: "images/village/products/cotton/cotton-beige-checkered.jpg",
    price: 580, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear",
    blousePiece: false, colors: ["Beige"], stock: 10,
    description: "Soft beige cotton saree with a fine checkered weave and a dark green gold-zari border for everyday elegance.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 3,
    name: "Green Cotton Saree with Purple Border",
    tag: "new",
    pattern: "pattern-1",
    image: "images/village/products/cotton/cotton-green-purple-border.jpg",
    price: 600, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear / Casual",
    blousePiece: false, colors: ["Green"], stock: 11,
    description: "Vibrant green cotton saree paired with a contrasting purple gold-zari border for a fresh, everyday look.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 4,
    name: "Lime Green Cotton Saree with Maroon Border",
    tag: "",
    pattern: "pattern-1",
    image: "images/village/products/cotton/cotton-lime-maroon-border.jpg",
    price: 560, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear",
    blousePiece: false, colors: ["Lime Green"], stock: 9,
    description: "Bright lime green cotton saree with a maroon gold-zari border, a lively pick for daily wear.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 5,
    name: "Yellow-Green Striped Cotton Saree",
    tag: "",
    pattern: "pattern-4",
    image: "images/village/products/cotton/cotton-yellowgreen-striped.jpg",
    price: 620, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear / Office",
    blousePiece: false, colors: ["Yellow-Green"], stock: 13,
    description: "Yellow-green cotton saree with dark green stripes and a mustard gold border — light, breathable and office-friendly.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 6,
    name: "Maroon Cotton Saree with Temple Border",
    tag: "bestseller",
    pattern: "pattern-3",
    image: "images/village/products/cotton/cotton-maroon-model.jpg",
    price: 650, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Pure Cotton", category: "Cotton Sarees", occasion: "Daily Wear / Festive",
    blousePiece: false, colors: ["Maroon"], stock: 8,
    description: "Rich maroon cotton saree with a dark green temple border in gold zari — our most-loved cotton weave.",
    care: "Machine washable in cold water. Line dry in shade."
  },
  {
    id: 7,
    name: "80's Fancy Cotton Saree with Butta & Simple Line Pallu",
    tag: "new",
    pattern: "pattern-1",
    image: "images/products/80s-fancy-cotton/maroon.jpg",
    colorImages: {
      "Maroon": "images/products/80s-fancy-cotton/maroon.jpg",
      "Orange": "images/products/80s-fancy-cotton/orange.jpg",
      "Olive": "images/products/80s-fancy-cotton/olive.jpg",
      "Beige": "images/products/80s-fancy-cotton/beige.jpg",
      "Grey": "images/products/80s-fancy-cotton/grey.jpg"
    },
    price: 900, oldPrice: null, rating: 5, reviews: 0,
    fabric: "80's Count Fancy Cotton", category: "Cotton Sarees", occasion: "Daily Wear / Running Blouse",
    blousePiece: true, length: "6.20 Meters",
    colors: ["Maroon", "Orange", "Olive", "Beige", "Grey"], stock: 5,
    description: "80's Fancy Cotton saree with a running blouse, finished with butta motifs and a simple line pallu. Woven with fancy jari borders, 80 counts, saree length 6.20 meters. Due to digital photography, color may vary slightly. Limited stock available.",
    care: "Hand wash cold or gentle machine wash separately. Line dry in shade. Iron on medium heat."
  },

  /* ---------- Silk Sarees ---------- */
  {
    id: 8,
    name: "Pink Silk Saree with Maroon Pallu",
    tag: "bestseller",
    pattern: "pattern-2",
    image: "images/village/products/silk/silk-pink-maroon-pallu.jpg",
    price: 850, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Festive",
    blousePiece: false, colors: ["Pink"], stock: 7,
    description: "Elegant pink silk saree with a rich maroon gold-zari pallu, woven for festive occasions.",
    care: "Dry clean recommended."
  },
  {
    id: 9,
    name: "Navy Blue Silk Saree with Zari Border",
    tag: "",
    pattern: "pattern-6",
    image: "images/village/products/silk/silk-navy-paisley.jpg",
    price: 900, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Festive / Wedding",
    blousePiece: false, colors: ["Navy Blue"], stock: 6,
    description: "Deep navy blue silk saree with a red and gold paisley zari border — classic and elegant.",
    care: "Dry clean recommended."
  },
  {
    id: 10,
    name: "Pink Striped Silk Saree with Silver Border",
    tag: "",
    pattern: "pattern-2",
    image: "images/village/products/silk/silk-pink-striped-silver.jpg",
    price: 800, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Festive / Party",
    blousePiece: false, colors: ["Pink"], stock: 9,
    description: "Pink and gold striped silk saree finished with a soft grey-silver border, light and festive.",
    care: "Dry clean recommended."
  },
  {
    id: 11,
    name: "Teal Blue Silk Saree",
    tag: "new",
    pattern: "pattern-6",
    image: "images/village/products/silk/silk-teal-hanger.jpg",
    price: 950, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Festive",
    blousePiece: false, colors: ["Teal Blue"], stock: 5,
    description: "Striking teal blue silk saree with a silver zari border, a refined choice for festive evenings.",
    care: "Dry clean recommended."
  },
  {
    id: 12,
    name: "Navy Turquoise Striped Silk Saree",
    tag: "",
    pattern: "pattern-6",
    image: "images/village/products/silk/silk-navy-turquoise-striped.jpg",
    price: 870, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Festive / Casual",
    blousePiece: false, colors: ["Turquoise"], stock: 8,
    description: "Navy and turquoise striped silk saree with a shimmering silver border.",
    care: "Dry clean recommended."
  },
  {
    id: 13,
    name: "Sage Green Silk Saree",
    tag: "bestseller",
    pattern: "pattern-5",
    image: "images/village/products/silk/silk-sage-green-model.jpg",
    price: 999, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Silk Blend", category: "Silk Sarees", occasion: "Wedding / Festive",
    blousePiece: false, colors: ["Sage Green"], stock: 4,
    description: "Graceful sage green silk saree with a gold zari border — an elegant pick for weddings and festive gatherings.",
    care: "Dry clean recommended."
  },

  /* ---------- Tissue Sarees ---------- */
  {
    id: 14,
    name: "Pink Gold Tissue Saree with Floral Motifs",
    tag: "new",
    pattern: "pattern-2",
    image: "images/village/products/tissue/tissue-pink-gold-floral.jpg",
    price: 750, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Festive",
    blousePiece: false, colors: ["Pink"], stock: 6,
    description: "Shimmering pink and gold tissue saree with delicate floral motifs and a rich woven pallu.",
    care: "Dry clean recommended."
  },
  {
    id: 15,
    name: "Purple Iridescent Tissue Saree",
    tag: "",
    pattern: "pattern-6",
    image: "images/village/products/tissue/tissue-purple-iridescent.jpg",
    price: 780, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Festive / Party",
    blousePiece: false, colors: ["Purple"], stock: 7,
    description: "Iridescent purple tissue saree with a soft shimmer that shifts color with the light.",
    care: "Dry clean recommended."
  },
  {
    id: 16,
    name: "Maroon Iridescent Tissue Saree",
    tag: "",
    pattern: "pattern-3",
    image: "images/village/products/tissue/tissue-maroon-iridescent.jpg",
    price: 760, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Festive",
    blousePiece: false, colors: ["Maroon"], stock: 8,
    description: "Rich maroon iridescent tissue saree with a smooth silk-like drape.",
    care: "Dry clean recommended."
  },
  {
    id: 17,
    name: "Teal Mustard Tissue Saree",
    tag: "new",
    pattern: "pattern-2",
    image: "images/village/products/tissue/tissue-teal-mustard.jpg",
    price: 800, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Festive / Casual",
    blousePiece: false, colors: ["Teal"], stock: 9,
    description: "Teal and mustard tissue saree with fine silver pinstripes, a fresh festive pairing.",
    care: "Dry clean recommended."
  },
  {
    id: 18,
    name: "Cream Tissue Saree",
    tag: "bestseller",
    pattern: "pattern-4",
    image: "images/village/products/tissue/tissue-cream-model.jpg",
    price: 999, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Wedding / Festive",
    blousePiece: false, colors: ["Cream"], stock: 5,
    description: "Elegant cream tissue saree with a delicate gold-pink border, finished with tasteful sequin work.",
    care: "Dry clean recommended."
  },
  {
    id: 19,
    name: "Golden Yellow Tissue Saree",
    tag: "",
    pattern: "pattern-4",
    image: "images/village/products/tissue/tissue-golden-yellow.jpg",
    price: 820, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Tissue Silk", category: "Tissue Sarees", occasion: "Festive",
    blousePiece: false, colors: ["Golden Yellow"], stock: 6,
    description: "Radiant golden yellow tissue saree with a soft striped weave, perfect for festive occasions.",
    care: "Dry clean recommended."
  },

  /* ---------- Mageshwari Cotton Sarees ---------- */
  {
    id: 20,
    name: "Rust Orange Mageshwari Cotton Saree",
    tag: "",
    pattern: "pattern-1",
    image: "images/village/products/mageshwari/mage-rust-orange.jpg",
    price: 550, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Mageshwari Cotton", category: "Mageshwari Cotton Sarees", occasion: "Daily Wear / Traditional",
    blousePiece: false, colors: ["Rust Orange"], stock: 10,
    description: "Traditional rust orange Mageshwari cotton saree with a fine gold-zari border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 21,
    name: "Red Floral Mageshwari Cotton Saree",
    tag: "new",
    pattern: "pattern-3",
    image: "images/village/products/mageshwari/mage-red-floral.jpg",
    price: 580, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Mageshwari Cotton", category: "Mageshwari Cotton Sarees", occasion: "Daily Wear / Festive",
    blousePiece: false, colors: ["Red"], stock: 9,
    description: "Classic red Mageshwari cotton saree with woven floral butis and a wide gold-zari border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 22,
    name: "Green Gold Mageshwari Cotton Saree",
    tag: "",
    pattern: "pattern-1",
    image: "images/village/products/mageshwari/mage-green-gold.jpg",
    price: 600, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Mageshwari Cotton", category: "Mageshwari Cotton Sarees", occasion: "Daily Wear / Traditional",
    blousePiece: false, colors: ["Green"], stock: 8,
    description: "Deep green Mageshwari cotton saree with a wide checkered gold-zari border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 23,
    name: "Navy Blue Mageshwari Cotton Saree",
    tag: "",
    pattern: "pattern-6",
    image: "images/village/products/mageshwari/mage-navy-blue.jpg",
    price: 570, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Mageshwari Cotton", category: "Mageshwari Cotton Sarees", occasion: "Daily Wear",
    blousePiece: false, colors: ["Navy Blue"], stock: 11,
    description: "Navy blue Mageshwari cotton saree with a contrast striped gold-brown border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 24,
    name: "Olive Green Mageshwari Cotton Saree",
    tag: "bestseller",
    pattern: "pattern-3",
    image: "images/village/products/mageshwari/mage-olive-model.jpg",
    price: 650, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Mageshwari Cotton", category: "Mageshwari Cotton Sarees", occasion: "Daily Wear / Traditional",
    blousePiece: false, colors: ["Olive Green"], stock: 6,
    description: "Olive green Mageshwari cotton saree with a red-gold contrast border — our signature Mageshwari weave.",
    care: "Hand wash cold, dry in shade."
  },

  /* ---------- Silk Cotton Sarees ---------- */
  {
    id: 25,
    name: "Pink Purple Silk Cotton Saree",
    tag: "",
    pattern: "pattern-2",
    image: "images/village/products/silk-cotton/silkcotton-pink-purple.jpg",
    price: 700, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Cotton Blend", category: "Silk Cotton Sarees", occasion: "Daily Wear / Casual",
    blousePiece: false, colors: ["Pink"], stock: 9,
    description: "Soft pink silk cotton saree with a purple and green gold-zari border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 26,
    name: "Olive Maroon Silk Cotton Saree",
    tag: "new",
    pattern: "pattern-1",
    image: "images/village/products/silk-cotton/silkcotton-olive-maroon.jpg",
    price: 680, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Cotton Blend", category: "Silk Cotton Sarees", occasion: "Daily Wear",
    blousePiece: false, colors: ["Olive Green"], stock: 8,
    description: "Olive green silk cotton saree with a maroon-gold paisley border, light and easy to drape.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 27,
    name: "Navy Orange Silk Cotton Saree",
    tag: "",
    pattern: "pattern-6",
    image: "images/village/products/silk-cotton/silkcotton-navy-orange.jpg",
    price: 720, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Cotton Blend", category: "Silk Cotton Sarees", occasion: "Festive / Casual",
    blousePiece: false, colors: ["Navy Blue"], stock: 7,
    description: "Navy blue silk cotton saree with a vivid orange peacock-motif border.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 28,
    name: "Maroon Purple Silk Cotton Saree",
    tag: "",
    pattern: "pattern-3",
    image: "images/village/products/silk-cotton/silkcotton-maroon-purple.jpg",
    price: 690, oldPrice: null, rating: 4, reviews: 0,
    fabric: "Silk Cotton Blend", category: "Silk Cotton Sarees", occasion: "Daily Wear / Festive",
    blousePiece: false, colors: ["Maroon"], stock: 10,
    description: "Rich maroon silk cotton saree with a purple-gold zari border, woven with small motifs.",
    care: "Hand wash cold, dry in shade."
  },
  {
    id: 29,
    name: "Dark Green Silk Cotton Saree",
    tag: "bestseller",
    pattern: "pattern-1",
    image: "images/village/products/silk-cotton/silkcotton-darkgreen-model.jpg",
    price: 750, oldPrice: null, rating: 5, reviews: 0,
    fabric: "Silk Cotton Blend", category: "Silk Cotton Sarees", occasion: "Daily Wear / Festive",
    blousePiece: false, colors: ["Dark Green"], stock: 6,
    description: "Dark green silk cotton saree with a bold yellow triangle-pattern border — our signature silk cotton weave.",
    care: "Hand wash cold, dry in shade."
  }
];

/* Category cover tiles for the homepage "Shop by Category" section — one real model photo per category */
const CATEGORY_COVERS = [
  { name: "Cotton Sarees", image: "images/village/products/cotton/cotton-maroon-model.jpg" },
  { name: "Silk Sarees", image: "images/village/products/silk/silk-sage-green-model.jpg" },
  { name: "Tissue Sarees", image: "images/village/products/tissue/tissue-cream-model.jpg" },
  { name: "Mageshwari Cotton Sarees", image: "images/village/products/mageshwari/mage-olive-model.jpg" },
  { name: "Silk Cotton Sarees", image: "images/village/products/silk-cotton/silkcotton-darkgreen-model.jpg" }
];

const SAMPLE_REVIEWS = [
  { name: "Priya R.", rating: 5, text: "Beautiful saree, exactly as shown in photos. Fabric quality is excellent." },
  { name: "Lakshmi S.", rating: 4, text: "Loved the color and finishing. Delivery was quick too." },
  { name: "Anitha K.", rating: 5, text: "Bought this for a wedding, got so many compliments!" }
];

const COUPONS = {
  "WELCOME10": 10,
  "DIWALI20": 20
};

const CART_KEY = "ks_cart";

/* ---------- Cart storage helpers ---------- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, color, qty) {
  qty = qty || 1;
  const cart = getCart();
  const existing = cart.find(function (item) { return item.productId === productId && item.color === color; });
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId: productId, color: color, qty: qty });
  }
  saveCart(cart);
  bumpCartIcon();
  showToast("Added to cart");
}

function removeFromCart(productId, color) {
  let cart = getCart();
  cart = cart.filter(function (item) { return !(item.productId === productId && item.color === color); });
  saveCart(cart);
}

function updateCartQty(productId, color, qty) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.productId === productId && i.color === color; });
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
}

function getCartDetailed() {
  return getCart().map(function (item) {
    const product = PRODUCTS.find(function (p) { return p.id === item.productId; });
    return Object.assign({}, item, { product: product });
  }).filter(function (i) { return i.product; });
}

function getCartSubtotal() {
  return getCartDetailed().reduce(function (sum, item) {
    return sum + item.product.price * item.qty;
  }, 0);
}

function updateCartBadge() {
  document.querySelectorAll(".cart-count").forEach(function (el) {
    el.textContent = getCartCount();
  });
}

function bumpCartIcon() {
  document.querySelectorAll(".cart-btn").forEach(function (el) {
    el.classList.add("bump");
    setTimeout(function () { el.classList.remove("bump"); }, 420);
  });
}

/* ---------- Toast notification ---------- */
function showToast(message) {
  let toast = document.getElementById("ksToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "ksToast";
    toast.className = "ks-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

/* ---------- Helpers ---------- */
function formatRupees(amount) {
  return "₹ " + amount.toLocaleString("en-IN");
}

function starString(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function getProductById(id) {
  return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

function generateOrderNumber() {
  return "KS" + Math.floor(100000 + Math.random() * 900000);
}

function paymentMethodLabel(code) {
  const labels = { upi: "Paid via UPI", card: "Paid via Card", netbanking: "Paid via Net Banking", cod: "Cash on Delivery", razorpay: "Paid Online" };
  return labels[code] || code;
}

/* ---------- Shared product card renderer (index + shop listing) ---------- */
function productCardHTML(p, animDelay) {
  const tagHTML = p.tag === "bestseller"
    ? '<span class="tag tag-bestseller">Best Seller</span>'
    : p.tag === "new" ? '<span class="tag tag-new">New</span>' : "";

  const offPct = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
  const priceHTML = p.oldPrice
    ? '<span class="price-current">' + formatRupees(p.price) + '</span>' +
      '<span class="price-old">' + formatRupees(p.oldPrice) + '</span>' +
      '<span class="price-off">' + offPct + '% off</span>'
    : '<span class="price-current">' + formatRupees(p.price) + '</span>';

  const stockHTML = p.stock === 0
    ? '<span class="stock-badge out">Out of Stock</span>'
    : (p.stock <= 5 ? '<span class="stock-badge low">Only ' + p.stock + ' left</span>' : "");

  const delayAttr = animDelay ? ' data-delay="' + animDelay + '"' : "";
  const wished = isWishlisted(p.id);

  return (
    '<div class="product-card" data-animate="fade-up"' + delayAttr + '>' +
      '<a href="product.html?id=' + p.id + '" class="product-thumb-link">' +
        '<div class="product-thumb ' + p.pattern + '">' +
          (p.image ? '<img src="' + p.image + '" alt="' + p.name + '">' : '') +
          tagHTML +
          (p.hasVideo ? '<button type="button" class="video-badge" data-video-title="' + p.name + ' — Saree Video">▶ Video</button>' : '') +
          '<button type="button" class="wishlist-heart' + (wished ? ' active' : '') + '" data-wish-id="' + p.id + '" title="Add to wishlist">' +
            '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 21s-7.5-4.6-10-9.1C.6 8.7 2.1 5 5.6 5c2 0 3.5 1.1 4.4 2.6C10.9 6.1 12.4 5 14.4 5c3.5 0 5 3.7 3.6 6.9C19.5 16.4 12 21 12 21z"/></svg>' +
          '</button>' +
        '</div>' +
      '</a>' +
      '<div class="product-info">' +
        '<a href="product.html?id=' + p.id + '" class="product-name-link"><p class="product-name">' + p.name + '</p></a>' +
        '<div class="product-rating">' + starString(p.rating) + ' <span>(' + p.reviews + ' reviews)</span></div>' +
        '<div class="product-price">' + priceHTML + '</div>' +
        stockHTML +
        '<button class="btn-add-cart" ' +
          'data-id="' + p.id + '" data-color="' + p.colors[0] + '" ' +
          (p.stock === 0 ? 'disabled' : '') + '>' +
          (p.stock === 0 ? 'Out of Stock' :
            '<svg viewBox="0 0 24 24" width="15" height="15"><path fill="currentColor" d="M7 4h-2l-1 2h2l3.6 7.6-1.3 2.4c-.2.4 0 .9.4 1.1.1.1.3.1.4.1h12v-2h-11l1-2h7.5c.4 0 .7-.2.9-.6l3.6-6.5c.2-.4-.1-.9-.5-.9h-13.9zm2 15a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm10 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/></svg><span>Add to Cart</span>') +
        '</button>' +
      '</div>' +
    '</div>'
  );
}

function renderProductGrid(containerId, productList) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = productList.map(function (p, i) { return productCardHTML(p, i % 4); }).join("");
}

/* ============================================================
   Video modal (reusable on every page — product videos,
   homepage story video). Real backend will swap the poster
   placeholder for an actual <video src="..."> element.
   ============================================================ */
function ensureVideoModal() {
  let modal = document.getElementById("ksVideoModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "ksVideoModal";
  modal.className = "video-modal-overlay";
  modal.innerHTML =
    '<div class="video-modal">' +
      '<button type="button" class="video-modal-close" id="ksVideoModalClose" aria-label="Close">✕</button>' +
      '<div class="video-placeholder-screen" id="ksVideoModalBody">' +
        '<div class="video-play-icon">▶</div>' +
        '<p class="video-modal-title" id="ksVideoModalTitle"></p>' +
        '<p class="video-modal-caption">Sample video preview — the actual saree video will play here once uploaded.</p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.id === "ksVideoModalClose") closeVideoModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeVideoModal();
  });
  return modal;
}

function openVideoModal(title, videoSrc) {
  const modal = ensureVideoModal();
  const body = document.getElementById("ksVideoModalBody");
  if (videoSrc) {
    body.innerHTML = '<video src="' + videoSrc + '" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;background:#000;"></video>';
  } else {
    body.innerHTML =
      '<div class="video-play-icon">▶</div>' +
      '<p class="video-modal-title">' + (title || "Saree Video") + '</p>' +
      '<p class="video-modal-caption">Sample video preview — the actual saree video will play here once uploaded.</p>';
  }
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  const modal = document.getElementById("ksVideoModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
  const body = document.getElementById("ksVideoModalBody");
  const video = body && body.querySelector("video");
  if (video) video.pause();
}

// Event delegation: any element with data-video-title opens the video modal
document.addEventListener("click", function (e) {
  const trigger = e.target.closest("[data-video-title]");
  if (!trigger) return;
  e.preventDefault();
  openVideoModal(trigger.dataset.videoTitle, trigger.dataset.videoSrc);
});

/* ============================================================
   Floating side search (site-wide) — sits beside the floating
   WhatsApp button and opens a centered search overlay. Replaces
   the old header search-toggle so search now behaves like the
   WhatsApp quick-access icon on every page.
   ============================================================ */
function ensureFloatingSearchButton() {
  let btn = document.getElementById("ksFloatingSearch");
  if (btn) return btn;
  btn = document.createElement("button");
  btn.type = "button";
  btn.id = "ksFloatingSearch";
  btn.className = "floating-search";
  btn.title = "Search sarees";
  btn.setAttribute("aria-label", "Search sarees");
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M10 2a8 8 0 1 0 4.9 14.3l5.4 5.4 1.4-1.4-5.4-5.4A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>';
  document.body.appendChild(btn);
  btn.addEventListener("click", openSearchModal);
  return btn;
}

function ensureSearchModal() {
  let modal = document.getElementById("ksSearchModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "ksSearchModal";
  modal.className = "search-modal-overlay";
  modal.innerHTML =
    '<div class="search-modal">' +
      '<div class="search-modal-head">' +
        '<input type="text" id="ksSearchInput" placeholder="Search for sarees, fabrics, colors...">' +
        '<button type="button" class="search-modal-close" id="ksSearchClose" aria-label="Close search">✕</button>' +
      '</div>' +
      '<div class="search-results" id="ksSearchResults"></div>' +
    '</div>';
  document.body.appendChild(modal);

  const input = modal.querySelector("#ksSearchInput");
  const results = modal.querySelector("#ksSearchResults");

  input.addEventListener("input", function () {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ""; results.classList.remove("show"); return; }
    const matches = (typeof PRODUCTS !== "undefined" ? PRODUCTS : []).filter(function (p) {
      return p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q);
    }).slice(0, 6);

    results.innerHTML = matches.length
      ? matches.map(function (p) {
          return '<a href="product.html?id=' + p.id + '" class="search-result-item">' +
            '<div class="search-result-thumb ' + p.pattern + '">' + (p.image ? '<img src="' + p.image + '" alt="' + p.name + '">' : '') + '</div>' +
            '<div><span class="search-result-name">' + p.name + '</span>' +
            '<span class="search-result-price">' + formatRupees(p.price) + '</span></div></a>';
        }).join("")
      : '<p class="search-empty">No sarees found for "' + input.value + '"</p>';
    results.classList.add("show");
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.id === "ksSearchClose") closeSearchModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearchModal();
  });

  return modal;
}

function openSearchModal() {
  const modal = ensureSearchModal();
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  setTimeout(function () {
    const input = document.getElementById("ksSearchInput");
    if (input) input.focus();
  }, 150);
}

function closeSearchModal() {
  const modal = document.getElementById("ksSearchModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", ensureFloatingSearchButton);

// Event delegation: handle every wishlist heart button on the page
document.addEventListener("click", function (e) {
  const heart = e.target.closest(".wishlist-heart");
  if (!heart) return;
  e.preventDefault();
  e.stopPropagation();
  const nowWished = toggleWishlist(Number(heart.dataset.wishId));
  heart.classList.toggle("active", nowWished);
  heart.classList.add("pop");
  setTimeout(function () { heart.classList.remove("pop"); }, 350);
});

// Event delegation: handle every "Add to Cart" quick-add button on the page
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".btn-add-cart");
  if (!btn || btn.disabled) return;
  e.preventDefault();
  addToCart(Number(btn.dataset.id), btn.dataset.color, 1);
});

document.addEventListener("DOMContentLoaded", updateCartBadge);

/* ---------- Button ripple effect (site-wide) ---------- */
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".btn");
  if (!btn || btn.disabled) return;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
  ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
  btn.appendChild(ripple);
  setTimeout(function () { ripple.remove(); }, 650);
});

/* ============================================================
   Customer Accounts (mock auth, stored in localStorage only —
   this is a static preview, a real backend will replace this)
   ============================================================ */
const USERS_KEY = "ks_users";
const SESSION_KEY = "ks_session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function registerUser(data) {
  const users = getUsers();
  if (users.find(function (u) { return u.email.toLowerCase() === data.email.toLowerCase(); })) {
    return { ok: false, message: "An account with this email already exists." };
  }
  users.push(data);
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, data.email);
  return { ok: true };
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(function (u) { return u.email.toLowerCase() === email.toLowerCase() && u.password === password; });
  if (!user) return { ok: false, message: "Incorrect email or password." };
  localStorage.setItem(SESSION_KEY, user.email);
  return { ok: true };
}

function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
}

function getCurrentUser() {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  return getUsers().find(function (u) { return u.email.toLowerCase() === email.toLowerCase(); }) || null;
}

function updateAccountIcon() {
  const user = getCurrentUser();
  document.querySelectorAll(".account-icon").forEach(function (el) {
    el.href = user ? "account.html" : "login.html";
    el.title = user ? "My Account (" + user.name.split(" ")[0] + ")" : "Login";
  });
}
document.addEventListener("DOMContentLoaded", updateAccountIcon);

/* ============================================================
   Wishlist
   ============================================================ */
const WISHLIST_KEY = "ks_wishlist";

function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; } catch (e) { return []; }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  updateWishlistBadge();
}

function isWishlisted(productId) {
  return getWishlist().indexOf(productId) !== -1;
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.indexOf(productId) !== -1) {
    list = list.filter(function (id) { return id !== productId; });
    showToast("Removed from wishlist");
  } else {
    list.push(productId);
    showToast("Added to wishlist");
  }
  saveWishlist(list);
  return list.indexOf(productId) !== -1;
}

function updateWishlistBadge() {
  document.querySelectorAll(".wishlist-count").forEach(function (el) {
    el.textContent = getWishlist().length;
  });
}
document.addEventListener("DOMContentLoaded", updateWishlistBadge);

/* ============================================================
   Order history (persisted per logged-in user, from checkout)
   ============================================================ */
const ORDERS_KEY = "ks_orders";

function saveOrderToHistory(order) {
  const user = getCurrentUser();
  if (!user) return; // guest checkout — no saved history
  const all = JSON.parse(localStorage.getItem(ORDERS_KEY) || "{}");
  const list = all[user.email] || [];
  list.unshift(order);
  all[user.email] = list;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
}

function getOrderHistory() {
  const user = getCurrentUser();
  if (!user) return [];
  const all = JSON.parse(localStorage.getItem(ORDERS_KEY) || "{}");
  return all[user.email] || [];
}

/* ============================================================
   Recently Viewed Sarees — remembers the last few products a
   customer opened, so they can find their way back easily.
   ============================================================ */
const RECENTLY_VIEWED_KEY = "ks_recently_viewed";
const RECENTLY_VIEWED_MAX = 8;

function getRecentlyViewedIds() {
  try { return JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY)) || []; } catch (e) { return []; }
}

function trackRecentlyViewed(productId) {
  let ids = getRecentlyViewedIds().filter(function (id) { return id !== productId; });
  ids.unshift(productId);
  ids = ids.slice(0, RECENTLY_VIEWED_MAX);
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(ids));
}

function getRecentlyViewed(excludeId) {
  return getRecentlyViewedIds()
    .filter(function (id) { return id !== excludeId; })
    .map(function (id) { return getProductById(id); })
    .filter(function (p) { return !!p; });
}

/* Render a "Recently Viewed" strip into a container if there is history to show */
function renderRecentlyViewed(sectionId, gridId, excludeId) {
  const section = document.getElementById(sectionId);
  const grid = document.getElementById(gridId);
  if (!section || !grid) return;
  const items = getRecentlyViewed(excludeId).slice(0, 4);
  if (!items.length) { section.style.display = "none"; return; }
  section.style.display = "";
  renderProductGrid(gridId, items);
}
