/* ============================================================
   BLOOMÉ · ATELIER FLORAL — main.js
   ============================================================ */

/* ============================================================
   1. LAYOUT RESPONSIVO
   ============================================================ */
function applyLayout() {
  const w = innerWidth;

  const desktopNav  = document.getElementById('desktopNav');
  const ctaBtn      = document.getElementById('ctaBtn');
  const menuBtn     = document.getElementById('menuBtn');
  const heroGrid    = document.getElementById('heroGrid');
  const heroImg     = document.getElementById('heroImg');
  const heroStat3   = document.getElementById('heroStat3');
  const heroStat3Val= document.getElementById('heroStat3Val');
  const wGrid       = document.getElementById('weddingGrid');
  const aGrid       = document.getElementById('aboutGrid');
  const fBrand      = document.getElementById('footerBrand');
  const fNav        = document.getElementById('footerNav');
  const fNews       = document.getElementById('footerNewsletter');
  const fStats      = document.getElementById('footerStats');

  if (w >= 1024) {
    desktopNav.style.display    = 'flex';
    ctaBtn.style.display        = 'inline-flex';
    menuBtn.style.display       = 'none';
    heroGrid.style.gridTemplateColumns = '1fr 1fr';
    heroImg.style.display       = 'block';
    heroStat3.style.display     = 'block';
    heroStat3Val.style.display  = 'block';
    wGrid.style.gridTemplateColumns = '1fr 1fr';
    aGrid.style.gridTemplateColumns = '5fr 7fr';
    if (fBrand && fNav && fNews) {
      fBrand.parentElement.style.gridTemplateColumns = '5fr 3fr 4fr';
    }
    fStats.style.gridTemplateColumns = 'repeat(4, 1fr)';

  } else if (w >= 768) {
    desktopNav.style.display    = 'none';
    ctaBtn.style.display        = 'none';
    menuBtn.style.display       = 'grid';
    heroGrid.style.gridTemplateColumns = '1fr';
    heroImg.style.display       = 'none';
    heroStat3.style.display     = 'none';
    heroStat3Val.style.display  = 'none';
    wGrid.style.gridTemplateColumns = '1fr';
    aGrid.style.gridTemplateColumns = '1fr';
    if (fBrand && fNav && fNews) {
      fBrand.parentElement.style.gridTemplateColumns = '1fr 1fr';
    }
    fStats.style.gridTemplateColumns = 'repeat(4, 1fr)';

  } else {
    desktopNav.style.display    = 'none';
    ctaBtn.style.display        = 'none';
    menuBtn.style.display       = 'grid';
    heroGrid.style.gridTemplateColumns = '1fr';
    heroImg.style.display       = 'none';
    heroStat3.style.display     = 'none';
    heroStat3Val.style.display  = 'none';
    wGrid.style.gridTemplateColumns = '1fr';
    aGrid.style.gridTemplateColumns = '1fr';
    if (fBrand && fNav && fNews) {
      fBrand.parentElement.style.gridTemplateColumns = '1fr';
    }
    fStats.style.gridTemplateColumns = 'repeat(2, 1fr)';
  }
}
applyLayout();
window.addEventListener('resize', applyLayout);

/* ============================================================
   2. DADOS
   ============================================================ */
const collections = [
  { tag:'Rosas Premium',     title:'Roses de Damas',    desc:'Rosas importadas em camadas infinitas de pétalas.',                    img:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=900&q=80&auto=format&fit=crop' },
  { tag:'Buquês Românticos', title:"Lettre d'Amour",    desc:'Composição em rosa pó, lisianthus e folhagem prateada.',              img:'https://images.unsplash.com/photo-1469259943454-aa100abba749?w=900&q=80&auto=format&fit=crop' },
  { tag:'Flores Exóticas',   title:'Jardin Tropical',   desc:'Protea, anthurium e orquídeas em paleta intensa.',                   img:'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=900&q=80&auto=format&fit=crop' },
  { tag:'Arranjos Luxo',     title:'Maison Doré',       desc:'Arranjo escultural para mesa de jantar editorial.',                  img:'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=900&q=80&auto=format&fit=crop' },
  { tag:'Casamentos',        title:'Cérémonie',         desc:'Buquê de noiva em tons champagne e lavanda.',                       img:'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=900&q=80&auto=format&fit=crop' },
  { tag:'Flores Secas',      title:'Éternel',           desc:'Composição perene em palha de trigo e pampas.',                     img:'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80&auto=format&fit=crop' },
];

const products = [
  { id:1,  name:'Bouquet Aurore',   cat:'Buquês',       price:489,  tag:'Mais Vendido', tagColor:'#e9a4ac', img:'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=700&q=80&auto=format&fit=crop', desc:'Rosa pó, peônia e lisianthus' },
  { id:2,  name:'Roses de Damas',   cat:'Buquês',       price:680,  tag:'Premium',      tagColor:'#c9a86a', img:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700&q=80&auto=format&fit=crop', desc:'Rosas importadas, edição limitada' },
  { id:3,  name:'Jardin Tropical',  cat:'Arranjos',     price:520,  tag:'Novo',         tagColor:'#7a8966', img:'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700&q=80&auto=format&fit=crop', desc:'Protea, anthurium e orquídeas' },
  { id:4,  name:'Maison Doré',      cat:'Arranjos',     price:890,  tag:'Exclusivo',    tagColor:'#c9a86a', img:'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=700&q=80&auto=format&fit=crop', desc:'Arranjo escultural editorial' },
  { id:5,  name:'Éternel',          cat:'Flores Secas', price:320,  tag:'Presente',     tagColor:'#b48bc6', img:'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=700&q=80&auto=format&fit=crop', desc:'Pampas, palha e lavanda seca' },
  { id:6,  name:"Lettre d'Amour",   cat:'Buquês',       price:380,  tag:'Romântico',    tagColor:'#e9a4ac', img:'https://images.unsplash.com/photo-1469259943454-aa100abba749?w=700&q=80&auto=format&fit=crop', desc:'Rosa pó e folhagem prateada' },
  { id:7,  name:'Cérémonie',        cat:'Casamento',    price:1200, tag:'Casamento',    tagColor:'#d8c8e6', img:'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=700&q=80&auto=format&fit=crop', desc:'Buquê de noiva sob medida' },
  { id:8,  name:'Coffret Luxe',     cat:'Presentes',    price:420,  tag:'Presente',     tagColor:'#c9a86a', img:'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=700&q=80&auto=format&fit=crop', desc:'Caixa premium com flores secas' },
  { id:9,  name:'Primavera Rosa',   cat:'Buquês',       price:290,  tag:'Popular',      tagColor:'#e9a4ac', img:'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=80&auto=format&fit=crop', desc:'Tulipas, ranúnculos e frésia' },
  { id:10, name:'Botanica Verde',   cat:'Arranjos',     price:350,  tag:'Novo',         tagColor:'#7a8966', img:'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700&q=80&auto=format&fit=crop', desc:'Folhagem tropical e texturas' },
  { id:11, name:'Romance Violet',   cat:'Flores Secas', price:260,  tag:'Presente',     tagColor:'#b48bc6', img:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=700&q=80&auto=format&fit=crop', desc:'Lavanda, pampas e statice' },
  { id:12, name:'Atelier Gift Box', cat:'Presentes',    price:560,  tag:'Presente',     tagColor:'#c9a86a', img:'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=700&q=80&auto=format&fit=crop', desc:'Arranjo + cartão personalizado' },
];

const galleryImgs = [
  ['https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80&auto=format&fit=crop', 360],
  ['https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80&auto=format&fit=crop', 460],
  ['https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80&auto=format&fit=crop', 300],
  ['https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80&auto=format&fit=crop', 420],
  ['https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&q=80&auto=format&fit=crop', 340],
  ['https://images.unsplash.com/photo-1487070183336-b863922373d4?w=600&q=80&auto=format&fit=crop', 500],
  ['https://images.unsplash.com/photo-1509223197845-458d87318791?w=600&q=80&auto=format&fit=crop', 300],
  ['https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80&auto=format&fit=crop', 420],
];

const testimonials = [
  { n:'Helena R.',      r:'Noiva 2025',          t:'Receber o buquê foi como abrir uma carta. Não tenho palavras — só lágrimas felizes.',              i:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop' },
  { n:'Lucas M.',       r:'Aniversário da esposa', t:'O perfume entrou em casa antes do entregador. A Bloomé entende de afeto.',                         i:'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80&auto=format&fit=crop' },
  { n:'Studio Vértice', r:'Evento corporativo',   t:'Cenografia floral impecável, do mood board à última pétala. Recomendo de olhos fechados.',         i:'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=200&q=80&auto=format&fit=crop' },
];

/* ============================================================
   3. RENDER — COLEÇÕES
   ============================================================ */
function renderCollections() {
  const grid = document.getElementById('cardsGrid');
  if (!grid) return;

  collections.forEach(c => {
    const el = document.createElement('article');
    el.className = 'card-3d reveal';
    el.style.cssText = 'border-radius:28px;overflow:hidden;background:rgba(255,255,255,.62);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.75);padding:12px';
    el.innerHTML = `
      <div style="position:relative;overflow:hidden;border-radius:22px">
        <img src="${c.img}" alt="${c.title}" class="card-img" style="width:100%;height:280px;object-fit:cover;display:block"/>
        <span style="position:absolute;top:12px;left:12px;padding:5px 14px;border-radius:999px;background:rgba(255,255,255,.75);backdrop-filter:blur(10px);font-size:11px;text-transform:uppercase;letter-spacing:.18em;color:var(--ink);border:1px solid rgba(255,255,255,.8)">${c.tag}</span>
      </div>
      <div style="padding:16px 8px 8px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px">
        <div>
          <h4 class="font-display" style="font-size:1.5rem;line-height:1.1">${c.title}</h4>
          <p style="font-size:13px;color:rgba(43,36,31,.6);margin-top:6px">${c.desc}</p>
        </div>
        <a href="#loja" class="story-link" style="font-size:13px;text-decoration:none;color:var(--ink);white-space:nowrap">Ver →</a>
      </div>`;

    grid.appendChild(el);

    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      el.style.transform = `translateY(-6px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ============================================================
   4. RENDER — GALERIA
   ============================================================ */
function renderGallery() {
  const gal = document.getElementById('gallery');
  if (!gal) return;

  galleryImgs.forEach(([src, h]) => {
    const fig = document.createElement('figure');
    fig.className = 'reveal';
    fig.style.cssText = 'position:relative;overflow:hidden;border-radius:18px;cursor:pointer;margin:0';
    fig.innerHTML = `
      <img src="${src}" loading="lazy" style="width:100%;height:${h}px;object-fit:cover;display:block;transition:transform .8s cubic-bezier(.2,.8,.2,1)"/>
      <figcaption style="position:absolute;inset:0;opacity:0;transition:opacity .4s;background:linear-gradient(to top,rgba(43,36,31,.7) 0%,rgba(43,36,31,.1) 60%,transparent 100%);display:flex;align-items:flex-end;padding:16px">
        <span class="font-display" style="color:#fbf6ee;font-size:1.1rem">Bloomé · diário</span>
      </figcaption>`;

    const img     = fig.querySelector('img');
    const caption = fig.querySelector('figcaption');
    fig.addEventListener('mouseenter', () => { img.style.transform = 'scale(1.1)'; caption.style.opacity = '1'; });
    fig.addEventListener('mouseleave', () => { img.style.transform = '';           caption.style.opacity = '0'; });

    gal.appendChild(fig);
  });
}

/* ============================================================
   5. RENDER — DEPOIMENTOS
   ============================================================ */
function renderTestimonials() {
  const tEl = document.getElementById('testimonials');
  if (!tEl) return;

  testimonials.forEach(p => {
    const div = document.createElement('div');
    div.className = 'reveal';
    div.style.cssText = 'background:rgba(255,255,255,.58);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.75);border-radius:28px;padding:28px;display:flex;flex-direction:column;gap:20px;transition:transform .4s';
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:14px">
        <img src="${p.i}" style="width:52px;height:52px;border-radius:50%;object-fit:cover" alt="${p.n}"/>
        <div>
          <div class="font-display" style="font-size:1.2rem;line-height:1.2">${p.n}</div>
          <div style="font-size:12px;color:rgba(43,36,31,.55)">${p.r}</div>
        </div>
        <div style="margin-left:auto;color:var(--gold);font-size:12px;letter-spacing:2px">★★★★★</div>
      </div>
      <p style="color:rgba(43,36,31,.78);line-height:1.7;font-size:14px">"${p.t}"</p>`;

    div.addEventListener('mouseenter', () => { div.style.transform = 'translateY(-4px)'; });
    div.addEventListener('mouseleave', () => { div.style.transform = ''; });

    tEl.appendChild(div);
  });
}

/* ============================================================
   6. RENDER — PRODUTOS
   ============================================================ */
function renderProducts(cat) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = cat === 'Todos' ? products : products.filter(p => p.cat === cat);

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.innerHTML = `
      <div style="position:relative;overflow:hidden;height:300px">
        <img src="${p.img}" alt="${p.name}" class="card-img" style="width:100%;height:100%;object-fit:cover;display:block"/>
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(43,36,31,.4) 100%)"></div>
        <span class="product-badge" style="background:${p.tagColor};color:#fff">${p.tag}</span>
        <div style="position:absolute;bottom:14px;left:14px;right:14px;display:flex;align-items:flex-end;justify-content:space-between">
          <div style="color:#fff">
            <div style="font-size:11px;opacity:.8;text-transform:uppercase;letter-spacing:.15em">${p.cat}</div>
            <div class="font-display" style="font-size:1.3rem;line-height:1.1;margin-top:2px">${p.name}</div>
          </div>
        </div>
      </div>
      <div style="padding:16px">
        <p style="font-size:13px;color:rgba(43,36,31,.6);margin-bottom:14px">${p.desc}</p>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span class="font-display" style="font-size:1.6rem;background:linear-gradient(120deg,#a87148,#c9a86a);-webkit-background-clip:text;background-clip:text;color:transparent">
            R$ ${p.price.toLocaleString('pt-BR')}
          </span>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id})" title="Adicionar à cesta">+</button>
        </div>
      </div>`;

    grid.appendChild(card);

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      card.style.transform = `translateY(-8px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

function filterProducts(btn, cat) {
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
  // Re-aciona o reveal do GSAP nos novos cards
  setTimeout(() => {
    document.querySelectorAll('#productsGrid .reveal').forEach(el => {
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
    });
  }, 80);
}

/* ============================================================
   7. CARRINHO
   ============================================================ */
let cart = {};

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart[id] ? cart[id].qty++ : (cart[id] = { ...product, qty: 1 });
  updateCartUI();
  showToast(`🌸 ${product.name} adicionado!`);
}

function removeFromCart(id) {
  delete cart[id];
  updateCartUI();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartUI();
}

function updateCartUI() {
  const items = Object.values(cart);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  // Badge
  const badge = document.getElementById('cartBadge');
  badge.style.display = count > 0 ? 'grid' : 'none';
  badge.textContent   = count;

  // Visibilidade
  const emptyEl   = document.getElementById('cartEmpty');
  const itemsEl   = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  const empty     = items.length === 0;

  emptyEl.style.display   = empty ? 'block' : 'none';
  itemsEl.style.display   = empty ? 'none'  : 'block';
  summaryEl.style.display = empty ? 'none'  : 'block';

  // Itens
  itemsEl.innerHTML = '';
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" style="width:64px;height:64px;border-radius:14px;object-fit:cover;flex-shrink:0" alt="${item.name}"/>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.name}</div>
        <div style="font-size:12px;color:rgba(43,36,31,.55);margin-top:2px">${item.cat}</div>
        <div class="font-display" style="font-size:1.05rem;margin-top:6px;color:var(--olived)">R$ ${(item.price * item.qty).toLocaleString('pt-BR')}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px">
        <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        <span style="font-size:13px;font-weight:600">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <button onclick="removeFromCart(${item.id})" style="width:22px;height:22px;border:none;background:none;cursor:pointer;font-size:14px;color:rgba(43,36,31,.35);margin-top:2px" title="Remover">✕</button>
      </div>`;
    itemsEl.appendChild(div);
  });

  // Totais
  document.getElementById('cartSubtotal').textContent = `R$ ${total.toLocaleString('pt-BR')}`;
  document.getElementById('cartTotal').textContent    = `R$ ${total.toLocaleString('pt-BR')}`;
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function showToast(msg) {
  const t = document.getElementById('cartToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

/* ============================================================
   8. NAVBAR — scroll + menu mobile
   ============================================================ */
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20));

  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'block' : 'none';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => { mobileMenu.style.display = 'none'; });
  });
}

/* ============================================================
   9. PÉTALAS CAINDO
   ============================================================ */
const petalColors = [
  ['#f4ccd1','#e9a4ac'],
  ['#d8c8e6','#b48bc6'],
  ['#efe2cf','#c9a86a'],
  ['#fbe1e4','#f4ccd1'],
  ['#f0e8d8','#d8c8e6'],
];

function makePetalSVG(c1, c2) {
  return `<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 1 C16 4 20 8 11 21 C2 8 6 4 11 1Z" fill="${c1}"/><path d="M11 4 C14 7 16 10 11 18 C6 10 8 7 11 4Z" fill="${c2}" opacity=".7"/></svg>`;
}

function spawnPetal() {
  const petalLayer = document.getElementById('petalLayer');
  const p = document.createElement('div');
  p.className = 'petal';
  const [a, b] = petalColors[Math.floor(Math.random() * petalColors.length)];
  p.innerHTML = makePetalSVG(a, b);
  const size = 12 + Math.random() * 22;
  const dur  = 9  + Math.random() * 10;
  p.style.left      = Math.random() * 100 + 'vw';
  p.style.transform = `scale(${size / 22})`;
  p.style.opacity   = String(.5 + Math.random() * .4);
  p.style.animation = `fall ${dur}s linear forwards, sway ${3 + Math.random() * 3}s ease-in-out infinite alternate`;
  petalLayer.appendChild(p);
  setTimeout(() => p.remove(), dur * 1000 + 200);
}

function initPetals() {
  const isMob = matchMedia('(max-width:768px)').matches;
  setInterval(spawnPetal, isMob ? 1100 : 580);
  for (let i = 0; i < 8; i++) setTimeout(spawnPetal, i * 280);
}

/* ============================================================
   10. ESTRELAS DO RODAPÉ
   ============================================================ */
function spawnFooterStar() {
  const c = document.getElementById('starsContainer');
  if (!c) return;
  const star = document.createElement('div');
  const size = 2 + Math.random() * 4;
  star.style.cssText = `
    position:absolute;
    left:${Math.random() * 100}%;
    top:${10 + Math.random() * 70}%;
    width:${size}px; height:${size}px;
    border-radius:50%;
    background:rgba(249,230,160,${.4 + Math.random() * .5});
    animation:starsFloat ${2 + Math.random() * 3}s ease-in-out infinite;
    animation-delay:${Math.random() * 3}s`;
  c.appendChild(star);
}

function initFooterStars() {
  for (let i = 0; i < 30; i++) spawnFooterStar();
}

/* ============================================================
   11. RASTRO DO CARRINHO (PÉTALAS)
   ============================================================ */
const trailColors = ['#f4ccd1','#e9a4ac','#d8c8e6','#efe2cf','#c9a86a','#fce0e4'];

function spawnTrail() {
  const cartEl = document.getElementById('cartEl');
  const trailContainer = document.getElementById('trailContainer');
  if (!cartEl || !trailContainer) return;

  const rect = cartEl.getBoundingClientRect();
  const fr   = trailContainer.closest('.footer-road').getBoundingClientRect();
  if (rect.left < -320 || rect.left > innerWidth + 60) return;

  const rx  = rect.left - fr.left + 20 + Math.random() * 80;
  const ry  = fr.height - 70 + Math.random() * 25;
  const el  = document.createElement('div');
  el.className = 'trail-el';
  const size    = 6  + Math.random() * 16;
  const col     = trailColors[Math.floor(Math.random() * trailColors.length)];
  const isRound = Math.random() > .5;
  el.style.cssText = `
    left:${rx}px; top:${ry}px;
    width:${size}px; height:${size}px;
    background:${col};
    ${isRound ? 'border-radius:50%;' : 'border-radius:50% 0 50% 50%;'}
    opacity:.92;
    animation:trailRise ${1.8 + Math.random()}s ease-out forwards;
    animation-delay:${Math.random() * .2}s`;
  trailContainer.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function initCartTrail() {
  setInterval(spawnTrail, 200);
}

/* ============================================================
   12. GSAP — SCROLL REVEAL + PARALLAX
   ============================================================ */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  function revealAll() {
    gsap.utils.toArray('.reveal').forEach(el => {
      if (el.style.opacity === '1') return;
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
    });
  }

  revealAll();
  setTimeout(revealAll, 200); // re-run após render de produtos

  // Parallax nas flores flutuantes do hero
  gsap.to('.float-slow', {
    yPercent: -8, ease: 'none',
    scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* ============================================================
   13. INICIALIZAÇÃO
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderCollections();
  renderGallery();
  renderTestimonials();
  renderProducts('Todos');
  initNav();
  initPetals();
  initFooterStars();
  initCartTrail();
  initGSAP();
});
