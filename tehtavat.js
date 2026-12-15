// LÄÄKELASKUTEHTÄVÄT
// Lisää uusi tehtävä kopioimalla jokin alla olevista { ... } -lohkoista.
//   aihe:  perus | neste | sali        taso: 1 = helppo, 2 = keskivaikea, 3 = vaikea
//   luo(): arpoo luvut ja palauttaa kysymyksen, oikean vastauksen, yksikön ja ratkaisun vaiheet
//   des:   jos vastaus pitää pyöristää, desimaalien määrä (0 = kokonaisluku)
// Annokset ovat harjoituslukuja, eivät hoito-ohjeita.

const AIHEET = {
  perus: 'Peruslaskut',
  neste: 'Nesteet ja infuusiot',
  sali: 'Leikkaussali'
};

// Apurit: arpoo listasta, siistii liukulukuvirheet, muotoilee suomalaisittain
const arvo = lista => lista[Math.floor(Math.random() * lista.length)];
const siisti = x => Math.round(x * 1e6) / 1e6;
const n = x => siisti(x).toLocaleString('fi-FI', { maximumFractionDigits: 4 });

const TEHTAVAT = [
  // ---------- PERUSLASKUT ----------
  { aihe: 'perus', taso: 1, luo() {
    const mg = arvo([125, 250, 500, 750, 1500, 2500]);
    return { kysymys: `Muunna ${n(mg)} mg grammoiksi.`, vastaus: mg / 1000, yksikko: 'g',
      vaiheet: ['1 g = 1 000 mg', `${n(mg)} ÷ 1 000 = ${n(mg / 1000)} g`] };
  } },
  { aihe: 'perus', taso: 1, luo() {
    const mg = arvo([0.05, 0.1, 0.25, 0.4, 0.75, 1.2]);
    return { kysymys: `Muunna ${n(mg)} mg mikrogrammoiksi.`, vastaus: mg * 1000, yksikko: 'µg',
      vaiheet: ['1 mg = 1 000 µg', `${n(mg)} × 1 000 = ${n(mg * 1000)} µg`] };
  } },
  { aihe: 'perus', taso: 1, luo() {
    const vahvuus = arvo([5, 10, 20, 50]), kpl = arvo([0.5, 1.5, 2, 3]), annos = vahvuus * kpl;
    return { kysymys: `Potilaalle on määrätty ${n(annos)} mg lääkettä. Tabletin vahvuus on ${n(vahvuus)} mg. Montako tablettia annat?`,
      vastaus: kpl, yksikko: 'tablettia',
      vaiheet: ['Tabletit = annos ÷ vahvuus', `${n(annos)} mg ÷ ${n(vahvuus)} mg = ${n(kpl)} tablettia`] };
  } },
  { aihe: 'perus', taso: 2, luo() {
    const pros = arvo([0.5, 0.9, 1, 2, 5]), ml = arvo([10, 20, 50, 100]);
    return { kysymys: `Montako milligrammaa vaikuttavaa ainetta on ${n(ml)} ml:ssa ${n(pros)}-prosenttista liuosta?`,
      vastaus: pros * 10 * ml, yksikko: 'mg',
      vaiheet: ['1 % = 1 g / 100 ml = 10 mg/ml', `${n(pros)} % = ${n(pros * 10)} mg/ml`, `${n(pros * 10)} mg/ml × ${n(ml)} ml = ${n(pros * 10 * ml)} mg`] };
  } },
  { aihe: 'perus', taso: 2, luo() {
    const kg = arvo([8, 12, 14, 16, 20, 24]), mgkg = arvo([10, 15]), vahv = arvo([20, 40]), mg = kg * mgkg;
    return { kysymys: `Lapsi painaa ${n(kg)} kg. Kerta-annos on ${n(mgkg)} mg/kg ja oraalisuspension vahvuus ${n(vahv)} mg/ml. Montako millilitraa annat kerralla?`,
      vastaus: mg / vahv, yksikko: 'ml',
      vaiheet: [`Annos: ${n(kg)} kg × ${n(mgkg)} mg/kg = ${n(mg)} mg`, `Määrä: ${n(mg)} mg ÷ ${n(vahv)} mg/ml = ${n(mg / vahv)} ml`] };
  } },
  { aihe: 'perus', taso: 3, luo() {
    const kg = arvo([9, 12, 15, 18, 21]), vrk = arvo([30, 40, 50]), vahv = arvo([40, 50, 80]);
    const mg = kg * vrk, kerta = mg / 3;
    return { kysymys: `Lapsi painaa ${n(kg)} kg. Vuorokausiannos on ${n(vrk)} mg/kg jaettuna kolmeen antokertaan. Vahvuus on ${n(vahv)} mg/ml. Montako millilitraa annat kerralla? Pyöristä yhteen desimaaliin.`,
      vastaus: kerta / vahv, yksikko: 'ml', des: 1,
      vaiheet: [`Vuorokausiannos: ${n(kg)} kg × ${n(vrk)} mg/kg = ${n(mg)} mg`, `Kerta-annos: ${n(mg)} mg ÷ 3 = ${n(kerta)} mg`, `Määrä: ${n(kerta)} mg ÷ ${n(vahv)} mg/ml = ${n(kerta / vahv)} ml`] };
  } },
  { aihe: 'perus', taso: 3, luo() {
    const c1 = arvo([5, 10, 20]), c2 = arvo([0.5, 1, 2]), v2 = arvo([200, 500, 1000]), v1 = c2 * v2 / c1;
    return { kysymys: `Tarvitset ${n(v2)} ml ${n(c2)}-prosenttista liuosta. Käytössä on ${n(c1)}-prosenttista kantaliuosta. Montako millilitraa kantaliuosta tarvitset?`,
      vastaus: v1, yksikko: 'ml',
      vaiheet: ['Aineen määrä ei muutu: C1 × V1 = C2 × V2', `V1 = ${n(c2)} % × ${n(v2)} ml ÷ ${n(c1)} %`, `V1 = ${n(v1)} ml (loput ${n(v2 - v1)} ml laimenninta)`] };
  } },

  // ---------- NESTEET JA INFUUSIOT ----------
  { aihe: 'neste', taso: 1, luo() {
    const h = arvo([2, 4, 5, 8, 10]), nop = arvo([50, 75, 100, 125]), ml = h * nop;
    return { kysymys: `Infuusionestettä annetaan ${n(ml)} ml ${h} tunnissa. Mikä on tiputusnopeus?`,
      vastaus: nop, yksikko: 'ml/h', vaiheet: ['Nopeus = määrä ÷ aika', `${n(ml)} ml ÷ ${h} h = ${n(nop)} ml/h`] };
  } },
  { aihe: 'neste', taso: 1, luo() {
    const h = arvo([2, 3, 4, 6, 8]), nop = arvo([60, 80, 125, 150]);
    return { kysymys: `Infuusio tippuu ${n(nop)} ml/h. Montako millilitraa potilas saa ${h} tunnissa?`,
      vastaus: h * nop, yksikko: 'ml', vaiheet: ['Määrä = nopeus × aika', `${n(nop)} ml/h × ${h} h = ${n(h * nop)} ml`] };
  } },
  { aihe: 'neste', taso: 2, luo() {
    const ml = arvo([500, 1000, 1500]), h = arvo([4, 6, 8, 10]), t = ml * 20 / (h * 60);
    return { kysymys: `${n(ml)} ml nestettä annetaan ${h} tunnissa. 1 ml = 20 tippaa. Montako tippaa minuutissa? Pyöristä kokonaisluvuksi.`,
      vastaus: t, yksikko: 'tippaa/min', des: 0,
      vaiheet: [`Tipat: ${n(ml)} ml × 20 = ${n(ml * 20)} tippaa`, `Aika: ${h} h × 60 = ${n(h * 60)} min`, `${n(ml * 20)} ÷ ${n(h * 60)} = ${n(t)} tippaa/min`] };
  } },
  { aihe: 'neste', taso: 2, luo() {
    const ml = arvo([50, 100, 250]), min = arvo([15, 20, 30]), v = ml * 60 / min;
    return { kysymys: `Antibiootti on laimennettu ${n(ml)} ml:aan ja annetaan ${min} minuutissa. Mihin nopeuteen säädät infuusiopumpun?`,
      vastaus: v, yksikko: 'ml/h', vaiheet: ['Muuta minuuttinopeus tuntinopeudeksi', `${n(ml)} ml ÷ ${min} min × 60 min/h = ${n(v)} ml/h`] };
  } },
  { aihe: 'neste', taso: 3, luo() {
    const mg = arvo([50, 100, 200]), ml = arvo([50, 100]), mgh = arvo([2, 4, 5, 8]), c = mg / ml;
    return { kysymys: `Infuusiossa on ${n(mg)} mg lääkettä ${n(ml)} ml:ssa. Määräys on ${n(mgh)} mg/h. Mikä on infuusionopeus?`,
      vastaus: mgh / c, yksikko: 'ml/h',
      vaiheet: [`Pitoisuus: ${n(mg)} mg ÷ ${n(ml)} ml = ${n(c)} mg/ml`, `Nopeus: ${n(mgh)} mg/h ÷ ${n(c)} mg/ml = ${n(mgh / c)} ml/h`] };
  } },
  { aihe: 'neste', taso: 3, luo() {
    const kg = arvo([60, 70, 80, 90]), d = arvo([2, 3, 5]), c = arvo([2, 4]), mgh = d * kg * 60 / 1000;
    return { kysymys: `Potilas painaa ${kg} kg. Määräys on ${d} µg/kg/min ja infuusion pitoisuus ${c} mg/ml. Mikä on infuusionopeus? Pyöristä yhteen desimaaliin.`,
      vastaus: mgh / c, yksikko: 'ml/h', des: 1,
      vaiheet: [`Minuutissa: ${d} × ${kg} = ${n(d * kg)} µg/min`, `Tunnissa: ${n(d * kg)} × 60 = ${n(d * kg * 60)} µg/h = ${n(mgh)} mg/h`, `Nopeus: ${n(mgh)} mg/h ÷ ${c} mg/ml = ${n(mgh / c)} ml/h`] };
  } },

  // ---------- LEIKKAUSSALI ----------
  { aihe: 'sali', taso: 1, luo() {
    const mg = arvo([80, 120, 140, 150, 180]);
    return { kysymys: `Anestesialääkäri pyytää propofolia ${mg} mg. Vahvuus on 10 mg/ml. Montako millilitraa annat?`,
      vastaus: mg / 10, yksikko: 'ml', vaiheet: ['Määrä = annos ÷ vahvuus', `${mg} mg ÷ 10 mg/ml = ${n(mg / 10)} ml`] };
  } },
  { aihe: 'sali', taso: 1, luo() {
    const ug = arvo([50, 75, 100, 150, 200]);
    return { kysymys: `Fentanyyliä pyydetään ${ug} µg. Vahvuus on 50 µg/ml. Montako millilitraa annat?`,
      vastaus: ug / 50, yksikko: 'ml', vaiheet: ['Määrä = annos ÷ vahvuus', `${ug} µg ÷ 50 µg/ml = ${n(ug / 50)} ml`] };
  } },
  { aihe: 'sali', taso: 2, luo() {
    const kg = arvo([55, 60, 70, 75, 85]), mg = kg * 0.6;
    return { kysymys: `Potilas painaa ${kg} kg. Rokuronia annetaan 0,6 mg/kg, vahvuus 10 mg/ml. Montako millilitraa?`,
      vastaus: mg / 10, yksikko: 'ml', vaiheet: [`Annos: ${kg} kg × 0,6 mg/kg = ${n(mg)} mg`, `Määrä: ${n(mg)} mg ÷ 10 mg/ml = ${n(mg / 10)} ml`] };
  } },
  { aihe: 'sali', taso: 2, luo() {
    const kg = arvo([55, 65, 70, 80, 95]), d = arvo([2, 4]);
    return { kysymys: `Potilas painaa ${kg} kg. Sugammadeksia annetaan ${d} mg/kg, vahvuus 100 mg/ml. Montako millilitraa?`,
      vastaus: kg * d / 100, yksikko: 'ml', vaiheet: [`Annos: ${kg} kg × ${d} mg/kg = ${n(kg * d)} mg`, `Määrä: ${n(kg * d)} mg ÷ 100 mg/ml = ${n(kg * d / 100)} ml`] };
  } },
  { aihe: 'sali', taso: 2, luo() {
    const ml = arvo([5, 10, 20]), mg = arvo([5, 10]);
    return { kysymys: `Laimennat efedriiniä 50 mg niin, että valmista liuosta on ${ml} ml. Montako millilitraa on ${mg} mg?`,
      vastaus: mg / (50 / ml), yksikko: 'ml', vaiheet: [`Pitoisuus: 50 mg ÷ ${ml} ml = ${n(50 / ml)} mg/ml`, `Määrä: ${mg} mg ÷ ${n(50 / ml)} mg/ml = ${n(mg * ml / 50)} ml`] };
  } },
  { aihe: 'sali', taso: 3, luo() {
    const kg = arvo([60, 70, 80, 90]), d = arvo([0.05, 0.1, 0.15]), h = d * kg * 60;
    return { kysymys: `Noradrenaliini-infuusion pitoisuus on 40 µg/ml. Potilas painaa ${kg} kg ja määräys on ${n(d)} µg/kg/min. Mikä on infuusionopeus? Pyöristä yhteen desimaaliin.`,
      vastaus: h / 40, yksikko: 'ml/h', des: 1,
      vaiheet: [`Minuutissa: ${n(d)} × ${kg} = ${n(d * kg)} µg/min`, `Tunnissa: ${n(d * kg)} × 60 = ${n(h)} µg/h`, `Nopeus: ${n(h)} µg/h ÷ 40 µg/ml = ${n(h / 40)} ml/h`] };
  } },
  { aihe: 'sali', taso: 3, luo() {
    const kg = arvo([55, 65, 75, 85]), d = arvo([0.1, 0.15, 0.2]), h = d * kg * 60;
    return { kysymys: `Remifentaniilia on 2 mg 40 ml:ssa. Potilas painaa ${kg} kg ja määräys on ${n(d)} µg/kg/min. Mikä on infuusionopeus? Pyöristä yhteen desimaaliin.`,
      vastaus: h / 50, yksikko: 'ml/h', des: 1,
      vaiheet: ['Pitoisuus: 2 mg = 2 000 µg, 2 000 µg ÷ 40 ml = 50 µg/ml', `Tunnissa: ${n(d)} × ${kg} × 60 = ${n(h)} µg/h`, `Nopeus: ${n(h)} µg/h ÷ 50 µg/ml = ${n(h / 50)} ml/h`] };
  } },
  { aihe: 'sali', taso: 3, luo() {
    const kg = arvo([50, 60, 70, 80]), pros = arvo([0.5, 1]), mg = kg * 3;
    return { kysymys: `Puudutteen enimmäisannos on tässä tehtävässä 3 mg/kg. Potilas painaa ${kg} kg ja liuos on ${n(pros)}-prosenttista. Montako millilitraa saa enintään antaa?`,
      vastaus: mg / (pros * 10), yksikko: 'ml',
      vaiheet: [`Enimmäisannos: ${kg} kg × 3 mg/kg = ${n(mg)} mg`, `Pitoisuus: ${n(pros)} % = ${n(pros * 10)} mg/ml`, `Määrä: ${n(mg)} mg ÷ ${n(pros * 10)} mg/ml = ${n(mg / (pros * 10))} ml`] };
  } },
  { aihe: 'sali', taso: 3, luo() {
    const l = arvo([2, 5, 10]), bar = arvo([100, 120, 150, 200]), v = arvo([5, 8, 10]), litraa = l * bar;
    return { kysymys: `Siirrossa on ${l} litran happipullo, jonka paine on ${bar} bar. Virtaus on ${v} l/min. Montako minuuttia happi laskennallisesti riittää, jos varmuusvaraa ei huomioida?`,
      vastaus: litraa / v, yksikko: 'min',
      vaiheet: [`Happea: ${l} l × ${bar} bar ≈ ${n(litraa)} l`, `Aika: ${n(litraa)} l ÷ ${v} l/min = ${n(litraa / v)} min`, 'Käytännössä jätä aina varmuusvara.'] };
  } }
];
