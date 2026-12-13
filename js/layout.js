/* ============================================
   VeraVita Clinic — Global Layout Injection
   Botanical SVGs, Navbar, Footer, Team Sync, Mobile Bar
   ============================================ */

import { VERAVITA_CLINIC, VERAVITA_PRACTITIONERS } from './data.js';

function injectBotanicalSvgDefs() {
  if (document.getElementById('art-eucalyptus-sprig')) return;
  const svgWrap = document.createElement('div');
  svgWrap.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
  svgWrap.setAttribute('aria-hidden', 'true');
  svgWrap.innerHTML = `
    <svg width="0" height="0">
      <defs>
        <g id="art-botanical-branch" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 290 C 65 220, 130 140, 235 30" stroke="#C9A962" stroke-width="1.6"/>
          <path d="M55 242 C 30 212, 32 175, 66 162 C 84 192, 78 225, 55 242 Z" stroke="#C9A962" stroke-width="1.3" fill="rgba(201,169,98,0.09)"/>
          <path d="M98 196 C 132 204, 164 188, 174 156 C 142 146, 110 164, 98 196 Z" stroke="#728C69" stroke-width="1.3" fill="rgba(114,140,105,0.09)"/>
          <path d="M128 158 C 98 128, 102 92, 134 78 C 152 108, 148 140, 128 158 Z" stroke="#C9A962" stroke-width="1.3" fill="rgba(201,169,98,0.09)"/>
          <path d="M172 112 C 204 120, 236 104, 246 74 C 214 66, 184 82, 172 112 Z" stroke="#728C69" stroke-width="1.3"/>
          <path d="M202 72 C 184 48, 190 22, 216 14 C 228 36, 222 58, 202 72 Z" stroke="#C9A962" stroke-width="1.3"/>
          <circle cx="88" cy="142" r="3" fill="#C9A962"/>
          <circle cx="168" cy="142" r="2.5" fill="#728C69"/>
          <circle cx="244" cy="48" r="3" fill="#C9A962"/>
        </g>
        <g id="art-veravita-leaf" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M34 92 C 36 58, 56 26, 88 10 C 84 46, 66 74, 34 92 Z" stroke="#5F7D5B" stroke-width="2.2" fill="rgba(95,125,91,0.15)"/>
          <path d="M34 92 C 52 64, 68 38, 84 14" stroke="#C4A460" stroke-width="1.6"/>
          <path d="M28 92 C 14 72, 14 48, 26 32 C 36 50, 36 72, 28 92 Z" stroke="#C4A460" stroke-width="2" fill="rgba(196,164,96,0.15)"/>
        </g>
        <g id="art-eucalyptus-sprig" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 340 C 55 260, 115 170, 210 24" stroke="#C4A460" stroke-width="1.5"/>
          <ellipse cx="52" cy="272" rx="26" ry="17" transform="rotate(-32 52 272)" stroke="#5F7D5B" stroke-width="1.35" fill="rgba(95,125,91,0.11)"/>
          <ellipse cx="96" cy="238" rx="28" ry="18" transform="rotate(24 96 238)" stroke="#C4A460" stroke-width="1.3" fill="rgba(196,164,96,0.10)"/>
          <ellipse cx="88" cy="190" rx="27" ry="17" transform="rotate(-36 88 190)" stroke="#C4A460" stroke-width="1.3" fill="rgba(196,164,96,0.09)"/>
          <ellipse cx="136" cy="162" rx="26" ry="16" transform="rotate(22 136 162)" stroke="#5F7D5B" stroke-width="1.35" fill="rgba(95,125,91,0.11)"/>
          <ellipse cx="132" cy="114" rx="24" ry="15" transform="rotate(-35 132 114)" stroke="#5F7D5B" stroke-width="1.3" fill="rgba(95,125,91,0.09)"/>
          <ellipse cx="176" cy="92" rx="22" ry="14" transform="rotate(20 176 92)" stroke="#C4A460" stroke-width="1.3" fill="rgba(196,164,96,0.10)"/>
          <ellipse cx="182" cy="48" rx="18" ry="11" transform="rotate(-28 182 48)" stroke="#5F7D5B" stroke-width="1.25" fill="rgba(95,125,91,0.10)"/>
          <circle cx="72" cy="216" r="3" fill="#C4A460"/>
          <circle cx="158" cy="128" r="2.5" fill="#5F7D5B"/>
          <circle cx="212" cy="22" r="3.2" fill="#C4A460"/>
        </g>
        <g id="art-clinical-arch" fill="none">
          <path d="M30 320 L30 150 A120 120 0 0 1 270 150 L270 320" stroke="#C4A460" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.65"/>
          <path d="M48 320 L48 150 A102 102 0 0 1 252 150 L252 320" stroke="#5F7D5B" stroke-width="1" opacity="0.45"/>
          <circle cx="150" cy="30" r="4" fill="#C4A460" opacity="0.8"/>
          <line x1="150" y1="8" x2="150" y2="20" stroke="#C4A460" stroke-width="1.2"/>
          <line x1="30" y1="150" x2="48" y2="150" stroke="#C4A460" stroke-width="1.2"/>
          <line x1="252" y1="150" x2="270" y2="150" stroke="#C4A460" stroke-width="1.2"/>
        </g>
        <g id="art-meridian-wave" fill="none" stroke-linecap="round">
          <path d="M0 60 C 180 10, 360 110, 540 55 C 720 0, 900 105, 1080 50 C 1200 18, 1320 70, 1440 45" stroke="#C4A460" stroke-width="1.3" opacity="0.45"/>
          <path d="M0 82 C 200 32, 380 125, 580 72 C 760 22, 940 118, 1140 68 C 1260 38, 1350 85, 1440 64" stroke="#5F7D5B" stroke-width="1.1" stroke-dasharray="3 7" opacity="0.4"/>
          <circle cx="540" cy="55" r="3.5" fill="#C4A460" opacity="0.65"/>
          <circle cx="1080" cy="50" r="3.5" fill="#5F7D5B" opacity="0.65"/>
        </g>
      </defs>
    </svg>
  `;
  document.body.prepend(svgWrap);
}

function injectNavbar() {
  const navbarElement = document.querySelector('.navbar');
  if (!navbarElement) return;

  const currentPath = window.location.pathname;
  const isHome = currentPath === '/' || currentPath.endsWith('index.html');
  const isPractitionerPage =
    currentPath.includes('practitioners') ||
    document.querySelector('.pd-hero') !== null ||
    document.querySelector('.pd-reg-pill') !== null;

  navbarElement.innerHTML = `
    <div class="nav-topbar">
      <div class="container nav-topbar-inner">
        <a href="${VERAVITA_CLINIC.mapsUrl}" target="_blank" rel="noopener noreferrer" class="nav-topbar-item">
          <i class="fa-solid fa-location-dot"></i> ${VERAVITA_CLINIC.addressShort}
        </a>
        <span class="nav-topbar-item">
          <i class="fa-solid fa-file-shield"></i> Extended Health &amp; 2,200-Hr RMT Receipts
        </span>
        <div class="nav-topbar-right">
          <a href="${VERAVITA_CLINIC.phoneHref}" class="nav-topbar-item">
            <i class="fa-solid fa-phone"></i> ${VERAVITA_CLINIC.phoneDisplay}
          </a>
          <span class="nav-topbar-divider" aria-hidden="true"></span>
          <a href="/pricing.html" class="nav-topbar-item">
            <i class="fa-solid fa-tag"></i> Pricing
          </a>
        </div>
      </div>
    </div>

    <div class="navbar-main">
      <div class="container">
        <div class="navbar-inner">
          <a href="/" class="navbar-logo">
            <img src="images/Logo/logo.webp" alt="VeraVita" class="logo-img logo-img--desktop" width="203" height="90"
                 onerror="this.style.display='none'; var nx=this.nextElementSibling; nx.style.display='flex'; nx.nextElementSibling.style.display='inline';" />
            <img src="images/Logo/logo.webp" alt="VeraVita" class="logo-img logo-img--mobile" width="135" height="60" />
            <div class="logo-icon" style="display:none;">
              <img src="images/Logo/logo.webp" alt="VeraVita" style="width:100%;height:100%;object-fit:contain;" />
            </div>
            <span class="logo-text" style="display:none;">VeraVita</span>
          </a>

          <ul class="navbar-nav">
            <li><a href="/" class="nav-link ${isHome ? 'active' : ''}">Home</a></li>
            <li class="nav-dropdown">
              <a href="#" class="nav-link ${currentPath.includes('cat-') || currentPath.includes('service') ? 'active' : ''}">Services <i class="fa-solid fa-chevron-down" style="font-size:0.6rem;opacity:0.75;margin-left:0.15rem"></i></a>
              <div class="nav-dropdown-menu">
                <svg class="nav-dd-watermark" viewBox="0 0 100 100" aria-hidden="true"><use href="#art-veravita-leaf"/></svg>

                <a href="/cat-naturopathic.html" class="nav-dd-item">
                  <div class="nav-dd-icon"><i class="fa-solid fa-leaf"></i></div>
                  <div class="nav-dd-text"><strong>Naturopathic Medicine</strong><span>Leads: Dr. Jill Nazar &amp; Dr. Roksana Nor</span></div>
                </a>
                <a href="/cat-iv-therapy.html" class="nav-dd-item">
                  <div class="nav-dd-icon"><i class="fa-solid fa-droplet"></i></div>
                  <div class="nav-dd-text"><strong>Testing &amp; IV Therapy</strong><span>Leads: Dr. Jill Nazar &amp; Dr. Roksana Nor</span></div>
                </a>
                <a href="/cat-acupuncture.html" class="nav-dd-item">
                  <div class="nav-dd-icon"><i class="fa-solid fa-hand-sparkles"></i></div>
                  <div class="nav-dd-text"><strong>Acupuncture &amp; TCM</strong><span>Leads: Dr. Taylor, Dr. Wei &amp; J. Chen</span></div>
                </a>
                <a href="/cat-massage-therapy.html" class="nav-dd-item">
                  <div class="nav-dd-icon"><i class="fa-solid fa-hand-holding-heart"></i></div>
                  <div class="nav-dd-text"><strong>Massage Therapy (RMT)</strong><span>Leads: Jianing Chen &amp; Miranda Wolfe</span></div>
                </a>
                <a href="/cat-osteopathy.html" class="nav-dd-item">
                  <div class="nav-dd-icon"><i class="fa-solid fa-person-rays"></i></div>
                  <div class="nav-dd-text"><strong>Osteopathy</strong><span>Leads: Amy Lutz &amp; Larissa Harper</span></div>
                </a>

                <div class="nav-dd-footer">
                  <a href="/services.html" class="nav-dd-footer-link">All Services <i class="fa-solid fa-arrow-right" style="font-size:0.68rem"></i></a>
                  <a href="${VERAVITA_CLINIC.bookingUrl}" target="_blank" rel="noopener" class="nav-dd-meet-pill">Free 15-Min Meet &amp; Greet</a>
                </div>
              </div>
            </li>
            <li><a href="/about.html" class="nav-link ${currentPath.includes('about') ? 'active' : ''}">About</a></li>
            <li><a href="/practitioners.html" class="nav-link ${isPractitionerPage ? 'active' : ''}">Practitioners</a></li>
            <li><a href="/pricing.html" class="nav-link ${currentPath.includes('pricing') ? 'active' : ''}">Pricing</a></li>
            <li><a href="/contact.html" class="nav-link ${currentPath.includes('contact') ? 'active' : ''}">Contact</a></li>

            <li class="nav-mobile-meta">
              <a href="${VERAVITA_CLINIC.phoneHref}"><i class="fa-solid fa-phone"></i> ${VERAVITA_CLINIC.phoneDisplay}</a>
              <a href="${VERAVITA_CLINIC.mapsUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-location-dot"></i> ${VERAVITA_CLINIC.addressShort}</a>
            </li>
          </ul>

          <a href="${VERAVITA_CLINIC.bookingUrl}" target="_blank" rel="noopener" class="btn-ihb btn-ihb--primary">
            <span class="btn-ihb-blob"></span>
            <span class="btn-ihb-default">Book an appointment</span>
            <span class="btn-ihb-reveal"><i class="fa-solid fa-arrow-right"></i> Book an appointment</span>
          </a>

          <button class="navbar-toggle" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function injectFooter() {
  const footerElement = document.querySelector('.sf-footer');
  if (!footerElement) return;

  footerElement.innerHTML = `
    <div class="sf-fixed">
      <div class="sf-deco" aria-hidden="true">
        <div class="sf-deco-1"></div>
        <div class="sf-deco-2"></div>
        <svg class="sf-botanical-art sf-botanical-art--left" viewBox="0 0 280 300"><use href="#art-botanical-branch"/></svg>
        <svg class="sf-botanical-art sf-botanical-art--right" viewBox="0 0 280 300"><use href="#art-botanical-branch"/></svg>
      </div>

      <div class="sf-body">
        <div class="sf-cta-strip">
          <div class="sf-cta-strip-text">
            <div class="sf-cta-strip-icon"><i class="fa-solid fa-spa"></i></div>
            <div>
              <strong>Ready to Begin Your Root-Cause Wellness Journey?</strong>
              <span>Complimentary 15-minute Meet &amp; Greet consultations available in South Calgary &amp; online.</span>
            </div>
          </div>
          <div class="sf-cta-strip-actions">
            <a href="/pricing.html" class="sf-strip-btn-ghost">View Pricing</a>
            <a href="${VERAVITA_CLINIC.bookingUrl}" target="_blank" rel="noopener" class="sf-strip-btn-primary">
              Book Online <i class="fa-solid fa-arrow-right" style="font-size:0.75rem"></i>
            </a>
          </div>
        </div>

        <div class="sf-top">
          <div class="sf-brand">
            <a href="/" class="sf-logo">
              <img src="images/Logo/logo.webp" alt="${VERAVITA_CLINIC.name}" class="sf-logo-img" width="203" height="90" loading="lazy" decoding="async"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="sf-logo-fallback" style="display:none;">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 3C9.5 3 7 5 7 7.5c0 3.5 3.5 7 5 9.5 1.5-2.5 5-6 5-9.5C17 5 14.5 3 12 3Z" fill="#728C69"/></svg>
                <span>VeraVita</span>
              </div>
            </a>
            <p class="sf-desc">Integrative Naturopathic Medicine in South Calgary. Personalized, root-cause care combining modern diagnostics with evidence-informed natural therapies.</p>
            <div class="sf-trust-badge">
              <i class="fa-solid fa-file-shield"></i> Insurance-Eligible Clinical Receipts
            </div>
            <div class="sf-social">
              <a href="${VERAVITA_CLINIC.social.facebook}" target="_blank" rel="noopener" class="sf-social-btn" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="${VERAVITA_CLINIC.social.instagram}" target="_blank" rel="noopener" class="sf-social-btn" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="${VERAVITA_CLINIC.social.tiktok}" target="_blank" rel="noopener" class="sf-social-btn" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
            </div>
          </div>

          <div class="sf-col">
            <h3 class="sf-col-title">Clinic</h3>
            <ul class="sf-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about.html">About Us</a></li>
              <li><a href="/practitioners.html">Our Practitioners</a></li>
              <li><a href="/services.html">All Services</a></li>
              <li><a href="/pricing.html">Pricing &amp; Fees</a></li>
              <li><a href="/faqs.html">FAQs</a></li>
              <li><a href="/careers.html">Careers</a></li>
            </ul>
          </div>

          <div class="sf-col">
            <h3 class="sf-col-title">Disciplines</h3>
            <ul class="sf-links">
              <li><a href="/cat-naturopathic.html">Naturopathic Medicine</a></li>
              <li><a href="/cat-iv-therapy.html">Lab Testing &amp; IV Therapy</a></li>
              <li><a href="/cat-acupuncture.html">Acupuncture &amp; TCM</a></li>
              <li><a href="/cat-massage-therapy.html">Massage Therapy (RMT)</a></li>
              <li><a href="/cat-osteopathy.html">Manual Osteopathy</a></li>
            </ul>
          </div>

          <div class="sf-col">
            <h3 class="sf-col-title">Visit South Calgary</h3>
            <ul class="sf-links">
              <li><i class="fa-solid fa-phone sf-contact-icon"></i> <a href="${VERAVITA_CLINIC.phoneHref}">${VERAVITA_CLINIC.phoneDisplay}</a></li>
              <li><i class="fa-solid fa-envelope sf-contact-icon"></i> <a href="mailto:${VERAVITA_CLINIC.email}">${VERAVITA_CLINIC.email}</a></li>
              <li>
                <a href="${VERAVITA_CLINIC.mapsUrl}" target="_blank" rel="noopener noreferrer">
                  <i class="fa-solid fa-location-dot sf-contact-icon"></i> ${VERAVITA_CLINIC.addressLine1}<br />
                  <span style="padding-left:1.35rem;display:inline-block;">${VERAVITA_CLINIC.addressLine2}</span>
                </a>
              </li>
              <li style="padding-top:0.35rem;">
                <a href="/contact.html" style="color:#2b5c43 !important;font-weight:600;">
                  <i class="fa-regular fa-paper-plane sf-contact-icon"></i> Contact &amp; Directions &rarr;
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="sf-bottom">
          <p>&copy; 2026 ${VERAVITA_CLINIC.name}. All rights reserved.</p>
          <div class="sf-legal-inline">
            <a href="/privacy-policy.html">Privacy Policy</a>
            <a href="/terms-of-service.html">Terms of Service</a>
            <a href="/cookie-policy.html">Cookie Policy</a>
          </div>
          <p class="sf-powered">Powered by <a href="https://innovaition.ca/" target="_blank" rel="noopener noreferrer">Innovaition</a></p>
        </div>
      </div>
    </div>
  `;
}

function syncPractitionerGrids() {
  /* 1. Homepage (.full-width-track) */
  const homeTrack = document.querySelector('.team-section .full-width-track');
  if (homeTrack) {
    homeTrack.innerHTML = VERAVITA_PRACTITIONERS.map(p => `
      <a href="${p.url}" class="team-card-large" style="display:block;text-decoration:none;">
        <img src="${p.image}" alt="${p.alt}" width="400" height="533" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
        <div class="tc-info">
          <span class="tc-name">${p.shortName}</span>
          <span class="tc-title">${p.shortTitle}</span>
        </div>
      </a>
    `).join('');
  }

  /* 2. About Page (.tmd-top + .tmd-bottom) */
  const tmdTop = document.querySelector('.tmd-section .tmd-top');
  const tmdBottom = document.querySelector('.tmd-section .tmd-bottom');
  if (tmdTop && tmdBottom) {
    const renderAboutCard = p => `
      <a href="${p.url}" class="tmd-card">
        <img src="${p.image}" alt="${p.alt}" class="tmd-card-img" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
        <div class="tmd-card-overlay">
          <h4>${p.name}</h4>
          <span>${p.aboutRole}</span>
          <p>${p.aboutDesc}</p>
          <div class="tmd-card-cta">View Profile <i class="fa-solid fa-arrow-right"></i></div>
        </div>
      </a>
    `;

    const introEl = tmdTop.querySelector('.tmd-intro');
    if (introEl) {
      tmdTop.innerHTML = '';
      tmdTop.appendChild(introEl);
      tmdTop.insertAdjacentHTML('beforeend', VERAVITA_PRACTITIONERS.slice(0, 2).map(renderAboutCard).join(''));
    }

    const bottomPractitioners = VERAVITA_PRACTITIONERS.slice(2);
    tmdBottom.style.removeProperty('grid-template-columns');
    tmdBottom.innerHTML = bottomPractitioners.map(renderAboutCard).join('');
  }

  /* 3. Legacy Practitioners Grid */
  const isMainPractitionersPage = document.querySelector('.prac-hero') !== null;
  const pracGrid = isMainPractitionersPage ? document.querySelector('.prac-grid-section .prac-grid') : null;
  if (pracGrid) {
    pracGrid.innerHTML = VERAVITA_PRACTITIONERS.map(p => `
      <div class="prac-card">
        <div class="prac-photo-wrap">
          <img src="${p.image}" alt="${p.alt}" class="prac-photo" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
        </div>
        <div class="prac-info">
          <h3 class="prac-name">${p.name}</h3>
          <span class="prac-role">${p.role}</span>
          <p class="prac-desc">${p.pracDesc}</p>
          <a href="${p.url}" class="prac-link">View Profile <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    `).join('');
  }
}

function injectMobileStickyCTA() {
  if (document.querySelector('.mobile-sticky-cta')) return;

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .mobile-sticky-cta { display: none; }
    @media (max-width: 768px) {
      .mobile-sticky-cta {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 995;
        padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom, 0px));
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border-top: 1px solid rgba(201, 169, 98, 0.35);
        box-shadow: 0 -6px 24px rgba(30, 53, 40, 0.09);
      }
      .mobile-sticky-call {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        border: 1.5px solid var(--gray-5, #c2d4c2);
        background: #ffffff;
        color: #1e3528;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        font-size: 1rem;
      }
      .mobile-sticky-book {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        height: 46px;
        border-radius: 999px;
        background: #728C69;
        color: #ffffff;
        font-family: var(--font-b, 'DM Sans', sans-serif);
        font-weight: 600;
        font-size: 0.9375rem;
        text-decoration: none;
      }

      /* Fix Footer CTA Strip mobile layout (.sf-cta-strip) */
      .sf-cta-strip {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        padding: 1.85rem 1.35rem !important;
        gap: 1.25rem !important;
      }
      .sf-cta-strip-text {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        gap: 0.85rem !important;
        width: 100% !important;
      }
      .sf-cta-strip-actions {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        gap: 0.7rem !important;
      }
      .sf-cta-strip-actions a {
        width: 100% !important;
        justify-content: center !important;
        text-align: center !important;
        box-sizing: border-box !important;
      }
    }
  `;
  document.head.appendChild(styleEl);

  let bookHref = VERAVITA_CLINIC.bookingUrl;
  let bookLabel = 'Book an Appointment';

  const isIndividualPracPage =
    document.querySelector('.pd-hero') !== null ||
    document.querySelector('.pd-reg-pill') !== null;

  const heroJaneBtn = isIndividualPracPage
    ? document.querySelector('.pd-hero a[href*="janeapp.com"], .svc-detail-hero a[href*="janeapp.com"]')
    : null;

  if (heroJaneBtn) {
    bookHref = heroJaneBtn.href;
    const defaultSpan = heroJaneBtn.querySelector('.btn-ihb-default');
    const txt = (defaultSpan ? defaultSpan.textContent : heroJaneBtn.textContent).trim();
    if (txt) bookLabel = txt;
  }

  const bar = document.createElement('div');
  bar.className = 'mobile-sticky-cta';
  bar.setAttribute('aria-label', 'Quick booking actions');
  bar.innerHTML = `
    <a href="${VERAVITA_CLINIC.phoneHref}" class="mobile-sticky-call" aria-label="Call VeraVita Clinic">
      <i class="fa-solid fa-phone"></i>
    </a>
    <a href="${bookHref}" target="_blank" rel="noopener" class="mobile-sticky-book">
      <i class="fa-solid fa-calendar-check"></i> ${bookLabel}
    </a>
  `;
  document.body.appendChild(bar);
}

export function initLayout() {
  injectBotanicalSvgDefs();
  injectNavbar();
  injectFooter();
  syncPractitionerGrids();
  injectMobileStickyCTA();
}