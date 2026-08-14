// ===== Karthika Silks — Static Preview Interactions =====

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Measure real header height so the mobile nav panel lines up exactly (avoids gap/overlap) ---- */
  (function () {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    function setHeaderHeight() {
      document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    }
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    window.addEventListener('load', setHeaderHeight);
  })();

  /* ---- Render dynamic product grids (index page only) ---- */
  if (typeof PRODUCTS !== 'undefined') {
    if (document.getElementById('bestsellerGrid')) {
      renderProductGrid('bestsellerGrid', PRODUCTS.filter(function (p) { return p.tag === 'bestseller'; }));
    }
    if (document.getElementById('newArrivalsGrid')) {
      renderProductGrid('newArrivalsGrid', PRODUCTS.filter(function (p) { return p.tag === 'new'; }).slice(0, 4));
    }
  }

  /* ---- Watch Our Story — autoplaying video with mute toggle ---- */
  const storyVideo = document.getElementById('storyVideo');
  const storyMuteBtn = document.getElementById('storyVideoMute');
  if (storyVideo && storyMuteBtn) {
    storyMuteBtn.addEventListener('click', function () {
      storyVideo.muted = !storyVideo.muted;
      storyMuteBtn.textContent = storyVideo.muted ? '🔇' : '🔊';
      storyMuteBtn.title = storyVideo.muted ? 'Unmute' : 'Mute';
    });
  }

  /* ---- Instagram-style gallery (index page only) ---- */
  if (typeof PRODUCTS !== 'undefined' && document.getElementById('instaGrid')) {
    const galleryPics = PRODUCTS.filter(function (p) { return p.image; }).slice(0, 12).sort(function () { return 0.5 - Math.random(); }).slice(0, 6);
    document.getElementById('instaGrid').innerHTML = galleryPics.map(function (p) {
      return '<a class="insta-tile" href="product.html?id=' + p.id + '" title="' + p.name + '"><img src="' + p.image + '" alt="' + p.name + '"></a>';
    }).join('');
  }

  /* ---- Shop by Category tiles (index page only) ---- */
  if (typeof CATEGORY_COVERS !== 'undefined' && document.getElementById('categoryGrid')) {
    document.getElementById('categoryGrid').innerHTML = CATEGORY_COVERS.map(function (c, i) {
      return '<a class="category-tile" data-animate="fade-up" data-delay="' + (i % 4) + '" href="shop.html?category=' + encodeURIComponent(c.name) + '">' +
        '<img src="' + c.image + '" alt="' + c.name + '">' +
        '<span class="category-tile-label">' + c.name + '</span>' +
      '</a>';
    }).join('');
  }

  /* ---- Active nav link underline ---- */
  (function () {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav > ul > li > a').forEach(function (link) {
      const href = link.getAttribute('href') || '';
      if (href.charAt(0) === '#') {
        if (path === 'index.html' || path === '') link.classList.add('active');
      } else if (href.split('?')[0] === path) {
        link.classList.add('active');
      }
    });
  })();

  /* ---- Mobile hamburger menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', function () {
    mainNav.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // On mobile, tapping a dropdown parent toggles its submenu instead of navigating
  document.querySelectorAll('.has-dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  /* ---- Hero auto-scroll carousel ---- */
  const track = document.getElementById('heroTrack');
  const dotsWrap = document.getElementById('heroDots');
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  let autoTimer;

  if (track && slides.length) {
    track.style.width = (slides.length * 100) + '%';
    slides.forEach(function (s) { s.style.width = (100 / slides.length) + '%'; });
  }

  slides.forEach(function (_, i) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function () {
      goToSlide(i);
      resetAutoplay();
    });
    dotsWrap.appendChild(dot);
  });

  function goToSlide(index) {
    current = index;
    track.style.transform = 'translateX(-' + (index * (100 / slides.length)) + '%)';
    document.querySelectorAll('.hero-dots span').forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    goToSlide((current + 1) % slides.length);
  }

  function resetAutoplay() {
    clearInterval(autoTimer);
    autoTimer = setInterval(nextSlide, 4500);
  }

  resetAutoplay();

  /* ---- Scroll-reveal animations ---- */
  const animatedEls = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedEls.forEach(function (el) { observer.observe(el); });

  /* ---- Testimonial auto-slide (index page) ---- */
  const testiTrack = document.getElementById('testimonialTrack');
  if (testiTrack) {
    const cards = testiTrack.children;
    let testiIndex = 0;
    setInterval(function () {
      testiIndex = (testiIndex + 1) % cards.length;
      testiTrack.style.transform = 'translateX(-' + (testiIndex * 100) + '%)';
    }, 4000);
  }

  /* ---- Newsletter signup (index page) ---- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Subscribed! Watch your inbox for offers.');
      newsletterForm.reset();
    });
  }

  /* ---- Back to top ---- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('show', window.scrollY > 500);
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Header shrink/blur on scroll ---- */
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    window.addEventListener('scroll', function () {
      siteHeader.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

});
