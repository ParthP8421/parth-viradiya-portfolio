/* ==========================================================================
   Parth Viradiya — Portfolio interactions
   ========================================================================== */
(function () {
  'use strict';

  var CONTACT_EMAIL = 'parthpatel6194109@gmail.com';
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: shadow on scroll ---------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var update = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    var desktopQuery = window.matchMedia('(min-width: 961px)');

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after choosing a destination.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when the viewport grows to desktop size.
    var onChange = function (e) { if (e.matches) setOpen(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onChange);
    else desktopQuery.addListener(onChange);
  }

  /* ---------- Active navigation link ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute('href').slice(1)] = link;
    });

    var sections = Object.keys(byId)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var setActive = function (id) {
      links.forEach(function (link) {
        var active = link === byId[id];
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    // A section is "current" when it crosses a band just below the header.
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-30% 0px -65% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Stagger siblings that share a parent (cards in a grid, hero lines).
    var groups = new Map();
    items.forEach(function (el) {
      var parent = el.parentElement;
      var index = groups.get(parent) || 0;
      el.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
      groups.set(parent, index + 1);
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Contact form (mailto fallback, no backend) ---------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = document.getElementById('form-status');
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var rules = {
      name: function (v) {
        if (!v) return 'Please enter your name.';
        if (v.length < 2) return 'Name should be at least 2 characters.';
        return '';
      },
      email: function (v) {
        if (!v) return 'Please enter your email address.';
        if (!EMAIL_PATTERN.test(v)) return 'Please enter a valid email address, e.g. name@company.com.';
        return '';
      },
      message: function (v) {
        if (!v) return 'Please write a short message.';
        if (v.length < 10) return 'Message should be at least 10 characters.';
        return '';
      }
    };

    function validateField(name) {
      var input = form.elements[name];
      var error = rules[name](input.value.trim());
      var field = input.closest('.field');
      var errorEl = document.getElementById(input.getAttribute('aria-describedby'));

      field.classList.toggle('has-error', Boolean(error));
      input.setAttribute('aria-invalid', error ? 'true' : 'false');
      if (errorEl) errorEl.textContent = error;
      return !error;
    }

    // Validate a field on blur, then live once it has been flagged.
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      input.addEventListener('blur', function () {
        if (input.value.trim()) validateField(name);
      });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') validateField(name);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = '';
      status.className = 'form-status';

      var invalid = Object.keys(rules).filter(function (name) { return !validateField(name); });
      if (invalid.length) {
        form.elements[invalid[0]].focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var subject = form.elements.subject.value.trim() || 'Project enquiry from ' + name;
      var message = form.elements.message.value.trim();

      var body = message + '\n\n—\n' + name + '\n' + email;
      var href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = href;

      status.classList.add('is-success');
      status.innerHTML = 'Your email app should now open with the message ready to send. ' +
        'If nothing opened, email me directly at <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.';
    });
  }

  /* ---------- Hero CTA: prefill the inquiry type in the contact form ---------- */
  function initInquiryPrefill() {
    var subject = document.getElementById('cf-subject');
    if (!subject) return;

    document.querySelectorAll('a[data-inquiry]').forEach(function (link) {
      link.addEventListener('click', function () {
        // Only fill an empty subject, or one this script filled earlier.
        if (!subject.value.trim() || subject.dataset.prefilled === 'true') {
          subject.value = link.getAttribute('data-inquiry');
          subject.dataset.prefilled = 'true';
        }
      });
    });

    subject.addEventListener('input', function () {
      subject.dataset.prefilled = 'false';
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initMobileNav();
    initScrollSpy();
    initReveal();
    initContactForm();
    initInquiryPrefill();
    initYear();
  });
})();
