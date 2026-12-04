
'use strict';
const $ = (sel,root=document)=>root.querySelector(sel);
const $$ = (sel,root=document)=>Array.from(root.querySelectorAll(sel));
let state = { data:null, currentCategory:'All', heroIndex:0, heroTimer:null };

const gridClass = (index, category) => {
  if (category === 'Real Estate' && index % 4 === 0) return 'gallery-card wide';
  if (['Travel','Sports'].includes(category) && index % 3 === 0) return 'gallery-card tall';
  return 'gallery-card';
};

function renderHero(data){
  const media = $('#heroMedia');
  media.innerHTML = '';
  const images = data.site.heroImages || [];
  images.forEach((src, idx) => {
    const figure = document.createElement('div');
    figure.className = 'hero-slide' + (idx === 0 ? ' is-active' : '');
    const img = document.createElement('img');
    img.src = src;
    img.alt = data.site.heroLabels?.[idx] || 'Featured work';
    img.loading = idx === 0 ? 'eager' : 'lazy';
    figure.appendChild(img);
    media.appendChild(figure);
  });
  $('#heroTagline').textContent = data.site.tagline || '';
  $('#availabilityText').textContent = data.site.availability || '';
  $('#heroLabel').textContent = data.site.heroLabels?.[0] || '';
  if (images.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    state.heroTimer = setInterval(() => {
      const slides = $$('.hero-slide', media);
      slides[state.heroIndex].classList.remove('is-active');
      state.heroIndex = (state.heroIndex + 1) % slides.length;
      slides[state.heroIndex].classList.add('is-active');
      $('#heroLabel').textContent = data.site.heroLabels?.[state.heroIndex] || '';
    }, 4200);
  }
}

function renderFilters(data){
  const categories = ['All', ...new Set((data.photos || []).map(item => item.category))];
  const filterBar = $('#filterBar');
  filterBar.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-chip' + (cat === state.currentCategory ? ' is-active' : '');
    btn.type = 'button';
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.currentCategory = cat;
      $$('.filter-chip', filterBar).forEach(chip => chip.classList.toggle('is-active', chip.textContent === cat));
      renderGallery(data);
    });
    filterBar.appendChild(btn);
  });
}

function openLightbox(item){
  $('#lightboxImage').src = item.src;
  $('#lightboxImage').alt = item.alt || item.title || 'Portfolio image';
  $('#lightboxTitle').textContent = item.title || '';
  $('#lightboxDescription').textContent = item.description || '';
  $('#lightbox').showModal();
}

function renderGallery(data){
  const grid = $('#galleryGrid');
  grid.innerHTML = '';
  const items = (data.photos || []).filter(item => state.currentCategory === 'All' || item.category === state.currentCategory);
  items.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = gridClass(idx, item.category);
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || item.title || '';
    img.loading = 'lazy';
    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';
    overlay.innerHTML = `<small>${item.category}</small><strong>${item.title || ''}</strong><p>${item.description || ''}</p>`;
    card.append(img, overlay);
    card.addEventListener('click', () => openLightbox(item));
    grid.appendChild(card);
  });
}

function renderServices(data){
  const wrap = $('#serviceGrid');
  wrap.innerHTML = '';
  (data.services || []).forEach(service => {
    const card = document.createElement('article');
    card.innerHTML = `<h3>${service.title}</h3><p>${service.text}</p>`;
    wrap.appendChild(card);
  });
}

function renderAbout(data){
  $('#aboutIntro').textContent = data.about?.intro || '';
  $('#aboutBody').textContent = data.about?.body || '';
  $('#aboutLocation').textContent = data.about?.location || '';

  const experienceList = $('#experienceList');
  experienceList.innerHTML = '';
  (data.experience || []).forEach(item => {
    const div = document.createElement('div');
    div.className = 'stack-item';
    div.innerHTML = `<strong>${item.company}</strong><span>${item.role}</span><p>${item.period}</p>`;
    experienceList.appendChild(div);
  });

  const gearList = $('#gearList');
  gearList.innerHTML = '';
  (data.gear || []).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    gearList.appendChild(li);
  });
}

function renderContact(data){
  const email = data.contact?.email || '';
  const whatsapp = (data.contact?.whatsapp || '').replace(/\D/g,'');
  const pdf = data.contact?.portfolioPdf || '#';
  $('#emailLink').href = `mailto:${email}`;
  $('#whatsappLink').href = `https://wa.me/${whatsapp}`;
  $('#portfolioPdfHero').href = pdf;
  $('#portfolioPdfHero').setAttribute('download','');
  $('#portfolioPdfContact').href = pdf;
  $('#portfolioPdfContact').setAttribute('download','');
}

function initMenu(){
  const button = $('.menu-toggle');
  const nav = $('.site-nav');
  button.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
  $$('.site-nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  }));
}

function initLightbox(){
  const dialog = $('#lightbox');
  $('#lightboxClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    $('#lightboxImage').src = '';
  });
}

fetch('portfolio.json')
  .then(r => r.json())
  .then(data => {
    state.data = data;
    renderHero(data);
    renderFilters(data);
    renderGallery(data);
    renderServices(data);
    renderAbout(data);
    renderContact(data);
    initMenu();
    initLightbox();
    $('#year').textContent = new Date().getFullYear();
  })
  .catch(err => {
    console.error(err);
    document.body.innerHTML = '<main style="padding:40px;font-family:Arial;background:#0b0d0f;color:#fff">Portfolio data could not be loaded. Please upload all files, including portfolio.json, to your GitHub Pages repository.</main>';
  });
