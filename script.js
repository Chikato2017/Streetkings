'use strict';

/**
 * Street Kings — Street King Restaurant & Bar
 * Vanilla JS interactivity: mobile hamburger menu, category jump cards,
 * responsive menu filtering, branch selection, order bag drawer, checkout,
 * gallery lightbox, and daily menu newsletter alerts.
 */

const BRANCHES = {
  '3rd-ave': {
    id: '3rd-ave',
    name: '3rd Avenue Flagship',
    address: '51 Pa Michael Imoudu Ave, 3rd Avenue, Gwarinpa, Abuja (opposite Cyplac Pharmacy)',
    hoursNote: '11:00 AM–2:00 AM · Street pots 5:30 PM',
    phone: '+234 707 972 8047',
  },
  '1st-ave': {
    id: '1st-ave',
    name: '1st Avenue Estate',
    address: 'Corner Shop, Bonny B, 1st Avenue Estate, Gwarinpa, Abuja',
    hoursNote: 'Tue–Sun · 6:30 PM–11:00 PM',
    phone: '+234 907 044 5076',
  },
};

const MENU_ITEMS = [
  {
    id: 'party-jollof',
    name: 'Smoky Party Jollof Rice',
    category: 'rice-pasta',
    categoryLabel: 'Rice & Pasta',
    description:
      'Firewood-style Nigerian party jollof rice in a rich tomato-pepper base. Large street portion.',
    image: 'images/streetkings_pic (5).jpg',
    imageAlt: 'Steaming pot of smoky party jollof rice at Street Kings',
    variants: [
      { label: 'King Portion', price: 3500 },
      { label: 'Regular Portion', price: 3000 },
    ],
  },
  {
    id: 'fried-rice',
    name: 'Golden Street Fried Rice',
    category: 'rice-pasta',
    categoryLabel: 'Rice & Pasta',
    description:
      'Seasoned golden fried rice tossed with sweet corn, diced carrots, green peppers, and liver.',
    image: 'images/streetkings_pic (3).jpg',
    imageAlt: 'Giant steaming pot of golden Nigerian fried rice',
    variants: [
      { label: 'King Portion', price: 3500 },
      { label: 'Regular Portion', price: 3000 },
    ],
  },
  {
    id: 'native-pasta',
    name: 'Spiced Native Pasta',
    category: 'rice-pasta',
    categoryLabel: 'Rice & Pasta',
    description:
      'Street spaghetti stir-fried with local ata rodo pepper sauce, sliced ponmo, and scent leaf.',
    image: 'images/streetkings_pic (6).webp',
    imageAlt: 'Takeaway pack of spiced native pasta with ponmo and greens',
    variants: [
      { label: 'King Portion', price: 3500 },
      { label: 'Regular Portion', price: 3000 },
    ],
  },
  {
    id: 'double-rice-combo',
    name: 'Half & Half Rice Combo',
    category: 'rice-pasta',
    categoryLabel: 'Rice & Pasta',
    description:
      'Twin takeaway pack pairing golden fried rice and spiced coconut-beef rice built for sharing.',
    image: 'images/streetkings_pic (5).jpg',
    imageAlt: 'Two packed takeaway bowls of fried rice and spiced rice with beef',
    variants: [
      { label: 'Twin Pack Combo', price: 4500 },
      { label: 'Single Mix Bowl', price: 3500 },
    ],
  },
  {
    id: 'peppered-turkey',
    name: 'Peppered Fried Turkey',
    category: 'proteins',
    categoryLabel: 'Proteins & Grill',
    description:
      'Jumbo turkey wing or drumstick fried golden and tossed in signature spicy pepper glaze.',
    image: 'images/streetkings_pic (1).jpg',
    imageAlt: 'Heaped pot of spiced grilled chicken and turkey cuts at night',
    variants: [
      { label: 'Single Jumbo Cut', price: 3500 },
      { label: 'Double Cut', price: 6500 },
    ],
  },
  {
    id: 'asun-goat-meat',
    name: 'Spiced Goat Meat (Asun)',
    category: 'proteins',
    categoryLabel: 'Proteins & Grill',
    description:
      'Char-grilled bite-sized goat meat pan-tossed with habanero, sweet onions, and grill spices.',
      image: 'images/streetkings_pic (5).jpg',
    variants: [
      { label: 'Standard Portion', price: 3000 },
      { label: 'Large Share Tray', price: 5500 },
    ],
  },
  {
    id: 'egusi-swallow',
    name: 'Egusi Soup & Swallow',
    category: 'soups',
    categoryLabel: 'Soups & Swallow',
    description:
      'Thick melon seed soup simmered with stockfish and assorted beef. Served with fresh swallow.',
    image: 'images/streetkings_pic (2).jpg',
    variants: [
      { label: 'With Semovita', price: 5500 },
      { label: 'With Pounded Yam', price: 5800 },
      { label: 'With Garri (Eba)', price: 5500 },
    ],
  },
  {
    id: 'goat-pepper-soup',
    name: 'Goat Meat Pepper Soup',
    category: 'soups',
    categoryLabel: 'Soups & Swallow',
    description:
      'Aromatic Nigerian pepper soup steeped in calabash nutmeg, uziza, and tender goat meat.',
      image: 'images/streetkings_pic (8).jpg',
    variants: [
      { label: 'Full Bowl', price: 4500 },
      { label: 'With Boiled Yam / Agidi', price: 5500 },
    ],
  },
];

const FEATURED_TRIAD_IDS = ['egusi-swallow', 'peppered-turkey', 'goat-pepper-soup'];

const GALLERY_PHOTOS = [
  {
    src: '/assets/aistudio/unnamed_afb14bf5.jpg',
    alt: 'Lineup of steaming party jollof and fried rice pots behind Street King banner',
    title: '3rd Ave Evening Pots',
    meta: 'Party jollof & fried rice · 3rd Avenue tent',
  },
  {
    src: '/assets/aistudio/unnamed__1__e54d5f5c.jpg',
    alt: 'Giant steaming pot of golden Nigerian fried rice',
    title: 'Golden Fried Rice',
    meta: 'Fresh batch · ₦3,000–₦3,500',
  },
  {
    src: '/assets/aistudio/unnamed__2__6f7a3214.jpg',
    alt: 'Heaped pot of grilled turkey and chicken cuts',
    title: 'Turkey & Chicken Grill',
    meta: 'Proteins priced separately',
  },
  {
    src: '/assets/aistudio/unnamed_fcd83a14.webp',
    alt: 'Takeaway pack of spiced native pasta with ponmo',
    title: 'Spiced Native Pasta',
    meta: 'Packed hot for takeaway or delivery',
  },
  {
    src: '/assets/aistudio/unnamed__4__c10b1242.jpg',
    alt: 'Two generously packed takeaway bowls of fried rice and spiced rice',
    title: 'Generous Rice Packs',
    meta: 'Built for sharing in Gwarinpa',
  },
  {
    src: '/assets/aistudio/unnamed__3__2d9b49f2.jpg',
    alt: 'Diner enjoying fried rice outdoors with free parking behind',
    title: 'Outdoor Tent & Parking',
    meta: 'Casual open-air tent · Free parking',
  },
];

const state = {
  activeCategory: 'all',
  searchQuery: '',
  selectedBranch: '3rd-ave',
  fulfillment: 'pickup',
  cart: [],
  lightboxIndex: 0,
};

const DELIVERY_FEE = 1000;

function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}

/* ==========================================================================
   DOM References
   ========================================================================== */

const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const mobileOpenBagBtn = document.getElementById('mobileOpenBagBtn');

const menuGrid = document.getElementById('menuGrid');
const featuredTriadGrid = document.getElementById('featuredTriadGrid');
const emptyMenuState = document.getElementById('emptyMenuState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const menuSearch = document.getElementById('menuSearch');
const categoryTabs = document.querySelectorAll('.tab-btn');
const jumpCategoryCards = document.querySelectorAll('[data-jump-category]');
const footerCategoryLinks = document.querySelectorAll('[data-footer-cat]');

const activeBranchNote = document.getElementById('activeBranchNote');
const branchPills = document.querySelectorAll('.branch-pill');
const selectBranchCtas = document.querySelectorAll('.select-branch-cta');

const headerBagCount = document.getElementById('headerBagCount');
const mobileBagCount = document.getElementById('mobileBagCount');
const menuBagCount = document.getElementById('menuBagCount');
const menuBagTotal = document.getElementById('menuBagTotal');
const openOrderDrawerFromMenu = document.getElementById('openOrderDrawerFromMenu');

const openBagBtn = document.getElementById('openBagBtn');
const closeBagBtn = document.getElementById('closeBagBtn');
const bagDrawerBackdrop = document.getElementById('bagDrawerBackdrop');
const bagDrawer = document.getElementById('bagDrawer');
const drawerBranchName = document.getElementById('drawerBranchName');
const drawerCartItems = document.getElementById('drawerCartItems');
const drawerSubtotal = document.getElementById('drawerSubtotal');
const drawerFeeLabel = document.getElementById('drawerFeeLabel');
const drawerDeliveryFee = document.getElementById('drawerDeliveryFee');
const drawerTotal = document.getElementById('drawerTotal');
const drawerCheckoutBtn = document.getElementById('drawerCheckoutBtn');
const fulfillButtons = document.querySelectorAll('.fulfill-btn');

const checkoutModalBackdrop = document.getElementById('checkoutModalBackdrop');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutFormFields = document.getElementById('checkoutFormFields');
const checkoutSummaryBox = document.getElementById('checkoutSummaryBox');
const deliveryAddressGroup = document.getElementById('deliveryAddressGroup');
const customerNameInput = document.getElementById('customerName');
const customerPhoneInput = document.getElementById('customerPhone');
const deliveryAddressInput = document.getElementById('deliveryAddress');
const paymentMethodSelect = document.getElementById('paymentMethod');
const orderNotesInput = document.getElementById('orderNotes');
const checkoutSubmitTotal = document.getElementById('checkoutSubmitTotal');
const nameError = document.getElementById('nameError');
const phoneError = document.getElementById('phoneError');
const addressError = document.getElementById('addressError');

const orderConfirmation = document.getElementById('orderConfirmation');
const confirmOrderNumber = document.getElementById('confirmOrderNumber');
const confirmMessage = document.getElementById('confirmMessage');
const confirmReceipt = document.getElementById('confirmReceipt');
const confirmDoneBtn = document.getElementById('confirmDoneBtn');

const galleryTabs = document.querySelectorAll('.gallery-tab');
const galleryTiles = document.querySelectorAll('.gallery-tile');
const galleryTriggers = document.querySelectorAll('.gallery-trigger');

const lightboxModal = document.getElementById('lightboxModal');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxMeta = document.getElementById('lightboxMeta');
const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
const lightboxNextBtn = document.getElementById('lightboxNextBtn');

const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterFeedback = document.getElementById('newsletterFeedback');

const copyAddressButtons = document.querySelectorAll('.copy-address-btn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Mobile Hamburger Navigation
   ========================================================================== */

function setMobileNavOpen(isOpen) {
  if (!hamburgerBtn || !mobileNav) return;
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  mobileNav.hidden = !isOpen;
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', () => {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    setMobileNavOpen(!isExpanded);
  });
}

mobileNavLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileNavOpen(false));
});

if (mobileOpenBagBtn) {
  mobileOpenBagBtn.addEventListener('click', () => {
    setMobileNavOpen(false);
    openBagDrawer();
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    setMobileNavOpen(false);
  }
});

/* ==========================================================================
   Branch & Category Controls
   ========================================================================== */

function setSelectedBranch(branchId) {
  if (!BRANCHES[branchId]) return;
  state.selectedBranch = branchId;
  const branch = BRANCHES[branchId];

  if (activeBranchNote) {
    activeBranchNote.textContent = `Ordering from ${branch.name} · ${branch.address} (${branch.hoursNote})`;
  }
  if (drawerBranchName) {
    drawerBranchName.textContent = branch.name;
  }

  branchPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.branch === branchId);
  });
}

branchPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const branchId = pill.dataset.branch;
    if (branchId) {
      setSelectedBranch(branchId);
      showToast(`Ordering from ${BRANCHES[branchId].name}`);
    }
  });
});

selectBranchCtas.forEach((btn) => {
  btn.addEventListener('click', () => {
    const branchId = btn.dataset.selectBranch;
    if (branchId) {
      setSelectedBranch(branchId);
      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Switched branch to ${BRANCHES[branchId].name}`);
    }
  });
});

function setCategory(category) {
  state.activeCategory = category;
  categoryTabs.forEach((btn) => {
    const active = btn.dataset.category === category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderMenu();
}

categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setCategory(tab.dataset.category || 'all');
  });
});

jumpCategoryCards.forEach((card) => {
  card.addEventListener('click', () => {
    const cat = card.getAttribute('data-jump-category') || 'all';
    setCategory(cat);
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  });
});

footerCategoryLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const cat = link.getAttribute('data-footer-cat') || 'all';
    setCategory(cat);
  });
});

if (menuSearch) {
  menuSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener('click', () => {
    state.searchQuery = '';
    if (menuSearch) menuSearch.value = '';
    setCategory('all');
  });
}

/* ==========================================================================
   Product Card Builder (Menu Grid & Yellow Highlight Triad)
   ========================================================================== */

function createProductCardElement(item) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const mediaDiv = document.createElement('div');
  mediaDiv.className = 'product-card-media';

  if (item.image) {
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.imageAlt || item.name;
    img.loading = 'lazy';
    img.setAttribute('referrerpolicy', 'no-referrer');
    mediaDiv.appendChild(img);
  } else {
    const stub = document.createElement('div');
    stub.className = 'product-visual-stub';

    const catSpan = document.createElement('span');
    catSpan.textContent = item.categoryLabel;

    const titleStrong = document.createElement('strong');
    titleStrong.textContent = item.name;

    stub.appendChild(catSpan);
    stub.appendChild(titleStrong);
    mediaDiv.appendChild(stub);
  }

  const catLabel = document.createElement('div');
  catLabel.className = 'product-cat-label';
  catLabel.textContent = item.categoryLabel;

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.textContent = item.name;

  const desc = document.createElement('p');
  desc.className = 'product-desc';
  desc.textContent = item.description;

  let selectedVariantIdx = 0;

  card.appendChild(mediaDiv);
  card.appendChild(catLabel);
  card.appendChild(title);
  card.appendChild(desc);

  const bottomRow = document.createElement('div');
  bottomRow.className = 'product-bottom-row';

  const priceEl = document.createElement('span');
  priceEl.className = 'product-price tabular-nums';
  priceEl.textContent = formatNaira(item.variants[0].price);

  if (item.variants.length > 1) {
    const select = document.createElement('select');
    select.className = 'variant-select';
    select.setAttribute('aria-label', `Select option for ${item.name}`);

    item.variants.forEach((variant, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = `${variant.label} — ${formatNaira(variant.price)}`;
      select.appendChild(opt);
    });

    select.addEventListener('change', (e) => {
      selectedVariantIdx = Number(e.target.value);
      priceEl.textContent = formatNaira(item.variants[selectedVariantIdx].price);
    });

    card.appendChild(select);
  }

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn btn-espresso product-add-btn';
  addBtn.textContent = 'Add to Order';
  addBtn.addEventListener('click', () => {
    addToCart(item, item.variants[selectedVariantIdx]);
  });

  bottomRow.appendChild(priceEl);
  bottomRow.appendChild(addBtn);
  card.appendChild(bottomRow);

  return card;
}

function getFilteredMenu() {
  const query = state.searchQuery.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const matchesCategory = state.activeCategory === 'all' || item.category === state.activeCategory;
    if (!matchesCategory) return false;
    if (!query) return true;
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query)
    );
  });
}

function renderMenu() {
  if (!menuGrid || !emptyMenuState) return;
  const items = getFilteredMenu();
  menuGrid.innerHTML = '';

  if (items.length === 0) {
    emptyMenuState.hidden = false;
    return;
  }

  emptyMenuState.hidden = true;
  items.forEach((item) => {
    menuGrid.appendChild(createProductCardElement(item));
  });
}

function renderFeaturedTriad() {
  if (!featuredTriadGrid) return;
  featuredTriadGrid.innerHTML = '';
  FEATURED_TRIAD_IDS.forEach((id) => {
    const item = MENU_ITEMS.find((entry) => entry.id === id);
    if (item) {
      featuredTriadGrid.appendChild(createProductCardElement(item));
    }
  });
}

/* ==========================================================================
   Cart & Online Ordering Logic
   ========================================================================== */

function addToCart(item, variant) {
  const key = `${item.id}::${variant.label}`;
  const existing = state.cart.find((entry) => entry.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      itemId: item.id,
      name: item.name,
      variantLabel: variant.label,
      price: variant.price,
      qty: 1,
    });
  }
  renderCart();
  showToast(`Added ${item.name} (${variant.label})`);
}

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((entry) => entry.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  renderCart();
}

function getCartTotals() {
  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const fee = state.cart.length > 0 && state.fulfillment === 'delivery' ? DELIVERY_FEE : 0;
  const total = subtotal + fee;
  return { itemCount, subtotal, fee, total };
}

function buildCartItemsFragment() {
  const frag = document.createDocumentFragment();

  if (state.cart.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'cart-empty';
    empty.textContent = 'Your bag is empty. Add party jollof, native pasta, soup, or proteins.';
    frag.appendChild(empty);
    return frag;
  }

  state.cart.forEach((entry) => {
    const row = document.createElement('div');
    row.className = 'cart-row';

    const info = document.createElement('div');
    info.className = 'cart-row-info';

    const title = document.createElement('p');
    title.className = 'cart-row-title';
    title.textContent = entry.name;

    const variant = document.createElement('p');
    variant.className = 'cart-row-variant';
    variant.textContent = entry.variantLabel;

    const price = document.createElement('span');
    price.className = 'cart-row-price tabular-nums';
    price.textContent = formatNaira(entry.price * entry.qty);

    info.appendChild(title);
    info.appendChild(variant);
    info.appendChild(price);

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'qty-btn';
    decBtn.setAttribute('aria-label', `Decrease quantity of ${entry.name}`);
    decBtn.textContent = '−';
    decBtn.addEventListener('click', () => updateCartQty(entry.key, -1));

    const val = document.createElement('span');
    val.className = 'qty-val tabular-nums';
    val.textContent = String(entry.qty);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'qty-btn';
    incBtn.setAttribute('aria-label', `Increase quantity of ${entry.name}`);
    incBtn.textContent = '+';
    incBtn.addEventListener('click', () => updateCartQty(entry.key, 1));

    stepper.appendChild(decBtn);
    stepper.appendChild(val);
    stepper.appendChild(incBtn);

    row.appendChild(info);
    row.appendChild(stepper);
    frag.appendChild(row);
  });

  return frag;
}

function renderCart() {
  const { itemCount, subtotal, fee, total } = getCartTotals();

  if (headerBagCount) headerBagCount.textContent = String(itemCount);
  if (mobileBagCount) mobileBagCount.textContent = String(itemCount);
  if (menuBagCount) menuBagCount.textContent = String(itemCount);
  if (menuBagTotal) menuBagTotal.textContent = formatNaira(total);

  if (drawerCartItems) {
    drawerCartItems.innerHTML = '';
    drawerCartItems.appendChild(buildCartItemsFragment());
  }

  const feeLabelText = state.fulfillment === 'delivery' ? 'Gwarinpa Delivery' : 'Pickup Fee';

  if (drawerSubtotal) drawerSubtotal.textContent = formatNaira(subtotal);
  if (drawerFeeLabel) drawerFeeLabel.textContent = feeLabelText;
  if (drawerDeliveryFee) drawerDeliveryFee.textContent = formatNaira(fee);
  if (drawerTotal) drawerTotal.textContent = formatNaira(total);

  if (drawerCheckoutBtn) {
    drawerCheckoutBtn.disabled = state.cart.length === 0;
  }
}

fulfillButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.fulfillment;
    if (mode === 'pickup' || mode === 'delivery') {
      state.fulfillment = mode;
      fulfillButtons.forEach((b) => b.classList.toggle('active', b.dataset.fulfillment === mode));
      renderCart();
    }
  });
});

/* ==========================================================================
   Bag Drawer & Checkout Modal
   ========================================================================== */

function openBagDrawer() {
  if (!bagDrawer || !bagDrawerBackdrop) return;
  bagDrawerBackdrop.hidden = false;
  bagDrawer.hidden = false;
  document.body.classList.add('modal-open');
  closeBagBtn?.focus();
}

function closeBagDrawer() {
  if (!bagDrawer || !bagDrawerBackdrop) return;
  bagDrawerBackdrop.hidden = true;
  bagDrawer.hidden = true;
  if (checkoutModalBackdrop?.hidden && lightboxModal?.hidden) {
    document.body.classList.remove('modal-open');
  }
}

if (openBagBtn) openBagBtn.addEventListener('click', openBagDrawer);
if (openOrderDrawerFromMenu) openOrderDrawerFromMenu.addEventListener('click', openBagDrawer);
if (closeBagBtn) closeBagBtn.addEventListener('click', closeBagDrawer);
if (bagDrawerBackdrop) bagDrawerBackdrop.addEventListener('click', closeBagDrawer);

function openCheckoutModal() {
  if (state.cart.length === 0 || !checkoutModalBackdrop) return;
  closeBagDrawer();

  const branch = BRANCHES[state.selectedBranch];
  const { itemCount, total } = getCartTotals();

  if (checkoutFormFields) checkoutFormFields.hidden = false;
  if (orderConfirmation) orderConfirmation.hidden = true;

  if (deliveryAddressGroup) {
    const isDelivery = state.fulfillment === 'delivery';
    deliveryAddressGroup.hidden = !isDelivery;
    if (deliveryAddressInput) deliveryAddressInput.required = isDelivery;
  }

  if (checkoutSummaryBox) {
    const modeLabel =
      state.fulfillment === 'delivery' ? 'Gwarinpa Delivery' : 'Counter / Tent Pickup';
    checkoutSummaryBox.textContent = `${branch.name} · ${modeLabel} · ${itemCount} ${
      itemCount === 1 ? 'item' : 'items'
    } · Total ${formatNaira(total)}`;
  }

  if (checkoutSubmitTotal) checkoutSubmitTotal.textContent = formatNaira(total);

  if (nameError) nameError.textContent = '';
  if (phoneError) phoneError.textContent = '';
  if (addressError) addressError.textContent = '';

  checkoutModalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  customerNameInput?.focus();
}

function closeCheckoutModal() {
  if (!checkoutModalBackdrop) return;
  checkoutModalBackdrop.hidden = true;
  if (bagDrawer?.hidden && lightboxModal?.hidden) {
    document.body.classList.remove('modal-open');
  }
}

if (drawerCheckoutBtn) drawerCheckoutBtn.addEventListener('click', openCheckoutModal);
if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeCheckoutModal);

if (checkoutModalBackdrop) {
  checkoutModalBackdrop.addEventListener('click', (e) => {
    if (e.target === checkoutModalBackdrop) closeCheckoutModal();
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (nameError) nameError.textContent = '';
    if (phoneError) phoneError.textContent = '';
    if (addressError) addressError.textContent = '';

    const nameVal = customerNameInput?.value.trim() || '';
    const phoneVal = customerPhoneInput?.value.trim() || '';
    const addrVal = deliveryAddressInput?.value.trim() || '';
    const isDelivery = state.fulfillment === 'delivery';

    let hasError = false;
    if (nameVal.length < 2) {
      if (nameError) nameError.textContent = 'Please enter your name.';
      hasError = true;
    }
    if (phoneVal.replace(/\D/g, '').length < 7) {
      if (phoneError) phoneError.textContent = 'Please enter a valid phone number.';
      hasError = true;
    }
    if (isDelivery && addrVal.length < 5) {
      if (addressError) addressError.textContent = 'Please enter your Gwarinpa delivery address.';
      hasError = true;
    }
    if (hasError) return;

    const branch = BRANCHES[state.selectedBranch];
    const { total } = getCartTotals();
    const orderCode = `SK-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentChoice = paymentMethodSelect?.value || 'Card / POS';
    const notesVal = orderNotesInput?.value.trim() || '';

    if (confirmOrderNumber) confirmOrderNumber.textContent = `Order #${orderCode}`;
    if (confirmMessage) {
      confirmMessage.textContent = isDelivery
        ? `Sent to ${branch.name} for Gwarinpa dispatch. Call ${branch.phone} anytime for updates.`
        : `Sent to ${branch.name} for pickup. Show this order code at the counter or call ${branch.phone}.`;
    }

    if (confirmReceipt) {
      confirmReceipt.innerHTML = '';
      const lines = [
        `Customer: ${nameVal} (${phoneVal})`,
        `Branch: ${branch.name}`,
        isDelivery ? `Delivery To: ${addrVal}` : `Pickup At: ${branch.address}`,
        `Payment: ${paymentChoice}`,
        `Items: ${state.cart.map((c) => `${c.qty}x ${c.name} (${c.variantLabel})`).join(', ')}`,
      ];
      if (notesVal) lines.push(`Note: ${notesVal}`);
      lines.push(`Total Due: ${formatNaira(total)}`);

      lines.forEach((line) => {
        const div = document.createElement('div');
        div.textContent = line;
        confirmReceipt.appendChild(div);
      });
    }

    if (checkoutFormFields) checkoutFormFields.hidden = true;
    if (orderConfirmation) orderConfirmation.hidden = false;

    state.cart = [];
    renderCart();
    checkoutForm.reset();
  });
}

if (confirmDoneBtn) {
  confirmDoneBtn.addEventListener('click', () => {
    closeCheckoutModal();
    showToast('Order submitted — thank you for dining with Street Kings!');
  });
}

/* ==========================================================================
   Gallery Filtering & Lightbox
   ========================================================================== */

galleryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.gallery || 'all';
    galleryTabs.forEach((btn) => btn.classList.toggle('active', btn === tab));

    galleryTiles.forEach((tile) => {
      const cats = (tile.getAttribute('data-gallery-cat') || '').split(' ');
      tile.hidden = !(filter === 'all' || cats.includes(filter));
    });
  });
});

function renderLightbox(index) {
  const safeIndex = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  state.lightboxIndex = safeIndex;
  const photo = GALLERY_PHOTOS[safeIndex];
  if (lightboxImg) {
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
  }
  if (lightboxTitle) lightboxTitle.textContent = photo.title;
  if (lightboxMeta) lightboxMeta.textContent = photo.meta;
}

function openLightbox(index) {
  if (!lightboxModal) return;
  renderLightbox(index);
  lightboxModal.hidden = false;
  document.body.classList.add('modal-open');
  closeLightboxBtn?.focus();
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.hidden = true;
  if (bagDrawer?.hidden && checkoutModalBackdrop?.hidden) {
    document.body.classList.remove('modal-open');
  }
}

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openLightbox(Number(trigger.getAttribute('data-index') || 0));
  });
});

if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
if (lightboxPrevBtn) {
  lightboxPrevBtn.addEventListener('click', () => renderLightbox(state.lightboxIndex - 1));
}
if (lightboxNextBtn) {
  lightboxNextBtn.addEventListener('click', () => renderLightbox(state.lightboxIndex + 1));
}
if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

/* ==========================================================================
   Newsletter & Utilities
   ========================================================================== */

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail?.value.trim() || '';
    if (!email || !email.includes('@') || !email.includes('.')) {
      if (newsletterFeedback) {
        newsletterFeedback.textContent = 'Please enter a valid email address.';
      }
      return;
    }
    if (newsletterFeedback) {
      newsletterFeedback.textContent = `Subscribed ${email} for daily Street Kings pot updates.`;
    }
    newsletterForm.reset();
    showToast('Subscribed to daily menu alerts');
  });
}

copyAddressButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Branch address copied to clipboard');
    } catch {
      showToast(text);
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMobileNavOpen(false);
    closeBagDrawer();
    closeCheckoutModal();
    closeLightbox();
  } else if (lightboxModal && !lightboxModal.hidden) {
    if (e.key === 'ArrowLeft') renderLightbox(state.lightboxIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(state.lightboxIndex + 1);
  }
});

/* ==========================================================================
   Initialize
   ========================================================================== */

const currentYearEl = document.getElementById('currentYear');
if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}

setSelectedBranch('3rd-ave');
renderMenu();
renderFeaturedTriad();
renderCart();
