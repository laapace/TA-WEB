// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('navbar-scrolled');
    else navbar.classList.remove('navbar-scrolled');
  });
}

// ===== Mobile menu =====
const menuBtn = document.getElementById('menu-open');
const menuCloseBtn = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
}
if (menuCloseBtn && mobileMenu) {
  menuCloseBtn.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
  });
}

// ===== Gold particles background =====
const particleContainer = document.getElementById('gold-particles');
if (particleContainer) {
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 2 + Math.random() * 4;
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.animationDelay = `${Math.random() * 15}s`;
    p.style.animationDuration = `${12 + Math.random() * 8}s`;
    particleContainer.appendChild(p);
  }
}

// ===== Scroll reveal (IntersectionObserver) =====
const revealEls = document.querySelectorAll('.reveal, .divider-line');
if (revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '-50px' }
  );
  revealEls.forEach((el) => observer.observe(el));
}

// ===== FAQ accordion (Kontak page) =====
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const icon = item.querySelector('.faq-icon');
  btn?.addEventListener('click', () => {
    const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';
    document.querySelectorAll('.faq-answer').forEach((a) => (a.style.maxHeight = '0px'));
    document.querySelectorAll('.faq-icon').forEach((ic) => ic.classList.remove('rotate-180'));
    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      icon.classList.add('rotate-180');
    }
  });
});

// ===== Koleksi filter (Koleksi page) =====
const filterBtns = document.querySelectorAll('.filter-btn');
const catalogItems = document.querySelectorAll('.catalog-item');
if (filterBtns.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('filter-active'));
      btn.classList.add('filter-active');
      const cat = btn.dataset.category;
      let visibleCount = 0;
      catalogItems.forEach((item) => {
        const cats = item.dataset.categories.split(',');
        const show = cat === 'Semua' || cats.includes(cat);
        item.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });
      const emptyState = document.getElementById('empty-state');
      if (emptyState) emptyState.classList.toggle('hidden', visibleCount !== 0);
    });
  });
}

// ===== Contact form (Kontak page) =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Terima kasih! Kami akan menghubungi Anda via WhatsApp dalam 1x24 jam.');
    contactForm.reset();
  });
}
