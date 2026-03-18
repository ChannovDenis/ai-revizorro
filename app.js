/* ========================================
   ИИ-БИЗНЕС-РЕВИЗОРРО — Interactions & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // === NAV: scroll behavior ===
  const nav = document.getElementById('nav');
  let lastScroll = 0;
  let ticking = false;

  function updateNav() {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 80) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }

    if (currentScroll > lastScroll && currentScroll > 300) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }

    lastScroll = currentScroll;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // === MOBILE MENU ===
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // === SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // === SCROLL ANIMATIONS with GSAP ===
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // Fallback: IntersectionObserver
      initFallbackAnimations();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Animate all .anim-fade elements
    const animElements = document.querySelectorAll('.anim-fade');
    animElements.forEach((el, i) => {
      gsap.set(el, { opacity: 0, y: 30 });
      
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        }
      });
    });

    // Hero entrance — immediate, no scroll trigger
    const heroElements = document.querySelectorAll('.hero .anim-fade');
    heroElements.forEach((el, i) => {
      gsap.set(el, { opacity: 0, y: 40 });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3 + (i * 0.15),
        ease: 'power3.out',
      });
    });

    // Timeline items stagger
    const timelineItems = document.querySelectorAll('.timeline__item');
    timelineItems.forEach((item, i) => {
      gsap.set(item, { opacity: 0, y: 20 });
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
          once: true,
        }
      });
    });

    // Program cards stagger
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach((card, i) => {
      gsap.set(card, { opacity: 0, y: 30 });
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.program__grid',
          start: 'top 80%',
          once: true,
        }
      });
    });

    // Team cards stagger
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, i) => {
      gsap.set(card, { opacity: 0, y: 30 });
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.team__grid',
          start: 'top 80%',
          once: true,
        }
      });
    });

    // Selection steps stagger
    const selectionSteps = document.querySelectorAll('.selection__step');
    selectionSteps.forEach((step, i) => {
      gsap.set(step, { opacity: 0, y: 20 });
      gsap.to(step, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.selection__steps',
          start: 'top 85%',
          once: true,
        }
      });
    });

    // Selection arrows stagger
    const selectionArrows = document.querySelectorAll('.selection__step-arrow');
    selectionArrows.forEach((arrow, i) => {
      gsap.set(arrow, { opacity: 0, x: -10 });
      gsap.to(arrow, {
        opacity: 1,
        x: 0,
        duration: 0.4,
        delay: 0.1 + i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.selection__steps',
          start: 'top 85%',
          once: true,
        }
      });
    });

    // Benefit cards stagger
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach((card, i) => {
      gsap.set(card, { opacity: 0, y: 30 });
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.benefits__grid',
          start: 'top 80%',
          once: true,
        }
      });
    });

    // Parallax glow on hero
    gsap.to('.hero__glow', {
      y: 100,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      }
    });

    // Timeline line draw effect
    gsap.fromTo('.timeline__line', 
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
          once: true,
        }
      }
    );
  }

  // Fallback for when GSAP doesn't load
  function initFallbackAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.anim-fade').forEach(el => observer.observe(el));
    
    // Make hero elements visible immediately
    document.querySelectorAll('.hero .anim-fade').forEach(el => {
      el.classList.add('is-visible');
    });
  }

  // Wait a tick for GSAP scripts to load (they're deferred)
  if (typeof gsap !== 'undefined') {
    initGSAP();
  } else {
    // GSAP loads deferred — wait for it
    window.addEventListener('load', () => {
      setTimeout(initGSAP, 100);
    });
  }

  // === FAQ smooth open/close ===
  document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('summary');
    const content = item.querySelector('.faq-item__a');
    
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (item.open) {
        // Close
        content.style.maxHeight = content.scrollHeight + 'px';
        requestAnimationFrame(() => {
          content.style.maxHeight = '0';
          content.style.opacity = '0';
        });
        setTimeout(() => {
          item.open = false;
          content.style.maxHeight = '';
          content.style.opacity = '';
        }, 300);
      } else {
        // Open
        item.open = true;
        const h = content.scrollHeight;
        content.style.maxHeight = '0';
        content.style.opacity = '0';
        content.style.overflow = 'hidden';
        content.style.transition = 'max-height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease';
        requestAnimationFrame(() => {
          content.style.maxHeight = h + 'px';
          content.style.opacity = '1';
        });
        setTimeout(() => {
          content.style.maxHeight = '';
          content.style.overflow = '';
          content.style.transition = '';
        }, 350);
      }
    });
  });

});
