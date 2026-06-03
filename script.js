function toggleMenu() {
    const m = document.getElementById('mobileMenu');
    m.classList.toggle('open');
  }

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Staggered children
  document.querySelectorAll('.prog-grid, .faculty-grid, .testi-grid, .events-list').forEach(grid => {
    [...grid.children].forEach((child, i) => {
      child.style.transitionDelay = (i * 0.07) + 's';
    });
  });

  // Contact form
  function submitForm() {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    if (!fname || !email) {
      alert('Please fill in your name and email address.');
      return;
    }
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }

  // Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme) {
    body.classList.add(savedTheme);
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const currentTheme = body.classList.contains('dark-theme') ? 'dark-theme' : '';
    localStorage.setItem('theme', currentTheme);
  });

  // Admission Timer
  const countdownDate = new Date('July 31, 2026 23:59:59').getTime();
  const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');

    if (dEl) dEl.innerText = days.toString().padStart(2, '0');
    if (hEl) hEl.innerText = hours.toString().padStart(2, '0');
    if (mEl) mEl.innerText = minutes.toString().padStart(2, '0');
    if (sEl) sEl.innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
      clearInterval(timerInterval);
      const timerContainer = document.querySelector('.admission-timer');
      if (timerContainer) timerContainer.innerHTML = '<p style="color:red">Admissions Closed</p>';
    }
  }, 1000);

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const faqItem = button.parentElement;
      faqItem.classList.toggle('active');
      
      // Close other items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) item.classList.remove('active');
      });
    });
  });

  // Back to Top
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 60) {
      nav.style.height = '60px';
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.35)';
    } else {
      nav.style.height = '70px';
      nav.style.boxShadow = 'none';
    }
  });

  // Close mobile menu on outside click
  document.addEventListener('click', e => {
    const menu = document.getElementById('mobileMenu');
    const burger = document.querySelector('.nav-burger');
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('open');
    }
  });

  // Smooth number counter for hero stats
  function animateNum(el, target, suffix) {
    let start = 0;
    const dur = 1800;
    const step = 16;
    const inc = target / (dur / step);
    const t = setInterval(() => {
      start = Math.min(start + inc, target);
      el.textContent = Math.round(start).toLocaleString() + suffix;
      if (start >= target) clearInterval(t);
    }, step);
  }

  const heroObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const nums = document.querySelectorAll('.hero-stat .num');
      if (nums.length >= 3) {
        animateNum(nums[0], 2400, '+');
        nums[1].textContent = '98%';
        animateNum(nums[2], 52, '');
      }
      heroObserver.disconnect();
    }
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) heroObserver.observe(heroStats);
