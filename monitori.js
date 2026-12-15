// ANESTESIAMONITORIN TEHTÄVÄT
// Jokainen rivi: [taso, näyttö, kysymys, [OIKEA vastaus ensin, väärä, väärä], [selitys, selitys]]
// Sovellus sekoittaa vaihtoehdot itse. Näytön arvot: katso MITTARIT. kayra = kapnogrammin muoto.
// Yleistä harjoittelutietoa, ei hoito-ohje. Oman yksikön ohjeet ratkaisevat aina.

AIHEET.monitori = 'Anestesiamonitori';

const MITTARIT = {
  hr: ['Syke', '/min', '#5dff7f'], spo2: ['SpO₂', '%', '#5fe3ff'], rr: ['Verenpaine', 'mmHg', '#ffffff'],
  etco2: ['EtCO₂', 'kPa', '#ffe45c'], f: ['Hengitystaajuus', '/min', '#ffe45c'], fio2: ['FiO₂', '%', '#b8ffcf'],
  ppeak: ['Ppeak', 'cmH₂O', '#ffb3d1'], pplat: ['Pplat', 'cmH₂O', '#ffb3d1'], peep: ['PEEP', 'cmH₂O', '#ffb3d1'],
  mac: ['MAC', '', '#d5b8ff'], bis: ['BIS', '', '#d5b8ff'], tof: ['TOF', '', '#ffc48a'], lampo: ['Lämpö', '°C', '#ffffff']
};

const MONITORITEHTAVAT = [
  // ---------- HELPPO: mitä arvo tarkoittaa ----------
  [1, { etco2: '5,1', f: 12, kayra: 'normaali' }, 'Mitä EtCO₂ kertoo?',
    ['Hiilidioksidin määrän uloshengityksen lopussa', 'Hiilidioksidin määrän sisäänhengityksen alussa', 'Hiilidioksidin osapaineen laskimoveressä'],
    ['Et = end-tidal eli uloshengityksen loppu.', 'Arvo kuvaa ventilaatiota, verenkiertoa ja aineenvaihduntaa.']],
  [1, { spo2: 98, hr: 68 }, 'Mitä SpO₂ kertoo?',
    ['Kuinka suuri osa hemoglobiinista kuljettaa happea', 'Kuinka paljon happea on sisäänhengityskaasussa', 'Kuinka paljon hemoglobiinia veressä on'],
    ['Pulssioksimetri arvioi valtimoveren happikyllästeisyyden.', 'Se ei kerro, hengittääkö potilas riittävästi hiilidioksidin kannalta.']],
  [1, { mac: '1,0' }, 'Mitä 1 MAC tarkoittaa?',
    ['Pitoisuutta, jolla puolet potilaista ei liiku ihoviillossa', 'Pitoisuutta, jolla kaikki potilaat nukkuvat varmasti', 'Suurinta pitoisuutta, jonka höyrystin pystyy antamaan'],
    ['MAC = minimum alveolar concentration, inhalaatioanesteetin tehon mitta.', 'Ikä, opioidit ja lämpötila vaikuttavat tarpeeseen.']],
  [1, { ppeak: 18, peep: 5 }, 'Mitä Ppeak kertoo?',
    ['Hengitysteiden suurimman paineen sisäänhengityksessä', 'Hengitysteiden paineen uloshengityksen lopussa', 'Hapen paineen kaasupullossa tai seinäverkossa'],
    ['Ppeak on hengitysteiden huippupaine.', 'Siihen vaikuttavat virtausvastus ja keuhkojen venyvyys.']],
  [1, { ppeak: 18, peep: 5 }, 'Mitä PEEP tarkoittaa?',
    ['Ylipainetta, joka jää uloshengityksen loppuun', 'Huippupainetta sisäänhengityksen aikana', 'Painetta, jolla intubaatioputken kuffi täytetään'],
    ['PEEP = positive end-expiratory pressure.', 'Se auttaa pitämään keuhkorakkuloita auki.']],
  [1, { tof: '4/4' }, 'Mitä TOF-mittaus seuraa?',
    ['Lihasrelaksaation syvyyttä', 'Anestesian eli unen syvyyttä', 'Kivunlievityksen riittävyyttä'],
    ['TOF = train-of-four: hermoa ärsytetään neljä kertaa peräkkäin.', 'Vasteiden määrä ja voimakkuus kertovat relaksaatiosta.']],
  [1, { rr: '118/64 (82)', hr: 70 }, 'Mitä suluissa oleva 82 tarkoittaa?',
    ['Keskiverenpainetta', 'Pulssipainetta', 'Edellistä yläpainetta'],
    ['Keskiverenpaine eli MAP kuvaa elinten verenkierron painetta.', 'Pulssipaine on ylä- ja alapaineen erotus, tässä 54.']],
  [1, { fio2: 40, spo2: 99 }, 'Mitä FiO₂ 40 % tarkoittaa?',
    ['Sisäänhengityskaasusta 40 % on happea', 'Uloshengityskaasusta 40 % on happea', 'Verestä 40 % on hapettunutta'],
    ['Fi = fraction of inspired eli osuus sisäänhengityskaasussa.', 'Huoneilmassa FiO₂ on noin 21 %.']],
  [1, { etco2: '5,0', f: 12, kayra: 'normaali' }, 'Mitä kapnogrammin tasainen yläosa kuvaa?',
    ['Keuhkorakkuloista tulevaa uloshengityskaasua', 'Tuoreen kaasun virtausta sisäänhengityksessä', 'Taukoa, jolloin kaasu ei virtaa lainkaan'],
    ['Käyrä nousee uloshengityksen alkaessa ja tasaantuu alveolitasanteeksi.', 'EtCO₂ luetaan tasanteen lopusta.']],
  [1, { bis: 48 }, 'Mihin BIS-lukema perustuu?',
    ['Aivosähkökäyrään', 'Sykevaihteluun', 'Lihasten supistumisvoimaan'],
    ['Otsalla oleva anturi mittaa EEG:tä.', 'Yleisanestesiassa tavoitellaan tavallisesti noin 40–60.']],

  // ---------- KESKIVAIKEA: tulkitse arvo ----------
  [2, { etco2: '3,4', f: 20, hr: 66, rr: '122/70 (87)', kayra: 'normaali' }, 'Verenkierto on vakaa. Mikä on todennäköisin syy EtCO₂-arvoon?',
    ['Liian runsas ventilaatio', 'Liian vähäinen ventilaatio', 'Kulunut hiilidioksidikalkki'],
    ['Hyperventilaatio poistaa hiilidioksidia, joten EtCO₂ laskee.', 'Hengitystaajuus 20 sopii tähän.']],
  [2, { etco2: '7,3', f: 7, spo2: 97, kayra: 'normaali' }, 'Mikä on todennäköisin syy EtCO₂-arvoon?',
    ['Liian vähäinen ventilaatio', 'Liian runsas ventilaatio', 'Näyteletkun irtoaminen'],
    ['Hypoventilaatiossa hiilidioksidia kertyy.', 'SpO₂ voi silti pysyä hyvänä, varsinkin lisähapella.']],
  [2, { spo2: '--', hr: 72, rr: '124/72 (89)', etco2: '5,0', kayra: 'normaali' }, 'SpO₂ katoaa, muut arvot ovat ennallaan. Mitä teet ensin?',
    ['Katson potilaan ja tarkistan anturin', 'Kuittaan hälytyksen ja odotan', 'Vaihdan monitorin uuteen'],
    ['Potilas ensin, sitten laite.', 'Tavallisia syitä ovat irronnut anturi, kylmä sormi, liike tai mansetin puristus.']],
  [2, { etco2: '6,2', f: 12, ppeak: 34, kayra: 'hai' }, 'Mihin kapnogrammin muoto viittaa?',
    ['Uloshengityksen ahtaumaan', 'Letkuston irtoamiseen', 'Hyperventilaatioon'],
    ['Vino, hainevää muistuttava nousu kertoo hitaasta uloshengityksestä.', 'Syynä voi olla bronkospasmi, COPD tai taittunut putki.']],
  [2, { etco2: '6,4', f: 12, kayra: 'pohja' }, 'Käyrän pohja ei palaa nollaan. Mitä se tarkoittaa?',
    ['Potilas hengittää hiilidioksidia takaisin', 'Potilaan sydämen minuuttitilavuus on laskenut', 'Intubaatioputki on ruokatorvessa'],
    ['Sisäänhengityskaasussa pitäisi olla hiilidioksidia lähes nolla.', 'Tarkista hiilidioksidikalkki, venttiilit ja tuorekaasuvirtaus.']],
  [2, { tof: '70 %', spo2: 98 }, 'Leikkaus on ohi. Mitä TOF-suhde 70 % kertoo?',
    ['Lihasrelaksaatiota on vielä jäljellä', 'Lihasvoima on palautunut täysin', 'Potilas on liian kevyesti nukutettu'],
    ['Ennen ekstubaatiota tavoitellaan vähintään 90 %:n TOF-suhdetta.', 'Jäännösrelaksaatio lisää hengitysvaikeuksien ja aspiraation riskiä.']],
  [2, { rr: '120/60', hr: 70 }, 'Mikä on keskiverenpaine suunnilleen?',
    ['80 mmHg', '90 mmHg', '60 mmHg'],
    ['MAP ≈ alapaine + (yläpaine − alapaine) ÷ 3', '60 + (120 − 60) ÷ 3 = 80 mmHg']],
  [2, { etco2: '5,3', f: 12, tof: '3/4', kayra: 'kuoppa' }, 'Respiraattori hengittää potilaan puolesta. Mihin tasanteen kuopat viittaavat?',
    ['Potilaan omiin hengitysyrityksiin', 'Liian suureen PEEP-arvoon', 'Hapen loppumiseen'],
    ['Kuoppa syntyy, kun potilas vetää ilmaa kesken uloshengityksen.', 'Relaksaatio voi olla väistymässä tai anestesia kevyt.']],
  [2, { tof: '0/4', mac: '0,9' }, 'Mitä TOF 0/4 kertoo?',
    ['Lihasrelaksaatio on syvä', 'Lihasrelaksaatio on kumoutunut', 'Anestesia on liian kevyt'],
    ['Neljästä ärsykkeestä ei saada yhtään vastetta.', 'Jos tulos yllättää, tarkista myös elektrodit ja laite.']],
  [2, { mac: '0,3', hr: 112, rr: '168/96 (120)', etco2: '5,0', kayra: 'normaali' }, 'Anestesiaa ylläpidetään vain sevofluraanilla, ja viilto on juuri tehty. Mitä epäilet ensin?',
    ['Anestesia on liian kevyt', 'Anestesia on liian syvä', 'Potilas on vuotanut runsaasti'],
    ['Pieni MAC, nopea syke ja korkea paine viiltohetkellä sopivat kevyeen anestesiaan tai kipuun.', 'Ilmoita anestesialääkärille ja tarkista höyrystin.']],

  // ---------- VAIKEA: toimi tilanteessa ----------
  [3, { etco2: '0', ppeak: 2, spo2: 98, hr: 74, kayra: 'loppuu' }, 'Kapnogrammi katoaa äkisti ja hengitystiepaine romahtaa. Mikä on todennäköisin syy?',
    ['Hengitysletkusto on irronnut', 'Potilaalla on bronkospasmi', 'Hiilidioksidikalkki on kulunut'],
    ['Ilman painetta kaasu ei mene potilaaseen. SpO₂ laskee vasta viiveellä.', 'Seuraa letkusto potilaasta laitteeseen ja ventiloi tarvittaessa käsin.']],
  [3, { etco2: '0,6', spo2: 96, hr: 88, kayra: 'hiipuu' }, 'Potilas on juuri intuboitu. Käyrä hiipuu muutamassa hengityksessä. Mitä epäilet?',
    ['Putki on ruokatorvessa', 'Putki on liian syvällä keuhkoputkessa', 'Potilas hyperventiloi'],
    ['Pysyvä kapnogrammi on tärkein merkki siitä, että putki on hengitystiessä.', 'Hyvä SpO₂ ei sulje tätä pois esihapetuksen jälkeen.']],
  [3, { etco2: '2,3', rr: '68/38 (48)', hr: 124, spo2: 88, kayra: 'laskee' }, 'Ventilaatio on ennallaan. Arvot muuttuivat minuutissa. Mihin yhdistelmä viittaa?',
    ['Keuhkoverenkierto on romahtanut', 'Ventilaatio on liian vähäistä', 'Lihasrelaksaatio on väistymässä'],
    ['Kun verta virtaa keuhkoihin vähän, hiilidioksidia tulee vähemmän uloshengitykseen.', 'Syitä ovat mm. keuhkoembolia, suuri vuoto ja sydämen pettäminen. Hälytä apua.']],
  [3, { etco2: '9,1', hr: 138, lampo: '38,9', f: 18, kayra: 'nousee' }, 'Sevofluraanianestesia. EtCO₂ nousee, vaikka ventilaatiota on lisätty, ja lihakset jäykistyvät. Mitä epäilet?',
    ['Malignia hypertermiaa', 'Liian syvää anestesiaa', 'Keuhkoemboliaa'],
    ['Aineenvaihdunta kiihtyy rajusti. Lämpö voi nousta vasta myöhemmin.', 'Hälytä apua: laukaiseva kaasu pois ja dantroleeni yksikön ohjeen mukaan.']],
  [3, { ppeak: 42, pplat: 17, peep: 5, spo2: 95 }, 'Ppeak on noussut, Pplat on ennallaan. Missä vika todennäköisesti on?',
    ['Hengitysteiden virtausvastuksessa', 'Keuhkojen venyvyydessä', 'Vatsaontelon paineessa'],
    ['Suuri ero Ppeakin ja Pplatin välillä kertoo vastuksesta.', 'Tarkista taittunut putki, lima ja bronkospasmi.']],
  [3, { ppeak: 39, pplat: 34, peep: 5, spo2: 91 }, 'Sekä Ppeak että Pplat ovat nousseet. Mikä sopii parhaiten?',
    ['Keuhkojen venyvyys on huonontunut', 'Intubaatioputkessa on limaa', 'Letkustossa on iso vuoto'],
    ['Kun Pplat nousee mukana, keuhko tai rintakehä antaa huonommin periksi.', 'Syitä ovat mm. ilmarinta, keuhkopöhö, yhden keuhkon ventilaatio ja pneumoperitoneum.']],
  [3, { etco2: '6,3', f: 12, hr: 76, lampo: '36,4', kayra: 'nousee' }, 'Laparoskopia on kestänyt 20 minuuttia. EtCO₂ nousee rauhallisesti, muut arvot ovat vakaat. Mikä on tavallisin syy?',
    ['Vatsaonteloon johdettu kaasu imeytyy vereen', 'Keuhkoverenkierto heikkenee', 'Näyteletku vuotaa huoneilmaa'],
    ['Vatsaonteloon johdetaan hiilidioksidia, jota imeytyy verenkiertoon.', 'Ventilaatiota joudutaan usein lisäämään. Nopea nousu pitää selvittää.']],
  [3, { etco2: '5,2', f: 10, kayra: 'nousee' }, 'Elvytys on käynnissä. EtCO₂ nousee äkisti 1,9:stä 5,2:een. Mitä se voi tarkoittaa?',
    ['Oma verenkierto on palautunut', 'Putki on siirtynyt ruokatorveen', 'Paineluelvytyksen teho on heikentynyt'],
    ['Verenkierron palatessa keuhkoihin tulee paljon hiilidioksidia.', 'Rytmi ja syke tarkistetaan elvytysohjeen mukaan.']],
  [3, { spo2: 89, ppeak: 33, etco2: '5,4', hr: 92, kayra: 'normaali' }, 'Potilas käännettiin pää alaspäin. Nyt hengitysäänet kuuluvat vain oikealta. Mitä epäilet?',
    ['Putki on liukunut oikeaan pääkeuhkoputkeen', 'Putki on liukunut ruokatorveen', 'Putken kuffi on tyhjentynyt'],
    ['Asennon muutos voi siirtää putken syvemmälle, jolloin vasen keuhko jää ventiloimatta.', 'Tarkista putken syvyys. Muista myös ilmarinnan mahdollisuus.']],
  [3, { spo2: 98, hr: 118, fio2: 21 }, 'Potilas tuodaan tulipalosta sekavana. Voiko SpO₂-arvoon luottaa?',
    ['Ei, häkä voi näkyä normaalina lukemana', 'Kyllä, 98 % sulkee häkämyrkytyksen pois', 'Kyllä, jos syke näkyy monitorissa oikein'],
    ['Tavallinen pulssioksimetri ei erota häkähemoglobiinia happea kuljettavasta.', 'Tarvitaan verikaasuanalyysi, josta mitataan COHb.']]
];

TEHTAVAT.push(...MONITORITEHTAVAT.map(([taso, naytto, kysymys, vaihtoehdot, vaiheet]) =>
  ({ aihe: 'monitori', taso, luo: () => ({ naytto, kysymys, vaihtoehdot, vaiheet }) })));

// Piirtää kapnogrammin: neljä hengitystä, korkeus EtCO₂-arvon mukaan
function kapnogrammi(muoto, etco2) {
  const huippu = Math.min(52, parseFloat(String(etco2).replace(',', '.')) * 6.5 || 0), p = [];
  for (let i = 0; i < 4; i++) {
    const x = i * 80, pohja = muoto === 'pohja' ? 14 : 0;
    const h = { loppuu: i < 2 ? 33 : 0, hiipuu: [20, 12, 6, 2][i], laskee: [36, 28, 21, 15][i], nousee: huippu * [0.55, 0.7, 0.85, 1][i] }[muoto] ?? huippu;
    if (!h) { p.push([x, 0], [x + 80, 0]); continue; }
    p.push([x, pohja], [x + 22, pohja]);
    if (muoto === 'hai') p.push([x + 26, h * 0.35], [x + 34, h * 0.62], [x + 44, h * 0.84], [x + 54, h]);
    else if (muoto === 'hiipuu') p.push([x + 34, h], [x + 46, h * 0.8]);
    else if (muoto === 'kuoppa') p.push([x + 26, h * 0.92], [x + 38, h * 0.96], [x + 42, h * 0.5], [x + 46, h * 0.97], [x + 54, h]);
    else p.push([x + 26, h * 0.92], [x + 54, h]);
    p.push([x + 58, pohja], [x + 80, pohja]);
  }
  return `<svg viewBox="0 0 320 64" role="img" aria-label="Kapnogrammi"><path d="M0 60H320" stroke="#3b4a4c"/><polyline points="${p.map(([x, y]) => `${x},${(60 - y).toFixed(1)}`).join(' ')}" fill="none" stroke="#ffe45c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}

function piirraMonitori(naytto) {
  const arvot = Object.keys(MITTARIT).filter(k => k in naytto).map(k => {
    const [nimi, yks, vari] = MITTARIT[k];
    return `<div style="color:${vari}"><small>${nimi}</small><b>${naytto[k]}</b> <small>${yks}</small></div>`;
  }).join('');
  return (naytto.kayra ? kapnogrammi(naytto.kayra, naytto.etco2) : '') + `<div class="arvot">${arvot}</div>`;
}
