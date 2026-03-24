
document.addEventListener('DOMContentLoaded', () => {


  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', e => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
    }
  });


 
  const navbar = document.getElementById('navbar');

  const updateNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();



  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));



  const filterBtns   = document.querySelectorAll('.filter-btn');
  const missionItems = document.querySelectorAll('.mission-entry');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      missionItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
        if (match) item.classList.add('visible');
      });
    });
  });



  const statContainer = document.getElementById('statBars');
  let statsAnimated = false;

  if (statContainer) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;

          statContainer.querySelectorAll('.stat-fill').forEach((fill, i) => {
            setTimeout(() => {
              fill.style.width = fill.dataset.width + '%';
            }, i * 100);
          });

          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    statObserver.observe(statContainer);
  }



  const form         = document.getElementById('contactForm');
  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const msgInput     = document.getElementById('message');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const msgError     = document.getElementById('messageError');
  const formSuccess  = document.getElementById('formSuccess');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = (input, errorEl, opts = {}) => {
    const val = input.value.trim();
    if (opts.required && !val) {
      errorEl.textContent = 'This field is required.';
      return false;
    }
    if (opts.email && !emailRe.test(val)) {
      errorEl.textContent = 'Enter a valid email address.';
      return false;
    }
    errorEl.textContent = '';
    return true;
  };

  
  [nameInput, emailInput, msgInput].forEach(input => {
    input.addEventListener('input', () => {
      document.getElementById(input.id + 'Error').textContent = '';
      formSuccess.classList.remove('visible');
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const ok = [
      validate(nameInput,  nameError,  { required: true }),
      validate(emailInput, emailError, { required: true, email: true }),
      validate(msgInput,   msgError,   { required: true }),
    ].every(Boolean);

    if (!ok) return;

    form.reset();
    formSuccess.classList.add('visible');
  });

});