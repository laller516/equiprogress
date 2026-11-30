// ----- Header: átmenet görgetéskor -----
const header = document.getElementById('header');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ----- Mobil menü -----
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  header.classList.toggle('menu-open', open);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    header.classList.remove('menu-open');
  });
});

// ----- Megjelenő elemek animációja -----
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// ----- Galéria lightbox -----
const galleryImages = [...document.querySelectorAll('.gallery-item img')];
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = (index + galleryImages.length) % galleryImages.length;
  const src = galleryImages[currentIndex];
  lbImg.src = src.src;
  lbImg.alt = src.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

galleryImages.forEach((img, i) => {
  img.closest('.gallery-item').addEventListener('click', () => openLightbox(i));
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lb-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox(currentIndex - 1);
});
lightbox.querySelector('.lb-next').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox(currentIndex + 1);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
});