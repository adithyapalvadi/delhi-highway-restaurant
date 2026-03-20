/* ============================================
   Delhi Highway Restaurant - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sticky Navbar ----
  const navbar = document.getElementById('navbar');
  const floatingBtn = document.getElementById('floatingBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      floatingBtn.style.opacity = '1';
      floatingBtn.style.pointerEvents = 'auto';
    } else {
      navbar.classList.remove('scrolled');
      floatingBtn.style.opacity = '0';
      floatingBtn.style.pointerEvents = 'none';
    }
  });

  // Initially hide floating button
  floatingBtn.style.opacity = '0';
  floatingBtn.style.pointerEvents = 'none';
  floatingBtn.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  // ---- Mobile Navigation ----
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  // ---- Menu Category Tabs ----
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuCategories = document.querySelectorAll('.menu-category');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs and categories
      menuTabs.forEach(t => t.classList.remove('active'));
      menuCategories.forEach(c => c.classList.remove('active'));

      // Add active to clicked tab and matching category
      tab.classList.add('active');
      const category = tab.getAttribute('data-category');
      const targetCategory = document.querySelector(`.menu-category[data-category="${category}"]`);
      if (targetCategory) {
        targetCategory.classList.add('active');

        // Trigger fade-in for newly visible cards
        const cards = targetCategory.querySelectorAll('.fade-in');
        cards.forEach((card, index) => {
          card.classList.remove('visible');
          setTimeout(() => {
            card.classList.add('visible');
          }, index * 100);
        });
      }
    });
  });

  // ---- Reservation Form ----
  const form = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');

  // Set minimum date to today
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;

    // Basic validation
    if (!name || !phone || !date || !time || !guests) {
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\+]?[\d\s\-]{10,15}$/;
    if (!phoneRegex.test(phone)) {
      alert('Please enter a valid phone number.');
      return;
    }

    // Show success message
    form.style.display = 'none';
    formSuccess.classList.add('show');

    // Reset after 5 seconds
    setTimeout(() => {
      form.reset();
      form.style.display = 'block';
      formSuccess.classList.remove('show');
    }, 5000);
  });

  // ---- Scroll Fade-In Animations ----
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Active Nav Link on Scroll ----
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--gold)';
      }
    });
  });

});

// Global function for mobile nav close
function closeMobileNav() {
  document.getElementById('hamburger').classList.remove('active');
  document.getElementById('mobileNav').classList.remove('active');
  document.body.style.overflow = '';
}
