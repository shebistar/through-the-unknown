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
  const formSubmit = document.getElementById('formSubmit');
  const formNext = document.getElementById('formNext');
  const langSelect = document.getElementById('langSelect');

  const currentLang = () => (langSelect && langSelect.value) || TTU.getStoredLang();

  // Keep Formspree return URL in sync with the current origin (local / prod)
  if (formNext) {
    formNext.value = `${window.location.origin}${window.location.pathname}?booking=sent#booking`;
  }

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

  const formatShowDate = (iso, lang, { short = false } = {}) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    if (short) {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      return `${day}.${month}.`;
    }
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

  const venueOverride = (event) => {
    const map = (TTU.BANDSINTOWN && TTU.BANDSINTOWN.venueOverrides) || {};
    return map[String(event.id)] || null;
  };

  const showCity = (event, { uppercase = true } = {}) => {
    const override = venueOverride(event);
    const venue = event.venue || {};
    const city = (override && override.city) || venue.city || venue.location || '';
    if (!city) return '';
    return uppercase ? city.toUpperCase() : city;
  };

  const looksLikeEventName = (name) => {
    if (!name) return true;
    return (
      name.length > 42 ||
      /\|/.test(name) ||
      /@/.test(name) ||
      /contest|masters|master|festival|fest\b|night|live stream|support|tour|vol\.|mein schlossplatz/i.test(
        name
      )
    );
  };

  // Prefer a real venue/site name — never fall back to street addresses.
  const showLocation = (event) => {
    const override = venueOverride(event);
    if (override && override.location) return override.location;

    const venue = event.venue || {};
    const name = (venue.name || '').trim();
    if (name && !looksLikeEventName(name)) return name;
    return '';
  };

  const showVenueLine = (event) => {
    const parts = [showLocation(event), showCity(event, { uppercase: false })].filter(Boolean);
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

        if (past) {
          const date = formatShowDate(event.datetime, lang, { short: true });
          const city = showCity(event, { uppercase: false });
          const location = showLocation(event);
          const label = [date, city, location].filter(Boolean).join(' ');
          return `
            <a class="show-row is-past is-past-compact" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}">
              <span class="show-date">${escapeHtml(date)}</span>
              <span class="show-city">${escapeHtml(city)}</span>
              <span class="show-location">${escapeHtml(location)}</span>
            </a>
          `;
        }

        const ctaKey = Array.isArray(event.offers) && event.offers.length ? 'shows.tickets' : 'shows.more';
        return `
          <article class="show-row">
            <div class="show-date">${escapeHtml(formatShowDate(event.datetime, lang))}</div>
            <div class="show-city">${escapeHtml(showCity(event))}</div>
            <div class="show-event">
              <strong>${escapeHtml(showTitle(event))}</strong>
              <span>${escapeHtml(showVenueLine(event))}</span>
            </div>
            <div>
              <a href="${escapeHtml(href)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">${escapeHtml(TTU.t(ctaKey, lang))}</a>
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

  // Contact form → Formspree (spam honeypot + optional CAPTCHA / auto-reply in Formspree settings)
  const showFormStatus = (key, isError = false) => {
    if (!formStatus) return;
    formStatus.style.display = 'block';
    formStatus.classList.toggle('is-error', isError);
    formStatus.innerHTML = TTU.t(key, currentLang());
  };

  if (new URLSearchParams(window.location.search).get('booking') === 'sent') {
    showFormStatus('form.status');
    const bookingSection = document.getElementById('booking');
    if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState({}, '', `${window.location.pathname}#booking`);
  }

  // Native Formspree POST (required when reCAPTCHA is enabled in Formspree settings).
  // Formspree shows the captcha challenge, then redirects back via `_next`.
  if (contactForm) {
    contactForm.addEventListener('submit', () => {
      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.classList.remove('is-error');
        formStatus.textContent = TTU.t('form.sending', currentLang());
      }
      if (formSubmit) formSubmit.disabled = true;
    });
  }
});
