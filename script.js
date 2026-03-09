/* ============================================================
   script.js — Myntra Clone — All JavaScript Logic
   ============================================================ */

'use strict';

/* ════════════════════════════════════════════════════════════
   1. PRODUCT DATA
   ════════════════════════════════════════════════════════════ */
const PRODUCTS = [
  { id:1,  brand:'H&M',          name:'Slim Fit Stretch Jeans',          category:'Men',    price:1499,  original:2999,  discount:50, rating:4.3, reviews:12458, img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=520&fit=crop', sizes:['28','30','32','34','36'], badge:'bestseller', isNew:false },
  { id:2,  brand:'Zara',         name:'Relaxed Fit Floral Dress',        category:'Women',  price:2799,  original:4999,  discount:44, rating:4.5, reviews:8932,  img:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=520&fit=crop', sizes:['XS','S','M','L','XL'], badge:'new', isNew:true },
  { id:3,  brand:'Nike',         name:'Air Max 270 Running Shoes',       category:'Men',    price:8999,  original:11999, discount:25, rating:4.7, reviews:23110, img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=520&fit=crop', sizes:['6','7','8','9','10','11'], badge:'trending', isNew:false },
  { id:4,  brand:'Mango',        name:'Puff Sleeve Blazer',              category:'Women',  price:3499,  original:5999,  discount:42, rating:4.2, reviews:5671,  img:'https://images.unsplash.com/photo-1594938298603-c8148c4b4e08?w=400&h=520&fit=crop', sizes:['S','M','L'], badge:'', isNew:true },
  { id:5,  brand:'Puma',         name:'Essential Logo Hoodie',           category:'Men',    price:1799,  original:2799,  discount:36, rating:4.4, reviews:9841,  img:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=520&fit=crop', sizes:['S','M','L','XL','XXL'], badge:'', isNew:false },
  { id:6,  brand:'Biba',         name:'Anarkali Kurta & Bottom Set',     category:'Women',  price:1999,  original:3499,  discount:43, rating:4.6, reviews:15234, img:'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=520&fit=crop', sizes:['XS','S','M','L','XL'], badge:'bestseller', isNew:true },
  { id:7,  brand:"Levi's",       name:'511 Slim Fit Chino Trousers',     category:'Men',    price:2599,  original:3799,  discount:32, rating:4.3, reviews:7823,  img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=520&fit=crop', sizes:['30','32','34','36'], badge:'', isNew:false },
  { id:8,  brand:'Only',         name:'Off-Shoulder Midi Dress',         category:'Women',  price:1299,  original:2499,  discount:48, rating:4.1, reviews:4302,  img:'https://images.unsplash.com/photo-1566479179817-c0d649023f4e?w=400&h=520&fit=crop', sizes:['XS','S','M','L'], badge:'new', isNew:true },
  { id:9,  brand:'Adidas',       name:'Ultraboost 22 Running Shoes',     category:'Sports', price:11999, original:15999, discount:25, rating:4.8, reviews:31290, img:'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=520&fit=crop', sizes:['7','8','9','10','11'], badge:'trending', isNew:false },
  { id:10, brand:'W',            name:'Straight Kurta with Palazzo',     category:'Women',  price:1499,  original:2299,  discount:35, rating:4.5, reviews:11200, img:'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=520&fit=crop', sizes:['XS','S','M','L','XL'], badge:'', isNew:false },
  { id:11, brand:'Jack & Jones', name:'Premium Slim Denim Jacket',       category:'Men',    price:3299,  original:5499,  discount:40, rating:4.4, reviews:6543,  img:'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=520&fit=crop', sizes:['S','M','L','XL'], badge:'', isNew:true },
  { id:12, brand:'Vero Moda',    name:'Strappy Slip Satin Dress',        category:'Women',  price:999,   original:1999,  discount:50, rating:4.0, reviews:3210,  img:'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=400&h=520&fit=crop', sizes:['XS','S','M','L'], badge:'hot', isNew:false },
  { id:13, brand:'U.S. Polo',    name:'Classic Polo Collar T-Shirt',     category:'Men',    price:899,   original:1599,  discount:44, rating:4.3, reviews:18900, img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=520&fit=crop', sizes:['S','M','L','XL','XXL'], badge:'bestseller', isNew:false },
  { id:14, brand:'Forever 21',   name:'High-Rise Flared Denim Pants',    category:'Women',  price:1799,  original:2999,  discount:40, rating:4.2, reviews:7834,  img:'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=520&fit=crop', sizes:['26','28','30','32'], badge:'', isNew:true },
  { id:15, brand:'Roadster',     name:'Olive Quilted Bomber Jacket',     category:'Men',    price:2499,  original:3999,  discount:38, rating:4.4, reviews:9123,  img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=520&fit=crop', sizes:['S','M','L','XL'], badge:'trending', isNew:false },
  { id:16, brand:'Mango',        name:'Oversized Ribbed Knit Sweater',   category:'Women',  price:2199,  original:3499,  discount:37, rating:4.3, reviews:4521,  img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=520&fit=crop', sizes:['XS','S','M','L','XL'], badge:'new', isNew:true },
  { id:17, brand:'H&M',          name:'Kids Graphic Print T-Shirt',      category:'Kids',   price:499,   original:799,   discount:38, rating:4.2, reviews:2341,  img:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=520&fit=crop', sizes:['2-3Y','4-5Y','6-7Y','8-9Y'], badge:'new', isNew:true },
  { id:18, brand:'Nike',         name:'Dri-FIT Training Shorts',         category:'Sports', price:1999,  original:2999,  discount:33, rating:4.5, reviews:5621,  img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=520&fit=crop', sizes:['S','M','L','XL'], badge:'', isNew:false },
  { id:19, brand:'Fabindia',     name:'Handloom Cotton Kurta',           category:'Men',    price:1299,  original:1999,  discount:35, rating:4.6, reviews:8234,  img:'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=400&h=520&fit=crop', sizes:['S','M','L','XL','XXL'], badge:'bestseller', isNew:false },
  { id:20, brand:'L\'Oreal',     name:'Infallible 24H Foundation',       category:'Beauty', price:799,   original:1299,  discount:38, rating:4.4, reviews:12450, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=520&fit=crop', sizes:['30ml','40ml'], badge:'', isNew:false },
  { id:21, brand:'Adidas',       name:'Tiro Track Pants',                category:'Sports', price:2499,  original:3499,  discount:29, rating:4.6, reviews:7823,  img:'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=520&fit=crop', sizes:['XS','S','M','L','XL'], badge:'trending', isNew:false },
  { id:22, brand:'Allen Solly',  name:'Slim Fit Formal Shirt',           category:'Men',    price:1599,  original:2499,  discount:36, rating:4.3, reviews:9102,  img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=520&fit=crop', sizes:['S','M','L','XL'], badge:'', isNew:true },
  { id:23, brand:'Zara',         name:'Wide Leg Cropped Trousers',       category:'Women',  price:3999,  original:5999,  discount:33, rating:4.4, reviews:3412,  img:'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=520&fit=crop', sizes:['XS','S','M','L'], badge:'new', isNew:true },
  { id:24, brand:'Puma',         name:'Suede Classic Sneakers',          category:'Sports', price:4999,  original:6999,  discount:29, rating:4.5, reviews:11234, img:'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=520&fit=crop', sizes:['6','7','8','9','10'], badge:'', isNew:false },
];

/* ════════════════════════════════════════════════════════════
   2. STATE
   ════════════════════════════════════════════════════════════ */
let cart      = [];           // { product, size, qty }
let wishlist  = [];           // product ids
let currentPage = 'home';
let currentCategory = 'All';
let activeColors = [];
let heroIndex = 0;
let heroTotal = 4;
let heroTimer = null;

/* ════════════════════════════════════════════════════════════
   3. PAGE ROUTING
   ════════════════════════════════════════════════════════════ */
function showPage(page, category) {
  document.querySelectorAll('.page-section').forEach(el => el.style.display = 'none');
  const target = document.getElementById('page-' + page);
  if (target) {
    target.style.display = 'block';
    target.style.animation = 'none';
    target.offsetHeight; // force reflow
    target.style.animation = '';
  }
  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeCart();

  if (page === 'home') {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  }
  if (page === 'products') {
    currentCategory = category || 'All';
    document.getElementById('breadcrumbCat').textContent = currentCategory === 'All' ? 'All Products' : currentCategory;
    document.getElementById('breadcrumbSearch').textContent = '';
    document.getElementById('searchInput').value = '';
    resetFiltersUI();
    applyFilters();

    // highlight nav item
    document.querySelectorAll('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.cat && currentCategory.toLowerCase().startsWith(n.dataset.cat));
    });
  }
  if (page === 'wishlist') {
    renderWishlist();
  }
}

/* ════════════════════════════════════════════════════════════
   4. HERO CAROUSEL
   ════════════════════════════════════════════════════════════ */
function moveSlide(dir) {
  heroIndex = (heroIndex + dir + heroTotal) % heroTotal;
  updateCarousel();
}
function goToSlide(i) {
  heroIndex = i;
  updateCarousel();
}
function updateCarousel() {
  const track = document.getElementById('heroTrack');
  if (track) track.style.transform = `translateX(-${heroIndex * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === heroIndex));
}
function startHeroAuto() {
  heroTimer = setInterval(() => moveSlide(1), 4500);
}
function resetHeroAuto() {
  clearInterval(heroTimer);
  startHeroAuto();
}

/* ════════════════════════════════════════════════════════════
   5. PRODUCT CARD RENDERING
   ════════════════════════════════════════════════════════════ */
function buildCard(p, compact) {
  const wished    = wishlist.includes(p.id);
  const badgeHTML = p.badge ? `<div class="pc-badge badge-${p.badge}">${p.badge}</div>` : '';
  const sizesHTML = p.sizes.slice(0, 5).map(s =>
    `<button class="sz-btn" onclick="event.stopPropagation();selectSize(this)">${s}</button>`
  ).join('');

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="pc-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="pc-heart ${wished ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlistById(${p.id},this)">
          <i class="${wished ? 'fa' : 'fa-regular'} fa-heart"></i>
        </div>
        ${badgeHTML}
        <div class="pc-hover-bar">
          <button class="btn-add-bag" onclick="event.stopPropagation();addToCartById(${p.id})">
            <i class="fa fa-bag-shopping"></i> ADD TO BAG
          </button>
        </div>
      </div>
      <div class="pc-info">
        <div class="pc-brand">${p.brand}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-sizes">${sizesHTML}</div>
        <div class="pc-price">
          <span class="pp-final">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="pp-orig">₹${p.original.toLocaleString('en-IN')}</span>
          <span class="pp-disc">(${p.discount}% OFF)</span>
        </div>
        <div class="pc-rating">
          <span class="rating-pill"><i class="fa fa-star"></i> ${p.rating}</span>
          <span class="rating-reviews">(${(p.reviews / 1000).toFixed(1)}k)</span>
        </div>
      </div>
    </div>`;
}

function selectSize(btn) {
  const card = btn.closest('.product-card');
  card.querySelectorAll('.sz-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* ════════════════════════════════════════════════════════════
   6. HOME PAGE GRIDS
   ════════════════════════════════════════════════════════════ */
function renderHomeGrids() {
  // Deals: top-discount products
  const deals = [...PRODUCTS].sort((a, b) => b.discount - a.discount).slice(0, 8);
  const dealsGrid = document.getElementById('dealsGrid');
  if (dealsGrid) {
    dealsGrid.innerHTML = deals.map(p => `<div class="col-6 col-md-3">${buildCard(p)}</div>`).join('');
  }

  // New arrivals
  const newArr = PRODUCTS.filter(p => p.isNew).slice(0, 8);
  const newGrid = document.getElementById('newArrivalsGrid');
  if (newGrid) {
    newGrid.innerHTML = newArr.map(p => `<div class="col-6 col-md-3">${buildCard(p)}</div>`).join('');
  }
}

/* ════════════════════════════════════════════════════════════
   7. FILTER + SORT (Products Page)
   ════════════════════════════════════════════════════════════ */
function applyFilters() {
  let filtered = [...PRODUCTS];

  // Category filter from page nav
  if (currentCategory !== 'All') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // Category checkboxes
  const catChecked = [...document.querySelectorAll('#filterCategories input:checked')].map(i => i.value);
  if (catChecked.length) filtered = filtered.filter(p => catChecked.includes(p.category));

  // Price
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  filtered = filtered.filter(p => p.price <= maxPrice);

  // Discount checkboxes (pick highest checked)
  const discChecked = [...document.querySelectorAll('#filterDiscount input:checked')].map(i => +i.value);
  if (discChecked.length) {
    const minDisc = Math.min(...discChecked);
    filtered = filtered.filter(p => p.discount >= minDisc);
  }

  // Brand checkboxes
  const brandChecked = [...document.querySelectorAll('#filterBrand input:checked')].map(i => i.value);
  if (brandChecked.length) filtered = filtered.filter(p => brandChecked.includes(p.brand));

  // Rating checkboxes
  const ratingChecked = [...document.querySelectorAll('#filterRating input:checked')].map(i => +i.value);
  if (ratingChecked.length) {
    const minRating = Math.min(...ratingChecked);
    filtered = filtered.filter(p => p.rating >= minRating);
  }

  // Colors (currently cosmetic – filter by badge as proxy if needed)
  // (In a real app, products would have color properties)

  // Search query
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  if (q) {
    filtered = filtered.filter(p =>
      p.brand.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  const sort = document.getElementById('sortSelect').value;
  if      (sort === 'price-asc')  filtered.sort((a, b) => a.price   - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price   - a.price);
  else if (sort === 'discount')   filtered.sort((a, b) => b.discount - a.discount);
  else if (sort === 'rating')     filtered.sort((a, b) => b.rating   - a.rating);
  else if (sort === 'newest')     filtered.sort((a, b) => b.id - a.id);
  else                            filtered.sort((a, b) => b.reviews  - a.reviews);

  // Render
  const grid = document.getElementById('productsGrid');
  const noRes = document.getElementById('noResults');
  const countEl = document.getElementById('productCount');

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
  } else {
    noRes.style.display = 'none';
    grid.innerHTML = filtered.map(p => `<div class="col-6 col-md-4 col-lg-3">${buildCard(p)}</div>`).join('');
  }
  if (countEl) countEl.textContent = filtered.length.toLocaleString();
}

function clearAllFilters() {
  resetFiltersUI();
  applyFilters();
}

function resetFiltersUI() {
  document.querySelectorAll('.filter-panel input[type="checkbox"]').forEach(i => i.checked = false);
  document.getElementById('priceRange').value = 20000;
  document.getElementById('priceLabel').textContent = '₹20,000';
  document.getElementById('sortSelect').value = 'popular';
  activeColors = [];
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
}

function updatePriceLabel(v) {
  const label = document.getElementById('priceLabel');
  if (label) label.textContent = '₹' + parseInt(v).toLocaleString('en-IN');
}

function toggleFilter(titleEl) {
  const body = titleEl.nextElementSibling;
  if (!body) return;
  body.classList.toggle('hidden');
  titleEl.classList.toggle('collapsed');
}

function toggleColor(color, el) {
  el.classList.toggle('selected');
  if (activeColors.includes(color)) {
    activeColors = activeColors.filter(c => c !== color);
  } else {
    activeColors.push(color);
  }
  applyFilters();
}

/* ════════════════════════════════════════════════════════════
   8. SEARCH
   ════════════════════════════════════════════════════════════ */
function handleSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const box = document.getElementById('searchSuggestions');

  if (!q) { box.classList.remove('open'); return; }

  const matches = PRODUCTS.filter(p =>
    p.brand.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)
  ).slice(0, 6);

  if (!matches.length) { box.classList.remove('open'); return; }

  box.innerHTML = matches.map(p => `
    <div class="suggestion-item" onclick="selectSuggestion('${p.name}','${p.category}')">
      <i class="fa fa-search"></i>
      <span><strong>${highlight(p.brand, q)}</strong> — ${p.name}</span>
    </div>
  `).join('');
  box.classList.add('open');
}

function highlight(text, q) {
  return text.replace(new RegExp(`(${q})`, 'gi'), '<mark style="background:transparent;color:var(--pink)">$1</mark>');
}

function selectSuggestion(name, cat) {
  document.getElementById('searchInput').value = name;
  document.getElementById('searchSuggestions').classList.remove('open');
  showPage('products', cat);
  document.getElementById('breadcrumbSearch').textContent = ` › "${name}"`;
  applyFilters();
}

function doSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return;
  document.getElementById('searchSuggestions').classList.remove('open');
  showPage('products', 'All');
  document.getElementById('breadcrumbSearch').textContent = ` › "${q}"`;
  applyFilters();
}

// Close search suggestions when clicking outside
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search')) {
    document.getElementById('searchSuggestions').classList.remove('open');
  }
});

/* ════════════════════════════════════════════════════════════
   9. CART
   ════════════════════════════════════════════════════════════ */
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

function addToCartById(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  // Find selected size on the card
  let selectedSize = null;
  const card = document.querySelector(`.product-card[data-id="${id}"]`);
  if (card) {
    const activeBtn = card.querySelector('.sz-btn.active');
    selectedSize = activeBtn ? activeBtn.textContent : (p.sizes[0] || 'Free Size');
  } else {
    selectedSize = p.sizes[0] || 'Free Size';
  }

  const existing = cart.find(c => c.product.id === id && c.size === selectedSize);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ product: p, size: selectedSize, qty: 1 });
  }
  updateCartBadge();
  showToast(`✅ ${p.brand} added to bag!`);
  openCart();
}

function removeFromCart(id, size) {
  cart = cart.filter(c => !(c.product.id === id && c.size === size));
  updateCartBadge();
  renderCart();
}

function changeQty(id, size, delta) {
  const item = cart.find(c => c.product.id === id && c.size === size);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (total > 0) {
    badge.textContent = total;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderCart() {
  const body    = document.getElementById('cartBody');
  const footer  = document.getElementById('cartFooter');
  const freeDiv = document.getElementById('cartFreeDelivery');
  const hdr     = document.getElementById('cartItemCount');

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <i class="fa fa-shopping-bag"></i>
        <h5>Hey, it feels so light!</h5>
        <p>There is nothing in your bag.<br>Let's add some items.</p>
        <button onclick="closeCart();showPage('products','All')">SHOP NOW</button>
      </div>`;
    footer.style.display = 'none';
    freeDiv.style.display = 'none';
    hdr.textContent = '';
    return;
  }

  hdr.textContent = `(${cart.length} item${cart.length > 1 ? 's' : ''})`;

  body.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img class="cart-item-img" src="${c.product.img}" alt="${c.product.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-brand">${c.product.brand}</div>
        <div class="cart-item-name">${c.product.name}</div>
        <div class="cart-item-meta">
          <span>Size: ${c.size}</span>
        </div>
        <div class="cart-item-price">
          <span class="cip-final">₹${(c.product.price * c.qty).toLocaleString('en-IN')}</span>
          <span class="cip-orig">₹${c.product.original.toLocaleString('en-IN')}</span>
          <span class="cip-disc">${c.product.discount}% off</span>
        </div>
        <div class="cart-item-actions">
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQty(${c.product.id},'${c.size}',-1)">−</button>
            <div class="qty-num">${c.qty}</div>
            <button class="qty-btn" onclick="changeQty(${c.product.id},'${c.size}',1)">+</button>
          </div>
          <button class="cart-remove-btn" onclick="removeFromCart(${c.product.id},'${c.size}')">REMOVE</button>
        </div>
      </div>
    </div>
  `).join('');

  // Calculate totals
  const mrp      = cart.reduce((s, c) => s + c.product.original * c.qty, 0);
  const paid     = cart.reduce((s, c) => s + c.product.price    * c.qty, 0);
  const discount = mrp - paid;
  const shipping = paid > 799 ? 0 : 49;
  const total    = paid + 20 + shipping; // platform fee ₹20

  document.getElementById('cfMRP').textContent      = '₹' + mrp.toLocaleString('en-IN');
  document.getElementById('cfDiscount').textContent  = '−₹' + discount.toLocaleString('en-IN');
  document.getElementById('cfShipping').textContent  = shipping === 0 ? 'FREE' : '₹' + shipping;
  document.getElementById('cfTotal').textContent     = '₹' + total.toLocaleString('en-IN');

  footer.style.display    = 'block';
  freeDiv.style.display   = shipping === 0 ? 'block' : 'none';
}

function placeOrder() {
  closeCart();
  cart = [];
  updateCartBadge();
  showToast('🎉 Order placed successfully! Thank you for shopping on Myntra!');
}

/* ════════════════════════════════════════════════════════════
   10. WISHLIST
   ════════════════════════════════════════════════════════════ */
function toggleWishlistById(id, heartEl) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    // update all hearts on page for this product
    document.querySelectorAll(`.pc-heart`).forEach(h => {
      if (h.closest('[data-id="' + id + '"]')) {
        h.classList.remove('active');
        h.innerHTML = '<i class="fa-regular fa-heart"></i>';
      }
    });
    showToast('💔 Removed from Wishlist');
  } else {
    wishlist.push(id);
    document.querySelectorAll(`.pc-heart`).forEach(h => {
      if (h.closest('[data-id="' + id + '"]')) {
        h.classList.add('active');
        h.innerHTML = '<i class="fa fa-heart"></i>';
      }
    });
    showToast('❤️ Added to Wishlist!');
  }
  updateWishBadge();
}

function updateWishBadge() {
  const badge = document.getElementById('wishBadge');
  if (wishlist.length > 0) {
    badge.textContent = wishlist.length;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderWishlist() {
  const grid  = document.getElementById('wishlistGrid');
  const empty = document.getElementById('emptyWishlist');
  const count = document.getElementById('wishlistCount');

  if (wishlist.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    count.textContent = '';
    return;
  }

  empty.style.display = 'none';
  count.textContent = `(${wishlist.length} item${wishlist.length > 1 ? 's' : ''})`;

  const products = wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = products.map(p => `<div class="col-6 col-md-3">${buildCard(p)}</div>`).join('');
}

/* ════════════════════════════════════════════════════════════
   11. TOAST NOTIFICATIONS
   ════════════════════════════════════════════════════════════ */
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
}

/* ════════════════════════════════════════════════════════════
   12. LOGIN MODAL
   ════════════════════════════════════════════════════════════ */
function showLoginModal() {
  document.getElementById('loginModal').classList.add('open');
  document.getElementById('loginBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLoginModal() {
  document.getElementById('loginModal').classList.remove('open');
  document.getElementById('loginBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}
function fakeLogin() {
  closeLoginModal();
  showToast('✅ Logged in successfully! Welcome back!');
}

/* ════════════════════════════════════════════════════════════
   13. BACK TO TOP
   ════════════════════════════════════════════════════════════ */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 450);
});

/* ════════════════════════════════════════════════════════════
   14. NAVBAR SCROLL BEHAVIOUR
   ════════════════════════════════════════════════════════════ */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  const current = window.scrollY;
  if (current > lastScroll && current > 80) {
    nav.style.transform = 'translateY(-100%)';
  } else {
    nav.style.transform = 'translateY(0)';
  }
  lastScroll = current <= 0 ? 0 : current;
}, { passive: true });

// Add transition to navbar
document.getElementById('mainNav').style.transition = 'transform 0.3s ease';

/* ════════════════════════════════════════════════════════════
   15. NEWSLETTER
   ════════════════════════════════════════════════════════════ */
function subscribeNewsletter() {
  const input = document.querySelector('.newsletter-row input');
  if (!input) return;
  const val = input.value.trim();
  if (!val || !val.includes('@')) {
    showToast('⚠️ Please enter a valid email address');
    return;
  }
  input.value = '';
  showToast('🎉 You\'re subscribed! Welcome to Myntra Insider!');
}

/* ════════════════════════════════════════════════════════════
   16. MOBILE NAV TOGGLE
   ════════════════════════════════════════════════════════════ */
function toggleMobileNav() {
  const links = document.getElementById('navLinks');
  if (!links) return;
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '60px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = '#fff';
  links.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
  links.style.zIndex = '1000';
  links.style.padding = '12px 0';
  links.style.height = '280px';
  links.style.overflowY = 'auto';
}

/* ════════════════════════════════════════════════════════════
   17. KEYBOARD SHORTCUTS
   ════════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeCart();
    closeLoginModal();
    document.getElementById('searchSuggestions').classList.remove('open');
  }
  if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
});

/* ════════════════════════════════════════════════════════════
   18. CAROUSEL ARROW KEYS
   ════════════════════════════════════════════════════════════ */
document.getElementById('heroCarousel') && document.getElementById('heroCarousel').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') moveSlide(-1);
  if (e.key === 'ArrowRight') moveSlide(1);
});

// Carousel pause on hover
document.getElementById('heroCarousel') && document.getElementById('heroCarousel').addEventListener('mouseenter', () => clearInterval(heroTimer));
document.getElementById('heroCarousel') && document.getElementById('heroCarousel').addEventListener('mouseleave', startHeroAuto);

/* ════════════════════════════════════════════════════════════
   19. TOUCH/SWIPE CAROUSEL
   ════════════════════════════════════════════════════════════ */
let touchStartX = 0;
const carousel = document.getElementById('heroCarousel');
if (carousel) {
  carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { moveSlide(diff > 0 ? 1 : -1); resetHeroAuto(); }
  });
}

/* ════════════════════════════════════════════════════════════
   20. INITIALISE ON DOM READY
   ════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderHomeGrids();   // Build deal + new arrivals grids on home page
  startHeroAuto();     // Start carousel auto-play
  updateCartBadge();   // Sync badge (empty on start)
  updateWishBadge();   // Sync badge (empty on start)

  // Arrow clicks reset timer
  document.getElementById('heroPrev').addEventListener('click', resetHeroAuto);
  document.getElementById('heroNext').addEventListener('click', resetHeroAuto);
  document.querySelectorAll('.dot').forEach(d => d.addEventListener('click', resetHeroAuto));
});
