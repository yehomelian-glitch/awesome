// ============================================================
// YEHO CANSINO — Futuristic Portfolio Script
// ============================================================

(function () {
  'use strict';

  // --- NAVBAR SCROLL ---
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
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

  // --- SMOOTH SCROLL ---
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
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  // --- STAT COUNTER ANIMATION ---
  function animateCounter(el, target, suffix) {
    const duration = 1800;
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const statNums = document.querySelectorAll('.stat-num');
          statNums.forEach(function (el) {
            const text = el.textContent;
            const num = parseInt(text);
            const suffix = text.replace(String(num), '');
            animateCounter(el, num, suffix);
          });
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsSection = document.querySelector('.about-stats');
  if (statsSection) statsObserver.observe(statsSection);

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
        [['nombre', nombre], ['email', email], ['mensaje', mensaje]].forEach(function ([name, val]) {
          const input = form[name];
          if (!val) {
            input.style.borderColor = 'rgba(255, 0, 128, 0.6)';
            input.style.boxShadow = '0 0 12px rgba(255, 0, 128, 0.2)';
            input.addEventListener('input', function () {
              input.style.borderColor = '';
              input.style.boxShadow = '';
            }, { once: true });
          }
        });
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = 'Enviando…';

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

  // --- ACTIVE NAV ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = '';
    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop) current = section.getAttribute('id');
    });
    navItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // --- CURSOR GLOW (desktop only, idle-aware) ---
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.style.cssText = [
      'position:fixed',
      'pointer-events:none',
      'z-index:9998',
      'width:300px',
      'height:300px',
      'border-radius:50%',
      'background:radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)',
      'transform:translate(-50%,-50%)',
      'top:-150px',
      'left:-150px',
    ].join(';');
    document.body.appendChild(cursor);

    let cx = -300, cy = -300;
    let tx = -300, ty = -300;
    let rafId = null;
    let moved = false;

    document.addEventListener('mousemove', function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!moved) {
        moved = true;
        animateCursor();
      }
    }, { passive: true });

    function animateCursor() {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      cursor.style.left = cx + 'px';
      cursor.style.top  = cy + 'px';
      // Stop when close enough to target (< 0.5px)
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        rafId = requestAnimationFrame(animateCursor);
      } else {
        moved = false;
        rafId = null;
      }
    }
  }

  // --- SERVICE CARD TILT (subtle) ---
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'translateY(-4px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

})();
