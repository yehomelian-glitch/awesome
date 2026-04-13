// ============================================================
// YEHO CANSINO — Portfolio Script
// ============================================================

(function () {
  'use strict';

  // --- NAVBAR SCROLL ---
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- MOBILE NAV TOGGLE ---
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // --- SCROLL REVEAL ---
  function addRevealClasses() {
    const revealTargets = [
      { selector: '.about-image-col', delay: 0 },
      { selector: '.about-text-col',  delay: 1 },
      { selector: '.service-card',    delay: 'auto' },
      { selector: '.process-step',    delay: 'auto' },
      { selector: '.contact-info',    delay: 0 },
      { selector: '.contact-form-col',delay: 1 },
      { selector: '.section-header',  delay: 0 },
    ];

    revealTargets.forEach(function (item) {
      document.querySelectorAll(item.selector).forEach(function (el, idx) {
        el.classList.add('reveal');
        if (item.delay === 'auto') {
          if (idx <= 3) el.classList.add('reveal-delay-' + (idx + 1));
        } else if (item.delay > 0) {
          el.classList.add('reveal-delay-' + item.delay);
        }
      });
    });
  }

  addRevealClasses();

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  // --- CONTACT FORM ---
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre = form.nombre.value.trim();
      const email = form.email.value.trim();
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !email || !mensaje) {
        // Highlight empty required fields
        [['nombre', nombre], ['email', email], ['mensaje', mensaje]].forEach(function ([name, val]) {
          const input = form[name];
          if (!val) {
            input.style.borderColor = 'rgba(201, 80, 80, 0.6)';
            input.addEventListener('input', function () {
              input.style.borderColor = '';
            }, { once: true });
          }
        });
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = 'Enviando…';

      // Simulate async send (replace with real endpoint)
      setTimeout(function () {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = 'Enviar mensaje';
        successMsg.classList.add('visible');
        setTimeout(function () {
          successMsg.classList.remove('visible');
        }, 6000);
      }, 1200);
    });
  }

  // --- MARQUEE PAUSE ON HOVER ---
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.parentElement.addEventListener('mouseenter', function () {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.parentElement.addEventListener('mouseleave', function () {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

  // --- ACTIVE NAV LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = '';

    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

})();
