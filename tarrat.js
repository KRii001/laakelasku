// RUISKUTARRAT: mikä väri kuuluu millekin lääkkeelle
// Värit: ISO 26825 -standardiin perustuva Ruotsin anestesiayhdistyksen (SFAI) ohje 2025.
// Oman yksikön käytäntö ratkaisee aina.

AIHEET.tarrat = 'Ruiskutarrat';

// nimi: [väri, raidat?, lääkeryhmä]
const TARRAT = {
  'Keltainen': ['#ffe000', false, 'induktioaineet'],
  'Oranssi': ['#ff9a3c', false, 'rauhoittavat lääkkeet'],
  'Punainen': ['#ff5a4d', false, 'lihasrelaksantit'],
  'Sininen': ['#7cc4f2', false, 'opioidit'],
  'Violetti': ['#c9a3e8', false, 'verenkiertoon vaikuttavat lääkkeet'],
  'Harmaa': ['#c3c6c8', false, 'puudutteet'],
  'Vihreä': ['#8fd694', false, 'antikolinergit'],
  'Vaaleanpunainen': ['#f7b5b0', false, 'pahoinvointilääkkeet'],
  'Valkoinen': ['#ffffff', false, 'muut lääkkeet'],
  'Oranssi, raidat': ['#ff9a3c', true, 'rauhoittavien vastavaikuttajat'],
  'Punainen, raidat': ['#ff5a4d', true, 'relaksanttien kumoajat'],
  'Sininen, raidat': ['#7cc4f2', true, 'opioidien vastavaikuttajat'],
  'Violetti, raidat': ['#c9a3e8', true, 'verisuonia laajentavat lääkkeet']
};
const tarraTausta = nimi => {
  const [vari, raidat] = TARRAT[nimi];
  return raidat ? `repeating-linear-gradient(135deg, ${vari} 0 9px, #ffffff 9px 18px)` : vari;
};
const tarraKuva = nimi => `<div class="tarra" role="img" aria-label="Ruiskutarra: ${nimi.toLowerCase()}" style="background:${tarraTausta(nimi)}"><i></i></div>`;
const iso = s => s[0].toUpperCase() + s.slice(1);

const vaaratVarit = (oikea, joukko) => {
  const muut = joukko.filter(v => v !== oikea), a = arvo(muut);
  return [a, arvo(muut.filter(v => v !== a))];
};
const YKSIVARISET = Object.keys(TARRAT).filter(v => !TARRAT[v][1]);

// HELPPO: lääke -> väri
[['propofoli', 'Keltainen'], ['fentanyyli', 'Sininen'], ['rokuroni', 'Punainen'], ['midatsolaami', 'Oranssi'], ['noradrenaliini', 'Violetti'],
 ['lidokaiini', 'Harmaa'], ['atropiini', 'Vihreä'], ['ondansetroni', 'Vaaleanpunainen'], ['oksitosiini', 'Valkoinen'], ['oksikodoni', 'Sininen']
].forEach(([laake, vari]) => TEHTAVAT.push({ aihe: 'tarrat', taso: 1, luo: () => ({
  kysymys: `${iso(laake)} vedetään ruiskuun. Minkä värinen tarra siihen kuuluu?`,
  vaihtoehdot: [vari, ...vaaratVarit(vari, YKSIVARISET)], tarrat: true,
  vaiheet: [`${vari}: ${TARRAT[vari][2]}.`, 'Väri auttaa löytämään ryhmän. Lue silti aina lääkkeen nimi ja vahvuus.'] }) }));

// KESKIVAIKEA: väri -> lääke
const RYHMANLAAKE = { 'Keltainen': 'Esketamiini', 'Oranssi': 'Deksmedetomidiini', 'Punainen': 'Suksametoni', 'Sininen': 'Remifentaniili', 'Violetti': 'Efedriini',
  'Harmaa': 'Ropivakaiini', 'Vihreä': 'Glykopyrroni', 'Vaaleanpunainen': 'Droperidoli', 'Valkoinen': 'Metyyliergometriini' };
[...Object.entries(RYHMANLAAKE), ['Violetti', 'Fenyyliefriini']].forEach(([vari, laake]) => TEHTAVAT.push({ aihe: 'tarrat', taso: 2, luo: () => ({
  kuva: tarraKuva(vari), kysymys: `Tarra on ${vari.toLowerCase()}. Mikä näistä lääkkeistä siihen kuuluu?`,
  vaihtoehdot: [laake, ...vaaratVarit(vari, YKSIVARISET).map(v => RYHMANLAAKE[v])],
  vaiheet: [`${vari}: ${TARRAT[vari][2]}.`, `${laake} kuuluu tähän ryhmään.`] }) }));

// VAIKEA: vastavaikuttajat ja käytäntö
[['naloksoni', 'Sininen', 'Naloksoni kumoaa opioidien vaikutusta.'], ['flumatseniili', 'Oranssi', 'Flumatseniili kumoaa bentsodiatsepiinien vaikutusta.'],
 ['sugammadeksi', 'Punainen', 'Sugammadeksi kumoaa rokuronin vaikutusta.'], ['neostigmiinin ja glykopyrronin yhdistelmä', 'Punainen', 'Yhdistelmä kumoaa lihasrelaksaatiota.'],
 ['glyseryylitrinitraatti', 'Violetti', 'Se laajentaa verisuonia. Verenpainetta nostavien lääkkeiden tarra on kokonaan violetti.']
].forEach(([laake, vari, syy]) => TEHTAVAT.push({ aihe: 'tarrat', taso: 3, luo: () => {
  const toinen = arvo(['Oranssi', 'Punainen', 'Sininen', 'Violetti'].filter(v => v !== vari));
  return { kysymys: `${iso(laake)} vedetään ruiskuun. Mikä tarra siihen kuuluu?`, vaihtoehdot: [`${vari}, raidat`, vari, `${toinen}, raidat`], tarrat: true,
    vaiheet: [syy, 'Vastavaikuttajan tarrassa on ryhmän väri vinoraitoina.'] };
} }));
[[ 'Mitä tarran vinoraidat kertovat?', ['Lääke on ryhmän vastavaikuttaja', 'Lääke on laimennettu valmiiksi', 'Lääke säilytetään jääkaapissa'],
   ['Yksivärinen tarra on vaikuttavalla lääkkeellä.', 'Raidallinen tarra on lääkkeellä, joka toimii päinvastoin.'], 'Sininen, raidat'],
 [ 'Pöydällä on kaksi ruiskua, joissa on sininen tarra. Mitä voit päätellä väristä?', ['Molemmissa on opioidia, mutta nimi pitää lukea', 'Molemmissa on samaa lääkettä samalla vahvuudella', 'Molemmat voi antaa samaan aikaan samalle potilaalle'],
   ['Väri kertoo vain lääkeryhmän.', 'Esimerkiksi fentanyyli ja remifentaniili näyttävät samalta, jos luet vain värin.'], 'Sininen'],
 [ 'Löydät pöydältä täyden ruiskun, jossa ei ole tarraa. Mitä teet?', ['Hävitän sen', 'Merkitsen siihen todennäköisimmän lääkkeen', 'Kysyn muilta ja käytän sen'],
   ['Merkitsemättömän ruiskun sisältöä ei voi varmistaa.', 'Tarra kiinnitetään heti, kun lääke on vedetty ruiskuun.'], null],
 [ 'Mitkä tiedot ruiskutarrasta pitää vähintään näkyä?', ['Lääkkeen nimi ja vahvuus', 'Lääkkeen hinta ja valmistaja', 'Potilaan paino ja pituus'],
   ['Lisää myös vetoaika ja tekijä yksikön ohjeen mukaan.', 'Vahvuus on tärkeä varsinkin, kun lääke on laimennettu.'], 'Keltainen'],
 [ 'Glykopyrroni vedetään yksinään ruiskuun. Minkä värinen tarra siihen kuuluu?', ['Vihreä', 'Punainen, raidat', 'Violetti'],
   ['Yksinään se on antikolinergi, kuten atropiini.', 'Neostigmiinin kanssa yhdistelmä merkitään relaksantin kumoajaksi.'], 'tarrat']
].forEach(([kysymys, vaihtoehdot, vaiheet, k]) => TEHTAVAT.push({ aihe: 'tarrat', taso: 3, luo: () =>
  ({ kysymys, vaihtoehdot, vaiheet, tarrat: k === 'tarrat', kuva: TARRAT[k] ? tarraKuva(k) : '' }) }));
