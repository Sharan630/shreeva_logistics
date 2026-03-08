document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      body.classList.toggle('nav-open');
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        navLinks.classList.remove('open');
        body.classList.remove('nav-open');
      }
    });
  }

  // Smooth scroll (enhancement in case browser doesn't support CSS smooth scroll behavior)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Animated counters
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target') || '0', 10);
    if (!target) return;

    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const value = Math.floor(target * eased);
      counter.textContent = value.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const countersObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !countersStarted) {
              countersStarted = true;
              counters.forEach(animateCounter);
              obs.disconnect();
            }
          });
        },
        {
          threshold: 0.3,
        }
      );

      const watchTarget = counters[0].closest('.about-stats') || counters[0];
      countersObserver.observe(watchTarget);
    } else {
      counters.forEach(animateCounter);
    }
  }

  // Testimonials slider
  const testimonials = Array.from(document.querySelectorAll('.testimonial'));
  const dots = Array.from(document.querySelectorAll('.testimonial-dots .dot'));
  let currentIndex = 0;
  let sliderInterval;

  function showTestimonial(index) {
    testimonials.forEach((t, i) => {
      t.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  function startSlider() {
    if (!testimonials.length) return;
    sliderInterval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % testimonials.length;
      showTestimonial(nextIndex);
    }, 5500);
  }

  if (testimonials.length && dots.length) {
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showTestimonial(index);
        if (sliderInterval) {
          clearInterval(sliderInterval);
        }
        startSlider();
      });
    });

    startSlider();
  }

  // Basic non-functional contact form handler (prevent page reload)
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      alert('Thank you for reaching out to Shreeva Logistics. We will get back to you shortly.');
    });
  }
});

