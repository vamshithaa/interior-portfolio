/* ============================================================
   SoftEdge Interiors — Main Script
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Mobile Nav Toggle ─────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // ─── Navbar Scroll Effect ──────────────────────────────
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  // ─── Scroll Animations (IntersectionObserver) ─────────
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animatedElements.forEach(el => scrollObserver.observe(el));
  }

  // ─── Stats Counter Animation ──────────────────────────
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  if (statNumbers.length > 0) {
    let statsCounted = false;

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsCounted) {
          statsCounted = true;
          statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const counter = setInterval(() => {
              current += step;
              if (current >= target) {
                num.textContent = target + '+';
                clearInterval(counter);
              } else {
                num.textContent = Math.floor(current);
              }
            }, 16);
          });
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });

    statNumbers.forEach(el => statsObserver.observe(el));
  }

  // ─── Testimonial Slider ───────────────────────────────
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
  let currentSlide = 0;
  let testimonialAutoplay;

  function goToSlide(index) {
    if (!testimonialTrack) return;
    const slides = testimonialTrack.children;
    if (index < 0 || index >= slides.length) return;
    currentSlide = index;
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    const total = testimonialTrack ? testimonialTrack.children.length : 0;
    goToSlide((currentSlide + 1) % total);
  }

  if (testimonialTrack && testimonialDots.length > 0) {
    testimonialDots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.getAttribute('data-index')));
        clearInterval(testimonialAutoplay);
        testimonialAutoplay = setInterval(nextSlide, 5000);
      });
    });
    testimonialAutoplay = setInterval(nextSlide, 5000);
  }

  // ─── FAQ Accordion ────────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all
        faqItems.forEach(f => f.classList.remove('active'));
        // Toggle current
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // ─── Project Filter ───────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = '';
          // Re-trigger animation
          card.classList.remove('visible');
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ─── Contact Form Validation ──────────────────────────
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameField = document.getElementById('fullName');
      const emailField = document.getElementById('email');
      const phoneField = document.getElementById('phone');
      const projectTypeField = document.getElementById('projectType');
      const budgetField = document.getElementById('budget');
      const messageField = document.getElementById('message');

      let isValid = true;

      // Reset styles
      [nameField, emailField].forEach(field => {
        if (field) field.style.borderColor = '';
      });

      if (nameField && !nameField.value.trim()) {
        nameField.style.borderColor = '#e74c3c';
        isValid = false;
      }

      if (emailField && (!emailField.value.trim() || !emailField.value.includes('@'))) {
        emailField.style.borderColor = '#e74c3c';
        isValid = false;
      }

      if (isValid) {
        const btn = contactForm.querySelector('.btn');
        if (btn) {
          // Collect data for mailto
          const name = nameField.value.trim();
          const email = emailField.value.trim();
          const phone = phoneField ? phoneField.value.trim() : 'N/A';
          const projectType = projectTypeField ? projectTypeField.selectedOptions[0].text : 'N/A';
          const budget = budgetField ? budgetField.selectedOptions[0].text : 'N/A';
          const message = messageField ? messageField.value.trim() : '';

          const subject = encodeURIComponent(`Inquiry from ${name} via SoftEdge Portfolio`);
          const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Phone: ${phone}\n` +
            `Project Type: ${projectType}\n` +
            `Budget: ${budget}\n\n` +
            `Message:\n${message}`
          );

          btn.textContent = 'Redirecting to Email...';
          btn.style.background = '#27ae60';

          // Construct mailto link
          const mailtoLink = `mailto:vamshitharp@gmail.com?subject=${subject}&body=${body}`;

          // Use a small delay to show the feedback
          setTimeout(() => {
            window.location.href = mailtoLink;
            btn.textContent = '✓ Message Sent!';
            setTimeout(() => {
              btn.textContent = 'Send Message';
              btn.style.background = '';
              contactForm.reset();
            }, 3000);
          }, 500);
        }
      }
    });
  }

  // ─── Smooth Scroll for Anchor Links ───────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
