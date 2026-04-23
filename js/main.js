/**
 * 林雅琪 — Awwwards 提名设计师作品集
 * 主 JavaScript
 * 功能: 自定义光标、3D 倾斜效果、滚动视差、显示动画
 */

(function () {
  'use strict';

  // ============================
  // 预加载
  // ============================
  const preloader = document.getElementById('preloader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1500);
  });

  // ============================
  // 自定义光标
  // ============================
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  const hoverTargets = document.querySelectorAll('.hover-target');

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // 光标动画
  function animateCursor() {
    // 主光标 - 快速跟随
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    // 跟随光标 - 慢速跟随
    followerX += (mouseX - followerX) * 0.08;
    followerY += (mouseY - followerY) * 0.08;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // 悬停效果
  hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    target.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });

  // ============================
  // 导航栏滚动效果
  // ============================
  const nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 100) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ============================
  // 移动端菜单
  // ============================
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ============================
  // 3D 倾斜效果
  // ============================
  const tiltElements = document.querySelectorAll('[data-tilt]');

  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      el.style.transition = 'transform 0.5s ease';
    });

    el.addEventListener('mouseenter', () => {
      el.style.transition = 'none';
    });
  });

  // ============================
  // 滚动视差
  // ============================
  const parallaxElements = document.querySelectorAll('.parallax-text');

  function handleParallax() {
    const scrollY = window.scrollY;

    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.2;
      const yPos = scrollY * speed;
      el.style.transform = `translateY(${yPos}px)`;
    });
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  // ============================
  // 滚动显示动画
  // ============================
  const revealElements = document.querySelectorAll('.reveal-text');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================
  // 数字递增动画
  // ============================
  const statNumbers = document.querySelectorAll('.stat-number');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current) + suffix;
          }
        }, 30);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => countObserver.observe(el));

  // ============================
  // 平滑滚动锚点
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================
  // 联系表单
  // ============================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const btn = this.querySelector('.btn-submit span:first-child');
      const originalText = btn.textContent;

      btn.textContent = '发送中...';

      setTimeout(() => {
        btn.textContent = '已发送！';
        this.reset();

        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      }, 1000);
    });
  }

  // ============================
  // 跑马灯悬停暂停
  // ============================
  const marqueeSections = document.querySelectorAll('.marquee-section, .clients-marquee');

  marqueeSections.forEach(section => {
    section.addEventListener('mouseenter', () => {
      const track = section.querySelector('.marquee-track, .clients-track');
      if (track) track.style.animationPlayState = 'paused';
    });
    section.addEventListener('mouseleave', () => {
      const track = section.querySelector('.marquee-track, .clients-track');
      if (track) track.style.animationPlayState = 'running';
    });
  });

})();
