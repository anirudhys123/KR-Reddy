// ─── AOS INIT ───
document.addEventListener('DOMContentLoaded', function () {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 120,
  });
});

// ─── NAVBAR BEHAVIOR (scroll, toggle, indicator) ───
(function() {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const collapse = document.getElementById('navbarNav');
  const backdrop = document.getElementById('mobileBackdrop');
  if (!nav || !toggle || !collapse || !backdrop) return;

  const links = collapse.querySelectorAll('.nav-link-custom');
  const indicator = collapse.querySelector('.nav-indicator');
  const navList = collapse.querySelector('.navbar-nav');

  // 1. Scroll effect (adds .is-scrolled)
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 2. Mobile menu toggle + backdrop
  function closeMenu() {
    collapse.classList.remove('show');
    backdrop.classList.remove('show');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  function openMenu() {
    collapse.classList.add('show');
    backdrop.classList.add('show');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  toggle.addEventListener('click', () => {
    const isOpen = collapse.classList.contains('show');
    isOpen ? closeMenu() : openMenu();
  });

  backdrop.addEventListener('click', closeMenu);
  links.forEach(l => l.addEventListener('click', closeMenu));

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992) closeMenu();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // 3. Sliding indicator (desktop only)
  if (indicator && navList) {
    function moveIndicator(el) {
      if (window.innerWidth < 992) return;
      const navRect = navList.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      indicator.style.left = (r.left - navRect.left) + 'px';
      indicator.style.width = r.width + 'px';
    }

    const activeLink = collapse.querySelector('.nav-link-custom.active');
    if (activeLink) {
      // Wait for layout to settle
      window.addEventListener('load', () => moveIndicator(activeLink));
    }

    links.forEach(l => {
      l.addEventListener('mouseenter', () => moveIndicator(l));
      l.addEventListener('focus', () => moveIndicator(l));
    });

    navList.addEventListener('mouseleave', () => {
      if (activeLink) moveIndicator(activeLink);
    });

    window.addEventListener('resize', () => {
      if (activeLink) moveIndicator(activeLink);
    });
  }
})();

// ─── ANIMATED COUNTERS ───
function animateCounters() {
  const counters = document.querySelectorAll('.counter-value');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        let current = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target.toLocaleString();
            clearInterval(timer);
          } else {
            el.textContent = current.toLocaleString();
          }
        }, 20);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

document.addEventListener('DOMContentLoaded', animateCounters);

// ─── SMOOTH SCROLL FOR ANCHOR LINKS (only on pages with sections) ───
document.addEventListener('DOMContentLoaded', function() {
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        const toggle = document.getElementById('navToggle');
        const collapse = document.getElementById('navbarNav');
        if (toggle && collapse && collapse.classList.contains('show')) {
          toggle.click();
        }
      }
    });
  });
});