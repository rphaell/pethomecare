/**
 * Home Pet Care Aracaju – Script principal (v2 – Pet-Friendly Redesign)
 * Funcionalidades: Smooth Scroll, Header Dinâmico, Menu Mobile, WhatsApp inteligente, Animações
 */

(function () {
  'use strict';

  // ===== ELEMENTOS =====
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');

  // ===== HEADER DINÂMICO (sombra ao rolar) =====
  function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 20) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ===== MENU MOBILE TOGGLE =====
  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.classList.toggle('hamburger--active', isOpen);
    // Bloqueia scroll do body quando menu está aberto
    document.body.style.overflow = isOpen ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // ===== FECHAR MENU AO CLICAR EM LINK =====
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      hamburger.classList.remove('hamburger--active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== FECHAR MENU AO CLICAR FORA =====
  document.addEventListener('click', function (e) {
    if (
      nav.classList.contains('nav--open') &&
      !nav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      nav.classList.remove('nav--open');
      hamburger.classList.remove('hamburger--active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // ===== SMOOTH SCROLL COM OFFSET =====
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          const headerHeight = header.offsetHeight;
          const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ===== WHATSAPP LINKS =====
  // Todas as CTAs de WhatsApp já possuem URLs pré-formatadas no HTML.
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
  whatsappLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href.includes('wa.me')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // ===== ANIMAÇÃO DE ENTRADA (Intersection Observer) =====
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const fadeElements = document.querySelectorAll(
    '.card, .package-card, .custom-package, .about__story, .about__support-card, .about__mission, .neighborhood-tag, .hero__content, .hero__visual'
  );

  // Adiciona classe inicial de invisibilidade
  fadeElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        // Adiciona delay baseado no índice para efeito cascata
        const siblings = Array.from(el.parentElement.children);
        const index = siblings.indexOf(el);
        const delay = index * 80;

        setTimeout(function () {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, Math.min(delay, 400));

        observer.unobserve(el);
      }
    });
  }, observerOptions);

  fadeElements.forEach(function (el) {
    observer.observe(el);
  });

  // ===== ESCAPE KEY FECHA MENU MOBILE =====
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      hamburger.classList.remove('hamburger--active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

})();
