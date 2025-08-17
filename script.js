window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

function animateCounter(el) {
  let target = +el.getAttribute('data-target');
  let count = 0;
  let increment = target / 100; // kecepatan hitung
  let duration = 1000; // 1 detik
  let stepTime = duration / (target / increment);

  let counter = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(counter);
    }
    el.textContent =
      target >= 1000
        ? Math.floor(count).toLocaleString() +
          (el.dataset.target >= 1000 ? '+' : '')
        : Math.floor(count);
  }, stepTime);
}

// Observer supaya animasi baru jalan saat terlihat
let statsSection = document.querySelector('.stats');
let observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      statsSection.classList.add('show');

      // Jalankan animasi hitung setelah h3 muncul
      setTimeout(() => {
        document
          .querySelectorAll('.stats-item h3')
          .forEach((h3) => animateCounter(h3));
      }, 500);

      observer.disconnect();
    }
  },
  { threshold: 0.3 }
);

observer.observe(statsSection);

const testimonials = [
  {
    name: 'Josh Smith',
    role: 'Manager of The New York Times',
    quote:
      'They have a perfect touch to make something so professional, interesting and useful for a lot of people.',
    image: './assets/images/room1.webp',
    profile: './assets/images/test-profile1.webp',
  },
  {
    name: 'Bryan Johnson',
    role: 'CEO of HomeSpace',
    quote:
      'They have a perfect touch to make something so professional, interesting and useful for a lot of people.',
    image: './assets/images/room2.webp',
    profile: './assets/images/test-profile2.webp',
  },
  {
    name: 'Michael Brown',
    role: 'Interior Designer',
    quote:
      'They have a perfect touch to make something so professional, interesting and useful for a lot of people.',
    image: './assets/images/room3.webp',
    profile: './assets/images/test-profile3.webp',
  },
];

let current = 0;
let autoSlideInterval;

const nameEl = document.querySelector('.testimonial h3');
const roleEl = document.querySelector('.testimonial .role');
const quoteEl = document.querySelector('.quote');
const profileEl = document.querySelector('.profile-pict-test');
const imageEl = document.querySelector('.testimonial-image img');
const contentEl = document.querySelector('.testimonial-content');
const imageContainerEl = document.querySelector('.testimonial-image');

function updateTestimonial() {
  const t = testimonials[current];

  // Update konten langsung
  nameEl.textContent = t.name;
  roleEl.textContent = t.role;
  quoteEl.textContent = `"${t.quote}"`;
  profileEl.src = t.profile;
  imageEl.src = t.image;

  // Fade effect
  contentEl.classList.remove('show');
  imageContainerEl.classList.remove('show');

  setTimeout(() => {
    contentEl.classList.add('show');
    imageContainerEl.classList.add('show');
  }, 50);
}

function nextTestimonial() {
  current = (current + 1) % testimonials.length;
  updateTestimonial();
}

function prevTestimonial() {
  current = (current - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextTestimonial, 5000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

document.querySelector('.prev-btn').addEventListener('click', () => {
  prevTestimonial();
  stopAutoSlide();
  startAutoSlide();
});

document.querySelector('.next-btn').addEventListener('click', () => {
  nextTestimonial();
  stopAutoSlide();
  startAutoSlide();
});

// Initial load
contentEl.classList.add('show');
imageContainerEl.classList.add('show');
startAutoSlide();
// slider-collection-fixed.js
document.addEventListener('DOMContentLoaded', () => {
  // === Data produk ===
  const products = [
    {
      name: 'Sienna Royale',
      price: 1920,
      img: './assets/images/sienna-royale.webp',
    },
    {
      name: 'Velour Luxe',
      price: 1920,
      img: './assets/images/velour-luxe.webp',
    },
    {
      name: 'Château Chair',
      price: 1920,
      img: './assets/images/chateau-chair.webp',
    },
    {
      name: 'Sierra Plush Sofa',
      price: 1920,
      img: './assets/images/sierra-plush-sofa.webp',
    },
    {
      name: 'Aurelia Desk',
      price: 1920,
      img: './assets/images/aurelia-desk.webp',
    },
  ];

  // === Selektor DOM ===
  const slider = document.getElementById('productSlider');
  const container = document.querySelector('.slider-container');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const section = document.getElementById('collection-section');

  if (!slider || !container || !prevBtn || !nextBtn || !section) {
    console.warn('Slider: elemen tidak ditemukan. Periksa id/class HTML.');
    return;
  }

  // === State ===
  let index = 0; // logical step index
  let visible = 1; // berapa kartu yang terlihat
  let step = 0; // pixel per langkah (cardWidth + gap)
  let maxIndex = 0; // batas index diskrit
  let maxTranslatePx = 0; // batas translate dalam pixel
  let resizeTimer = null;

  // === Render product cards ===
  function renderProducts() {
    slider.innerHTML = '';
    products.forEach((prod) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${prod.img}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>$${prod.price.toLocaleString()}</p>
        <button class="detail-btn">
          <img src="./assets/icons/ic-right-arrow-detail.svg" alt="Detail">
        </button>
      `;
      slider.appendChild(card);
    });
  }

  // === Utility: tunggu gambar load ===
  function waitForImagesInSlider() {
    const imgs = Array.from(slider.querySelectorAll('img'));
    if (!imgs.length) return Promise.resolve();
    const promises = imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) return resolve();
          img.addEventListener('load', resolve);
          img.addEventListener('error', resolve);
        })
    );
    return Promise.all(promises);
  }

  // === Hitung ukuran & limits (perbaikan: Math.ceil untuk maxIndex) ===
  function calcSizesAndLimits() {
    const cards = slider.children;
    if (!cards.length) return;

    // lebar item aktual
    const cardRect = cards[0].getBoundingClientRect();
    const cardWidth = Math.round(cardRect.width);

    // baca gap dari CSS (fallback 0)
    const computed = window.getComputedStyle(slider);
    let gap = parseFloat(computed.gap);
    if (Number.isNaN(gap)) gap = 0;

    // fallback jika gap = 0 dan spacing dibuat dengan margin
    if (gap === 0 && cards.length > 1) {
      const left0 = Math.round(cards[0].getBoundingClientRect().left);
      const left1 = Math.round(cards[1].getBoundingClientRect().left);
      gap = Math.max(0, left1 - left0 - cardWidth);
    }

    step = Math.round(cardWidth + gap);

    // berapa kartu yang muat di container sekarang
    visible = Math.max(1, Math.floor(container.clientWidth / step));

    // lebar total isi slider & lebar view
    const totalScrollWidth = slider.scrollWidth;
    const viewWidth = container.clientWidth;

    // batas translate pixel (agar tidak ada ruang kosong)
    maxTranslatePx = Math.max(0, totalScrollWidth - viewWidth);

    // PERBAIKAN: gunakan ceil agar index terakhir masih memungkinkan reach ke maxTranslatePx
    maxIndex = Math.max(0, Math.ceil(maxTranslatePx / step));

    // clamp index
    if (index > maxIndex) index = maxIndex;

    applyTransform(); // terapkan transform (menggunakan clamp)
    updateButtons();
  }

  // === Terapkan transform dan clamp terhadap maxTranslatePx ===
  function applyTransform() {
    // target berdasarkan index
    let targetX = index * step;

    // clamp targetX agar tidak melebihi batas pixel
    if (targetX > maxTranslatePx) targetX = maxTranslatePx;

    // jika tidak ada scroll (maxTranslatePx == 0), tetap 0
    if (maxTranslatePx === 0) targetX = 0;

    slider.style.transition = 'transform 0.45s cubic-bezier(.22,.9,.32,1)';
    slider.style.transform = `translateX(-${targetX}px)`;

    updateButtons();
  }

  // === update tombol berdasarkan translate aktual (toleransi kecil untuk float) ===
  function updateButtons() {
    // hitung translate saat ini berdasarkan index (sebelum clamp)
    const rawTranslate = index * step;
    // actualTranslate adalah nilai yang akan dipakai setelah clamp
    const actualTranslate = Math.min(rawTranslate, maxTranslatePx);

    const EPS = 1; // toleransi 1px
    prevBtn.disabled = index <= 0;
    nextBtn.disabled =
      actualTranslate >= maxTranslatePx - EPS || maxTranslatePx === 0;
  }

  // === Events tombol (geser 1 item per klik) ===
  nextBtn.addEventListener('click', () => {
    index = Math.min(index + 1, maxIndex);
    applyTransform();
  });

  prevBtn.addEventListener('click', () => {
    index = Math.max(index - 1, 0);
    applyTransform();
  });

  // Jika ingin per-page behavior, tukar handler di sini:
  // nextBtn.addEventListener('click', () => { index = Math.min(index + visible, maxIndex); applyTransform(); });
  // prevBtn.addEventListener('click', () => { index = Math.max(index - visible, 0); applyTransform(); });

  // === Resize handler (debounce) ===
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(calcSizesAndLimits, 120);
  });

  // === IntersectionObserver (animasi masuk) ===
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.querySelector('h2')?.classList.add('visible');
          setTimeout(
            () => section.querySelector('p')?.classList.add('visible'),
            300
          );
          section.querySelectorAll('.product-card').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), 500 + i * 200);
          });
        }
      });
    },
    { threshold: 0.2 }
  );

  // === Init ===
  function init() {
    renderProducts();
    waitForImagesInSlider().then(() => {
      // sedikit delay supaya layout stabil
      setTimeout(() => {
        calcSizesAndLimits();
        sectionObserver.observe(section);
      }, 50);
    });
  }

  init();
  window.addEventListener('load', () => setTimeout(calcSizesAndLimits, 50));

  // helper publik jika perlu (panggil setelah menambah/hapus produk)
  window.collectionSliderRecalc = function () {
    calcSizesAndLimits();
  };
});

// ---- Section reveal animations via IntersectionObserver ----
(function () {
  // list of sections and the child selectors we want to animate (staggered)
  const sectionsToAnimate = [
    {
      selector: '.feature-section',
      children: ['.feature-text', '.feature-image'], // reveal these (stagger)
      childClass: 'reveal-stagger',
    },
    {
      selector: '.categories-section',
      children: ['.categories-grid .category-card'], // animate each card
      childClass: 'reveal-stagger',
    },
    {
      selector: '.testimonial-section',
      children: ['.testimonial-content', '.testimonial-image'],
      childClass: 'reveal-stagger',
    },
    {
      selector: 'footer.footer',
      children: [
        '.footer-top',
        '.footer-links .footer-column',
        '.footer-bottom',
      ],
      childClass: 'reveal-stagger',
    },
  ];

  // utility: ensure nodeList converted to array
  function toArray(nodes) {
    if (!nodes) return [];
    return Array.isArray(nodes) ? nodes : Array.from(nodes);
  }

  // Prepare DOM: add base classes so initial state hidden (no HTML change required)
  sectionsToAnimate.forEach(({ selector, children }) => {
    const section = document.querySelector(selector);
    if (!section) return;
    // add .reveal to the section itself (in case you want a section-level reveal)
    section.classList.add('reveal');

    // add child wrapper classes for staggered reveal
    children.forEach((childSel) => {
      const nodes = section.querySelectorAll(childSel);
      toArray(nodes).forEach((n) => {
        // if element is an image-like element, give it image reveal otherwise generic reveal-stagger
        if (
          n.matches &&
          (n.matches('img') ||
            n.classList.contains('feature-image') ||
            n.classList.contains('testimonial-image'))
        ) {
          n.classList.add('reveal-image');
        } else {
          // if element contains multiple children and we want to stagger them, mark parent
          // otherwise treat the element itself as reveal target
          if (n.children && n.children.length > 0) {
            n.classList.add('reveal-stagger');
            // also mark the immediate children as hidden (handled by CSS)
            Array.from(n.children).forEach((child) =>
              child.classList.remove('visible')
            );
          } else {
            n.classList.add('reveal');
          }
        }
      });
    });
  });

  // IntersectionObserver options
  const obsOptions = {
    root: null,
    rootMargin: '0px 0px -12% 0px', // start slightly before fully in view
    threshold: 0.12,
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const targetSection = entry.target;
      // find matching config
      const cfg = sectionsToAnimate.find((s) => {
        try {
          return targetSection.matches(s.selector);
        } catch (e) {
          return false;
        }
      });

      // if no config, just reveal the section and unobserve
      if (!cfg) {
        targetSection.classList.add('visible');
        targetSection.classList.remove('reveal');
        obs.unobserve(targetSection);
        return;
      }

      // 1) reveal the section container (subtle)
      targetSection.classList.add('visible');
      targetSection.classList.remove('reveal');

      // 2) reveal children with stagger
      let delayBase = 60; // ms
      let idx = 0;

      cfg.children.forEach((childSel) => {
        const childNodes = targetSection.querySelectorAll(childSel);
        toArray(childNodes).forEach((node) => {
          // if node has class reveal-stagger, animate its children
          if (node.classList.contains('reveal-stagger')) {
            const grandchildren = Array.from(node.children);
            grandchildren.forEach((g, gi) => {
              setTimeout(
                () => g.classList.add('visible'),
                delayBase * (idx + gi + 1)
              );
            });
            idx += grandchildren.length;
          } else {
            // single element: add visible with stagger
            setTimeout(
              () => node.classList.add('visible'),
              delayBase * (idx + 1)
            );
            idx++;
          }
        });
      });

      // finally unobserve so animations don't retrigger
      obs.unobserve(targetSection);
    });
  }, obsOptions);

  // observe each section if exists
  sectionsToAnimate.forEach((cfg) => {
    const el = document.querySelector(cfg.selector);
    if (el) observer.observe(el);
  });

  // also observe hero & collection if you want consistent behavior (you mentioned they exist)
  const extras = ['.hero', '#collection-section'];
  extras.forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) {
      el.classList.add('reveal');
      observer.observe(el);
    }
  });
})();
