/* =====================================================================
   PHONE / WHATSAPP NUMBER: CHANGE IT HERE
   Every Call and WhatsApp button and every number shown on the page
   is set from these lines. Write numbers with country code, no spaces.
   ===================================================================== */
var CONFIG = {
  phone: '+919777741135',          // used for "Call" buttons (tel: links)
  phoneDisplay: '097777 41135',    // how the phone number is written on the page
  whatsapp: '919777741135',        // WhatsApp number: country code + number, no "+"
  whatsappDisplay: '097777 41135'  // how the WhatsApp number is written on the page
};

(function () {
  // Call buttons
  document.querySelectorAll('[data-call]').forEach(function (a) {
    a.href = 'tel:' + CONFIG.phone;
  });

  // WhatsApp buttons (keeps any pre-filled message after "?text=")
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    var q = a.getAttribute('href').split('?')[1];
    a.href = 'https://wa.me/' + CONFIG.whatsapp + (q ? '?' + q : '');
  });

  // Numbers written on the page
  document.querySelectorAll('[data-phone-text]').forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay;
  });
  document.querySelectorAll('[data-whatsapp-text]').forEach(function (el) {
    el.textContent = CONFIG.whatsappDisplay;
  });

  // Keep the Google schema phone in step with CONFIG
  var schema = document.getElementById('business-schema');
  if (schema) {
    try {
      var data = JSON.parse(schema.textContent);
      data.telephone = CONFIG.phone;
      schema.textContent = JSON.stringify(data);
    } catch (e) {}
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // If a photo file is missing, show a warm placeholder block with its file name
  document.querySelectorAll('.ph img').forEach(function (img) {
    function markMissing() { img.parentNode.classList.add('missing'); }
    if (img.complete && img.naturalWidth === 0) markMissing();
    else img.addEventListener('error', markMissing, { once: true });
  });

  // Mobile menu button
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-btn');
  if (header && menuBtn) {
    header.classList.add('has-js');
    var setMenu = function (open) {
      header.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open);
    };
    menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
    header.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    });
  }

  // Gentle fade-in on scroll (only for blocks that start below the screen)
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('main h2, .cat, .gallery .ph, .feature-card, .about-grid > *, .visit-grid > *').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); seen.observe(el); }
    });
  }
})();
