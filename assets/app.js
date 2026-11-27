'use strict';
/*
 * SAM VOLAILLE — données et petites interactions du site.
 * Pour changer une couveuse ou un prix : modifier PRODUCTS ou TARIFS ci-dessous.
 * Les deux pages (accueil et catalogue) se mettent à jour toutes seules.
 */

const WHATSAPP = '22373020233';
const TIKTOK = 'https://www.tiktok.com/@moustaphesam1';

const TYPES = {
  manual: { label: 'Manuelle', plural: 'Manuelles' },
  semi: { label: 'Semi-automatique', plural: 'Semi-automatiques' },
  auto: { label: 'Automatique', plural: 'Automatiques' },
};

/* Fiches couveuses. eggs = capacité (texte libre si besoin), from = « À partir de »,
   max = prix le plus haut quand le prix est une fourchette (ex. 250 000 à 300 000). */
const PRODUCTS = [
  { id: 'compact', type: 'manual', name: 'Modèle Compact', eggs: '300 œufs', price: 90000, from: true,
    img: 'images/3_400.jpeg', feats: ['Retournement manuel', 'Économique'] },
  { id: 'digital', type: 'semi', name: 'Contrôle Digital', eggs: 'Dès 150 œufs', price: 100000, from: true,
    img: 'images/1_400.jpeg', feats: ['Contrôle digital', 'Bon compromis'] },
  { id: 'auto200', type: 'auto', name: 'Automatique 200', eggs: '200 œufs', price: 200000,
    img: 'images/auto_200.jpeg', feats: ['Retournement automatique', 'Idéale pour démarrer'] },
  { id: 'auto400', type: 'auto', name: 'Automatique 400', eggs: '400 œufs', price: 250000, max: 300000,
    img: 'images/auto_400.jpeg', feats: ['Retournement automatique', 'Gain de temps'] },
  { id: 'auto500', type: 'auto', name: 'Automatique 500', eggs: '500 œufs', price: 300000, max: 400000,
    img: 'images/auto_500.jpeg', feats: ['Retournement automatique', 'Gain de temps'] },
  { id: 'auto600', type: 'auto', name: 'Automatique 600', eggs: '600 œufs', price: 300000, max: 400000,
    img: 'images/auto_600.jpeg', feats: ['Retournement automatique', 'Gain de temps'] },
  { id: 'auto800', type: 'auto', name: 'Automatique 800', eggs: '800 œufs', price: 300000, max: 450000,
    img: 'images/auto_800.jpeg', feats: ['Retournement automatique', 'Gain de temps'] },
  { id: 'auto1000', type: 'auto', name: 'Automatique 1 000', eggs: '1 000 œufs', price: 500000,
    img: 'images/1_1000.jpeg', feats: ['Retournement automatique', 'Gain de temps'] },
  { id: 'xl', type: 'auto', name: 'Grande capacité', eggs: 'Sur mesure', price: 600000, from: true,
    img: 'images/auto.jpeg', feats: ['Retournement automatique', 'Gros élevages'] },
  { id: 'auto2000a', type: 'auto', name: 'Automatique 2 000 · A', eggs: '2 000 œufs', price: 900000,
    img: 'images/image_a_2000.jpeg', feats: ['Retournement automatique', 'Gros élevages'] },
  { id: 'auto2000b', type: 'auto', name: 'Automatique 2 000 · B', eggs: '2 000 œufs', price: 900000,
    img: 'images/image_b_2000.jpeg', feats: ['Retournement automatique', 'Gros élevages'] },
  { id: 'auto2000c', type: 'auto', name: 'Automatique 2 000 · C', eggs: '2 000 œufs', price: 900000,
    img: 'images/image_c_2000.jpeg', feats: ['Retournement automatique', 'Gros élevages'] },
];

/* Fiches montrées sur l'accueil. */
const FEATURED = ['compact', 'auto600', 'auto1000'];

/* Tarifs 2026 : [nombre d'œufs, prix en FCFA, prix maximum si fourchette]. */
const TARIFS = {
  manual: [[300, 90000], [400, 110000], [500, 125000], [600, 150000], [1000, 200000]],
  semi: [[150, 100000], [200, 125000], [300, 150000], [400, 175000], [500, 200000]],
  auto: [[200, 200000], [300, 225000], [400, 250000, 300000], [500, 300000, 400000], [600, 300000, 400000], [700, 350000],
    [800, 300000, 450000], [900, 400000], [1000, 500000], [1200, 600000], [1400, 700000], [1500, 800000], [2000, 900000]],
};

/* ---------- Icônes (traits simples) ---------- */
const ICONS = {
  egg: '<path d="M12 3c-3.9 0-7 6-7 10.5A7 7 0 0 0 19 13.5C19 9 15.9 3 12 3z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-6a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5.2-3L3.5 15a1.6 1.6 0 0 1 2.7-1.7L8 15.5"/>',
  dial: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8v4H8z"/><path d="M9 15h.01M12 15h.01M15 15h.01M9 18h.01M12 18h.01M15 18h.01"/>',
  cycle: '<path d="M20 11a8 8 0 0 0-14.8-3.5M4 4v4h4M4 13a8 8 0 0 0 14.8 3.5M20 20v-4h-4"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.3 0-2.4-.5-3-1.5M12 6.5v11"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-5A8 8 0 1 1 21 12z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
};
const icon = (name, cls = 'ico') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>';
const FEAT_ICON = { 'Retournement manuel': 'hand', 'Contrôle digital': 'dial', 'Retournement automatique': 'cycle',
  'Gros élevages': 'factory', 'Économique': 'coin' };

/* ---------- Outils ---------- */
const fcfa = n => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');
const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const range = (min, max) => max ? `${fcfa(min)} à ${fcfa(max)}` : fcfa(min);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function card(p, i) {
  const message = `Bonjour SAM VOLAILLE, je suis intéressé(e) par la couveuse « ${p.name} » (${p.eggs}).`;
  return `<article class="card reveal" style="--i:${i % 4}" data-type="${p.type}">
    <button class="photo" type="button" data-zoom="${p.img}" data-caption="${esc(p.name)}" aria-label="Voir la photo en grand : ${esc(p.name)}">
      <img class="bg" src="${p.img}" alt="" loading="lazy" decoding="async">
      <img class="fg" src="${p.img}" alt="Couveuse ${esc(p.name)}, ${esc(p.eggs)}" loading="lazy" decoding="async">
      <span class="tag">${TYPES[p.type].label}</span>
      <span class="eggs">${icon('egg')} ${esc(p.eggs)}</span>
    </button>
    <div class="card-body">
      <h3>${esc(p.name)}</h3>
      <ul class="feats">${p.feats.map(f => `<li>${icon(FEAT_ICON[f] || 'check')}${esc(f)}</li>`).join('')}</ul>
      <div class="price-row"><span>${p.from ? 'À partir de' : p.max ? 'Prix selon options' : 'Prix indicatif'}</span>
        <span class="price${p.max ? ' price-range' : ''}">${range(p.price, p.max)}<small>FCFA</small></span></div>
      <a class="btn btn-wa btn-block" href="${wa(message)}" target="_blank" rel="noopener">${WA_SVG}<span>Commander sur WhatsApp</span></a>
    </div>
  </article>`;
}

/* ---------- Rendu ---------- */
document.querySelectorAll('[data-products]').forEach(grid => {
  const list = grid.dataset.products === 'featured'
    ? FEATURED.map(id => PRODUCTS.find(p => p.id === id))
    : PRODUCTS;
  grid.innerHTML = list.map(card).join('');
});

document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon, el.className || 'ico'); });
document.querySelectorAll('[data-wa-icon]').forEach(el => { el.outerHTML = WA_SVG; });
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa(a.dataset.wa || 'Bonjour SAM VOLAILLE, je souhaite avoir plus d’informations sur vos couveuses.');
  a.target = '_blank'; a.rel = 'noopener';
});
document.querySelectorAll('[data-tiktok]').forEach(a => { a.href = TIKTOK; a.target = '_blank'; a.rel = 'noopener'; });

/* Prix « à partir de » de chaque type (accueil) */
document.querySelectorAll('[data-from]').forEach(el => {
  el.textContent = fcfa(Math.min(...TARIFS[el.dataset.from].map(t => t[1]))) + ' FCFA';
});
const allPrices = Object.values(TARIFS).flat().map(t => t[1]);
document.querySelectorAll('[data-min-price]').forEach(el => { el.textContent = fcfa(Math.min(...allPrices)); });

/* Filtres du catalogue */
const chips = document.querySelectorAll('.chip[data-filter]');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
  document.querySelectorAll('.card[data-type]').forEach(c => {
    c.classList.toggle('is-hidden', chip.dataset.filter !== 'all' && c.dataset.type !== chip.dataset.filter);
  });
}));

/* Tableau des prix avec onglets */
const prices = document.querySelector('[data-prices]');
if (prices) {
  const tabs = prices.querySelectorAll('[role="tab"]');
  const body = prices.querySelector('tbody');
  const show = type => {
    tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === type)));
    body.innerHTML = TARIFS[type].map(([eggs, price, max]) => `<tr>
      <td>${fcfa(eggs)} œufs</td>
      <td>${range(price, max)} FCFA</td></tr>`).join('');
  };
  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.tab)));
  show('auto');
}

/* Vidéos : un bouton lance la lecture (rien n'est chargé avant) */
document.querySelectorAll('[data-video]').forEach(box => {
  const video = box.querySelector('video');
  const play = box.querySelector('.play');
  play.addEventListener('click', () => { play.classList.add('hidden'); video.controls = true; video.play(); });
  video.addEventListener('ended', () => play.classList.remove('hidden'));
});

/* Grande photo */
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo en grand');
lb.innerHTML = `<figure style="margin:0"><img alt=""><p></p></figure>
  <button class="close" type="button" aria-label="Fermer">${icon('close')}</button>`;
document.body.append(lb);
let back = null;
const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; if (back) back.focus(); };
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-zoom]');
  if (!btn) return;
  back = btn;
  lb.querySelector('img').src = btn.dataset.zoom;
  lb.querySelector('img').alt = btn.dataset.caption;
  lb.querySelector('p').textContent = btn.dataset.caption;
  lb.classList.add('open'); document.body.style.overflow = 'hidden';
  lb.querySelector('.close').focus();
});
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.close')) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });

/* Barre du haut : bordure au défilement */
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Apparition douce au défilement */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
