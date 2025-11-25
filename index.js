   // Helper
    const $ = (sel) => document.querySelector(sel);

    // Year in footer
    document.addEventListener('DOMContentLoaded', () => {
      $('#year').textContent = new Date().getFullYear();
    });

    // Theme toggle
    const themeToggleBtn = $('#themeToggle');
    const applyTheme = (mode) => {
      document.body.classList.toggle('theme-dark', mode === 'dark');
      document.body.classList.toggle('theme-light', mode !== 'dark');
      const icon = document.querySelector('.theme-icon');
      const label = document.querySelector('.theme-label');
      if (mode === 'dark') {
        icon.textContent = '🌙';
        label.textContent = 'Dark';
      } else {
        icon.textContent = '🌞';
        label.textContent = 'Light';
      }
      try { localStorage.setItem('theme', mode); } catch (_) {}
    };
    (() => {
      let mode = 'light';
      try {
        const saved = localStorage.getItem('theme');
        if (saved) mode = saved;
        else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) mode = 'dark';
      } catch (_) {}
      applyTheme(mode);
    })();
    themeToggleBtn.addEventListener('click', () => {
      const next = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
      applyTheme(next);
    });

    // Navbar subtle shadow on scroll
    const nav = document.querySelector('nav.navbar');
    const onScroll = () => nav.classList.toggle('shadow-sm', window.scrollY > 12);
    document.addEventListener('scroll', onScroll); onScroll();

    // Intersection animations
    const revealOnScroll = () => {
      const els = document.querySelectorAll('.fade-in-up, .rise-in');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'none';
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach((el) => io.observe(el));
    };
    document.addEventListener('DOMContentLoaded', revealOnScroll);

    // Gentle parallax breeze for shapes
    const shapes = document.querySelectorAll('.bg-shapes .shape');
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.02;
      shapes.forEach((s, i) => s.style.transform = `translateY(${y * (i+1)}px)`);
    });

    // Smooth internal anchor scroll
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Testimonials carousel autoplay + manual control
    const carouselEl = document.getElementById('testimonialCarousel');
    if (carouselEl) {
      const carousel = new bootstrap.Carousel(carouselEl, {
        interval: 4000,
        pause: false,
        ride: 'carousel',
        touch: true,
        wrap: true
      });
      // Pause on hover, resume on leave
      carouselEl.addEventListener('mouseenter', () => carousel.pause());
      carouselEl.addEventListener('mouseleave', () => carousel.cycle());
    }

    // Contact form basic validation (client-side only)
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        let valid = true;
        [name, email, message].forEach((field) => {
          if (!field.value.trim() || (field.type === 'email' && !/\S+@\S+\.\S+/.test(field.value))) {
            field.classList.add('is-invalid');
            valid = false;
          } else {
            field.classList.remove('is-invalid');
          }
        });

        if (!valid) {
          status.textContent = 'Please complete all fields properly.';
          status.className = 'small text-danger';
          return;
        }

        // Simulate send
        status.textContent = 'Request sent. We’ll reach out shortly.';
        status.className = 'small text-success';

        // Reset form after delay
        setTimeout(() => {
          form.reset();
          status.textContent = '';
        }, 2000);
      });
    }