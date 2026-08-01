// Yıl
document.getElementById('year').textContent = new Date().getFullYear();

// Loader'ı DOM'dan kaldır (animasyon bitince)
const loader = document.getElementById('loader');
if (loader) {
  setTimeout(() => loader.remove(), 2100);
}

// Dil değiştirme (TR / EN)
const pageMeta = {
  tr: {
    title: "Rıfat Öztürk | Portfolyo",
    description: "Rıfat Öztürk - Yazılım Geliştirici Portfolyo",
  },
  en: {
    title: "Rıfat Öztürk | Portfolio",
    description: "Rıfat Öztürk - Software Developer Portfolio",
  },
};

function applyLang(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-tr][data-en]').forEach((el) => {
    const text = lang === 'en' ? el.dataset.en : el.dataset.tr;
    if (text) el.textContent = text;
  });

  document.querySelectorAll('[data-lang-block]').forEach((el) => {
    el.style.display = el.dataset.langBlock === lang ? '' : 'none';
  });

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  const meta = pageMeta[lang];
  if (meta) {
    document.title = meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', meta.description);
  }

  localStorage.setItem('lang', lang);
}

const savedLang = localStorage.getItem('lang') === 'en' ? 'en' : 'tr';
applyLang(savedLang);

document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// Mobil menü
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(isOpen));
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Kart / proje elemanlarına stagger reveal ekle
document.querySelectorAll('.focus-card, .project-card').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
  revealObserver.observe(el);
});

// Yukarı çık butonu
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    toTop?.classList.add('is-visible');
  } else {
    toTop?.classList.remove('is-visible');
  }
});
toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Nav arka planı: scroll'da hafif koyulaşsın
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    nav?.classList.add('is-scrolled');
  } else {
    nav?.classList.remove('is-scrolled');
  }
});
