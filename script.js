/* ==========================================================================
   THROUGH THE UNKNOWN - Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const merchButtons = document.querySelectorAll('[data-merch-item]');
  const subjectSelect = document.getElementById('betreff');
  const messageTextarea = document.getElementById('nachricht');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const langSelect = document.getElementById('langSelect');

  const currentLang = () => (langSelect && langSelect.value) || TTU.getStoredLang();

  // Background photo carousel
  const bgSlides = [...document.querySelectorAll('#pageBgCarousel .page-bg-slide')];
  if (bgSlides.length > 1) {
    let bgIndex = bgSlides.findIndex((slide) => slide.classList.contains('is-active'));
    if (bgIndex < 0) bgIndex = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const intervalMs = reduceMotion ? 12000 : 7000;

    window.setInterval(() => {
      bgSlides[bgIndex].classList.remove('is-active');
      bgIndex = (bgIndex + 1) % bgSlides.length;
      bgSlides[bgIndex].classList.add('is-active');
      // Warm the next image so transitions stay smooth
      const next = bgSlides[(bgIndex + 1) % bgSlides.length];
      if (next && next.loading === 'lazy') next.loading = 'eager';
    }, intervalMs);
  }

  // Language switcher
  if (langSelect && window.TTU) {
    const initial = TTU.getStoredLang();
    langSelect.value = initial;
    TTU.applyLanguage(initial);

    langSelect.addEventListener('change', () => {
      TTU.applyLanguage(langSelect.value);
    });
  }

  // Sticky header scroll effect
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navAnchors.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Prefill contact form from merch CTAs
  merchButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const itemName = btn.getAttribute('data-merch-item');
      const bookingSection = document.getElementById('booking');
      const lang = currentLang();

      if (subjectSelect) {
        subjectSelect.value = 'merch';
      }
      if (messageTextarea) {
        messageTextarea.value = TTU.t('merch.prefill', lang).replace('{item}', itemName);
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (messageTextarea) messageTextarea.focus();
        }, 650);
      }
    });
  });

  // Contact form → mailto
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = currentLang();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subjectOption = subjectSelect
        ? subjectSelect.options[subjectSelect.selectedIndex]
        : null;
      const subject = subjectOption
        ? subjectOption.textContent.trim()
        : TTU.t('form.subject.other', lang);
      const message = messageTextarea ? messageTextarea.value.trim() : '';

      const mailtoBody = encodeURIComponent(
        `${TTU.t('form.mailto.name', lang)}: ${name}\n` +
          `${TTU.t('form.mailto.email', lang)}: ${email}\n` +
          `${TTU.t('form.mailto.subject', lang)}: ${subject}\n\n` +
          `${TTU.t('form.mailto.message', lang)}:\n${message}`
      );
      const mailtoSubject = encodeURIComponent(
        `[${TTU.SITE_DOMAIN}] ${subject} - ${name}`
      );

      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.innerHTML = TTU.t('form.status', lang)
          .replace('{name}', name)
          .replace('{email}', TTU.BOOKING_EMAIL);
      }

      window.location.href =
        `mailto:${TTU.BOOKING_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
  }
});
