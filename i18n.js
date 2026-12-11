/* ==========================================================================
   Through The Unknown — EN / DE translations
   English is the default site language.
   ========================================================================== */

window.TTU = window.TTU || {};

TTU.SITE_DOMAIN = 'throughtheunknown.de';
TTU.BOOKING_EMAIL = 'throughtheunknownband@gmail.com';
TTU.FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejekoy';
TTU.DEFAULT_LANG = 'en';
TTU.STORAGE_KEY = 'ttu-lang';

TTU.BANDSINTOWN = {
  artistId: '15617103',
  appId: '61546da0abaeb53e4516c22247a477d5',
  pageUrl: 'https://www.bandsintown.com/a/15617103-through-the-unknown',
  // Bandsintown often stores the event title in venue.name — map real venues here.
  venueOverrides: {
    '107940664': { city: 'Leinfelden-Echterdingen', location: 'Jugendhaus AREAL' },
    '108297047': { city: 'Stuttgart', location: 'Schlossplatz' },
    '108901542': { city: 'Fellbach', location: 'Jugendhaus Fellbach' },
    '108474830': { city: 'Sulzbach an der Murr', location: 'Belinda Diskothek' },
    '108679949': { city: 'Ditzingen', location: 'Jugendhaus Ditzingen' },
    '108474983': { city: 'Stuttgart', location: 'Club Schocken' },
    '107931903': { city: 'Live Stream', location: 'Stagehouse TV' }
  }
};

TTU.translations = {
  en: {
    'meta.title': 'Through The Unknown | Metalcore from Stuttgart',
    'meta.description': 'Through The Unknown from Stuttgart stands for metalcore with punch and melodic depth. Stream now and check upcoming shows.',
    'nav.home': 'Through The Unknown home',
    'nav.main': 'Main navigation',
    'nav.shows': 'Shows',
    'nav.media': 'Music & Videos',
    'nav.band': 'Band',
    'nav.merch': 'Merch',
    'nav.booking': 'Booking',
    'nav.menu': 'Open menu',
    'lang.label': 'Language',
    'hero.tagline': 'METALCORE FROM STUTTGART. HEAVY, INTENSE, AND HUMAN.',
    'hero.listen': 'LISTEN NOW',
    'hero.shows': 'LIVE DATES',
    'hero.follow': 'Follow us on:',
    'shows.kicker': 'ON STAGE',
    'shows.title': 'Upcoming Shows',
    'shows.past': 'Past Shows',
    'shows.loading': 'Loading shows…',
    'shows.empty': 'No upcoming shows yet. Follow us on Bandsintown or get in touch via booking.',
    'shows.pastEmpty': 'Past shows will appear here once they are listed on Bandsintown.',
    'shows.error': 'Shows could not be loaded right now. Please try again later.',
    'shows.tickets': 'TICKETS / INFO',
    'shows.more': 'MORE INFO',
    'shows.bit': 'Track on Bandsintown',
    'shows.note': 'New dates appear here automatically from Bandsintown.<br /><strong>Promoters &amp; bookers:</strong> Want Through The Unknown for your event or festival? Write to us via the <a href="#booking">booking form</a>.',
    'media.kicker': 'SOUND &amp; LIVE ENERGY',
    'media.title': 'Music & Videos',
    'media.listenEverywhere': 'Listen on',
    'media.spotify': 'SPOTIFY STREAM',
    'media.spotify.open': 'OPEN ON SPOTIFY',
    'media.spotify.title': 'Through The Unknown on Spotify',
    'media.live': 'LIVE PERFORMANCE',
    'media.youtube.open': 'ALL VIDEOS ON YOUTUBE',
    'band.kicker': 'ABOUT US',
    'band.title': 'Band',
    'band.lead': 'Through The Unknown from Stuttgart stands for metalcore with modern punch and melodic depth. The band combines the heaviness, precision, and energy of contemporary metalcore with the darker melodies of melodic death metal.',
    'band.body': 'Inspired by acts like Trivium, Bleed From Within, The Ghost Inside, and Sylosis, the band creates a sound between aggression, atmosphere, and emotional weight. On their debut EP <em>For Free</em>, Through The Unknown confronts social decay, digital dystopia, and personal inner conflict. Live, the band delivers high-energy shows that pull the crowd in from the first second.',
    'band.quote': 'The result is a clear statement: metalcore with substance — heavy, intense, and human.',
    'band.photoHint': 'Photo coming soon',
    'merch.kicker': 'SUPPORT THE SCENE',
    'merch.title': 'Official Merch',
    'merch.photo': 'Product photo coming soon',
    'merch.shirt.title': 'BAND T-SHIRT',
    'merch.shirt.desc': 'High-quality cotton shirt with front print. Available in S, M, L, XL &amp; XXL.',
    'merch.patch.title': 'BAND-PATCH',
    'merch.patch.desc': 'Embroidered patch with the Through The Unknown logo for jackets, vests, or backpacks.',
    'merch.patch.tag': 'Embroidered',
    'merch.atShows': 'At our Shows',
    'booking.kicker': 'PROMOTERS &amp; CONTACT',
    'booking.title': 'Booking',
    'booking.epk.title': 'EPK DOWNLOAD (ZIP)',
    'booking.epk.desc': 'Band info PDF, press photos &amp; logos',
    'booking.ready': 'READY FOR THE STAGE',
    'booking.copy': 'Looking for high-impact metalcore from the Stuttgart area that grabs the crowd from the first second? Send your inquiry for club shows, festivals, or support slots.',
    'booking.location': 'Stuttgart / Baden-Württemberg, Germany',
    'form.name': 'Name *',
    'form.name.ph': 'Your name',
    'form.role': 'Your Role *',
    'form.role.ph': 'Please select…',
    'form.role.organizer': 'Organizer / Booker',
    'form.role.club': 'Club',
    'form.role.agency': 'Agency',
    'form.role.other': 'Other',
    'form.email': 'Email *',
    'form.email.ph': 'you@email.com',
    'form.phone': 'Phone (optional)',
    'form.phone.ph': '+49 …',
    'form.eventDate': 'Event date (optional)',
    'form.venue': 'Venue / City *',
    'form.venue.ph': 'Venue and city',
    'form.eventType': 'Event type *',
    'form.eventType.ph': 'Please select…',
    'form.eventType.club': 'Club show',
    'form.eventType.festival': 'Festival',
    'form.eventType.support': 'Support slot',
    'form.eventType.private': 'Private event',
    'form.eventType.other': 'Other',
    'form.message': 'Message *',
    'form.message.ph': 'Tell us more about the show…',
    'form.privacy': 'I agree to the processing of my data for handling this booking request. Details in the <a href="datenschutz.html">privacy policy</a>.',
    'form.submit': 'SEND MESSAGE',
    'form.status': 'Thanks! Your booking request was sent. We will get back to you soon.',
    'form.status.error': 'Sorry — the request could not be sent. Please try again or email throughtheunknownband@gmail.com.',
    'form.sending': 'Sending…',
    'footer.impressum': 'Legal notice',
    'footer.privacy': 'Privacy policy',
    'footer.home': 'Home',
    'legal.back': '← BACK TO HOME',
    'impressum.meta.title': 'Legal notice | Through The Unknown',
    'impressum.title': 'LEGAL NOTICE',
    'impressum.h1': 'Information according to § 5 DDG',
    'impressum.represented': 'Represented by: [Enter full name of the responsible person / GbR partners]',
    'impressum.street': '[Enter street and number]',
    'impressum.city': '[ZIP] [City, e.g. Asperg / Stuttgart]',
    'impressum.country': 'Germany',
    'impressum.contact': 'Contact',
    'impressum.phone': 'Phone: [Enter phone number]',
    'impressum.responsible': 'Responsible for content under § 18 Abs. 2 MStV',
    'impressum.responsible.body': '[Enter full name and address as above]',
    'privacy.meta.title': 'Privacy policy | Through The Unknown',
    'privacy.title': 'PRIVACY POLICY',
    'privacy.h1': '1. Privacy at a glance',
    'privacy.p1': 'The following notes give a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to identify you personally.',
    'privacy.h2': '2. Controller',
    'privacy.p2': 'Through The Unknown<br />[Enter name, address, email: throughtheunknownband@gmail.com]',
    'privacy.h3': '3. Third-party services (Spotify, YouTube, Bandsintown &amp; Formspree)',
    'privacy.p3': 'This website embeds players from Spotify (Spotify AB, Stockholm) and YouTube (Google Ireland Limited, Dublin), and loads live show data from Bandsintown (Bandsintown Inc.). Booking requests are processed via Formspree (Formspree, Inc., USA), including spam protection / CAPTCHA. When these services load or a request is submitted, data such as your IP address and the form contents may be transferred to the respective providers and delivered to throughtheunknownband@gmail.com.',
  },
  de: {
    'meta.title': 'Through The Unknown | Metalcore aus Stuttgart',
    'meta.description': 'Through The Unknown aus Stuttgart stehen für Metalcore mit Schlagkraft und melodischer Tiefe. Jetzt streamen und kommende Shows checken.',
    'nav.home': 'Through The Unknown Startseite',
    'nav.main': 'Hauptnavigation',
    'nav.shows': 'Shows',
    'nav.media': 'Musik & Videos',
    'nav.band': 'Band',
    'nav.merch': 'Merch',
    'nav.booking': 'Booking',
    'nav.menu': 'Menü öffnen',
    'lang.label': 'Sprache',
    'hero.tagline': 'METALCORE AUS STUTTGART. HART, INTENSIV UND MENSCHLICH.',
    'hero.listen': 'JETZT HÖREN',
    'hero.shows': 'LIVE-TERMINE',
    'hero.follow': 'Folgt uns auf:',
    'shows.kicker': 'ON STAGE',
    'shows.title': 'Upcoming Shows',
    'shows.past': 'Past Shows',
    'shows.loading': 'Shows werden geladen…',
    'shows.empty': 'Aktuell keine Upcoming Shows. Folgt uns auf Bandsintown oder meldet euch über Booking.',
    'shows.pastEmpty': 'Vergangene Shows erscheinen hier, sobald sie auf Bandsintown gelistet sind.',
    'shows.error': 'Shows konnten gerade nicht geladen werden. Bitte später erneut versuchen.',
    'shows.tickets': 'TICKETS / INFO',
    'shows.more': 'MEHR INFO',
    'shows.bit': 'Auf Bandsintown tracken',
    'shows.note': 'Neue Termine erscheinen hier automatisch über Bandsintown.<br /><strong>Veranstalter &amp; Booker:</strong> Ihr wollt Through The Unknown für euer Event oder Festival buchen? Schreibt uns über das <a href="#booking">Booking-Formular</a>.',
    'media.kicker': 'SOUND &amp; LIVE-ENERGIE',
    'media.title': 'Musik & Videos',
    'media.listenEverywhere': 'Hören auf',
    'media.spotify': 'SPOTIFY STREAM',
    'media.spotify.open': 'AUF SPOTIFY ÖFFNEN',
    'media.spotify.title': 'Through The Unknown auf Spotify',
    'media.live': 'LIVE PERFORMANCE',
    'media.youtube.open': 'ALLE VIDEOS AUF YOUTUBE',
    'band.kicker': 'ÜBER UNS',
    'band.title': 'Band',
    'band.lead': 'Through The Unknown aus Stuttgart stehen für Metalcore mit moderner Schlagkraft und melodischer Tiefe. Die Band verbindet die Härte, Präzision und Energie zeitgemäßer Metalcore-Produktionen mit der düsteren Melodik des Melodic Death Metal.',
    'band.body': 'Inspiriert von Größen wie Trivium, Bleed From Within, The Ghost Inside und Sylosis, erschafft die Band einen Sound zwischen Aggression, Atmosphäre und emotionaler Wucht. Auf ihrer Debüt-EP <em>For Free</em> setzen sich Through The Unknown mit gesellschaftlichem Zerfall, digitaler Dystopie und persönlichen inneren Konflikten auseinander. Live überzeugt die Band mit energiegeladenen Shows, die das Publikum von der ersten Sekunde an mitreißen.',
    'band.quote': 'Das Ergebnis ist ein klares Statement: Metalcore mit Substanz – hart, intensiv und menschlich.',
    'band.photoHint': 'Foto folgt',
    'merch.kicker': 'SUPPORT THE SCENE',
    'merch.title': 'Official Merch',
    'merch.photo': 'Produktfoto folgt',
    'merch.shirt.title': 'BAND T-SHIRT',
    'merch.shirt.desc': 'Hochwertiges Baumwoll-Shirt mit Frontprint. Verfügbar in S, M, L, XL &amp; XXL.',
    'merch.patch.title': 'BAND-PATCH',
    'merch.patch.desc': 'Gestickter Aufnäher mit Through The Unknown Logo für Kutte, Jacke oder Rucksack.',
    'merch.patch.tag': 'Gestickt',
    'merch.atShows': 'At our Shows',
    'booking.kicker': 'VERANSTALTER &amp; KONTAKT',
    'booking.title': 'Booking',
    'booking.epk.title': 'EPK DOWNLOAD (ZIP)',
    'booking.epk.desc': 'Bandinfo-PDF, Pressefotos &amp; Logos',
    'booking.ready': 'BEREIT FÜR DIE BÜHNE',
    'booking.copy': 'Ihr sucht druckvollen Metalcore aus dem Raum Stuttgart, der das Publikum von der ersten Sekunde an mitreißt? Schickt uns eure Anfrage für Club-Shows, Festivals oder Support-Slots.',
    'booking.location': 'Stuttgart / Baden-Württemberg, Deutschland',
    'form.name': 'Name *',
    'form.name.ph': 'Dein Name',
    'form.role': 'Deine Rolle *',
    'form.role.ph': 'Bitte wählen…',
    'form.role.organizer': 'Veranstalter / Booker',
    'form.role.club': 'Club',
    'form.role.agency': 'Agentur',
    'form.role.other': 'Sonstiges',
    'form.email': 'E-Mail-Adresse *',
    'form.email.ph': 'deine@email.de',
    'form.phone': 'Telefonnummer (optional)',
    'form.phone.ph': '+49 …',
    'form.eventDate': 'Datum der Veranstaltung (optional)',
    'form.venue': 'Ort / Venue *',
    'form.venue.ph': 'Venue und Ort',
    'form.eventType': 'Art der Veranstaltung *',
    'form.eventType.ph': 'Bitte wählen…',
    'form.eventType.club': 'Clubshow',
    'form.eventType.festival': 'Festival',
    'form.eventType.support': 'Support-Slot',
    'form.eventType.private': 'Privatevent',
    'form.eventType.other': 'Sonstiges',
    'form.message': 'Nachricht *',
    'form.message.ph': 'Erzähl uns mehr zur Show…',
    'form.privacy': 'Ich willige in die Verarbeitung meiner Daten zur Bearbeitung dieser Booking-Anfrage ein. Details in der <a href="datenschutz.html">Datenschutzerklärung</a>.',
    'form.submit': 'NACHRICHT SENDEN',
    'form.status': 'Danke! Deine Booking-Anfrage wurde gesendet. Wir melden uns in Kürze.',
    'form.status.error': 'Sorry — die Anfrage konnte nicht gesendet werden. Bitte erneut versuchen oder throughtheunknownband@gmail.com schreiben.',
    'form.sending': 'Wird gesendet…',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.home': 'Startseite',
    'legal.back': '← ZURÜCK ZUR STARTSEITE',
    'impressum.meta.title': 'Impressum | Through The Unknown',
    'impressum.title': 'IMPRESSUM',
    'impressum.h1': 'Angaben gemäß § 5 DDG',
    'impressum.represented': 'Vertreten durch: [Vor- und Nachname des Verantwortlichen / GbR-Gesellschafter eintragen]',
    'impressum.street': '[Straße und Hausnummer eintragen]',
    'impressum.city': '[PLZ] [Ort, z.B. Asperg / Stuttgart]',
    'impressum.country': 'Deutschland',
    'impressum.contact': 'Kontakt',
    'impressum.phone': 'Telefon: [Telefonnummer eintragen]',
    'impressum.responsible': 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
    'impressum.responsible.body': '[Vor- und Nachname sowie Anschrift wie oben eintragen]',
    'privacy.meta.title': 'Datenschutzerklärung | Through The Unknown',
    'privacy.title': 'DATENSCHUTZERKLÄRUNG',
    'privacy.h1': '1. Datenschutz auf einen Blick',
    'privacy.p1': 'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.',
    'privacy.h2': '2. Verantwortliche Stelle',
    'privacy.p2': 'Through The Unknown<br />[Name, Anschrift, E-Mail: throughtheunknownband@gmail.com eintragen]',
    'privacy.h3': '3. Drittanbieter (Spotify, YouTube, Bandsintown &amp; Formspree)',
    'privacy.p3': 'Auf unserer Website sind Player von Spotify (Spotify AB, Stockholm) und YouTube (Google Ireland Limited, Dublin) eingebunden. Außerdem werden Show-Daten von Bandsintown (Bandsintown Inc.) geladen. Booking-Anfragen werden über Formspree (Formspree, Inc., USA) verarbeitet, inklusive Spam-Schutz / CAPTCHA. Beim Laden dieser Dienste oder beim Absenden einer Anfrage können Daten (wie IP-Adresse und Formularinhalte) an die jeweiligen Anbieter übertragen und an throughtheunknownband@gmail.com zugestellt werden.',
  }
};

TTU.t = function t(key, lang) {
  const pack = TTU.translations[lang] || TTU.translations[TTU.DEFAULT_LANG];
  return pack[key] ?? TTU.translations[TTU.DEFAULT_LANG][key] ?? key;
};

TTU.getStoredLang = function getStoredLang() {
  try {
    const stored = localStorage.getItem(TTU.STORAGE_KEY);
    if (stored && TTU.translations[stored]) return stored;
  } catch (_) {
    /* ignore */
  }
  return TTU.DEFAULT_LANG;
};

TTU.setStoredLang = function setStoredLang(lang) {
  try {
    localStorage.setItem(TTU.STORAGE_KEY, lang);
  } catch (_) {
    /* ignore */
  }
};

TTU.applyLanguage = function applyLanguage(lang) {
  if (!TTU.translations[lang]) lang = TTU.DEFAULT_LANG;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (el.tagName === 'META' || el.tagName === 'TITLE') return;
    const key = el.getAttribute('data-i18n');
    const value = TTU.t(key, lang);
    if (value == null) return;
    el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const value = TTU.t(key, lang);
    if (value == null) return;
    el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = TTU.t(key, lang);
    if (value == null) return;
    el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const value = TTU.t(key, lang);
    if (value == null) return;
    el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const value = TTU.t(key, lang);
    if (value == null) return;
    el.setAttribute('title', value);
  });

  const titleEl = document.querySelector('title[data-i18n]');
  if (titleEl) {
    document.title = TTU.t(titleEl.getAttribute('data-i18n'), lang);
  }

  const descEl = document.querySelector('meta[name="description"][data-i18n]');
  if (descEl) {
    descEl.setAttribute('content', TTU.t(descEl.getAttribute('data-i18n'), lang));
  }

  const titleText = document.title;
  const descText = descEl ? descEl.getAttribute('content') : '';
  document.querySelectorAll('meta[property="og:title"][data-i18n], meta[name="twitter:title"][data-i18n]').forEach((el) => {
    el.setAttribute('content', titleText);
  });
  document.querySelectorAll('meta[property="og:description"][data-i18n], meta[name="twitter:description"][data-i18n]').forEach((el) => {
    if (descText) el.setAttribute('content', descText);
  });
  const ogLocale = document.querySelector('meta[property="og:locale"][data-i18n-og-locale]');
  if (ogLocale) {
    ogLocale.setAttribute('content', lang === 'de' ? 'de_DE' : 'en_US');
  }

  const select = document.getElementById('langSelect');
  if (select && select.value !== lang) select.value = lang;

  TTU.setStoredLang(lang);
  document.dispatchEvent(new CustomEvent('ttu:langchange', { detail: { lang } }));
};
