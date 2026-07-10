/**
 * LaptopGenie AI — script.js
 * Pure Vanilla ES6 — no frameworks, no backend, no AI logic.
 * AI is handled exclusively by the IBM watsonx Orchestrate Embedded Chat Widget
 * injected into #root.
 */

/* ============================================================
   1. DATA
   ============================================================ */

const CATEGORIES = [
  { icon: '🎓', title: 'Student Laptops',        desc: 'Lightweight, affordable, long battery life for campus life.',    price: 'From ₹25,000',  id: 'student' },
  { icon: '🎮', title: 'Gaming Laptops',          desc: 'High refresh rate, powerful GPU for the best gaming experience.', price: 'From ₹70,000',  id: 'gaming' },
  { icon: '💼', title: 'Business Laptops',        desc: 'Secure, professional, excellent keyboard and display.',            price: 'From ₹55,000',  id: 'business' },
  { icon: '💻', title: 'Programming Laptops',     desc: 'Fast processor, plenty of RAM, developer-friendly OS support.',   price: 'From ₹45,000',  id: 'programming' },
  { icon: '🤖', title: 'AI & Machine Learning',   desc: 'CUDA-capable GPU, high RAM, fast NVMe SSD for ML workloads.',    price: 'From ₹1,00,000', id: 'ai-ml' },
  { icon: '🎬', title: 'Video Editing',           desc: 'Color-accurate display, fast CPU & GPU for smooth rendering.',    price: 'From ₹80,000',  id: 'video' },
  { icon: '🎨', title: 'Graphic Design',          desc: 'Wide-gamut display, stylus support, creative-grade performance.', price: 'From ₹65,000',  id: 'design' },
  { icon: '💰', title: 'Budget Laptops',          desc: 'Best value under ₹35,000 — reliable everyday performance.',      price: 'From ₹15,000',  id: 'budget' },
  { icon: '✨', title: 'Premium Ultrabooks',      desc: 'Razor-thin, featherweight, all-day battery, gorgeous display.',  price: 'From ₹90,000',  id: 'ultrabook' },
  { icon: '🔄', title: '2-in-1 Convertibles',    desc: 'Flip and fold — use as a laptop or tablet with touch & stylus.', price: 'From ₹50,000',  id: '2in1' },
];

const TRENDING_LAPTOPS = [
  {
    brand: 'Apple', name: 'MacBook Air M3',
    proc: 'Apple M3', ram: '16 GB', storage: '512 GB SSD',
    gpu: 'Apple 10-Core GPU', display: '15.3" Liquid Retina',
    battery: '18 hrs', price: '₹1,34,900', rating: 4.9, badge: '🔥 Hot',
  },
  {
    brand: 'Dell', name: 'XPS 15 9530',
    proc: 'Intel Core i9-13900H', ram: '32 GB', storage: '1 TB SSD',
    gpu: 'NVIDIA RTX 4070', display: '15.6" 3.5K OLED',
    battery: '13 hrs', price: '₹2,09,990', rating: 4.8, badge: '⭐ Editor\'s Pick',
  },
  {
    brand: 'Lenovo', name: 'ThinkPad X1 Carbon',
    proc: 'Intel Core Ultra 7', ram: '16 GB', storage: '512 GB SSD',
    gpu: 'Intel Arc Graphics', display: '14" 2.8K IPS',
    battery: '15 hrs', price: '₹1,72,000', rating: 4.7, badge: '💼 Business',
  },
  {
    brand: 'ASUS', name: 'ROG Zephyrus G14',
    proc: 'AMD Ryzen 9 8945HS', ram: '32 GB', storage: '1 TB SSD',
    gpu: 'NVIDIA RTX 4070', display: '14" 2.5K 165Hz',
    battery: '10 hrs', price: '₹1,74,990', rating: 4.8, badge: '🎮 Gaming',
  },
  {
    brand: 'HP', name: 'Spectre x360 14',
    proc: 'Intel Core Ultra 5', ram: '16 GB', storage: '512 GB SSD',
    gpu: 'Intel Arc Graphics', display: '14" 2.8K OLED Touch',
    battery: '17 hrs', price: '₹1,49,990', rating: 4.7, badge: '🔄 2-in-1',
  },
  {
    brand: 'Microsoft', name: 'Surface Laptop Studio 2',
    proc: 'Intel Core i7-13700H', ram: '32 GB', storage: '1 TB SSD',
    gpu: 'NVIDIA RTX 4060', display: '14.4" PixelSense 120Hz',
    battery: '19 hrs', price: '₹2,49,999', rating: 4.6, badge: '✨ Premium',
  },
];

const PROMPTS = [
  'Recommend a laptop under ₹50,000',
  'Best laptop for engineering students',
  'Best laptop for programming',
  'Gaming laptop under ₹80,000',
  'Laptop for video editing',
  'Laptop for AI & Machine Learning',
  'Best ultrabook for office work',
  'Compare Intel vs AMD laptops',
  'Compare two laptops',
  'Is this laptop worth buying?',
  'Best laptop with long battery life',
  'Recommend a lightweight travel laptop',
];

const GUIDE_CARDS = [
  { icon: '⚙️', title: 'Choosing the Right Processor', desc: 'Intel Core Ultra vs AMD Ryzen — understand multi-core performance, TDP, and efficiency cores for your workload.' },
  { icon: '🧠', title: 'RAM Requirements',              desc: '8 GB for basics, 16 GB for multitasking, 32 GB+ for video editing and ML. Always prefer dual-channel.' },
  { icon: '💾', title: 'SSD vs HDD',                   desc: 'NVMe SSD is 5–20× faster than HDD. Always choose SSD for OS. Extra storage via HDD is fine for archiving.' },
  { icon: '🖥️', title: 'Dedicated vs Integrated GPU',  desc: 'Integrated GPU suffices for office work. Go dedicated (RTX 4060+) for gaming, 3D, and ML workloads.' },
  { icon: '📺', title: 'Display Types',                desc: 'IPS for colour accuracy, OLED for contrast, TN for fast gaming. Check resolution, brightness, and gamut.' },
  { icon: '🔋', title: 'Battery Life',                 desc: 'Look for 10+ hrs on paper, but real-world is 70%. Check watt-hours (Wh) — higher is better.' },
  { icon: '🏗️', title: 'Build Quality',               desc: 'Aluminium chassis is premium and durable. Plastic is fine for budget laptops if the flex is minimal.' },
  { icon: '🔧', title: 'Upgradeability',               desc: 'Check if RAM and SSD are soldered. User-upgradeable storage extends laptop lifespan significantly.' },
  { icon: '🛡️', title: 'Warranty & Support',          desc: 'Look for 2–3 year warranty with on-site support. Accidental damage protection is worth the premium.' },
  { icon: '🎒', title: 'Student Buying Guide',         desc: 'Prioritise weight <1.5 kg, 10+ hr battery, backlit keyboard, and a webcam good enough for video calls.' },
];

const BUDGET_TIERS = [
  { tier: 'Entry Level',   range: '₹15,000 – ₹25,000', label: 'Basic Computing',         desc: 'Web browsing, documents, video streaming. Chromebook territory.', pct: 14 },
  { tier: 'Student',       range: '₹25,000 – ₹45,000', label: 'Student & Office',         desc: 'MS Office, Zoom, light coding, college assignments.',             pct: 28 },
  { tier: 'Programming',   range: '₹45,000 – ₹70,000', label: 'Developer Machine',        desc: 'Full-stack dev, Docker, VMs, moderate compilation workloads.',    pct: 45 },
  { tier: 'Gaming',        range: '₹70,000 – ₹1,20,000', label: 'Mid-Range Gaming',       desc: '1080p/1440p gaming with RTX 4060/4070, 144Hz display.',           pct: 62 },
  { tier: 'Professional',  range: '₹1,00,000 – ₹1,50,000', label: 'Pro Workstation',      desc: 'Heavy multitasking, 4K video editing, large codebase IDEs.',      pct: 72 },
  { tier: 'Creator',       range: '₹1,20,000 – ₹2,00,000', label: 'Content Creator',      desc: 'OLED display, RTX 4080, 64 GB RAM for pro media production.',     pct: 84 },
  { tier: 'Premium',       range: '₹2,00,000+',           label: 'Flagship Premium',       desc: 'MacBook Pro M3 Max / Dell XPS / Razer Blade — best of the best.', pct: 100 },
];

const COMPARE_DATA = {
  recent:   ['MacBook Air M3', 'Dell XPS 15', 'ASUS ROG Zephyrus G14'],
  saved:    ['HP Spectre x360', 'Lenovo ThinkPad X1 Carbon'],
  wishlist: ['Microsoft Surface Studio 2', 'Apple MacBook Pro M3 Max'],
  toprated: ['MacBook Air M3 — 4.9★', 'Dell XPS 15 — 4.8★', 'ASUS ROG G14 — 4.8★', 'HP Spectre x360 — 4.7★'],
  latest:   ['Lenovo Yoga 9i Gen 9', 'ASUS ProArt Studiobook', 'HP EliteBook Ultra', 'Dell Inspiron 16 Plus 2025'],
};

const BRANDS = [
  { icon: '🖥️', name: 'Dell',              count: '240+ models' },
  { icon: '🖥️', name: 'HP',                count: '210+ models' },
  { icon: '🖥️', name: 'Lenovo',            count: '260+ models' },
  { icon: '🖥️', name: 'ASUS',              count: '195+ models' },
  { icon: '🖥️', name: 'Acer',              count: '180+ models' },
  { icon: '🍎', name: 'Apple',              count: '32+ models' },
  { icon: '🖥️', name: 'MSI',               count: '90+ models' },
  { icon: '🖥️', name: 'Samsung',           count: '45+ models' },
  { icon: '🪟', name: 'Microsoft Surface', count: '28+ models' },
  { icon: '🔧', name: 'Framework',          count: '12+ models' },
];

const ACCESSORIES = [
  { icon: '👜', name: 'Laptop Bags',        price: 'From ₹999' },
  { icon: '🖱️', name: 'Wireless Mouse',    price: 'From ₹499' },
  { icon: '⌨️', name: 'Mech. Keyboard',   price: 'From ₹2,999' },
  { icon: '🌬️', name: 'Cooling Pad',       price: 'From ₹799' },
  { icon: '🔌', name: 'USB-C Hub',          price: 'From ₹1,499' },
  { icon: '💽', name: 'External SSD',       price: 'From ₹3,499' },
  { icon: '🔲', name: 'Laptop Stand',       price: 'From ₹1,199' },
  { icon: '🖥️', name: 'External Monitor',  price: 'From ₹8,999' },
];

/* All laptops for search */
const ALL_LAPTOPS = [
  ...TRENDING_LAPTOPS,
  { brand: 'Acer', name: 'Aspire 3 A315',       price: '₹28,990' },
  { brand: 'Lenovo', name: 'IdeaPad Slim 5',    price: '₹52,990' },
  { brand: 'ASUS', name: 'Vivobook 15',         price: '₹34,990' },
  { brand: 'HP', name: 'Envy 13',               price: '₹79,990' },
  { brand: 'Dell', name: 'Inspiron 15 3520',    price: '₹42,990' },
  { brand: 'MSI', name: 'Stealth 16 AI Studio', price: '₹2,24,990' },
  { brand: 'Samsung', name: 'Galaxy Book 4 Pro', price: '₹1,29,999' },
  { brand: 'Framework', name: 'Laptop 16',      price: '₹1,24,000' },
];

/* ============================================================
   2. UTILITY
   ============================================================ */

/** Show a toast notification */
function showToast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

/** Generate star string */
function stars(n) {
  const full = Math.floor(n);
  return '★'.repeat(full) + (n % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(n));
}

/** Sanitise HTML text */
function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ============================================================
   3. RENDER FUNCTIONS
   ============================================================ */

/* ── Categories ── */
function renderCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card reveal" data-category="${esc(c.id)}">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-title">${esc(c.title)}</div>
      <div class="cat-desc">${esc(c.desc)}</div>
      <div class="cat-price">${esc(c.price)}</div>
      <button class="cat-btn" onclick="handleCategoryClick('${esc(c.id)}', '${esc(c.title)}')">Explore</button>
    </div>
  `).join('');
}

function handleCategoryClick(id, title) {
  scrollToAI();
  setTimeout(() => showToast(`Asking AI about "${title}"…`, 'info'), 400);
  sendPromptToWidget(`Best ${title} recommendations`);
}

/* ── Trending Laptops ── */
function renderTrending() {
  const grid = document.getElementById('trending-grid');
  if (!grid) return;
  grid.innerHTML = TRENDING_LAPTOPS.map((l, i) => `
    <div class="laptop-card reveal" data-index="${i}">
      <div class="laptop-card-img">
        <div class="laptop-img-placeholder"></div>
        <span class="laptop-card-badge">${l.badge}</span>
        <button class="laptop-card-save" onclick="toggleSave(this, ${i})" aria-label="Save laptop">♡</button>
      </div>
      <div class="laptop-card-body">
        <div class="laptop-brand">${esc(l.brand)}</div>
        <div class="laptop-name">${esc(l.name)}</div>
        <div class="laptop-specs">
          <div class="spec-row"><span class="spec-label">Processor</span><span class="spec-val">${esc(l.proc)}</span></div>
          <div class="spec-row"><span class="spec-label">RAM</span><span class="spec-val">${esc(l.ram)}</span></div>
          <div class="spec-row"><span class="spec-label">Storage</span><span class="spec-val">${esc(l.storage)}</span></div>
          <div class="spec-row"><span class="spec-label">GPU</span><span class="spec-val">${esc(l.gpu)}</span></div>
          <div class="spec-row"><span class="spec-label">Display</span><span class="spec-val">${esc(l.display)}</span></div>
          <div class="spec-row"><span class="spec-label">Battery</span><span class="spec-val">${esc(l.battery)}</span></div>
        </div>
        <div class="laptop-footer">
          <span class="laptop-price">${esc(l.price)}</span>
          <span class="laptop-rating" title="${l.rating} / 5">${stars(l.rating)} ${l.rating}</span>
        </div>
        <button class="view-btn" style="margin-top:12px;width:100%;"
          onclick="handleViewDetails('${esc(l.brand)}', '${esc(l.name)}')">View Details</button>
      </div>
    </div>
  `).join('');
}

function handleViewDetails(brand, name) {
  scrollToAI();
  setTimeout(() => showToast(`Loading details for ${name}…`), 300);
  sendPromptToWidget(`Tell me about the ${brand} ${name}. Specs, pros, cons and value for money.`);
}

/* ── Prompt Cards ── */
function renderPrompts() {
  const el = document.getElementById('prompt-cards');
  if (!el) return;
  el.innerHTML = PROMPTS.map(p => `
    <button class="prompt-btn" onclick="handlePromptClick('${esc(p)}')">${esc(p)}</button>
  `).join('');
}

function handlePromptClick(text) {
  sendPromptToWidget(text);
  showToast(`Sending: "${text}"`, 'info');
}

/**
 * Attempt to send a prompt string into the IBM watsonx Orchestrate widget.
 * The widget may expose a global API on window.WatsonxChat or similar.
 * Fallback: populate a visible input + fire Enter, if the widget renders
 * a standard chat textarea inside #root.
 */
function sendPromptToWidget(text) {
  // Method 1: IBM watsonx Orchestrate wxoLoader API (primary — matches embedded config)
  if (window.wxoLoader && typeof window.wxoLoader.sendMessage === 'function') {
    window.wxoLoader.sendMessage(text);
    return;
  }
  // Method 2: Alternative wxoLoader send shape
  if (window.wxoLoader && typeof window.wxoLoader.send === 'function') {
    window.wxoLoader.send(text);
    return;
  }
  // Method 3: WatsonxChat global API (fallback)
  if (window.WatsonxChat && typeof window.WatsonxChat.sendMessage === 'function') {
    window.WatsonxChat.sendMessage(text);
    return;
  }
  // Method 4: Watson Assistant SDK fallback
  if (window.watsonAssistantChatOptions && window.watsonAssistantChat) {
    window.watsonAssistantChat.send({ input: { text } });
    return;
  }
  // Method 5: Generic DOM fallback — find textarea or input inside #root and simulate Enter
  const root = document.getElementById('root');
  if (!root) return;
  const input = root.querySelector('textarea') || root.querySelector('input[type="text"]');
  if (input) {
    input.focus();
    input.value = text;
    // Dispatch both native and React-compatible events
    const nativeInput = new Event('input', { bubbles: true });
    const nativeChange = new Event('change', { bubbles: true });
    Object.defineProperty(nativeInput, 'target', { writable: false, value: input });
    input.dispatchEvent(nativeInput);
    input.dispatchEvent(nativeChange);
    // Fire Enter keydown/keypress/keyup
    ['keydown', 'keypress', 'keyup'].forEach(type => {
      const evt = new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true });
      input.dispatchEvent(evt);
    });
  }
}

/* ── Buying Guide ── */
function renderGuide() {
  const grid = document.getElementById('guide-grid');
  if (!grid) return;
  grid.innerHTML = GUIDE_CARDS.map(g => `
    <div class="guide-card reveal">
      <div class="guide-icon">${g.icon}</div>
      <div class="guide-title">${esc(g.title)}</div>
      <div class="guide-desc">${esc(g.desc)}</div>
    </div>
  `).join('');
}

/* ── Budget Planner ── */
function renderBudget() {
  const grid = document.getElementById('budget-grid');
  if (!grid) return;
  grid.innerHTML = BUDGET_TIERS.map(t => `
    <div class="budget-card reveal" data-pct="${t.pct}">
      <div class="budget-tier">${esc(t.tier)}</div>
      <div class="budget-range">${esc(t.range)}</div>
      <div class="budget-label">${esc(t.label)}</div>
      <div class="budget-desc">${esc(t.desc)}</div>
      <div class="budget-bar"><div class="budget-fill" style="width:0%"></div></div>
    </div>
  `).join('');
}

/* ── Compare Content ── */
function renderCompareTab(tab) {
  const el = document.getElementById('compare-content');
  if (!el) return;
  const data = COMPARE_DATA[tab] || [];
  el.innerHTML = `
    <div class="laptop-grid">
      ${data.map(name => `
        <div class="glass-card" style="padding:20px;">
          <div class="laptop-card-img" style="height:120px;border-radius:var(--radius-sm);margin-bottom:14px;background:linear-gradient(135deg,#1a0533,#0a1628);display:flex;align-items:center;justify-content:center;">
            <div class="laptop-img-placeholder"></div>
          </div>
          <div class="laptop-name" style="font-size:.9rem;margin-bottom:8px;">${esc(name)}</div>
          <button class="btn btn-outline btn-sm" onclick="handleViewDetails('', '${esc(name)}')">Details via AI</button>
        </div>
      `).join('')}
    </div>
  `;
}

/* ── Brands ── */
function renderBrands() {
  const grid = document.getElementById('brand-grid');
  if (!grid) return;
  grid.innerHTML = BRANDS.map(b => `
    <div class="brand-card reveal" onclick="handleBrandClick('${esc(b.name)}')">
      <div class="brand-icon">${b.icon}</div>
      <div class="brand-name">${esc(b.name)}</div>
      <div class="brand-count">${esc(b.count)}</div>
    </div>
  `).join('');
}

function handleBrandClick(name) {
  scrollToAI();
  sendPromptToWidget(`Show me the best ${name} laptops available in India.`);
  showToast(`Exploring ${name} laptops…`);
}

/* ── Accessories ── */
function renderAccessories() {
  const grid = document.getElementById('accessories-grid');
  if (!grid) return;
  grid.innerHTML = ACCESSORIES.map(a => `
    <div class="acc-card reveal">
      <div class="acc-img">${a.icon}</div>
      <div class="acc-name">${esc(a.name)}</div>
      <div class="acc-price">${esc(a.price)}</div>
      <button class="btn btn-outline btn-sm"
        onclick="sendPromptToWidget('Best ${esc(a.name)} recommendations for laptops'); showToast('Asking AI about ${esc(a.name)}…')">
        Ask AI
      </button>
    </div>
  `).join('');
}

/* ============================================================
   4. SAVED LAPTOPS
   ============================================================ */

let savedSet = new Set(JSON.parse(localStorage.getItem('laptopgenie_saved') || '[]'));

function toggleSave(btn, idx) {
  if (savedSet.has(idx)) {
    savedSet.delete(idx);
    btn.textContent = '♡';
    btn.classList.remove('saved');
    showToast('Removed from saved laptops.', 'info');
  } else {
    savedSet.add(idx);
    btn.textContent = '♥';
    btn.classList.add('saved');
    showToast('Laptop saved! View in Saved Laptops.', 'success');
  }
  localStorage.setItem('laptopgenie_saved', JSON.stringify([...savedSet]));
  renderSaved();
}

function renderSaved() {
  const grid = document.getElementById('saved-grid');
  if (!grid) return;
  if (savedSet.size === 0) {
    grid.innerHTML = `<div class="empty-state glass-card"><p>♡ No saved laptops yet. Click the heart icon on any laptop card to save it here.</p></div>`;
    return;
  }
  const items = [...savedSet].map(i => TRENDING_LAPTOPS[i]).filter(Boolean);
  grid.innerHTML = items.map((l, i) => `
    <div class="laptop-card">
      <div class="laptop-card-img">
        <div class="laptop-img-placeholder"></div>
      </div>
      <div class="laptop-card-body">
        <div class="laptop-brand">${esc(l.brand)}</div>
        <div class="laptop-name">${esc(l.name)}</div>
        <div class="laptop-price">${esc(l.price)}</div>
        <button class="view-btn" style="margin-top:10px;width:100%;"
          onclick="handleViewDetails('${esc(l.brand)}','${esc(l.name)}')">Ask AI about this</button>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   5. SEARCH
   ============================================================ */

const searchInput  = document.getElementById('search-input');
const searchBtn    = document.getElementById('search-btn');
const searchResult = document.getElementById('search-results');

function performSearch(query) {
  if (!query || query.trim().length < 2) {
    searchResult.classList.remove('visible');
    return;
  }
  const q = query.toLowerCase();
  const matches = ALL_LAPTOPS.filter(l =>
    l.name.toLowerCase().includes(q) ||
    l.brand.toLowerCase().includes(q) ||
    (l.proc && l.proc.toLowerCase().includes(q))
  );
  if (matches.length === 0) {
    searchResult.innerHTML = `<div class="search-result-item">No results found for "<strong>${esc(query)}</strong>". Try asking the AI assistant.</div>`;
  } else {
    searchResult.innerHTML = matches.slice(0, 6).map(l => `
      <div class="search-result-item" onclick="handleViewDetails('${esc(l.brand)}','${esc(l.name)}')">
        <strong>${esc(l.brand)} ${esc(l.name)}</strong>
        ${l.price ? ` — <span style="color:var(--cyan)">${esc(l.price)}</span>` : ''}
      </div>
    `).join('');
  }
  searchResult.classList.add('visible');
}

if (searchInput) {
  searchInput.addEventListener('input', e => performSearch(e.target.value));
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchResult.classList.remove('visible');
    if (e.key === 'Enter') performSearch(e.target.value);
  });
}
if (searchBtn) searchBtn.addEventListener('click', () => performSearch(searchInput.value));

document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchResult.contains(e.target)) {
    searchResult.classList.remove('visible');
  }
});

/* ============================================================
   6. SIDEBAR & NAVIGATION
   ============================================================ */

const sidebar        = document.getElementById('sidebar');
const overlay        = document.getElementById('sidebar-overlay');
const menuToggle     = document.getElementById('menu-toggle');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (menuToggle)  menuToggle.addEventListener('click', () => sidebar.classList.contains('open') ? closeSidebar() : openSidebar());
if (overlay)     overlay.addEventListener('click', closeSidebar);

/* Active nav item on scroll */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-item[data-section]');

function updateActiveNav() {
  let current = '';
  sections.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (top <= 100) current = s.id;
  });
  navItems.forEach(n => {
    n.classList.toggle('active', n.dataset.section === current);
  });
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (window.innerWidth <= 768) closeSidebar();
  });
});

/* ============================================================
   7. THEME TOGGLE
   ============================================================ */

const themeToggle = document.getElementById('theme-toggle');
const html        = document.documentElement;

function setTheme(theme) {
  html.dataset.theme = theme;
  localStorage.setItem('laptopgenie_theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  document.getElementById('set-dark').classList.toggle('active', theme === 'dark');
  document.getElementById('set-light').classList.toggle('active', theme === 'light');
}

themeToggle.addEventListener('click', () => {
  setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
});

document.getElementById('set-dark').addEventListener('click',  () => setTheme('dark'));
document.getElementById('set-light').addEventListener('click', () => setTheme('light'));

/* Load saved theme */
const savedTheme = localStorage.getItem('laptopgenie_theme');
if (savedTheme) setTheme(savedTheme);
else themeToggle.textContent = '☀️';

/* ============================================================
   8. SCROLL REVEAL
   ============================================================ */

function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

/* ============================================================
   9. ANIMATED COUNTERS
   ============================================================ */

function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    if (el.dataset.done) return;
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    el.dataset.done = '1';
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(t * target).toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(step);
  });
}

/* ============================================================
   10. BUDGET BAR ANIMATION
   ============================================================ */

function animateBudgetBars() {
  document.querySelectorAll('.budget-card').forEach(card => {
    if (card.dataset.animated) return;
    const rect = card.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    card.dataset.animated = '1';
    const fill = card.querySelector('.budget-fill');
    const pct  = card.dataset.pct || 0;
    setTimeout(() => { if (fill) fill.style.width = pct + '%'; }, 200);
  });
}

/* ============================================================
   11. COMPARE TABS
   ============================================================ */

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCompareTab(btn.dataset.tab);
  });
});

/* ============================================================
   12. SCROLL-TO-TOP
   ============================================================ */

const scrollTopBtn = document.getElementById('scroll-top');
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============================================================
   13. NOTIFICATIONS
   ============================================================ */

document.getElementById('notif-btn').addEventListener('click', () => {
  const messages = [
    'New laptops added in Gaming category!',
    'Price drop alert: MacBook Air M3 🔥',
    'AI tip: Best ultrabooks under ₹1L',
  ];
  messages.forEach((m, i) => setTimeout(() => showToast(m, 'info'), i * 600));
  document.querySelector('.badge').style.display = 'none';
});

/* ============================================================
   14. SETTINGS ACTIONS
   ============================================================ */

document.getElementById('clear-saved').addEventListener('click', () => {
  savedSet.clear();
  localStorage.removeItem('laptopgenie_saved');
  renderSaved();
  showToast('Saved laptops cleared.', 'info');
  // Reset save buttons
  document.querySelectorAll('.laptop-card-save').forEach(btn => {
    btn.textContent = '♡';
    btn.classList.remove('saved');
  });
});

document.getElementById('reset-settings').addEventListener('click', () => {
  localStorage.clear();
  setTheme('dark');
  showToast('Settings reset to defaults.', 'success');
});

/* ============================================================
   15. SCROLL TO AI SECTION
   ============================================================ */

function scrollToAI() {
  const el = document.getElementById('ai-assistant');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ============================================================
   16. ANIMATIONS TOGGLE
   ============================================================ */

document.getElementById('anim-toggle').addEventListener('change', function () {
  document.body.style.setProperty('--transition', this.checked ? '0.3s cubic-bezier(.4,0,.2,1)' : '0s');
});

/* ============================================================
   17. SCROLL EVENT AGGREGATOR
   ============================================================ */

function onScroll() {
  updateActiveNav();
  revealOnScroll();
  animateCounters();
  animateBudgetBars();
  if (window.scrollY > 300) scrollTopBtn.classList.add('visible');
  else                       scrollTopBtn.classList.remove('visible');
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ============================================================
   18. LOADING SCREEN
   ============================================================ */

window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
    setTimeout(() => { if (ls) ls.remove(); }, 700);
    /* Initial reveal pass */
    revealOnScroll();
    animateCounters();
    animateBudgetBars();
    showToast('Welcome to LaptopGenie AI 🚀', 'success');
  }, 2200);
});

/* ============================================================
   19. INITIALISE
   ============================================================ */

(function init() {
  renderCategories();
  renderTrending();
  renderPrompts();
  renderGuide();
  renderBudget();
  renderCompareTab('recent');
  renderBrands();
  renderAccessories();
  renderSaved();
})();
