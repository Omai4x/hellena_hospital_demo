/* ═══════════════════════════════════════════
   HELLENA HOSPITAL — script.js
   Burger menu: appears on ≤ 899px (tablet portrait,
   mobile landscape, mobile portrait).
   Desktop (≥ 900px): full nav always visible.
═══════════════════════════════════════════ */

/* ── Page Navigation ── */
const VALID_PAGES = ['home', 'about', 'services', 'facilities', 'patient', 'blog', 'emergency', 'contact', 'terms', 'privacy'];

const PAGE_TITLES = {
  home: 'Hellena Hospital – To Improve Quality of Life',
  about: 'About Us – Hellena Hospital',
  services: 'Our Services – Hellena Hospital',
  facilities: 'Facilities – Hellena Hospital',
  patient: 'Patient Information – Hellena Hospital',
  blog: 'Health Tips – Hellena Hospital',
  emergency: 'Emergency Care – Hellena Hospital',
  contact: 'Contact & Appointments – Hellena Hospital',
  terms: 'Terms & Conditions – Hellena Hospital',
  privacy: 'Privacy Policy – Hellena Hospital'
};

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Reveal the incoming page with an enter animation
function activatePage(next) {
  document.querySelectorAll('.page').forEach(p => {
    if (p !== next) p.classList.remove('active', 'is-entering', 'is-leaving');
  });
  next.classList.add('active');
  next.classList.remove('is-leaving', 'is-entering');
  // Force reflow so the enter animation restarts on every navigation
  void next.offsetWidth;
  next.classList.add('is-entering');
  next.addEventListener('animationend', () => next.classList.remove('is-entering'), { once: true });
}

function showPage(id, fromHash) {
  if (!VALID_PAGES.includes(id)) id = 'home';
  const next = document.getElementById('page-' + id);
  if (!next) return;

  // Nav highlight
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + id);
  if (navEl) navEl.classList.add('active');

  // Keep the URL in sync so pages are shareable and the back button works
  if (!fromHash && ('#' + id) !== window.location.hash) {
    window.location.hash = id;
  }
  if (Object.prototype.hasOwnProperty.call(PAGE_TITLES, id)) {
    document.title = PAGE_TITLES[id];
  }

  const current = document.querySelector('.page.active');

  // Same page (or first load / reduced motion): swap without an exit animation
  if (!current || current === next || prefersReducedMotion()) {
    if (current && current !== next) current.classList.remove('active', 'is-leaving', 'is-entering');
    activatePage(next);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }

  // Smooth cross-transition: fade the current page out, then reveal the next
  window.scrollTo({ top: 0, behavior: 'smooth' });
  current.classList.add('is-leaving');

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    current.classList.remove('active', 'is-leaving');
    activatePage(next);
  };
  current.addEventListener('animationend', finish, { once: true });
  setTimeout(finish, 240); // safety fallback if animationend doesn't fire
}

/* ── Hash router: shareable URLs + working back/forward buttons ── */
function routeFromHash() {
  const id = (window.location.hash || '').replace(/^#/, '').trim();
  if (!id) { showPage('home', true); return; }
  if (VALID_PAGES.includes(id)) { showPage(id, true); }
  // Otherwise it's an in-page anchor (e.g. #main-content) — let the browser handle it.
}
window.addEventListener('hashchange', routeFromHash);

/* ── Accessibility: make onclick-driven elements keyboard operable ──
   Adds role/tabindex and Enter/Space activation to clickable elements
   that aren't native buttons. Safe to run after pages are injected. */
function enhanceClickableA11y() {
  document.querySelectorAll('[onclick]').forEach(el => {
    const tag = el.tagName.toLowerCase();
    if (tag === 'button') return;                 // already accessible
    if (el.dataset.a11yReady) return;             // don't double-bind
    el.dataset.a11yReady = '1';
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });
}
window.enhanceClickableA11y = enhanceClickableA11y;

/* ── Smooth scroll to a section within legal pages ── */
function scrollToLegal(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Burger Menu ──
   Uses .open class on both the button and the wrapper.
   Completely safe on mobile: no hover events involved. */
(function () {
  var burger = null;
  var wrapper = null;
  var overlay = null;

  function init() {
    burger = document.getElementById('nav-burger');
    wrapper = document.getElementById('nav-menu-wrapper');

    // Create overlay backdrop for mobile
    overlay = document.createElement('div');
    overlay.id = 'nav-overlay';
    overlay.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:998',
      'background:rgba(0,0,0,0)', 'display:none',
      'transition:background .35s'
    ].join(';');
    document.body.appendChild(overlay);

    overlay.addEventListener('click', closeMenu);
    overlay.addEventListener('touchstart', closeMenu, { passive: true });

    if (burger) burger.addEventListener('click', toggleMenu);

    // Close drawer when a nav link is clicked (mobile)
    if (wrapper) {
      wrapper.querySelectorAll('.nav-links a, .nav-links button').forEach(function (el) {
        el.addEventListener('click', function () {
          if (window.innerWidth <= 899) closeMenu();
        });
      });
    }

    // Keyboard: Escape closes menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    // On resize: if widened past burger threshold, close drawer cleanly
    window.addEventListener('resize', function () {
      if (window.innerWidth > 899) closeMenu();
    });
  }

  function openMenu() {
    if (!burger || !wrapper) return;
    burger.classList.add('open');
    wrapper.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    // Show overlay
    overlay.style.display = 'block';
    requestAnimationFrame(function () {
      overlay.style.background = 'rgba(0,0,0,0.45)';
    });
    // Prevent body scroll while drawer open
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!burger || !wrapper) return;
    burger.classList.remove('open');
    wrapper.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    // Hide overlay
    overlay.style.background = 'rgba(0,0,0,0)';
    setTimeout(function () { overlay.style.display = 'none'; }, 350);
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (wrapper && wrapper.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Expose globals needed by inline onclick handlers
  window.toggleMenu = toggleMenu;
  window.openMenu = openMenu;
  window.closeMenu = closeMenu;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ── Back to Top ── */
(function () {
  var btn = null;
  var SHOW_AT = 320;

  function init() {
    btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function onScroll() {
    if (!btn) return;
    btn.classList.toggle('visible', window.scrollY > SHOW_AT);
  }

  window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ── Accordion (Patient Info) ── */
function ta(hd) {
  var bd = hd.nextElementSibling;
  var open = hd.classList.contains('open');
  document.querySelectorAll('.acc-hd').forEach(function (h) {
    h.classList.remove('open');
    h.nextElementSibling.classList.remove('open');
  });
  if (!open) {
    hd.classList.add('open');
    bd.classList.add('open');
  }
}

/* ── Tab Switching (Patient Info) ── */
function switchTab(btn, tabId) {
  btn.parentElement.querySelectorAll('.ptab').forEach(function (t) {
    t.classList.remove('active');
  });
  btn.classList.add('active');
  document.querySelectorAll('.ptab-content').forEach(function (t) {
    t.classList.remove('active');
  });
  var tab = document.getElementById(tabId);
  if (tab) tab.classList.add('active');
}


/* ── Reset Appointment Form ── */
function resetAppointmentForm() {
  const formContainer = document.getElementById('appt-form-container');
  const successContainer = document.getElementById('appt-success-container');
  const form = document.getElementById('appointment-form');

  // Hide success, show form
  if (successContainer) successContainer.style.display = 'none';
  if (formContainer) formContainer.style.display = 'block';

  // Reset form
  if (form) form.reset();

  // Scroll to form
  document.getElementById('appt-form-wrapper')?.scrollIntoView({ behavior: 'smooth' });
}

/* ── AJAX Appointment Form Submission ── */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("appointment-form");
  const btn = document.getElementById("form-submit-btn");
  const status = document.getElementById("form-status-message");

  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending Request...";
      btn.style.opacity = "0.7";

      if (status) status.style.display = "none";

      const data = new FormData(form);

      try {
        const response = await fetch("./send-appointment.php", {
          method: "POST",
          body: data
        });

        const result = await response.json();

        if (result.success) {
          // ✅ SUCCESS - Show success section
          const formContainer = document.getElementById('appt-form-container');
          const successContainer = document.getElementById('appt-success-container');

          if (formContainer) formContainer.style.display = 'none';
          if (successContainer) successContainer.style.display = 'block';

          // Analytics conversion event (no-op if analytics not loaded)
          if (typeof gtag === 'function') {
            gtag('event', 'appointment_request', { event_category: 'engagement' });
          }

          // Scroll to success message
          successContainer?.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } else {
          // ❌ SERVER ERROR
          if (status) {
            status.style.display = "block";
            status.className = "error";
            status.textContent = "Error: " + (result.message || "Failed to send");
          }

          btn.disabled = false;
          btn.textContent = originalText;
          btn.style.opacity = "1";
        }

      } catch (error) {
        // ❌ NETWORK ERROR
        if (status) {
          status.style.display = "block";
          status.className = "error";
          status.textContent = "Network error. Please try again.";
        }

        btn.disabled = false;
        btn.textContent = originalText;
        btn.style.opacity = "1";
      }
    });
  }
});