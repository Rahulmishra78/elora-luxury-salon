(function (global) {
  'use strict';

  const ELORA_CONFIG = {
    brandName: 'ÉLORA',
    tagline: 'Where Beauty Meets Artistry. Your Style. Our Artistry. An Experience Beyond Ordinary.',

    // Centralized Business Information — replace placeholder values once verified owner details are provided
    addressDisplay: '[Salon Address Placeholder — Pending Verification]',
    verifiedAddressQuery: '', // Set to verified street address (e.g., '14th Road, Bandra West, Mumbai 400050') to enable Google Maps embed & links
    hoursDisplay: 'Tue – Sun: 10:00 AM – 8:30 PM',
    hoursCompact: 'Tue – Sun: 10:00 AM – 8:30 PM (Mon Closed)',
    closedDayNote: 'Monday: Closed for team training',
    closingTimeLabel: '8:30 PM',
    closingTimeMinutes: 20 * 60 + 30, // 1230 minutes (8:30 PM)

    phoneDisplay: '+91 98XXX XXXXX (Placeholder)',
    phoneShortDisplay: '+91 98XXX XXXXX',
    phoneHref: '', // Set to 'tel:+91XXXXXXXXXX' once verified phone number is provided
    whatsappNumber: '916378253849',
    whatsappDefaultMessage: 'Hi ÉLORA, I would like to book a slot for me. Please share the available appointment timings.',
    conciergeEmail: '', // Set verified email e.g. 'concierge@yourdomain.com' when live
    conciergeEmailPlaceholder: 'Email pending owner verification',

    instagramUrl: '', // Set verified Instagram URL when available
    pinterestUrl: '', // Set verified Pinterest URL when available
    googleReviewsUrl: '', // Set Google Business Profile reviews URL when connected
    formEndpoint: '', // Set Formspree/API endpoint when live backend is connected

    timeWindows: [
      { label: 'Morning (10:00 AM – 12:00 PM)', startMinutes: 10 * 60, endMinutes: 12 * 60 },
      { label: 'Midday (12:00 PM – 3:00 PM)', startMinutes: 12 * 60, endMinutes: 15 * 60 },
      { label: 'Afternoon (3:00 PM – 6:00 PM)', startMinutes: 15 * 60, endMinutes: 18 * 60 },
      { label: 'Evening (6:00 PM – 8:00 PM)', startMinutes: 18 * 60, endMinutes: 20 * 60 }
    ],

    servicesCatalog: {
      'Hair': [
        { name: "Women's Haircut", duration: 60, price: 2200, startsAt: true },
        { name: "Men's Haircut", duration: 45, price: 1400, startsAt: false },
        { name: 'Hair Styling', duration: 60, price: 2500, startsAt: true },
        { name: 'Hair Wash & Blow Dry', duration: 40, price: 1200, startsAt: false },
        { name: 'Hair Spa', duration: 75, price: 3200, startsAt: false }
      ],
      'Hair Colour & Treatments': [
        { name: 'Global Hair Colour', duration: 120, price: 4800, startsAt: true },
        { name: 'Highlights', duration: 150, price: 5800, startsAt: true },
        { name: 'Balayage', duration: 180, price: 7500, startsAt: true },
        { name: 'Keratin Treatment', duration: 150, price: 6800, startsAt: true },
        { name: 'Smoothening', duration: 165, price: 6200, startsAt: true }
      ],
      'Skin & Beauty': [
        { name: 'Facial', duration: 60, price: 3500, startsAt: false },
        { name: 'Cleanup', duration: 40, price: 1800, startsAt: false },
        { name: 'Detan', duration: 35, price: 1500, startsAt: false },
        { name: 'Waxing', duration: 45, price: 1600, startsAt: true },
        { name: 'Threading', duration: 20, price: 400, startsAt: false }
      ],
      'Grooming': [
        { name: 'Beard Styling', duration: 35, price: 950, startsAt: false },
        { name: 'Beard Trim', duration: 25, price: 650, startsAt: false },
        { name: 'Head Massage', duration: 35, price: 1200, startsAt: false },
        { name: 'Grooming Packages', duration: 90, price: 3600, startsAt: false }
      ],
      'Bridal & Occasion': [
        { name: 'Bridal Hair & Draping Trial', duration: 90, price: 4500, startsAt: true },
        { name: 'Signature Bridal Hair Styling', duration: 120, price: 8500, startsAt: true },
        { name: 'Pre-Bridal Radiance Ritual', duration: 90, price: 6000, startsAt: true }
      ]
    },

    stylistPlaceholders: [
      { id: 'artist-1', label: 'Senior Hairstylist & Creative Director (Placeholder)' },
      { id: 'artist-2', label: 'Lead Dimensional Colourist (Placeholder)' },
      { id: 'artist-3', label: 'Senior Skin & Facial Specialist (Placeholder)' },
      { id: 'artist-4', label: 'Bridal & Grooming Specialist (Placeholder)' }
    ]
  };

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function findService(serviceName) {
    for (const [category, items] of Object.entries(ELORA_CONFIG.servicesCatalog)) {
      const match = items.find((item) => item.name === serviceName);
      if (match) return { category, ...match };
    }
    return null;
  }

  function prefersReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  let closeMobileDrawerFn = null;

  const HEADER_NAV_ITEMS = [
    { key: 'home', label: 'Home', href: '../01-home/Home.html' },
    { key: 'about', label: 'About', href: '../02-about/About.html' },
    { key: 'services', label: 'Services', href: '../03-services/Services.html' },
    { key: 'gallery', label: 'Gallery', href: '../04-gallery/Gallery.html' },
    { key: 'faq', label: 'FAQ', href: '../06-contact/Contact.html#faq' },
    { key: 'contact', label: 'Contact', href: '../06-contact/Contact.html' }
  ];

  function resolveActiveNavKey(headerEl) {
    const pageKey = (headerEl && headerEl.getAttribute('data-elora-page')) || '';
    if (pageKey === 'contact' && global.location && global.location.hash === '#faq') {
      return 'faq';
    }
    if (pageKey) return pageKey;
    const path = (global.location && global.location.pathname) || '';
    if (path.includes('02-about')) return 'about';
    if (path.includes('03-services')) return 'services';
    if (path.includes('04-gallery')) return 'gallery';
    if (path.includes('05-book-appointment')) return 'book';
    if (path.includes('06-contact')) return global.location.hash === '#faq' ? 'faq' : 'contact';
    return 'home';
  }

  function updateHeaderActiveState() {
    const header = document.getElementById('site-header') || document.querySelector('header');
    if (!header) return;
    const activeKey = resolveActiveNavKey(header);

    header.querySelectorAll('nav[aria-label="Primary Navigation"] a[data-nav-key]').forEach((link) => {
      const isCurrent = link.getAttribute('data-nav-key') === activeKey;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('text-light-on-surface', 'border-b', 'border-champagne-gold');
        link.classList.remove('text-light-on-surface-variant', 'hover:text-light-on-surface');
      } else {
        link.removeAttribute('aria-current');
        link.classList.remove('text-light-on-surface', 'border-b', 'border-champagne-gold');
        link.classList.add('text-light-on-surface-variant', 'hover:text-light-on-surface');
      }
    });

    header.querySelectorAll('nav[aria-label="Mobile Navigation"] a[data-nav-key]').forEach((link) => {
      const isCurrent = link.getAttribute('data-nav-key') === activeKey;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('text-light-on-surface', 'border-l-2', 'border-champagne-gold');
        link.classList.remove('text-light-on-surface-variant', 'hover:text-light-on-surface');
      } else {
        link.removeAttribute('aria-current');
        link.classList.remove('text-light-on-surface', 'border-l-2', 'border-champagne-gold');
        link.classList.add('text-light-on-surface-variant', 'hover:text-light-on-surface');
      }
    });

    const bookBtn = header.querySelector('a[data-nav-cta="book"]');
    if (bookBtn) {
      if (activeKey === 'book') bookBtn.setAttribute('aria-current', 'page');
      else bookBtn.removeAttribute('aria-current');
    }
  }

  function renderSharedHeader() {
    const header = document.getElementById('site-header');
    if (!header || header.getAttribute('data-header-ready') === 'true') return;

    const desktopLinks = HEADER_NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" data-nav-key="${item.key}" class="font-label text-[11px] leading-4 tracking-[0.12em] lg:text-label-lg lg:tracking-widest uppercase whitespace-nowrap text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change pb-1">${item.label}</a>`
    ).join('');

    const mobileLinks = HEADER_NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" data-nav-key="${item.key}" class="min-h-11 flex items-center font-label text-label-lg uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface pl-3">${item.label}</a>`
    ).join('');

    header.innerHTML =
      '<div class="max-w-7xl mx-auto px-4 sm:px-page-margin lg:px-gutter-xl h-20 flex items-center justify-between gap-3 sm:gap-4 lg:gap-gutter-lg">' +
      '<a href="../01-home/Home.html" class="font-display text-[24px] sm:text-headline-md tracking-widest text-light-on-surface uppercase min-h-11 inline-flex items-center shrink-0">' +
      '<span>ÉLORA</span>' +
      '</a>' +
      '<nav aria-label="Primary Navigation" class="hidden md:flex flex-1 items-center justify-center md:gap-4 lg:gap-7 xl:gap-8">' +
      desktopLinks +
      '</nav>' +
      '<div class="flex items-center gap-2 sm:gap-gutter-md shrink-0">' +
      '<a href="../05-book-appointment/BookAppointment.html" data-nav-cta="book" class="inline-flex items-center justify-center min-h-11 bg-light-primary text-light-on-primary px-3.5 py-2 sm:px-5 sm:py-2.5 md:px-4 md:py-2.5 lg:px-6 lg:py-3 rounded-sm uppercase text-[10px] sm:text-[11px] tracking-[0.12em] lg:text-label-lg lg:tracking-widest font-label whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-muted-taupe">' +
      '<span class="sm:hidden">Book Now</span>' +
      '<span class="hidden sm:inline">Book Appointment</span>' +
      '</a>' +
      '<button id="mobile-menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer" class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant text-light-on-surface transition-colors duration-state-change hover:border-light-primary">' +
      '<span class="material-symbols-outlined text-body-lg" aria-hidden="true">menu</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div id="mobile-nav-drawer" class="hidden md:hidden bg-light-surface border-t border-light-outline-variant px-page-margin py-gutter-md shadow-sm">' +
      '<nav aria-label="Mobile Navigation" class="flex flex-col gap-1">' +
      mobileLinks +
      '<a href="../05-book-appointment/BookAppointment.html" data-nav-cta="book" class="mt-2 min-h-12 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm uppercase tracking-widest font-label text-label-lg hover:bg-muted-taupe transition-colors duration-state-change">Book Appointment</a>' +
      '</nav>' +
      '</div>';

    header.setAttribute('data-header-ready', 'true');
    updateHeaderActiveState();
  }

  function initNavigation() {
    renderSharedHeader();
    const header = document.querySelector('header');
    const menuBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!menuBtn || !drawer) return;

    function setDrawerOpen(isOpen) {
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      const icon = menuBtn.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = isOpen ? 'close' : 'menu';
      drawer.classList.toggle('hidden', !isOpen);
    }

    closeMobileDrawerFn = () => setDrawerOpen(false);

    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    global.addEventListener('hashchange', updateHeaderActiveState);

    document.addEventListener('click', (e) => {
      if (
        menuBtn.getAttribute('aria-expanded') === 'true' &&
        header &&
        !header.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });
  }

  function initPageTransitions() {
    const main = document.querySelector('main');
    if (!main) return;

    let isNavigating = false;

    // Reset state cleanly on browser back/forward (including bfcache restore)
    global.addEventListener('pageshow', (event) => {
      isNavigating = false;
      main.classList.remove('elora-page-leaving');
      if (closeMobileDrawerFn) closeMobileDrawerFn();

      if (event.persisted && !prefersReducedMotion()) {
        main.classList.remove('elora-page-reenter');
        void main.offsetWidth;
        main.classList.add('elora-page-reenter');
      }
    });

    document.addEventListener('click', (e) => {
      if (isNavigating || prefersReducedMotion()) return;
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target.closest('a[href]');
      if (!anchor) return;
      if (anchor.hasAttribute('download') || anchor.getAttribute('aria-disabled') === 'true') return;

      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = anchor.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let destUrl;
      try {
        destUrl = new URL(anchor.href, global.location.href);
      } catch (err) {
        return;
      }

      if (destUrl.origin !== global.location.origin) return;

      // Same-document hash jump should scroll smoothly without page transition exit
      if (
        destUrl.pathname === global.location.pathname &&
        destUrl.search === global.location.search &&
        destUrl.hash
      ) {
        return;
      }

      e.preventDefault();
      isNavigating = true;
      main.classList.remove('elora-page-reenter');
      main.classList.add('elora-page-leaving');

      global.setTimeout(() => {
        global.location.href = destUrl.href;
      }, 160);
    });
  }

  function initImageReveals() {
    if (prefersReducedMotion()) return;

    const images = Array.from(document.querySelectorAll('main img'));
    if (!images.length) return;

    images.forEach((img) => {
      if (!img.getAttribute('src')) return;

      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('elora-img-reveal');
        return;
      }

      img.classList.add('elora-img-pending');

      const reveal = () => {
        img.classList.add('is-loaded');
        img.removeEventListener('load', reveal);
        img.removeEventListener('error', reveal);
      };

      img.addEventListener('load', reveal);
      img.addEventListener('error', reveal);

      // Re-check in case image finished loading between query and listener attachment
      if (img.complete) reveal();
    });
  }

  function hydrateBusinessInfo() {
    document.querySelectorAll('[data-elora-address]').forEach((el) => {
      el.textContent = ELORA_CONFIG.addressDisplay;
    });

    document.querySelectorAll('[data-elora-hours]').forEach((el) => {
      el.textContent = ELORA_CONFIG.hoursDisplay;
    });

    document.querySelectorAll('[data-elora-hours-compact]').forEach((el) => {
      el.textContent = ELORA_CONFIG.hoursCompact;
    });

    document.querySelectorAll('[data-elora-hours-closed]').forEach((el) => {
      el.textContent = ELORA_CONFIG.closedDayNote;
    });

    document.querySelectorAll('[data-elora-phone-text]').forEach((el) => {
      el.textContent = ELORA_CONFIG.phoneDisplay;
    });

    document.querySelectorAll('[data-elora-phone-link]').forEach((el) => {
      if (ELORA_CONFIG.phoneHref) {
        el.href = ELORA_CONFIG.phoneHref;
        el.textContent = ELORA_CONFIG.phoneShortDisplay;
        el.removeAttribute('aria-disabled');
      } else {
        el.removeAttribute('href');
        el.setAttribute('aria-disabled', 'true');
        el.textContent = ELORA_CONFIG.phoneDisplay;
      }
    });

    document.querySelectorAll('[data-elora-email-link]').forEach((el) => {
      if (ELORA_CONFIG.conciergeEmail) {
        el.href = 'mailto:' + ELORA_CONFIG.conciergeEmail;
        el.textContent = ELORA_CONFIG.conciergeEmail;
        el.removeAttribute('aria-disabled');
      } else {
        el.removeAttribute('href');
        el.setAttribute('aria-disabled', 'true');
        el.textContent = '[' + ELORA_CONFIG.conciergeEmailPlaceholder + ']';
      }
    });

    document.querySelectorAll('[data-elora-whatsapp-link]').forEach((el) => {
      if (ELORA_CONFIG.whatsappNumber) {
        const customText = el.getAttribute('data-elora-whatsapp-text');
        const message = customText || ELORA_CONFIG.whatsappDefaultMessage;
        const query = message ? '?text=' + encodeURIComponent(message) : '';
        el.href = 'https://wa.me/' + ELORA_CONFIG.whatsappNumber + query;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        el.removeAttribute('aria-disabled');
        el.removeAttribute('title');
      } else {
        el.removeAttribute('href');
        el.removeAttribute('target');
        el.removeAttribute('rel');
        el.setAttribute('aria-disabled', 'true');
        el.title = 'Configure verified WhatsApp number in assets/js/salon-config.js';
      }
    });

    document.querySelectorAll('[data-elora-maps-link]').forEach((el) => {
      const mode = el.getAttribute('data-elora-maps-mode') || 'search';
      if (ELORA_CONFIG.verifiedAddressQuery) {
        const q = encodeURIComponent(ELORA_CONFIG.verifiedAddressQuery);
        el.href = mode === 'dir'
          ? 'https://www.google.com/maps/dir/?api=1&destination=' + q
          : 'https://www.google.com/maps/search/?api=1&query=' + q;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        el.removeAttribute('aria-disabled');
      } else {
        el.removeAttribute('href');
        el.removeAttribute('target');
        el.removeAttribute('rel');
        el.setAttribute('aria-disabled', 'true');
        const label = el.querySelector('[data-elora-maps-label]');
        if (label) {
          label.textContent = 'Google Maps (Address Pending)';
        }
      }
    });

    document.querySelectorAll('[data-elora-social]').forEach((container) => {
      const hasIg = Boolean(ELORA_CONFIG.instagramUrl);
      const hasPin = Boolean(ELORA_CONFIG.pinterestUrl);
      const isFooter = container.getAttribute('data-elora-social-context') === 'footer';

      if (!hasIg && !hasPin) {
        container.innerHTML = isFooter
          ? '<span class="font-body text-body-sm text-soft-beige/80">Social profiles: Pending verified handles</span>'
          : '<span class="font-body text-body-sm text-light-on-surface-variant">Instagram &amp; Pinterest: Pending verified salon URLs</span>';
        return;
      }

      const links = [];
      const cls = isFooter
        ? 'font-label text-label-sm uppercase tracking-widest text-soft-beige hover:text-warm-ivory'
        : 'font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change';
      if (hasIg) {
        links.push(`<a href="${ELORA_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer" class="${cls}">Instagram</a>`);
      }
      if (hasPin) {
        links.push(`<a href="${ELORA_CONFIG.pinterestUrl}" target="_blank" rel="noopener noreferrer" class="${cls}">Pinterest</a>`);
      }
      container.innerHTML = links.join('');
    });
  }

  function buildWhatsAppBookingUrl(message) {
    const number = String(ELORA_CONFIG.whatsappNumber || '').replace(/[^\d]/g, '');
    const text = message || ELORA_CONFIG.whatsappDefaultMessage || '';
    return 'https://wa.me/' + number + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function initFloatingWhatsApp() {
    if (!ELORA_CONFIG.whatsappNumber || document.getElementById('elora-whatsapp-floating')) return;

    const dock = document.createElement('div');
    dock.id = 'elora-whatsapp-floating';
    dock.className = 'elora-wa-dock';
    dock.setAttribute('role', 'region');
    dock.setAttribute('aria-label', 'WhatsApp appointment booking');

    const link = document.createElement('a');
    link.id = 'elora-whatsapp-cta';
    link.className = 'elora-wa-trigger';
    link.href = buildWhatsAppBookingUrl(ELORA_CONFIG.whatsappDefaultMessage);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute(
      'aria-label',
      'Book a slot with ÉLORA on WhatsApp (opens WhatsApp with pre-filled booking message)'
    );

    link.innerHTML =
      '<span class="elora-wa-icon" aria-hidden="true">' +
      '<svg class="elora-wa-svg" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">' +
      '<path fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round" d="M10.03 24.09L5.70 25.80L6.93 20.52A10.5 10.5 0 1 1 10.03 24.09Z"/>' +
      '<path fill="#FFFFFF" d="M12.3 10.2c-.3 0-.65.1-.95.42-.3.32-1.15 1.12-1.15 2.72s1.18 3.15 1.35 3.37c.16.22 2.3 3.66 5.66 4.98 2.8 1.1 3.37.88 3.98.82.61-.06 1.96-.8 2.24-1.57.28-.78.28-1.44.2-1.58-.08-.14-.3-.22-.64-.39-.34-.17-1.98-.98-2.29-1.09-.3-.11-.53-.17-.75.17-.22.34-.86 1.09-1.06 1.31-.2.22-.39.25-.72.08-.34-.17-1.42-.52-2.7-1.67-1-.89-1.67-1.99-1.87-2.32-.2-.34-.02-.52.15-.69.15-.15.34-.39.5-.59.17-.2.22-.33.34-.56.11-.22.05-.42-.03-.59-.08-.17-.75-1.82-1.03-2.49-.27-.64-.54-.55-.75-.56z"/>' +
      '</svg>' +
      '</span>' +
      '<span class="elora-wa-btn">Book a Slot</span>';

    dock.appendChild(link);

    const mountRoot = document.getElementById('page-shell') || document.body;
    mountRoot.appendChild(dock);
  }

  global.ELORA_CONFIG = ELORA_CONFIG;
  global.ELORA_SHARED = {
    formatINR,
    findService,
    buildWhatsAppBookingUrl,
    renderSharedHeader,
    updateHeaderActiveState,
    initNavigation,
    initPageTransitions,
    initImageReveals,
    hydrateBusinessInfo,
    initFloatingWhatsApp
  };

  if (document.getElementById('site-header')) {
    renderSharedHeader();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSharedHeader();
    initNavigation();
    initPageTransitions();
    initImageReveals();
    hydrateBusinessInfo();
    initFloatingWhatsApp();
  });
})(window);
