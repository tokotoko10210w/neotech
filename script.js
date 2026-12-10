const products = [
  {
    id: "ezviz-h3c",
    brand: "EZVIZ",
    name: "EZVIZ H3C Wi-Fi კამერა",
    model: "CS-H3C-R100-1K2WFL · 2.8 mm",
    price: 144,
    mp: 2,
    category: ["outdoor", "wifi"],
    badge: "Wi-Fi • ბიუჯეტური",
    badgeType: "popular",
    type: "გარე / Bullet",
    image: "https://s3.iserv.ge/svc-tarifebi/products/286dc5306f3a8815676cdf1266fbd9a3.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122298/video-kamera-ezviz-wifi-bullet-cs-h3c-r100-1k2wfl-2-8mm",
    description: "გარე მონტაჟისთვის განკუთვნილი Wi-Fi Bullet კამერა. H3C სერიის ოფიციალური მონაცემებით, კამერა იღებს Full HD 1080p ვიდეოს და აქვს 30 მეტრამდე ინფრაწითელი ღამის ხედვა; ზუსტი ფუნქციები SKU-ვერსიით გადაამოწმე.",
    specs: [["გარჩევადობა", "2 MP / Full HD"], ["კავშირი", "Wi-Fi 2.4 GHz"], ["ღამის ხედვა", "IR — 30 მ-მდე"], ["კორპუსი", "Bullet / გარე"]],
    search: "ezviz h3c wifi 2mp full hd outdoor 30m ir"
  },
  {
    id: "hikvision-turret-4mp",
    brand: "HIKVISION",
    name: "Hikvision Smart Hybrid Light Turret",
    model: "DS-2CD1343G2-LIUF · 4 mm · 4 MP",
    price: 266,
    mp: 4,
    category: ["outdoor", "hybrid"],
    badge: "4 MP • Hybrid Light",
    badgeType: "popular",
    type: "გარე / Turret",
    image: "https://s3.iserv.ge/svc-tarifebi/products/4bab1a72927ee7de48e52e24b090ece4.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122409/kamera-ds-2cd1343g2-liuf-4mm-4mp-turret-smart-hybrid-light",
    description: "4 MP Turret კამერა Smart Hybrid Light განათებით. მწარმოებლის მონაცემებით, აქვს ადამიანის/ავტომობილის ამოცნობა, ჩაშენებული მიკროფონი და IP67 დაცვა; microSD მხარდაჭერა მოდელის კონფიგურაციაზეა დამოკიდებული.",
    specs: [["გარჩევადობა", "4 MP · 2560×1440"], ["ობიექტივი", "4 mm"], ["განათება", "Smart Hybrid Light"], ["დაცვა", "IP67 · მიკროფონი"]],
    search: "hikvision turret 4mp 4mm hybrid light microphone ip67"
  },
  {
    id: "hikvision-bullet-2mp",
    brand: "HIKVISION",
    name: "Hikvision Smart Hybrid Light Bullet",
    model: "DS-2CD1023G2-LIUF/SL · 2.8 mm · 2 MP",
    price: 298,
    mp: 2,
    category: ["outdoor", "hybrid"],
    badge: "2 MP • 30 მ ღამის ხედვა",
    badgeType: "",
    type: "გარე / Bullet",
    image: "https://s3.iserv.ge/svc-tarifebi/products/50774589383c8b4ca1c05260e85250c1.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122425/kamera-ip-hikvision-ds-2cd1023g2-liuf-sl-2-8mm-2mp-bullet-ir-wl30m-hybrid-light-mic-sdcard",
    description: "2 MP გარე Bullet IP კამერა 2.8 mm ობიექტივით. Smart Hybrid Light აერთიანებს ინფრაწითელ და თეთრ განათებას; მწარმოებლის სპეციფიკაციაში მითითებულია ორმხრივი აუდიო და microSD ბარათის მხარდაჭერა.",
    specs: [["გარჩევადობა", "2 MP"], ["ობიექტივი", "2.8 mm"], ["ღამის ხედვა", "IR / თეთრი LED — 30 მ"], ["დაცვა", "IP67 · ორმხრივი აუდიო"]],
    search: "hikvision bullet 2mp 2.8mm hybrid light 30m audio sd"
  },
  {
    id: "hikvision-cube-4mp",
    brand: "HIKVISION",
    name: "Hikvision AcuSense Cube კამერა",
    model: "DS-2CD2443G2-IW · 2.8 mm · 4 MP",
    price: 350,
    mp: 4,
    category: ["indoor", "wifi"],
    badge: "AcuSense • 2-way audio",
    badgeType: "popular",
    type: "შიდა / Cube",
    image: "https://s3.iserv.ge/svc-tarifebi/products/a1f184cd4b992350ecafa544c9c5b7a6.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122445/kamera-ip-hikvision-ds-2cd2443g2-iw-2-8mm-w-acusense-twowayaudio",
    description: "კომპაქტური 4 MP Cube კამერა AcuSense ტექნოლოგიით. Hikvision-ის ოფიციალური მონაცემებით, სისტემა ადამიანისა და ავტომობილის ობიექტებს არჩევს და მხარს უჭერს ჩაშენებულ ორმხრივ აუდიოს.",
    specs: [["გარჩევადობა", "4 MP · 2560×1440"], ["ობიექტივი", "2.8 mm"], ["კავშირი", "Wi-Fi 2.4 GHz"], ["აუდიო", "ორმხრივი საუბარი"]],
    search: "hikvision acusense cube 4mp audio indoor"
  },
  {
    id: "hikvision-bullet-6mp",
    brand: "HIKVISION",
    name: "Hikvision 6 MP Hybrid Light Bullet",
    model: "DS-2CD1063G2-LIU · 4 mm · 6 MP",
    price: 309,
    mp: 6,
    category: ["outdoor", "hybrid"],
    badge: "6 MP • მაღალი დეტალიზაცია",
    badgeType: "popular",
    type: "გარე / Bullet",
    image: "https://s3.iserv.ge/svc-tarifebi/products/8beea39ae7a7668799697e8fa1908511.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122568/kamera-hikvision-ds-2cd1063g2-liu-4mm-ip-6mp-bullet",
    description: "6 MP გარე ქსელური Bullet კამერა Smart Hybrid Light განათებით. Hikvision-ის მონაცემებით, აქვს ადამიანის/ავტომობილის ამოცნობა, IP67 დაცვა და H.265+ ვიდეოკომპრესია.",
    specs: [["გარჩევადობა", "6 MP"], ["ობიექტივი", "4 mm"], ["განათება", "Smart Hybrid Light"], ["დაცვა", "IP67 · H.265+"]],
    search: "hikvision bullet 6mp 4mm hybrid light ip67"
  },
  {
    id: "hikvision-dome-4mp",
    brand: "HIKVISION",
    name: "Hikvision AcuSense Hybrid Light Dome",
    model: "DS-2CD2143G2-LIS2U · 2.8 mm · 4 MP · Black",
    price: 556,
    mp: 4,
    category: ["outdoor", "hybrid"],
    badge: "4 MP • AcuSense",
    badgeType: "",
    type: "გარე / Dome",
    image: "https://s3.iserv.ge/svc-tarifebi/products/838d6ed7fca84706baddb8decf01cfc3.jpg",
    source: "https://tarifi.ge/electronics/neotech/product/122443/kamera-ip-hikvision-ds-2cd2143g2-lis2u-2-8mm-o-std-black",
    description: "4 MP ფიქსირებული Dome კამერა AcuSense და Smart Hybrid Light ტექნოლოგიებით. მწარმოებლის მონაცემებით, არჩევს ადამიანს და ავტომობილს, აქვს ორმაგი ჩაშენებული მიკროფონი და IP67/IK10 დაცვა.",
    specs: [["გარჩევადობა", "4 MP"], ["ობიექტივი", "2.8 mm"], ["ჭკვიანი ანალიტიკა", "AcuSense"], ["დაცვა", "IP67 · IK10"]],
    search: "hikvision dome 4mp acusense hybrid light dual microphone ip67 ik10 black"
  }
];

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('productModal');
let activeFilter = 'all';

function formatPrice(value) {
  return new Intl.NumberFormat('ka-GE').format(value);
}

function cardTemplate(product) {
  const badgeClass = product.badgeType ? ` ${product.badgeType}` : '';
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <span class="product-badge${badgeClass}">${product.badge}</span>
        <span class="product-type">${product.type}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/camera-placeholder.svg';" />
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-model">${product.model}</div>
        <p class="product-description">${product.description}</p>
        <div class="spec-chips">${product.specs.slice(0,3).map(spec => `<span class="spec-chip">${spec[1]}</span>`).join('')}</div>
        <div class="card-bottom">
          <div><span class="price-label">მითითებული ფასი</span><div class="price-value">${formatPrice(product.price)}<small>₾</small></div></div>
          <button class="details-button" data-details="${product.id}">დეტალები <span>↗</span></button>
        </div>
        <div class="source-caption">ფოტო და ფასი: <a href="${product.source}" target="_blank" rel="noopener">წყაროს ნახვა</a></div>
      </div>
    </article>`;
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase('ka-GE');
  let list = products.filter(product => {
    const text = `${product.brand} ${product.name} ${product.model} ${product.description} ${product.search}`.toLocaleLowerCase('ka-GE');
    const queryMatch = !query || text.includes(query);
    const filterMatch = activeFilter === 'all' || product.category.includes(activeFilter);
    return queryMatch && filterMatch;
  });
  switch (sortSelect.value) {
    case 'price-low': list.sort((a,b) => a.price-b.price); break;
    case 'price-high': list.sort((a,b) => b.price-a.price); break;
    case 'mp-high': list.sort((a,b) => b.mp-a.mp); break;
  }
  return list;
}

function renderProducts() {
  const visible = getVisibleProducts();
  grid.innerHTML = visible.map(cardTemplate).join('');
  resultCount.textContent = visible.length;
  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
}

function openProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalImage').alt = product.name;
  document.getElementById('modalImage').onerror = function(){this.onerror=null;this.src='assets/camera-placeholder.svg';};
  document.getElementById('modalTag').textContent = `${product.brand} • ${product.type}`;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalModel').textContent = product.model;
  document.getElementById('modalPrice').textContent = `${formatPrice(product.price)} ₾`;
  document.getElementById('modalDescription').textContent = product.description;
  document.getElementById('modalSpecs').innerHTML = product.specs.map(spec => `<div class="modal-spec"><b>${spec[0]}</b><span>${spec[1]}</span></div>`).join('');
  document.getElementById('modalSource').href = product.source;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-details]');
  if (button) openProduct(button.dataset.details);
});
searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);
document.querySelectorAll('.filter-chip').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-chip.active')?.classList.remove('active');
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});
document.getElementById('clearFilters').addEventListener('click', () => {
  searchInput.value = '';
  activeFilter = 'all';
  sortSelect.value = 'featured';
  document.querySelector('.filter-chip.active')?.classList.remove('active');
  document.querySelector('[data-filter="all"]').classList.add('active');
  renderProducts();
});
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
const menuToggle = document.getElementById('menuToggle');
menuToggle.addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

renderProducts();
