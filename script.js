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

  // 1. Sticky Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navAnchors.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Pre-fill Contact Form when clicking a Merch item
  merchButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const itemName = btn.getAttribute('data-merch-item');
      const bookingSection = document.getElementById('booking');

      if (subjectSelect) {
        subjectSelect.value = 'Merch-Bestellung / Anfrage';
      }
      if (messageTextarea) {
        messageTextarea.value = `Hallo Through The Unknown,\n\nich interessiere mich für folgenden Merch-Artikel: ${itemName}.\nGewünschte Größe / Menge: `;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (messageTextarea) messageTextarea.focus();
        }, 650);
      }
    });
  });

  // 4. Contact Form Handler (Mailto fallback for static servers + confirmation UI)
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = subjectSelect ? subjectSelect.value : 'Website-Anfrage';
      const message = messageTextarea ? messageTextarea.value.trim() : '';

      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nE-Mail: ${email}\nBetreff: ${subject}\n\nNachricht:\n${message}`
      );
      const mailtoSubject = encodeURIComponent(`[thrutheunknown.de] ${subject} - ${name}`);

      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.innerHTML = `Danke <strong>${name}</strong>! Dein E-Mail-Programm wird geöffnet, um deine Anfrage direkt an <strong>booking@thrutheunknown.de</strong> zu senden.`;
      }

      window.location.href = `mailto:booking@thrutheunknown.de?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
  }
});
