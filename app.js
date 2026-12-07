/* ==========================================================================
   Café Atlas - Main Application Logic (app.js)
   Features: Dynamic Rendering, Search, Category Filtering, FR/EN/AR i18n,
   Cart Drawer, WhatsApp Ordering, and Manager Demo Mode (localStorage).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- State ---
  let currentLanguage = 'en';
  let selectedCategory = 'all';
  let searchQuery = '';
  let cart = []; // Array of { itemId, quantity }

  // Table / service point selection
  const TABLE_OPTIONS = [
    { id: 'table-01', type: 'table', num: '01' },
    { id: 'table-04', type: 'table', num: '04' },
    { id: 'terrasse-02', type: 'terrace', num: '02' },
    { id: 'takeaway', type: 'takeaway', num: '' }
  ];
  let currentTableId = resolveInitialTable(parseUrlParams().tableParam);

  function resolveInitialTable(tableParam) {
    if (!tableParam) return 'table-04';
    const raw = String(tableParam).trim().toLowerCase();
    if (raw === 'takeaway' || raw === 'bar') return 'takeaway';
    const digits = raw.replace(/\D/g, '').padStart(2, '0');
    if (raw.includes('terr')) return 'terrasse-02';
    const match = TABLE_OPTIONS.find(o => o.type === 'table' && o.num === digits);
    return match ? match.id : 'table-04';
  }

  // LocalStorage Persistence for Manager Overrides
  const STORAGE_KEY_OVERRIDES = 'cafe_atlas_manager_overrides_v1';
  loadManagerOverrides();

  // Helper to parse URL Query Parameters (?table=XX&lang=YY)
  function parseUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = urlParams.get('table');
    const langParam = urlParams.get('lang');
    return { tableParam, langParam };
  }

  // Set initial language from URL if provided
  const initialParams = parseUrlParams();
  if (initialParams.langParam && ['fr', 'en', 'ar'].includes(initialParams.langParam.toLowerCase())) {
    currentLanguage = initialParams.langParam.toLowerCase();
  }

  // --- Manager Overrides Helpers ---
  function loadManagerOverrides() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_OVERRIDES);
      if (saved) {
        const overrides = JSON.parse(saved);
        menuData.items.forEach(item => {
          if (overrides[item.id]) {
            if (typeof overrides[item.id].price === 'number') {
              item.price = overrides[item.id].price;
            }
            if (typeof overrides[item.id].available === 'boolean') {
              item.available = overrides[item.id].available;
            }
          }
        });
      }
    } catch (e) {
      console.error('Failed to load manager overrides', e);
    }
  }

  function saveManagerOverride(itemId, key, value) {
    try {
      let saved = localStorage.getItem(STORAGE_KEY_OVERRIDES);
      let overrides = saved ? JSON.parse(saved) : {};
      if (!overrides[itemId]) overrides[itemId] = {};
      overrides[itemId][key] = value;
      localStorage.setItem(STORAGE_KEY_OVERRIDES, JSON.stringify(overrides));
    } catch (e) {
      console.error('Failed to save manager override', e);
    }
  }

  // --- DOM Setup & Event Listeners ---
  function initDomElements() {
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        if (searchClearBtn) {
          searchClearBtn.style.display = searchQuery ? 'block' : 'none';
        }
        renderMenu();
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        searchClearBtn.style.display = 'none';
        renderMenu();
        if (searchInput) searchInput.focus();
      });
    }

    // Escape key modal close handler
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.closeTableDropdown();
        window.closeModal();
        window.closeCartDrawer();
        window.closeManagerModal();
      }
    });

    // Click outside the table badge closes the dropdown
    document.addEventListener('click', (e) => {
      const indicator = document.getElementById('tableIndicator');
      if (indicator && !indicator.contains(e.target)) {
        window.closeTableDropdown();
      }
    });

    // Close dropdown when scrolling the page (keeps it anchored correctly)
    window.addEventListener('scroll', window.closeTableDropdown, { passive: true });

    injectExtraHtml();
  }

  function injectExtraHtml() {
    // Footer Manager Mode button
    const footer = document.querySelector('.site-footer');
    if (footer && !document.getElementById('managerBtn')) {
      const btn = document.createElement('button');
      btn.id = 'managerBtn';
      btn.className = 'manager-toggle-btn';
      btn.innerHTML = '<i class="fa-solid fa-gear"></i> Manager Demo Mode';
      btn.onclick = window.openManagerModal;
      footer.appendChild(btn);
    }

    // Floating Cart Bar
    if (!document.getElementById('floatingCartBar')) {
      const cartBar = document.createElement('div');
      cartBar.id = 'floatingCartBar';
      cartBar.className = 'floating-cart-bar';
      cartBar.onclick = window.openCartDrawer;
      const appViewport = document.querySelector('.app-viewport') || document.body;
      appViewport.appendChild(cartBar);
    }

    // Cart Drawer Backdrop
    if (!document.getElementById('cartDrawerBackdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'cartDrawerBackdrop';
      backdrop.className = 'cart-drawer-backdrop';
      backdrop.onclick = (e) => {
        if (e.target.id === 'cartDrawerBackdrop') window.closeCartDrawer();
      };
      backdrop.innerHTML = `
        <div class="cart-drawer-sheet">
          <div class="cart-drawer-header">
            <h3 class="cart-drawer-title" id="cartDrawerTitle">Your Order</h3>
            <button class="modal-close-btn" style="position:static;" onclick="window.closeCartDrawer()"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="cart-items-list" id="cartItemsList"></div>
          <div class="cart-drawer-footer">
            <div class="cart-total-row">
              <span id="cartTotalLabel">Total</span>
              <span class="cart-total-amount" id="cartTotalAmount">0 MAD</span>
            </div>
            <a id="whatsappOrderBtn" class="whatsapp-order-btn" href="#" target="_blank" rel="noopener">
              <i class="fa-brands fa-whatsapp" style="font-size: 1.2rem;"></i>
              <span id="whatsappBtnText">Send Order via WhatsApp</span>
            </a>
          </div>
        </div>
      `;
      const appViewport = document.querySelector('.app-viewport') || document.body;
      appViewport.appendChild(backdrop);
    }

    // Manager Modal
    if (!document.getElementById('managerModalBackdrop')) {
      const mBackdrop = document.createElement('div');
      mBackdrop.id = 'managerModalBackdrop';
      mBackdrop.className = 'manager-modal-backdrop';
      mBackdrop.onclick = (e) => {
        if (e.target.id === 'managerModalBackdrop') window.closeManagerModal();
      };
      mBackdrop.innerHTML = `
        <div class="manager-modal-content">
          <div class="manager-header">
            <h3 class="manager-title">⚙️ Manager Demo Mode</h3>
            <button class="modal-close-btn" style="position:static;" onclick="window.closeManagerModal()"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 14px;">
            Update prices or toggle item availability in real-time. Changes save to localStorage.
          </p>
          <div id="managerItemsList"></div>
        </div>
      `;
      const appViewport = document.querySelector('.app-viewport') || document.body;
      appViewport.appendChild(mBackdrop);
    }
  }

  // --- Table & Language Display ---
  function getTableOption(id) {
    return TABLE_OPTIONS.find(o => o.id === id) || TABLE_OPTIONS[1];
  }

  function getTableLabel(id, lang) {
    const opt = getTableOption(id);
    const ui = menuData.uiStrings[lang] || menuData.uiStrings.en;
    if (opt.type === 'takeaway') return ui.noTable || 'Takeaway / Bar';
    if (opt.type === 'terrace') {
      const terraceWord = lang === 'ar' ? 'تراس' : 'Terrasse';
      return `${terraceWord} ${opt.num}`;
    }
    return `${ui.tableLabel || 'Table'} ${opt.num}`;
  }

  function updateTableBadge() {
    const tableTextEl = document.getElementById('tableText');
    if (tableTextEl) {
      tableTextEl.textContent = getTableLabel(currentTableId, currentLanguage);
    }
    const menu = document.getElementById('tableDropdownMenu');
    if (menu) {
      menu.querySelectorAll('.table-dropdown-item').forEach(el => {
        const isActive = el.dataset.tableId === currentTableId;
        el.classList.toggle('active', isActive);
      });
    }
  }

  function renderTableDropdown() {
    const menu = document.getElementById('tableDropdownMenu');
    if (!menu) return;
    menu.innerHTML = TABLE_OPTIONS.map(opt => `
      <div class="table-dropdown-item ${opt.id === currentTableId ? 'active' : ''}"
           data-table-id="${opt.id}"
           onclick="event.stopPropagation(); window.selectTableSelection('${opt.id}')">
        ${getTableLabel(opt.id, currentLanguage)}
      </div>
    `).join('');
  }

  window.toggleTableDropdown = function() {
    const menu = document.getElementById('tableDropdownMenu');
    if (!menu) return;
    renderTableDropdown();
    const willOpen = !menu.classList.contains('active');
    menu.classList.toggle('active', willOpen);
    const indicator = document.getElementById('tableIndicator');
    if (indicator) indicator.classList.toggle('open', willOpen);
  };

  window.closeTableDropdown = function() {
    const menu = document.getElementById('tableDropdownMenu');
    if (menu) menu.classList.remove('active');
    const indicator = document.getElementById('tableIndicator');
    if (indicator) indicator.classList.remove('open');
  };

  window.selectTableSelection = function(tableId) {
    if (!TABLE_OPTIONS.some(o => o.id === tableId)) return;
    currentTableId = tableId;
    updateTableBadge();
    window.closeTableDropdown();
    // Keep the current tray/order ticket in sync
    renderCartBar();
    const drawer = document.getElementById('cartDrawerBackdrop');
    if (drawer && drawer.classList.contains('active')) {
      renderCartDrawerItems();
    }
  };

  window.switchLanguage = function(lang) {
    if (!['fr', 'en', 'ar'].includes(lang)) return;
    currentLanguage = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const ui = menuData.uiStrings[lang] || menuData.uiStrings.en;
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = ui.searchPlaceholder;
    
    const brandSub = document.getElementById('brandSubtitle');
    if (brandSub) brandSub.textContent = menuData.restaurant.tagline[lang] || menuData.restaurant.tagline.en;
    
    const brandDesc = document.getElementById('brandDesc');
    if (brandDesc) brandDesc.textContent = ui.menuHeaderTitle || "Artisanal Moroccan Gastronomy & Specialty Drinks";
    
    const footerNote = document.getElementById('footerNote');
    if (footerNote) footerNote.textContent = ui.orderNote || "Prices include service and taxes (MAD)";

    renderTableDropdown();
    updateTableBadge();

    renderCategories();
    renderMenu();
    renderCartBar();
  };

  // --- Category Rendering ---
  function renderCategories() {
    const scrollContainer = document.getElementById('categoriesScroll');
    if (!scrollContainer) return;
    const ui = menuData.uiStrings[currentLanguage] || menuData.uiStrings.en;

    let html = `
      <button class="category-pill ${selectedCategory === 'all' ? 'active' : ''}" onclick="window.setCategory('all')">
        <i class="fa-solid fa-border-all"></i>
        <span>${ui.allCategories || 'All Items'}</span>
      </button>
    `;

    menuData.categories.forEach(cat => {
      const isActive = selectedCategory === cat.id;
      const catName = cat.name[currentLanguage] || cat.name.en;
      html += `
        <button class="category-pill ${isActive ? 'active' : ''}" onclick="window.setCategory('${cat.id}')">
          <i class="fa-solid ${cat.icon}"></i>
          <span>${catName}</span>
        </button>
      `;
    });

    scrollContainer.innerHTML = html;
  }

  window.setCategory = function(categoryId) {
    selectedCategory = categoryId;
    renderCategories();
    renderMenu();
  };

  // --- Menu Rendering ---
  function renderMenu() {
    const menuContent = document.getElementById('menuContent');
    if (!menuContent) return;
    const ui = menuData.uiStrings[currentLanguage] || menuData.uiStrings.en;
    const query = searchQuery.trim().toLowerCase();

    const filteredItems = menuData.items.filter(item => {
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
        return false;
      }
      if (query) {
        const trans = item.translations[currentLanguage] || item.translations.en;
        const matchName = trans.name.toLowerCase().includes(query);
        const matchDesc = trans.description.toLowerCase().includes(query);
        const matchTag = item.tags.some(t => getTagLabel(t).toLowerCase().includes(query) || t.toLowerCase().includes(query));
        return matchName || matchDesc || matchTag;
      }
      return true;
    });

    if (filteredItems.length === 0) {
      menuContent.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon"><i class="fa-solid fa-mug-hot"></i></div>
          <h3 class="no-results-title">${ui.noResultsTitle || 'No dishes found'}</h3>
          <p class="no-results-desc">${ui.noResultsDesc || 'Try adjusting your search or category filter.'}</p>
        </div>
      `;
      return;
    }

    if (selectedCategory === 'all' && !query) {
      let html = '';
      menuData.categories.forEach(cat => {
        const catItems = filteredItems.filter(item => item.categoryId === cat.id);
        if (catItems.length === 0) return;

        const catTitle = cat.name[currentLanguage] || cat.name.en;
        html += `
          <section class="category-section">
            <h2 class="category-title">
              <i class="fa-solid ${cat.icon}"></i>
              <span>${catTitle}</span>
            </h2>
            <div class="items-list">
              ${catItems.map(item => generateCardHtml(item)).join('')}
            </div>
          </section>
        `;
      });
      menuContent.innerHTML = html;
    } else {
      menuContent.innerHTML = `
        <div class="items-list" style="margin-top: 8px;">
          ${filteredItems.map(item => generateCardHtml(item)).join('')}
        </div>
      `;
    }
  }

  function generateCardHtml(item) {
    const trans = item.translations[currentLanguage] || item.translations.en;
    const isSoldOut = !item.available;

    const tagsHtml = item.tags.map(tag => `
      <span class="badge ${getTagCssClass(tag)}">${getTagLabel(tag)}</span>
    `).join('');

    return `
      <article class="menu-card ${isSoldOut ? 'sold-out' : ''}" onclick="window.openModal('${item.id}')">
        <div class="card-thumbnail-wrap">
          <img class="card-img" src="${item.image}" alt="${trans.name}" loading="lazy" />
          ${isSoldOut ? '<div class="sold-out-overlay-tag">Sold Out</div>' : ''}
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <div class="card-tags">${tagsHtml}</div>
            <h3 class="card-title">${trans.name}</h3>
            <p class="card-desc">${trans.description}</p>
          </div>
          <div class="card-footer-row">
            <span class="card-price">${formatPrice(item.price)}</span>
            ${!isSoldOut ? `
              <button class="qty-btn" onclick="event.stopPropagation(); window.addToCart('${item.id}')" title="Add to order">
                <i class="fa-solid fa-plus"></i>
              </button>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function getTagLabel(tagKey) {
    const ui = menuData.uiStrings[currentLanguage] || menuData.uiStrings.en;
    if (tagKey === 'Popular') return ui.tagPopular || 'Popular';
    if (tagKey === 'Vegan') return ui.tagVegan || 'Vegan';
    if (tagKey === 'Spicy') return ui.tagSpicy || 'Spicy';
    return tagKey;
  }

  function getTagCssClass(tagKey) {
    if (tagKey === 'Popular') return 'badge-popular';
    if (tagKey === 'Vegan') return 'badge-vegan';
    if (tagKey === 'Spicy') return 'badge-spicy';
    return 'badge-popular';
  }

  function formatPrice(amount) {
    const symbol = menuData.restaurant.currencySymbol[currentLanguage] || 'MAD';
    return `${amount} ${symbol}`;
  }

  // --- Modal Quick View ---
  window.openModal = function(itemId) {
    const item = menuData.items.find(i => i.id === itemId);
    if (!item) return;

    const trans = item.translations[currentLanguage] || item.translations.en;
    const ui = menuData.uiStrings[currentLanguage] || menuData.uiStrings.en;

    document.getElementById('modalImg').src = item.image;
    document.getElementById('modalImg').alt = trans.name;
    document.getElementById('modalTitle').textContent = trans.name;
    document.getElementById('modalDesc').textContent = trans.description;
    document.getElementById('modalPrice').textContent = formatPrice(item.price);

    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = item.tags.map(tag => `
      <span class="badge ${getTagCssClass(tag)}">${getTagLabel(tag)}</span>
    `).join('');

    const availText = document.getElementById('modalAvailabilityText');
    const availEl = document.getElementById('modalAvailability');
    if (item.available) {
      availText.textContent = ui.available || 'Available';
      availEl.style.color = '#2A6642';
    } else {
      availText.textContent = ui.unavailable || 'Sold Out';
      availEl.style.color = '#BA3826';
    }

    let modalBody = document.querySelector('.modal-body');
    let existingCta = document.getElementById('modalAddCta');
    if (existingCta) existingCta.remove();

    if (item.available) {
      const cta = document.createElement('button');
      cta.id = 'modalAddCta';
      cta.className = 'whatsapp-order-btn';
      cta.style.marginTop = '16px';
      cta.style.backgroundColor = 'var(--terracotta)';
      cta.style.boxShadow = '0 4px 14px var(--terracotta-glow)';
      cta.innerHTML = `<i class="fa-solid fa-cart-plus"></i> <span>Add to Order (${formatPrice(item.price)})</span>`;
      cta.onclick = () => {
        window.addToCart(item.id);
        window.closeModal();
      };
      modalBody.appendChild(cta);
    }

    document.getElementById('itemModal').classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function() {
    const modal = document.getElementById('itemModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  window.closeModalOnBackdrop = function(e) {
    if (e.target.id === 'itemModal') {
      window.closeModal();
    }
  };

  // --- Cart / Tray Logic ---
  window.addToCart = function(itemId) {
    const existing = cart.find(c => c.itemId === itemId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ itemId, quantity: 1 });
    }
    renderCartBar();
    
    const bar = document.getElementById('floatingCartBar');
    if (bar) {
      bar.style.transform = 'translateX(-50%) translateY(0) scale(1.03)';
      setTimeout(() => {
        bar.style.transform = 'translateX(-50%) translateY(0) scale(1)';
      }, 200);
    }
  };

  window.updateCartQty = function(itemId, delta) {
    const index = cart.findIndex(c => c.itemId === itemId);
    if (index !== -1) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
    }
    renderCartBar();
    renderCartDrawerItems();
  };

  function calculateCartTotal() {
    return cart.reduce((sum, entry) => {
      const item = menuData.items.find(i => i.id === entry.itemId);
      return sum + (item ? item.price * entry.quantity : 0);
    }, 0);
  }

  function calculateCartCount() {
    return cart.reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function renderCartBar() {
    const bar = document.getElementById('floatingCartBar');
    if (!bar) return;

    const count = calculateCartCount();
    const total = calculateCartTotal();

    if (count > 0) {
      bar.classList.add('visible');
      bar.innerHTML = `
        <div class="cart-bar-left">
          <span class="cart-badge-count">${count}</span>
          <span class="cart-bar-title">View Order Tray</span>
        </div>
        <div class="cart-bar-total">${formatPrice(total)}</div>
      `;
    } else {
      bar.classList.remove('visible');
    }
  }

  window.openCartDrawer = function() {
    if (calculateCartCount() === 0) return;
    renderCartDrawerItems();
    const backdrop = document.getElementById('cartDrawerBackdrop');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeCartDrawer = function() {
    const backdrop = document.getElementById('cartDrawerBackdrop');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  function renderCartDrawerItems() {
    const listEl = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartTotalAmount');
    const whatsappBtn = document.getElementById('whatsappOrderBtn');
    if (!listEl) return;

    let html = '';
    cart.forEach(entry => {
      const item = menuData.items.find(i => i.id === entry.itemId);
      if (!item) return;
      const trans = item.translations[currentLanguage] || item.translations.en;

      html += `
        <div class="cart-item-row">
          <div class="cart-item-info">
            <span class="cart-item-name">${trans.name}</span>
            <span class="cart-item-price">${formatPrice(item.price)} each</span>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="window.updateCartQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
            <span class="cart-item-qty">${entry.quantity}</span>
            <button class="qty-btn" onclick="window.updateCartQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      `;
    });

    listEl.innerHTML = html;
    const total = calculateCartTotal();
    totalEl.textContent = formatPrice(total);

    // Use English on the WhatsApp ticket so kitchen staff always understand it
    const tableName = getTableLabel(currentTableId, 'en');

    let message = `Hello Café Atlas! 👋\nI would like to place an order from *${tableName}*:\n\n`;
    cart.forEach(entry => {
      const item = menuData.items.find(i => i.id === entry.itemId);
      if (!item) return;
      const trans = item.translations['en'];
      message += `• ${entry.quantity}x ${trans.name} (${item.price * entry.quantity} MAD)\n`;
    });
    message += `\n*Total:* ${total} MAD\nThank you! ✨`;

    // WhatsApp business number for Café Atlas Marrakech (owner: Cypher444)
    const whatsappPhone = '212717168939';
    whatsappBtn.href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
  }

  // --- Manager Demo Mode ---
  window.openManagerModal = function() {
    renderManagerItems();
    const modal = document.getElementById('managerModalBackdrop');
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeManagerModal = function() {
    const modal = document.getElementById('managerModalBackdrop');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  function renderManagerItems() {
    const listEl = document.getElementById('managerItemsList');
    if (!listEl) return;

    let html = '';
    menuData.items.forEach(item => {
      const trans = item.translations['en'];
      html += `
        <div class="manager-item-row">
          <span class="manager-item-name">${trans.name}</span>
          <input type="number" class="manager-input-price" value="${item.price}" onchange="window.managerUpdatePrice('${item.id}', this.value)" />
          <button class="manager-toggle-sold ${!item.available ? 'is-sold' : ''}" onclick="window.managerToggleSold('${item.id}')">
            ${item.available ? 'Available' : 'Sold Out'}
          </button>
        </div>
      `;
    });
    listEl.innerHTML = html;
  }

  window.managerUpdatePrice = function(itemId, newPrice) {
    const val = parseFloat(newPrice);
    if (isNaN(val)) return;
    const item = menuData.items.find(i => i.id === itemId);
    if (item) {
      item.price = val;
      saveManagerOverride(itemId, 'price', val);
      renderMenu();
    }
  };

  window.managerToggleSold = function(itemId) {
    const item = menuData.items.find(i => i.id === itemId);
    if (item) {
      item.available = !item.available;
      saveManagerOverride(itemId, 'available', item.available);
      renderManagerItems();
      renderMenu();
    }
  };

  // --- Run Initialization on Load ---
  initDomElements();
  window.switchLanguage(currentLanguage);
});
