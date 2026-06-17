/**
 * Olygrat Technologies — Premium JS
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── MOBILE DRAWER ── */
  const hamburger   = document.getElementById('hamburger');
  const drawer      = document.getElementById('mobileDrawer');
  const overlay     = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const openDrawer  = () => { hamburger.classList.add('open'); drawer.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; };
  const closeDrawer = () => { hamburger.classList.remove('open'); drawer.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(l => l.addEventListener('click', closeDrawer));

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = navbar.offsetHeight;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── BOOKING FORM ── */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const device  = document.getElementById('deviceType').value;
      const problem = document.getElementById('problem').value;
      const time    = document.getElementById('preferredTime').value;
      if (device && problem && time) {
        const msg = `Hi Olygrat, I'd like to book a repair:\n\nDevice: ${device}\nProblem: ${problem}\nPreferred Time: ${time}`;
        window.open(`https://wa.me/2347039992436?text=${encodeURIComponent(msg)}`, '_blank');
      }
    });
  }

  /* ── WHATSAPP FLOAT PULSE ── */
  const waFloat = document.getElementById('waFloat');
  if (waFloat) {
    setInterval(() => {
      waFloat.style.transform = 'scale(1.15)';
      setTimeout(() => { waFloat.style.transform = ''; }, 400);
    }, 5000);
  }

  /* ── ACTIVE NAV HIGHLIGHT ── */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + navbar.offsetHeight + 80;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${sec.id}` ? 'var(--white)' : '';
          const after = a.getAttribute('href') === `#${sec.id}`;
          a.style.setProperty('--active', after ? '100%' : '0%');
        });
      }
    });
  }, { passive: true });

});
