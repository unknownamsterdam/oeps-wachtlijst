// Centrale instellingen voor de hele site. Pas hier iets aan en het verandert overal.

export const SITE = {
  naam: 'OEPS!',
  url: 'https://oeps.app',
  mail: 'hallo@oeps.app',
  // 24 nov 2026: ingeschreven bij de KvK (handelsnaam OEPS!).
  kvk: '42229858',
  // 5 dec 2026: btw-identificatienummer (brief Belastingdienst). Openbaar bedoeld; hoort op de site en op facturen. Het ob-nummer niet tonen.
  btw: 'NL005607755B57',
  instagram: 'https://www.instagram.com/oeps.app/',
  tiktok: 'https://www.tiktok.com/@oeps.app',
  facebook: 'https://www.facebook.com/profile.php?id=61594785122050',
  // Fase van het product. Zet op 'live' zodra de app beschikbaar is:
  // dan veranderen knoppen en teksten van "wachtlijst" naar "probeer OEPS!".
  fase: 'live',
  // Google Analytics 4 (Metings-ID, begint met G-). Leeg = geen meting en geen cookiemelding.
  // GA4 laadt pas nadat een bezoeker op "Prima" heeft geklikt.
  ga4: 'G-ZT7YKY4KFQ',
  // 25 nov 2026: Awin Publisher MasterTag (publisher-ID 3166309). Laadt net als GA4 pas na "Prima". Leeg = uit.
  awin: '3166309',
  // 3 dec 2026: link naar de app in Google Play. Leeg = de Play-knop en de Android-balk staan uit.
  // Pas invullen als Google de app heeft goedgekeurd (Joël zegt "live").
  play: 'https://play.google.com/store/apps/details?id=app.oeps.android',
  // 15 dec 2026 (Joël): de pop-up "We zijn nu beschikbaar in de Play Store" gaat pas aan vanaf maandag 21 dec 2026 (00:00, NL-tijd).
  appmeldingVanaf: '2026-12-21T00:00:00+01:00',
};

// De vier onderwerpen van "Hoe zit dat?" (en: de Engelse naam, 22 okt). Ze volgen de onderdelen van de app,
// zodat elke uitlegpagina later direct naar een functie in OEPS! kan wijzen.
export const ONDERWERPEN = {
  terugsturen: {
    naam: 'Kopen & terugsturen',
    kort: 'Bedenktijd en retour',
    en: { naam: 'Buying & returning', kort: 'Cooling-off period and returns' },
    kleur: 'mint',
    plaatje: 'doos',
  },
  kapot: {
    naam: 'Kapot & garantie',
    kort: 'Als iets het niet meer doet',
    en: { naam: 'Broken & warranty', kort: 'When something stops working' },
    kleur: 'perzik',
    plaatje: 'wasmachine',
  },
  abonnementen: {
    naam: 'Abonnementen',
    kort: 'Opzeggen en verlengen',
    en: { naam: 'Subscriptions', kort: 'Cancelling and renewals' },
    kleur: 'lila',
    plaatje: 'kalender',
  },
  duurder: {
    naam: 'Duurder geworden',
    kort: 'Als de prijs omhoog gaat',
    en: { naam: 'Price went up', kort: 'When the price increases' },
    kleur: 'zon',
    plaatje: 'prijskaartje',
  },
  auto: {
    naam: 'Auto',
    kort: 'APK en andere datums',
    en: { naam: 'Car', kort: 'MOT and other dates' },
    kleur: 'hemel',
    plaatje: 'kalender',
  },
  reizen: {
    naam: 'Reizen',
    kort: 'Vertraging en geld terug',
    en: { naam: 'Travel', kort: 'Delays and getting money back' },
    kleur: 'roze',
    plaatje: 'kalender',
  },
};

// Een onderwerp in de gevraagde taal (naam en kort in het Engels als taal = 'en').
export const onderwerpIn = (o, taal) => (taal === 'en' && o.en ? { ...o, ...o.en } : o);
