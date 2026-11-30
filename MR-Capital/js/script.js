/* =========================================================
   MR Capital – Main JavaScript
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Mobile Navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Image Preview Modal ---------- */
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  function openModal(src, title, desc) {
    if (!modal || !modalImage) return;
    modalImage.src = src;
    modalImage.alt = title || 'Design preview';
    if (modalTitle) modalTitle.textContent = title || '';
    if (modalDesc) modalDesc.textContent = desc || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Designs page cards
  document.querySelectorAll('.design-card.gallery-item').forEach(function (card) {
    card.addEventListener('click', function () {
      const img = card.querySelector('img');
      const title = card.querySelector('h3');
      const desc = card.querySelector('p');
      if (img) {
        openModal(img.src, title ? title.textContent : '', desc ? desc.textContent : '');
      }
    });
  });

  // Gallery page figures
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      const img = item.querySelector('img');
      const cap = item.querySelector('figcaption');
      if (img) {
        openModal(img.src, cap ? cap.textContent : '', '');
      }
    });
  });

  // Modal close handlers
  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* ---------- Form Validation ---------- */
  function setError(input, msgEl, message) {
    input.classList.add('error');
    if (msgEl) msgEl.textContent = message;
    return false;
  }

  function clearError(input, msgEl) {
    input.classList.remove('error');
    if (msgEl) msgEl.textContent = '';
  }

  function validateForm(form, rules) {
    let valid = true;
    rules.forEach(function (rule) {
      const input = form.querySelector(rule.selector);
      const msgEl = form.querySelector('[data-error="' + rule.key + '"]');
      if (!input) return;
      const value = input.value.trim();

      if (rule.required && !value) {
        valid = setError(input, msgEl, rule.requiredMsg) && valid;
        return;
      }
      if (value && rule.pattern && !rule.pattern.test(value)) {
        valid = setError(input, msgEl, rule.patternMsg) && valid;
        return;
      }
      if (value && rule.minLength && value.length < rule.minLength) {
        valid = setError(input, msgEl, rule.minMsg) && valid;
        return;
      }
      clearError(input, msgEl);
    });
    return valid;
  }

  // Live validation on blur/input (rules are read lazily from data-validate)
  document.querySelectorAll('form').forEach(function (form) {
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('blur', function () { field.dispatchEvent(new Event('validate')); });
      field.addEventListener('input', function () { field.dispatchEvent(new Event('validate')); });
      field.addEventListener('change', function () { field.dispatchEvent(new Event('validate')); });
      field.addEventListener('validate', function () {
        if (!form.dataset.validate) return;
        const rules = JSON.parse(form.dataset.validate);
        const rule = rules.find(function (r) { return r.selector === '#' + field.id; });
        if (!rule) return;
        const msgEl = form.querySelector('[data-error="' + rule.key + '"]');
        const value = field.value.trim();
        if (rule.required && !value) { setError(field, msgEl, rule.requiredMsg); return; }
        if (value && rule.pattern && !rule.pattern.test(value)) { setError(field, msgEl, rule.patternMsg); return; }
        clearError(field, msgEl);
      });
    });
  });

  // Training enquiry form
  const trainingForm = document.getElementById('trainingForm');
  if (trainingForm) {
    trainingForm.setAttribute('data-validate', JSON.stringify([
      { key: 'tName', selector: '#tName', required: true, requiredMsg: 'Please enter your full name.' },
      { key: 'tMobile', selector: '#tMobile', required: true, requiredMsg: 'Please enter your mobile number.', pattern: /^[6-9]\d{9}$/, patternMsg: 'Enter a valid 10-digit mobile number.' },
      { key: 'tEmail', selector: '#tEmail', required: true, requiredMsg: 'Please enter your email.', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Enter a valid email address.' },
      { key: 'tCourse', selector: '#tCourse', required: true, requiredMsg: 'Please select a course.' }
    ]));

    trainingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const rules = JSON.parse(trainingForm.dataset.validate);
      if (validateForm(trainingForm, rules)) {
        showSuccess(trainingForm, 'Thank you! Your enquiry has been noted. Our team will contact you soon.');
        trainingForm.reset();
      }
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.setAttribute('data-validate', JSON.stringify([
      { key: 'cName', selector: '#cName', required: true, requiredMsg: 'Please enter your name.' },
      { key: 'cPhone', selector: '#cPhone', required: true, requiredMsg: 'Please enter your phone number.', pattern: /^[6-9]\d{9}$/, patternMsg: 'Enter a valid 10-digit phone number.' },
      { key: 'cEmail', selector: '#cEmail', required: true, requiredMsg: 'Please enter your email.', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Enter a valid email address.' },
      { key: 'cSubject', selector: '#cSubject', required: true, requiredMsg: 'Please enter a subject.' },
      { key: 'cMessage', selector: '#cMessage', required: true, requiredMsg: 'Please write a message.', minLength: 10, minMsg: 'Message should be at least 10 characters.' }
    ]));

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const rules = JSON.parse(contactForm.dataset.validate);
      if (validateForm(contactForm, rules)) {
        showSuccess(contactForm, 'Thank you! Your message has been noted. We will get back to you soon.');
        contactForm.reset();
      }
    });
  }

  function showSuccess(form, message) {
    let banner = form.querySelector('.form-success');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'form-success';
      form.insertBefore(banner, form.firstChild);
    }
    banner.textContent = message;
    banner.classList.add('show');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { banner.classList.remove('show'); }, 6000);
  }

  /* ---------- Scroll to Top ---------- */
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-top';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  scrollBtn.innerHTML = '↑';
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', function () {
    scrollBtn.classList.toggle('show', window.scrollY > 500);
  });
  scrollBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Header shadow on scroll ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10
        ? '0 4px 20px rgba(74, 50, 32, 0.12)'
        : '0 2px 12px rgba(74, 50, 32, 0.05)';
    });
  }
})();
