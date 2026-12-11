'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menuToggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  document.body.classList.add('motion-ready');
}

const track = document.querySelector('.gallery-track');
function scrollGallery(direction) {
  const distance = track.querySelector('.gallery-item').getBoundingClientRect().width + 22;
  track.scrollBy({ left: direction * distance, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
document.querySelector('#gallery-prev').addEventListener('click', () => scrollGallery(-1));
document.querySelector('#gallery-next').addEventListener('click', () => scrollGallery(1));

const lightbox = document.querySelector('.lightbox');
const items = Array.from(document.querySelectorAll('.gallery-item'));
const lightboxImage = document.querySelector('#lightbox-image');
let activeIndex = 0;
let returnFocus;
function showImage(index) {
  activeIndex = (index + items.length) % items.length;
  const item = items[activeIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
  document.querySelector('#lightbox-caption').textContent = item.dataset.caption;
  document.querySelector('#lightbox-count').textContent = `${activeIndex + 1} / ${items.length}`;
}
items.forEach((item, index) => item.addEventListener('click', () => {
  if (typeof lightbox.showModal !== 'function') { window.open(item.dataset.full, '_blank', 'noopener'); return; }
  returnFocus = item; showImage(index); lightbox.showModal(); document.body.classList.add('modal-open');
}));
document.querySelector('#lightbox-close').addEventListener('click', () => lightbox.close());
document.querySelector('#lightbox-prev').addEventListener('click', () => showImage(activeIndex - 1));
document.querySelector('#lightbox-next').addEventListener('click', () => showImage(activeIndex + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(activeIndex - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); showImage(activeIndex + 1); }
});
lightbox.addEventListener('close', () => { document.body.classList.remove('modal-open'); returnFocus?.focus({ preventScroll: true }); });
document.querySelector('#copyright-year').textContent = new Date().getFullYear();
