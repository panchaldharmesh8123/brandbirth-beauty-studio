// BrandBirth Beauty Studio - Interactive Application Logic

const defaultProducts = [
  {"id": 0, "name": "Nanoplastia", "description": "Professional smoothing treatment concept.", "ingredients": "Acid-assisted system / Conditioners", "format": "System-dependent format", "category": 0},
  {"id": 1, "name": "Hair Botox", "description": "Deep conditioning and cosmetic smoothing.", "ingredients": "Proteins / Amino acids / Silicones", "format": "Thick mask or cream", "category": 0},
  {"id": 2, "name": "Shampoo", "description": "Scalp and hair cleansing.", "ingredients": "Surfactants / Conditioning polymer", "format": "Clear, pearly or cream wash", "category": 0},
  {"id": 3, "name": "Anti-Dandruff Shampoo", "description": "A targeted scalp-care concept.", "ingredients": "Suitable anti-dandruff active", "format": "Conditioning cleansing base", "category": 0},
  {"id": 4, "name": "Clarifying Shampoo", "description": "Cleanses oil and styling buildup.", "ingredients": "Cleansing surfactants / Chelator", "format": "Clear gel", "category": 0},
  {"id": 5, "name": "Conditioner", "description": "Detangling, softness and combability.", "ingredients": "BTMS / Fatty alcohols / Silicones", "format": "Thick cream", "category": 0},
  {"id": 6, "name": "Hair Mask", "description": "Intensive conditioning for hair lengths.", "ingredients": "Shea Butter / Proteins / Oils", "format": "Rich cream", "category": 0},
  {"id": 7, "name": "Hair Spa", "description": "Deep conditioning for a salon ritual.", "ingredients": "Oils / Proteins / Conditioning agents", "format": "Thick salon cream", "category": 0},
  {"id": 8, "name": "Hair Serum", "description": "Shine, smoothness and frizz control.", "ingredients": "Silicones / Lightweight oils", "format": "Clear fluid", "category": 0},
  {"id": 9, "name": "Anti-Frizz Serum", "description": "Smooths hair and reduces visible frizz.", "ingredients": "Silicones / Lightweight oils", "format": "Lightweight serum", "category": 0},
  {"id": 10, "name": "Moisturizer", "description": "Hydration and skin barrier care.", "ingredients": "Glycerin / HA / Ceramides", "format": "Cream, lotion or gel-cream", "category": 1},
  {"id": 11, "name": "Cold Cream", "description": "Rich care for dry, dehydrated skin.", "ingredients": "Mineral Oil / Petrolatum / Beeswax", "format": "Rich protective cream", "category": 1},
  {"id": 12, "name": "Hydrating Face Wash", "description": "Gentle cleansing with a comfortable after-feel.", "ingredients": "Glycerin / Betaine / Panthenol", "format": "Gel or creamy cleanser", "category": 1},
  {"id": 13, "name": "Brightening Face Wash", "description": "Cleansing for dull, uneven-looking skin.", "ingredients": "Niacinamide / Vitamin C / Licorice", "format": "Gel or foam", "category": 1},
  {"id": 14, "name": "Acne & Clarifying Face Wash", "description": "Cleansing for oily, acne-prone skin.", "ingredients": "Salicylic Acid / Zinc PCA", "format": "Clear foaming gel", "category": 1},
  {"id": 15, "name": "Vitamin C Face Wash", "description": "Antioxidant-inspired daily cleansing.", "ingredients": "Vitamin C derivative / Glycerin", "format": "Clear or tinted gel", "category": 1},
  {"id": 16, "name": "Sensitive Skin Face Wash", "description": "A mild, low-foam cleansing concept.", "ingredients": "Allantoin / Panthenol / Glycerin", "format": "Creamy or gel cleanser", "category": 1},
  {"id": 17, "name": "Oil Control Face Wash", "description": "Removes excess oil while maintaining comfort.", "ingredients": "Niacinamide / Zinc PCA / Green Tea", "format": "Foaming gel", "category": 1},
  {"id": 18, "name": "Face Toner", "description": "Refreshes and hydrates after cleansing.", "ingredients": "Glycerin / Panthenol / Botanicals", "format": "Watery liquid", "category": 1},
  {"id": 19, "name": "Niacinamide Serum", "description": "Barrier support and balanced-looking skin.", "ingredients": "Niacinamide / Zinc PCA / Panthenol", "format": "Lightweight gel-serum", "category": 1},
  {"id": 20, "name": "Hyaluronic Acid Serum", "description": "Humectant hydration and a plump skin feel.", "ingredients": "HA / Glycerin / Panthenol", "format": "Clear gel-serum", "category": 1},
  {"id": 21, "name": "Day Cream", "description": "Daily moisture with a light finish.", "ingredients": "Ceramides / Niacinamide / Antioxidants", "format": "Non-greasy cream", "category": 1},
  {"id": 22, "name": "Vitamin C Serum", "description": "Brightening and antioxidant care.", "ingredients": "Vitamin C / Vitamin E / Ferulic Acid", "format": "Lightweight serum", "category": 2},
  {"id": 23, "name": "Night Cream", "description": "Rich overnight skin conditioning.", "ingredients": "Squalane / Shea Butter / Peptides", "format": "Medium-to-rich cream", "category": 2},
  {"id": 24, "name": "Eye Cream", "description": "Moisture and smoothness for the eye area.", "ingredients": "Peptides / Caffeine / Ceramides", "format": "Lightweight cream", "category": 2},
  {"id": 25, "name": "Eye Serum", "description": "Targeted, lightweight eye-area care.", "ingredients": "Caffeine / HA / Panthenol", "format": "Thin gel-serum", "category": 2},
  {"id": 26, "name": "Face Sheet Mask", "description": "An intensive hydration ritual.", "ingredients": "HA / Niacinamide / Botanicals", "format": "Essence-infused sheet", "category": 2},
  {"id": 27, "name": "Face Scrub", "description": "Physical exfoliation for a smooth skin feel.", "ingredients": "Rounded particles / Glycerin", "format": "Textured cream or gel", "category": 2},
  {"id": 28, "name": "Exfoliating Gel", "description": "Chemical or enzymatic exfoliation.", "ingredients": "AHA / BHA / PHA or Enzymes", "format": "Translucent gel", "category": 2},
  {"id": 29, "name": "Sunscreen Cream", "description": "A cream-format UV protection concept.", "ingredients": "Suitable UV filters / Film formers", "format": "Cream or emulsion", "category": 2},
  {"id": 30, "name": "Sunscreen Gel", "description": "Lightweight UV protection concept.", "ingredients": "Suitable UV filters / Humectants", "format": "Gel format", "category": 2},
  {"id": 31, "name": "Peel-Off Mask", "description": "A cleansing and smoothing ritual.", "ingredients": "PVA or PVP / Humectants", "format": "Film-forming gel", "category": 2},
  {"id": 32, "name": "Face Pack", "description": "Skin conditioning and oil-control concepts.", "ingredients": "Kaolin / Bentonite / Botanicals", "format": "Creamy paste or powder", "category": 2},
  {"id": 33, "name": "Retinol Serum", "description": "Renewal-inspired texture and ageing care.", "ingredients": "Retinol / Squalane / Ceramides", "format": "Oil, serum or emulsion", "category": 2},
  {"id": 34, "name": "Body Lotion", "description": "Daily hydration and softness.", "ingredients": "Glycerin / Shea Butter / Emollients", "format": "Easy-spreading lotion", "category": 3},
  {"id": 35, "name": "Moisturizing Body Wash", "description": "Cleanses with a soft, non-drying feel.", "ingredients": "Mild surfactants / Glycerin", "format": "Clear or pearly gel", "category": 3},
  {"id": 36, "name": "Brightening Body Wash", "description": "Cleansing with skin-conditioning care.", "ingredients": "Niacinamide / Licorice / Glycerin", "format": "Gel or pearly wash", "category": 3},
  {"id": 37, "name": "Exfoliating Body Wash", "description": "Cleansing with surface exfoliation.", "ingredients": "AHA or PHA / Mild surfactants", "format": "Gel wash", "category": 3},
  {"id": 38, "name": "Sensitive Skin Body Wash", "description": "Gentle cleansing for everyday comfort.", "ingredients": "Panthenol / Allantoin / Glycerin", "format": "Low-to-medium foam gel", "category": 3},
  {"id": 39, "name": "Foot Cream", "description": "Intensive moisture for dry, rough feet.", "ingredients": "Urea / Shea Butter / Lactic Acid", "format": "Rich cream", "category": 3},
  {"id": 40, "name": "Lip Balm", "description": "Moisturizes and protects lips.", "ingredients": "Waxes / Shea Butter / Vitamin E", "format": "Stick or soft balm", "category": 3},
  {"id": 41, "name": "Body Mist", "description": "A light fragrance experience.", "ingredients": "Fragrance / Water / Solubilizer", "format": "Light spray", "category": 3},
  {"id": 42, "name": "Body Spray", "description": "Fragrance with a refreshing finish.", "ingredients": "Fragrance / Alcohol-water base", "format": "Fine spray", "category": 3},
  {"id": 43, "name": "Lip Gloss", "description": "High-shine lip colour and gloss.", "ingredients": "Castor Oil / Esters / Pigments", "format": "Glossy liquid", "category": 3},
  {"id": 44, "name": "Baby Soap", "description": "A mild cleansing bar concept.", "ingredients": "Mild soap or syndet / Glycerin", "format": "Solid bar", "category": 4},
  {"id": 45, "name": "Baby Oil", "description": "Moisturizing care and massage.", "ingredients": "Suitable oils / Vitamin E", "format": "Light oil", "category": 4},
  {"id": 46, "name": "Mouthwash", "description": "Freshness and oral hygiene support.", "ingredients": "Humectant / Suitable oral-care active", "format": "Low-viscosity liquid", "category": 4},
  {"id": 47, "name": "Hand Sanitizer", "description": "A hand hygiene development concept.", "ingredients": "Ethanol or Isopropyl Alcohol", "format": "Liquid or gel", "category": 4},
  {"id": 48, "name": "Hand Wash", "description": "Cleansing with everyday comfort.", "ingredients": "Mild surfactants / Glycerin", "format": "Clear or pearly liquid", "category": 4}
];

const cats = ['Hair & salon', 'Daily skincare', 'Advanced skincare', 'Body & lifestyle', 'Baby & hygiene'];
const assets = ['hair', 'daily', 'advanced', 'body', 'baby'];
const titles = [
  'Good hair. Your signature.',
  'Fresh starts. Every day.',
  'Small rituals. Big ideas.',
  'Feel-good care. Head to toe.',
  'Gentle moments. Everyday care.'
];

let products = [];
let category = -1; // -1 means "All collections"
let page = 0;
let query = '';
let current = null;
const selected = new Set();
const $ = s => document.querySelector(s);

// Load persisted shortlist
try {
  const saved = JSON.parse(localStorage.getItem('bb-shortlist') || '[]');
  saved.forEach(x => selected.add(x));
} catch (e) {
  console.warn('LocalStorage error:', e);
}

// Toast notification helper
let toastTimeout = null;
function toast(text) {
  const t = $('#toast');
  if (!t) return;
  if (toastTimeout) clearTimeout(toastTimeout);
  t.textContent = text;
  t.style.display = 'block';
  void t.offsetWidth; // trigger reflow for smooth transition
  t.classList.add('show');
  toastTimeout = setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => {
      if (!t.classList.contains('show')) {
        t.style.display = 'none';
        t.textContent = '';
      }
    }, 280);
  }, 2200);
}

// Render category filter buttons
function filterUI() {
  const box = $('#filters');
  if (!box) return;
  box.replaceChildren();
  
  ['All collections', ...cats].forEach((name, i) => {
    const b = document.createElement('button');
    b.className = (i - 1 === category) ? 'active' : '';
    b.setAttribute('aria-pressed', (i - 1 === category).toString());
    const count = (i === 0) ? products.length : products.filter(p => p.category === i - 1).length;
    b.innerHTML = `<span>${name}</span><small>${count}</small>`;
    b.onclick = () => {
      category = i - 1;
      page = 0;
      render();
      filterUI();
    };
    box.append(b);
  });
}

// Toggle product selection in shortlist
function toggle(id) {
  const isAdded = selected.has(id);
  if (isAdded) {
    selected.delete(id);
  } else {
    selected.add(id);
  }
  
  try {
    localStorage.setItem('bb-shortlist', JSON.stringify([...selected]));
  } catch (e) {}

  render();
  shortlist();
  if (current !== null) detailButton();
  toast(selected.has(id) ? 'Added to your brand brief' : 'Removed from your brand brief');
}

// Render product catalog
function render() {
  const found = products.filter(p => {
    const matchesCat = (category === -1 || p.category === category);
    const searchTarget = `${p.name} ${p.description} ${p.ingredients}`.toLowerCase();
    const matchesQuery = searchTarget.includes(query);
    return matchesCat && matchesQuery;
  });

  const pages = Math.max(1, Math.ceil(found.length / 9));
  page = Math.min(page, pages - 1);
  if (page < 0) page = 0;

  const resultsElem = $('#results');
  if (resultsElem) resultsElem.textContent = `${found.length} product concepts`;

  const pageElem = $('#page');
  if (pageElem) pageElem.textContent = `${page + 1} / ${pages}`;

  const prevBtn = $('#prev');
  if (prevBtn) prevBtn.disabled = (page === 0);

  const nextBtn = $('#next');
  if (nextBtn) nextBtn.disabled = (page >= pages - 1);

  // Dynamic category banner with smooth transition
  const catBanner = document.querySelector('.category-image');
  const catImg = $('#category-image');
  if (catImg) {
    const imgKey = assets[category < 0 ? 0 : category];
    if (catBanner) {
      catBanner.classList.add('changing');
      setTimeout(() => {
        catImg.src = `assets/${imgKey}.png`;
        catImg.alt = `Illustrative ${category < 0 ? 'hair and salon' : cats[category]} packaging`;
        catBanner.classList.remove('changing');
      }, 150);
    } else {
      catImg.src = `assets/${imgKey}.png`;
      catImg.alt = `Illustrative ${category < 0 ? 'hair and salon' : cats[category]} packaging`;
    }
  }

  const catKicker = $('#category-kicker');
  if (catKicker) {
    catKicker.textContent = category < 0 ? 'THE COMPLETE PORTFOLIO' : cats[category].toUpperCase();
  }

  const catTitle = $('#category-title');
  if (catTitle) {
    catTitle.innerHTML = category < 0 ? 'Your next bestseller<br>starts with an idea.' : titles[category];
  }

  const grid = $('#products');
  if (!grid) return;
  grid.replaceChildren();

  const currentSlice = found.slice(page * 9, page * 9 + 9);
  currentSlice.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.setProperty('--i', idx);
    const isSelected = selected.has(p.id);
    card.innerHTML = `
      <span class="tag">${cats[p.category]}</span>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="card-actions">
        <button type="button" class="details">Explore concept ↗</button>
        <button type="button" class="add ${isSelected ? 'selected' : ''}" 
                aria-label="${isSelected ? 'Remove' : 'Add'} ${p.name} ${isSelected ? 'from' : 'to'} brief" 
                aria-pressed="${isSelected}">
          ${isSelected ? '✓' : '+'}
        </button>
      </div>
    `;
    card.querySelector('.details').onclick = () => openDetail(p.id);
    card.querySelector('.add').onclick = () => toggle(p.id);
    grid.append(card);
  });

  if (!found.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No products found. Try another product name or choose All collections.';
    grid.append(empty);
  }
}

// Update detail modal button text
function detailButton() {
  const btn = $('#detail-add');
  if (!btn) return;
  btn.textContent = selected.has(current) ? 'Remove from my brief −' : 'Add to my brand brief +';
}

// Open detail modal dialog
function openDetail(id) {
  current = id;
  const p = products.find(x => x.id === id);
  if (!p) return;

  const catElem = $('#detail-category');
  if (catElem) catElem.textContent = cats[p.category];

  for (const field of ['name', 'description', 'ingredients', 'format']) {
    const elem = $('#detail-' + field);
    if (elem) elem.textContent = p[field];
  }

  detailButton();

  const dialog = $('#detail');
  if (dialog) {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', 'true');
    }
  }
}

// Render shortlist chips in brief form
function shortlist() {
  const selectedProducts = products.filter(p => selected.has(p.id));
  const countElem = $('#shortlist-count');
  if (countElem) {
    countElem.textContent = `${selectedProducts.length} product${selectedProducts.length === 1 ? '' : 's'} selected`;
  }

  const shortlistBox = $('#shortlist');
  if (!shortlistBox) return;
  shortlistBox.replaceChildren();

  if (!selectedProducts.length) {
    shortlistBox.textContent = 'Your selected products will appear here.';
    return;
  }

  for (const item of selectedProducts) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.append(document.createTextNode(item.name));
    
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '×';
    b.setAttribute('aria-label', `Remove ${item.name}`);
    b.onclick = () => toggle(item.id);
    
    chip.append(b);
    shortlistBox.append(chip);
  }
}

// Event Listeners Initialization
function initEvents() {
  const searchInput = $('#search');
  if (searchInput) {
    searchInput.oninput = e => {
      query = e.target.value.trim().toLowerCase();
      page = 0;
      render();
    };
  }

  const prevBtn = $('#prev');
  if (prevBtn) {
    prevBtn.onclick = () => {
      if (page > 0) {
        page--;
        render();
      }
    };
  }

  const nextBtn = $('#next');
  if (nextBtn) {
    nextBtn.onclick = () => {
      page++;
      render();
      const resultsTarget = $('#results');
      if (resultsTarget) {
        resultsTarget.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    };
  }

  const closeBtn = $('#close');
  const dialog = $('#detail');
  if (closeBtn && dialog) {
    closeBtn.onclick = () => {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    };
  }

  const detailAddBtn = $('#detail-add');
  if (detailAddBtn) {
    detailAddBtn.onclick = () => {
      if (current !== null) toggle(current);
    };
  }

  if (dialog) {
    dialog.onclick = e => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          if (typeof dialog.close === 'function') dialog.close();
          else dialog.removeAttribute('open');
        }
      }
    };
  }

  const briefForm = $('#brief-form');
  if (briefForm) {
    briefForm.onsubmit = e => {
      e.preventDefault();
      const f = new FormData(briefForm);
      const list = products.filter(p => selected.has(p.id));

      const briefText = `BRANDBIRTH INNOVATIONS — BRAND DEVELOPMENT BRIEF
Generated: ${new Date().toLocaleString()}

Name: ${f.get('name')}
Email: ${f.get('email')}
Brand Name: ${f.get('brand') || 'To be decided'}

==================================================
SELECTED PRODUCT CONCEPTS (${list.length} selected)
==================================================

${list.length ? list.map((p, idx) => `${idx + 1}. ${p.name} [${cats[p.category]}]
   Ingredient Direction: ${p.ingredients}
   Product Format: ${p.format}
   Concept: ${p.description}`).join('\n\n') : 'No products shortlisted yet.'}

==================================================
BRAND VISION & REQUIREMENTS
==================================================
${f.get('vision') || 'To be discussed with the BrandBirth formulation team.'}

Next Discussion Steps:
- Feasibility & ingredient customization
- Lab samples & testing protocols
- Claim validation & regulatory compliance
- Packaging design, minimum order quantities (MOQ) and production timelines

BrandBirth Innovations — Private Label Beauty Manufacturing
`;

      const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BrandBirth-Brief-${(f.get('brand') || 'CustomBrand').replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      const status = $('#form-status');
      if (status) {
        status.textContent = '✓ Your brief has been generated and downloaded. Share this file with the BrandBirth team!';
      }
      toast('Brand brief downloaded successfully');
    };
  }

  const yearElem = $('#year');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }
}

// Data Initialization
function initApp(dataset) {
  products = dataset;
  // Cleanup any invalid shortlisted IDs
  for (const id of selected) {
    if (!products.some(x => x.id === id)) {
      selected.delete(id);
    }
  }
  filterUI();
  render();
  shortlist();
}

// Scroll Reveal with IntersectionObserver (Side & Vertical Entrances)
function initScrollReveal() {
  const items = document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-up, .reveal-scale, .reveal-item'
  );
  if (!items.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add('revealed'));
  }
}

// Counter animation for statistics (49 concepts, 05 collections)
function animateCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
    const prefix = counter.getAttribute('data-prefix') || '';
    const duration = 1200; // ms
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // smooth ease-out curve
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(ease * target);
      counter.textContent = (prefix && currentVal < 10 ? prefix : '') + currentVal;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = (prefix && target < 10 ? prefix : '') + target;
      }
    }
    requestAnimationFrame(update);
  });
}

// Header shadow on scroll
function initHeaderScroll() {
  const header = document.querySelector('header.site-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile Bootstrap navbar collapse auto-close on link click
function initMobileMenu() {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-nav .button');
  const navbarCollapse = document.getElementById('siteNavbar');
  if (!navbarCollapse) return;

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show')) {
        if (window.bootstrap && bootstrap.Collapse) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
          bsCollapse.hide();
        } else {
          navbarCollapse.classList.remove('show');
        }
      }
    });
  });
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
  initEvents();
  initMobileMenu();
  initHeaderScroll();
  initScrollReveal();
  animateCounters();

  fetch('products.json')
    .then(r => {
      if (!r.ok) throw new Error('Network response not ok');
      return r.json();
    })
    .then(data => initApp(data))
    .catch(() => {
      // Graceful offline/local filesystem fallback
      console.log('Using local fallback product dataset.');
      initApp(defaultProducts);
    });
});
