// 15 dec 2026: alle knoppen op de site verwijzen naar de app in Google Play (SITE.play, één link, staat in site.js).
// Hier staat alleen de TEKST van de knop, per plek. De link is overal gelijk.
// `bron` is dezelfde naam die elke pagina al aan <Wachtlijst> meegeeft (bijv. 'retour-bol', 'garantie-lijst', een uitlegpagina-slug).
const T = {
  standaard: ['Download de app', 'Get the app'],
  retour: ['Retourneer nooit te laat', 'Never return too late'],
  label: ['Maak een retourlabel aan', 'Make a return label'],
  opzeggen: ['Mis nooit meer een opzegdatum', 'Never miss a cancel date again'],
  garantie: ['Mis nooit je garantie', 'Never miss your warranty'],
  apk: ['Vergeet je APK nooit meer', 'Never forget your MOT again'],
  abonnement: ['Let op je abonnementen', 'Keep an eye on your subscriptions'],
};
export function appTekst(soort, taal) { return (T[soort] || T.standaard)[taal === 'en' ? 1 : 0]; }
export function appSoort(bron = '') {
  const b = String(bron).toLowerCase();
  if (b === 'retourchecker') return 'retour';
  if (b.startsWith('retour-')) return 'retour';
  if (b.startsWith('opzeggen-')) return 'opzeggen';
  if (b.startsWith('garantie-')) return 'garantie';
  if (/apk|mot-|inspection/.test(b)) return 'apk';
  if (/opzeg|cancel|abonnement|subscription|prijsverhoging|price-increase|prijs-gedaald/.test(b)) return 'abonnement';
  if (/garantie|warrant|repair|reparatie|accu|battery|tweedehands|second-hand/.test(b)) return 'garantie';
  if (/retour|return|refund|geld-terug|black-friday|cadeau|gift|kassabon|receipt/.test(b)) return 'retour';
  return 'standaard';
}
export function appKnopTekst(bron, taal) { return appTekst(appSoort(bron), taal); }
