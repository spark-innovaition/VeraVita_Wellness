/* ============================================
   VeraVita Clinic — Animations & UI Interactions
   ============================================ */

export function initAnimations() {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  /* ---- Hero video source injection ---- */
  const heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    const s = document.createElement('source');
    s.src = 'images/Home Page Video.mp4';
    s.type = 'video/mp4';
    heroVideo.appendChild(s);
    heroVideo.load();
  }

  /* ---- Background videos: slow down + seamless loop ---- */
  document.querySelectorAll('.page-hero-video, .ph-cin-video').forEach(v => {
    if (v.classList.contains('page-hero-video')) v.playbackRate = 0.65;
    v.addEventListener('timeupdate', function () {
      if (this.duration && this.currentTime >= this.duration - 0.4) {
        this.currentTime = 0;
      }
    }, { passive: true });
  });

  /* ---- GSAP Setup ---- */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(500, 33);
  }

  /* ---- Navbar scroll state ---- */
  const navbar = document.querySelector('.navbar');
  if (typeof ScrollTrigger !== 'undefined' && navbar) {
    ScrollTrigger.create({
      start: 'top -40',
      end: 99999,
      toggleClass: { className: 'navbar--scrolled', targets: navbar }
    });
  } else if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar--scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ---- Mobile Nav Toggle (<= 960px) ---- */
  const navToggle = document.querySelector('.navbar-toggle');
  const navMenu   = document.querySelector('.navbar-nav');

  function closeMobileNav() {
    if (!navMenu || !navMenu.classList.contains('open')) return;
    if (navToggle) navToggle.classList.remove('open');
    document.querySelectorAll('.nav-dropdown').forEach(d => d.classList.remove('open'));
    if (typeof gsap !== 'undefined') {
      gsap.to(navMenu, { opacity: 0, y: -10, duration: 0.25, onComplete: () => navMenu.classList.remove('open') });
    } else {
      navMenu.classList.remove('open');
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', e => {
      e.stopPropagation();
      if (navMenu.classList.contains('open')) {
        closeMobileNav();
      } else {
        navToggle.classList.add('open');
        navMenu.classList.add('open');
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(navMenu, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.25 });
        }
      }
    });

    navMenu.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', () => closeMobileNav());

    let openScrollY = 0;
    const observeOpen = new MutationObserver(() => {
      if (navMenu.classList.contains('open')) openScrollY = window.scrollY;
    });
    observeOpen.observe(navMenu, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('scroll', () => {
      if (!navMenu.classList.contains('open')) return;
      if (Math.abs(window.scrollY - openScrollY) > 10) closeMobileNav();
    }, { passive: true });
  }

  document.querySelectorAll('.nav-dropdown > a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      if (window.innerWidth <= 960) {
        link.closest('.nav-dropdown').classList.toggle('open');
      }
    });
  });

  /* ---- Marquee Clone ---- */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;

  /* ---- Service Tabs & Filters ---- */
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.querySelector(`.tab-pane[data-tab="${target}"]`);
      if (pane) {
        pane.classList.add('active');
        if (typeof gsap !== 'undefined') gsap.from(pane, { opacity: 0, y: 20, duration: 0.4, ease: 'power2.out' });
      }
    });
  });

  const filterBtns   = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      serviceCards.forEach(card => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.style.display = '';
          if (typeof gsap !== 'undefined') gsap.from(card, { opacity: 0, y: 20, duration: 0.4 });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    if (!item.classList.contains('open') && typeof gsap !== 'undefined') {
      gsap.set(answer, { height: 0, opacity: 0, paddingBottom: 0 });
    }

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        const a = openItem.querySelector('.faq-answer');
        if (typeof gsap !== 'undefined') {
          gsap.to(a, { height: 0, opacity: 0, paddingBottom: 0, duration: 0.35, ease: 'power2.inOut' });
        }
      });

      if (!isOpen) {
        item.classList.add('open');
        if (typeof gsap !== 'undefined') {
          gsap.set(answer, { height: 'auto', opacity: 1, paddingBottom: '1.5rem' });
          gsap.from(answer, { height: 0, opacity: 0, duration: 0.4, ease: 'power2.out' });
        }
      }
    });
  });

  /* ---- Local Demo Form Handler ---- */
  document.querySelectorAll('form').forEach(form => {
    if (form.action && form.action !== '#' && !form.action.endsWith(window.location.pathname)) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      const original = btn.textContent;
      btn.textContent = 'Sent! ✓';
      btn.disabled = true;
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        btn.style.opacity = '';
        form.reset();
      }, 3000);
    });
  });

  /* ---- Pause Background Videos Off-Screen ---- */
  document.querySelectorAll('.ph-cin-video, .accord-video-bg, .svc-hero-video').forEach(video => {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) video.play();
        else video.pause();
      });
    }, { threshold: 0.01 }).observe(video);
  });

  /* ---- Related Services Carousel ---- */
  const relHeader = document.querySelector('.sd-related-header');
  const relGrid   = document.querySelector('.sd-related-grid');
  if (relHeader && relGrid) {
    const textWrap = document.createElement('div');
    textWrap.className = 'sd-related-header-text';
    while (relHeader.firstChild) textWrap.appendChild(relHeader.firstChild);
    relHeader.appendChild(textWrap);

    const arrowWrap = document.createElement('div');
    arrowWrap.className = 'sd-related-arrows';
    arrowWrap.innerHTML =
      '<button class="sd-arrow" id="sd-prev" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button>' +
      '<button class="sd-arrow" id="sd-next" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button>';
    relHeader.appendChild(arrowWrap);

    relGrid.style.overflowX = 'auto';
    relGrid.style.scrollSnapType = 'x mandatory';
    relGrid.style.scrollbarWidth = 'none';
    relGrid.style.msOverflowStyle = 'none';

    const styleEl = document.createElement('style');
    styleEl.textContent = '.sd-related-grid::-webkit-scrollbar{display:none}';
    document.head.appendChild(styleEl);

    relGrid.querySelectorAll('.sd-rel-card').forEach(c => { c.style.scrollSnapAlign = 'start'; });

    const scrollAmount = () => {
      const card = relGrid.querySelector('.sd-rel-card');
      return card ? card.offsetWidth + 20 : relGrid.clientWidth / 2;
    };

    const prev = document.getElementById('sd-prev');
    const next = document.getElementById('sd-next');
    const updateArrows = () => {
      prev.disabled = relGrid.scrollLeft <= 4;
      next.disabled = relGrid.scrollLeft >= relGrid.scrollWidth - relGrid.clientWidth - 4;
    };

    prev.addEventListener('click', () => relGrid.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    next.addEventListener('click', () => relGrid.scrollBy({ left:  scrollAmount(), behavior: 'smooth' }));
    relGrid.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
  }

  /* ---- GSAP Entrance, Scroll Reveals & Parallax ---- */
  if (typeof gsap === 'undefined') return;

  if (document.querySelector('.hs-eyebrow')) {
    const item = { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' };
    const heroTl = gsap.timeline({ delay: 0.2 });
    heroTl.from('.hs-eyebrow',  { ...item })
          .from('.hs-title',    { ...item }, '+=0.05')
          .from('.hs-divider',  { ...item, scaleX: 0, transformOrigin: 'left center' }, '-=0.2')
          .from('.hs-subtitle', { ...item }, '-=0.25')
          .from('.hs-footer',   { ...item }, '-=0.2');

    gsap.fromTo('.hs-right',
      { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' },
      { clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)', duration: 1.2, ease: 'circ.out', delay: 0.2 }
    );
  }

  const interiorHero = document.querySelector('.prac-hero, .careers-hero, .page-hero, .legal-hero');
  if (interiorHero) {
    const label   = interiorHero.querySelector('.section-label, .hero-gold-eyebrow');
    const heading = interiorHero.querySelector('h1');
    const sub     = interiorHero.querySelector('p:not(.breadcrumb *)');
    const cta     = interiorHero.querySelector('.btn-ihb, .page-hero-cta');
    const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power3.out' } });
    if (label)   tl.from(label,   { opacity: 0, y: 18, duration: 0.55 });
    if (heading) tl.from(heading, { opacity: 0, y: 32, duration: 0.65 }, '-=0.25');
    if (sub)     tl.from(sub,     { opacity: 0, y: 20, duration: 0.55 }, '-=0.35');
    if (cta)     tl.from(cta,     { opacity: 0, y: 14, duration: 0.45 }, '-=0.25');
  }

  const sdContent = document.querySelector('.sd-hero-content');
  if (sdContent) {
    const sdImg = document.querySelector('.sd-hero-img-wrap');
    sdContent.classList.remove('reveal');
    if (sdImg) sdImg.classList.remove('reveal');
    const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power3.out' } });
    tl.from(sdContent, { opacity: 0, x: -40, duration: 0.75 });
    if (sdImg) tl.from(sdImg, { opacity: 0, x: 40, duration: 0.75 }, '-=0.5');
  }

  const pdContent = document.querySelector('.pd-hero-content');
  if (pdContent) {
    const pdPhoto = document.querySelector('.pd-photo-wrap');
    pdContent.classList.remove('reveal');
    const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power3.out' } });
    tl.from(pdContent, { opacity: 0, x: -35, duration: 0.75 });
    if (pdPhoto) tl.from(pdPhoto, { opacity: 0, scale: 0.96, duration: 0.75 }, '-=0.45');
  }

  document.querySelectorAll('.fade-up').forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }, y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' });
  });

  document.querySelectorAll('.stagger-grid').forEach(grid => {
    gsap.from(grid.querySelectorAll('.stagger-item'), {
      scrollTrigger: { trigger: grid, start: 'top 85%', toggleActions: 'play none none none' },
      y: 20, opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.15
    });
  });

  if (document.querySelector('.reveal')) {
    gsap.set('.reveal', { opacity: 0, y: 24 });
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%',
      once: true,
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07, overwrite: true })
    });
  }

  if (!isMobile && !window.matchMedia('(max-width: 860px)').matches) {
    const SELECTORS = '.hwnu-section, .tmd-section, .about-statement-section, .timeline-section, .anim-testimonials, .cth-section, .cfaq-section, .follow-section, .prac-cta-section, .section--book-green, .careers-why, .sd-body, .pd-detail-section, .pd-services-section';
    document.querySelectorAll(SELECTORS).forEach(section => {
      if (section.querySelector('.section-bg-parallax')) return;
      section.style.animationPlayState = 'paused';
      gsap.fromTo(section,
        { backgroundPosition: 'center 35%' },
        { backgroundPosition: 'center 65%', ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }
      );
    });
  }
}