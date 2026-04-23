/**
 * ELARA VOSS — Designer Portfolio
 * Main JavaScript
 * Features: Custom cursor, 3D tilt, scroll parallax, reveal animations
 */

(function () {
  'use strict';

  // ==========================================
  // Custom Cursor
  // ==========================================
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursor-follower');
  const hoverTargets = document.querySelectorAll('.hover-target, a, button, .form-input, .work-image-wrapper');

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;
  let isCursorActive = false;

  // Only use custom cursor on non-touch devices
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  if (!isTouchDevice && cursor && cursorFollower) {
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smooth cursor animation
    function animateCursor() {
      // Main cursor — fast response
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';

      // Follower — slower, smoother
      followerX += (mouseX - followerX) * 0.08;
      followerY += (mouseY - followerY) * 0.08;
      cursorFollower.style.left = followerX + 'px';
      cursorFollower.style.top = followerY + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects on interactive elements
    hoverTargets.forEach(function (target) {
      target.addEventListener('mouseenter', function () {
        cursor.classList.add('active');
        cursorFollower.classList.add('active');
        isCursorActive = true;
      });

      target.addEventListener('mouseleave', function () {
        cursor.classList.remove('active');
        cursorFollower.classList.remove('active');
        isCursorActive = false;
      });
    });
  }

  // ==========================================
  // Preloader
  // ==========================================
  window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    setTimeout(function () {
      if (preloader) {
        preloader.classList.add('loaded');
      }
    }, 2000);
  });

  // ==========================================
  // Navigation
  // ==========================================
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Scroll-based nav styling
  let lastScrollY = 0;
  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  }, { passive: true });

  // Mobile menu toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // 3D Tilt Effect on Portfolio Images
  // ==========================================
  const tiltElements = document.querySelectorAll('[data-tilt]');

  if (!isTouchDevice) {
    tiltElements.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        const image = el.querySelector('.work-image');
        if (image) {
          image.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.05)';
        }
      });

      el.addEventListener('mouseleave', function () {
        const image = el.querySelector('.work-image');
        if (image) {
          image.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        }
      });
    });
  }

  // ==========================================
  // Scroll Parallax
  // ==========================================
  const parallaxElements = document.querySelectorAll('.parallax-text');

  function updateParallax() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    parallaxElements.forEach(function (el) {
      const speed = parseFloat(el.getAttribute('data-speed')) || 0.1;
      const rect = el.getBoundingClientRect();
      const elementTop = rect.top + scrollY;

      // Only apply parallax when element is near viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        const offset = (scrollY - elementTop) * speed;
        el.style.transform = 'translateY(' + offset + 'px)';
      }
    });
  }

  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();

  // ==========================================
  // Scroll Reveal Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-text');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after revealing
        // revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ==========================================
  // Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        const navHeight = nav.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // Contact Form Handling
  // ==========================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(this);
      const data = {};
      formData.forEach(function (value, key) {
        data[key] = value;
      });

      // Simulate form submission
      const submitBtn = this.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span>';
      submitBtn.disabled = true;

      setTimeout(function () {
        submitBtn.innerHTML = '<span>Message Sent!</span><span>&#10003;</span>';
        submitBtn.style.background = '#16a34a';

        setTimeout(function () {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          contactForm.reset();
        }, 2500);
      }, 1500);
    });
  }

  // ==========================================
  // Active Navigation Link Highlighting
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    const scrollY = window.scrollY + 200;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + sectionId) {
            link.style.color = 'var(--color-accent)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ==========================================
  // Stat Counter Animation
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');

  const statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(function () {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 30);

        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(function (el) {
    statObserver.observe(el);
  });

  // ==========================================
  // Performance: Throttle scroll events
  // ==========================================
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        // All scroll-based animations handled by individual listeners
        ticking = false;
      });
      ticking = true;
    }
  }

  // ==========================================
  // Initialize
  // ==========================================
  console.log('%c ELARA VOSS ', 'background: #FF6B00; color: #0a0a0a; font-size: 16px; font-weight: bold; padding: 4px 8px;');
  console.log('%c Crafted with obsessive attention to detail. ', 'color: #737373; font-size: 12px;');

})();
