/* ==========================================================================
   THROUGH THE UNKNOWN - Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const langSelect = document.getElementById('langSelect');
  const messageTextarea = document.getElementById('nachricht');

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

  // Bandsintown shows
  const showsState = {
    upcoming: null,
    past: null,
    error: false
  };

  const escapeHtml = (value) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatShowDate = (iso, lang) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };

  const showTitle = (event) => {
    if (event.title && event.title.trim()) return event.title.trim();
    if (event.venue && event.venue.name) return event.venue.name;
    return 'Through The Unknown';
  };

  const showCity = (event) => {
    const venue = event.venue || {};
    return (venue.city || venue.location || venue.name || '').toUpperCase();
  };

  const showVenueLine = (event) => {
    const venue = event.venue || {};
    const parts = [venue.name, venue.city, venue.country].filter(Boolean);
    // Avoid duplicating city if name already contains it
    return [...new Set(parts)].join(' · ');
  };

  const ticketUrl = (event) => {
    const offers = Array.isArray(event.offers) ? event.offers : [];
    const tickets = offers.find((offer) => offer && offer.url && /ticket/i.test(offer.type || ''));
    if (tickets) return tickets.url;
    const anyOffer = offers.find((offer) => offer && offer.url);
    if (anyOffer) return anyOffer.url;
    return event.url || TTU.BANDSINTOWN.pageUrl;
  };

  const renderShowsList = (container, events, { emptyKey, past = false } = {}) => {
    if (!container) return;
    const lang = currentLang();

    if (showsState.error) {
      container.innerHTML = `<div class="shows-error">${escapeHtml(TTU.t('shows.error', lang))}</div>`;
      return;
    }

    if (!events || !events.length) {
      container.innerHTML = `<div class="shows-empty">${escapeHtml(TTU.t(emptyKey, lang))}</div>`;
      return;
    }

    container.innerHTML = events
      .map((event) => {
        const href = ticketUrl(event);
        const ctaKey = Array.isArray(event.offers) && event.offers.length ? 'shows.tickets' : 'shows.more';
        return `
          <article class="show-row${past ? ' is-past' : ''}">
            <div class="show-date">${escapeHtml(formatShowDate(event.datetime, lang))}</div>
            <div class="show-city">${escapeHtml(showCity(event))}</div>
            <div class="show-event">
              <strong>${escapeHtml(showTitle(event))}</strong>
              <span>${escapeHtml(showVenueLine(event))}</span>
            </div>
            <div>
              <a href="${escapeHtml(href)}" class="btn ${past ? 'btn-outline' : 'btn-primary'} btn-sm" target="_blank" rel="noopener noreferrer">${escapeHtml(TTU.t(ctaKey, lang))}</a>
            </div>
          </article>
        `;
      })
      .join('');
  };

  const paintShows = () => {
    renderShowsList(document.getElementById('upcomingShows'), showsState.upcoming, {
      emptyKey: 'shows.empty'
    });
    renderShowsList(document.getElementById('pastShows'), showsState.past, {
      emptyKey: 'shows.pastEmpty',
      past: true
    });
  };

  const loadBandsintownShows = async () => {
    const upcomingEl = document.getElementById('upcomingShows');
    const pastEl = document.getElementById('pastShows');
    if (!upcomingEl && !pastEl) return;

    const { artistId, appId } = TTU.BANDSINTOWN;
    const base = `https://rest.bandsintown.com/artists/id_${artistId}/events`;

    try {
      const [upcomingRes, pastRes] = await Promise.all([
        fetch(`${base}/?app_id=${encodeURIComponent(appId)}`),
        fetch(`${base}/?app_id=${encodeURIComponent(appId)}&date=past`)
      ]);

      if (!upcomingRes.ok || !pastRes.ok) throw new Error('Bandsintown request failed');

      const upcoming = await upcomingRes.json();
      const past = await pastRes.json();

      showsState.upcoming = Array.isArray(upcoming) ? upcoming : [];
      showsState.past = (Array.isArray(past) ? past : [])
        .slice()
        .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
        .slice(0, 12);
      showsState.error = false;
    } catch (err) {
      console.error(err);
      showsState.upcoming = [];
      showsState.past = [];
      showsState.error = true;
    }

    paintShows();
  };

  loadBandsintownShows();
  document.addEventListener('ttu:langchange', paintShows);

  // Contact form → mailto
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = currentLang();
      const name = document.getElementById('name').value.trim();
      const organizer = document.getElementById('organizer').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const eventDate = (document.getElementById('eventDate')?.value || '').trim();
      const venue = document.getElementById('venue').value.trim();
      const eventTypeSelect = document.getElementById('eventType');
      const eventType = eventTypeSelect
        ? eventTypeSelect.options[eventTypeSelect.selectedIndex].textContent.trim()
        : '';
      const message = messageTextarea ? messageTextarea.value.trim() : '';

      const lines = [
        `${TTU.t('form.mailto.name', lang)}: ${name}`,
        `${TTU.t('form.mailto.organizer', lang)}: ${organizer}`,
        `${TTU.t('form.mailto.email', lang)}: ${email}`,
        phone ? `${TTU.t('form.mailto.phone', lang)}: ${phone}` : null,
        eventDate ? `${TTU.t('form.mailto.eventDate', lang)}: ${eventDate}` : null,
        `${TTU.t('form.mailto.venue', lang)}: ${venue}`,
        `${TTU.t('form.mailto.eventType', lang)}: ${eventType}`,
        '',
        `${TTU.t('form.mailto.message', lang)}:`,
        message
      ].filter((line) => line !== null);

      const mailtoBody = encodeURIComponent(lines.join('\n'));
      const mailtoSubject = encodeURIComponent(
        `[${TTU.SITE_DOMAIN}] Booking - ${organizer || name}`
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
