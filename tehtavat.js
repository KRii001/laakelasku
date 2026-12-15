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

// ==================== LISÄTEHTÄVÄT ====================
// Lyhyempi muoto: lisaa(aihe, taso, () => { arvo luvut; return [kysymys, vastaus, yksikkö, [vaiheet], desimaalit]; })
// Jätä desimaalit pois, jos vastausta ei tarvitse pyöristää.
const lisaa = (aihe, taso, f) => TEHTAVAT.push({ aihe, taso, luo() {
  const [kysymys, vastaus, yksikko, vaiheet, des] = f();
  return { kysymys, vastaus, yksikko, vaiheet, des };
} });

// ---------- PERUSLASKUT, HELPPO ----------
lisaa('perus', 1, () => { const g = arvo([0.25, 0.5, 1.5, 2, 4]);
  return [`Muunna ${n(g)} g milligrammoiksi.`, g * 1000, 'mg', ['1 g = 1 000 mg', `${n(g)} × 1 000 = ${n(g * 1000)} mg`]]; });
lisaa('perus', 1, () => { const u = arvo([50, 125, 250, 500, 1500]);
  return [`Muunna ${n(u)} µg milligrammoiksi.`, u / 1000, 'mg', ['1 mg = 1 000 µg', `${n(u)} ÷ 1 000 = ${n(u / 1000)} mg`]]; });
lisaa('perus', 1, () => { const l = arvo([0.25, 0.5, 0.75, 1.5, 2]);
  return [`Muunna ${n(l)} litraa millilitroiksi.`, l * 1000, 'ml', ['1 l = 1 000 ml', `${n(l)} × 1 000 = ${n(l * 1000)} ml`]]; });
lisaa('perus', 1, () => { const d = arvo([0.5, 1, 1.5, 2, 2.5]);
  return [`Potilas joi ${n(d)} dl vettä. Montako millilitraa kirjaat nestelistaan?`, d * 100, 'ml', ['1 dl = 100 ml', `${n(d)} × 100 = ${n(d * 100)} ml`]]; });
lisaa('perus', 1, () => { const c = arvo([5, 10, 20, 25]), ml = arvo([2, 3, 4, 5, 8]);
  return [`Oraaliliuoksen vahvuus on ${c} mg/ml. Potilaalle annetaan ${n(c * ml)} mg. Montako millilitraa se on?`, ml, 'ml', ['Määrä = annos ÷ vahvuus', `${n(c * ml)} mg ÷ ${c} mg/ml = ${ml} ml`]]; });
lisaa('perus', 1, () => { const c = arvo([2, 5, 10, 40]), ml = arvo([1.5, 2, 2.5, 3]);
  return [`Potilas sai ${n(ml)} ml injektionestettä, jonka vahvuus on ${c} mg/ml. Montako milligrammaa hän sai?`, c * ml, 'mg', ['Annos = määrä × vahvuus', `${n(ml)} ml × ${c} mg/ml = ${n(c * ml)} mg`]]; });
lisaa('perus', 1, () => { const mg = arvo([25, 50, 100, 400, 500]), k = arvo([2, 3, 4]);
  return [`Potilas ottaa yhden ${mg} mg:n tabletin ${k} kertaa vuorokaudessa. Mikä on vuorokausiannos?`, mg * k, 'mg', ['Vuorokausiannos = kerta-annos × antokerrat', `${mg} mg × ${k} = ${n(mg * k)} mg`]]; });

// ---------- PERUSLASKUT, KESKIVAIKEA ----------
lisaa('perus', 2, () => { const p = arvo([5, 10, 30]), ml = arvo([100, 250, 500, 1000]), g = p * ml / 100;
  return [`Montako grammaa glukoosia on ${n(ml)} ml:ssa ${p}-prosenttista glukoosiliuosta?`, g, 'g', [`${p} % = ${p} g / 100 ml`, `${n(ml)} ml ÷ 100 ml × ${p} g = ${n(g)} g`]]; });
lisaa('perus', 2, () => { const t = arvo([1, 1.5, 2]), v = arvo([10, 25, 50, 100]), k = arvo([2, 3, 4]), vrk = t * v * k;
  return [`Vuorokausiannos on ${n(vrk)} mg jaettuna ${k} antokertaan. Tabletin vahvuus on ${v} mg. Montako tablettia annat kerralla?`, t, 'tablettia', [`Kerta-annos: ${n(vrk)} mg ÷ ${k} = ${n(t * v)} mg`, `Tabletit: ${n(t * v)} mg ÷ ${v} mg = ${n(t)}`]]; });
lisaa('perus', 2, () => { const pv = arvo([7, 10, 14, 20, 30]), t = arvo([1, 2]), k = arvo([2, 3]), kpl = pv * t * k;
  return [`Pakkauksessa on ${kpl} tablettia. Potilas ottaa ${t} tabl. ${k} kertaa päivässä. Montako päivää pakkaus riittää?`, pv, 'päivää', [`Päivässä kuluu ${t} × ${k} = ${t * k} tablettia`, `${kpl} ÷ ${t * k} = ${pv} päivää`]]; });
lisaa('perus', 2, () => { const c = arvo([2.5, 5, 20, 25, 50]), ml = arvo([2, 4, 5, 10]);
  return [`Ampullissa on ${n(c * ml)} mg lääkettä ${ml} ml:ssa. Mikä on vahvuus?`, c, 'mg/ml', ['Vahvuus = lääkeaineen määrä ÷ tilavuus', `${n(c * ml)} mg ÷ ${ml} ml = ${n(c)} mg/ml`]]; });
lisaa('perus', 2, () => { const ky = arvo([8, 12, 18, 24, 36]);
  return [`Insuliinin vahvuus on 100 ky/ml. Montako millilitraa on ${ky} ky?`, ky / 100, 'ml', ['Määrä = annos ÷ vahvuus', `${ky} ky ÷ 100 ky/ml = ${n(ky / 100)} ml`]]; });
lisaa('perus', 2, () => { const iu = arvo([2000, 2500, 4000, 7500]);
  return [`Hepariinin vahvuus on 5 000 IU/ml. Montako millilitraa on ${n(iu)} IU?`, iu / 5000, 'ml', ['Määrä = annos ÷ vahvuus', `${n(iu)} IU ÷ 5 000 IU/ml = ${n(iu / 5000)} ml`]]; });
lisaa('perus', 2, () => { const c = arvo([2, 4]), mg = arvo([1, 2, 3]), t = mg / c * 20;
  return [`Tippoina annettavan lääkkeen vahvuus on ${c} mg/ml, ja 1 ml = 20 tippaa. Montako tippaa on ${mg} mg?`, t, 'tippaa', [`Määrä: ${mg} mg ÷ ${c} mg/ml = ${n(mg / c)} ml`, `Tipat: ${n(mg / c)} ml × 20 = ${n(t)} tippaa`]]; });
lisaa('perus', 2, () => { const ml = arvo([10, 20]), mg = arvo([250, 500, 600, 750]), c = 1000 / ml;
  return [`Injektiokuiva-aine 1 g liuotetaan, ja valmista liuosta on ${ml} ml. Montako millilitraa on ${mg} mg?`, mg / c, 'ml', [`Pitoisuus: 1 000 mg ÷ ${ml} ml = ${n(c)} mg/ml`, `Määrä: ${mg} mg ÷ ${n(c)} mg/ml = ${n(mg / c)} ml`]]; });

// ---------- PERUSLASKUT, VAIKEA ----------
lisaa('perus', 3, () => { const a = arvo([4, 6, 7, 7.5]), k = arvo([2, 3]), pv = Math.floor(100 / (a * k));
  return [`Suspensiota on 100 ml. Lapselle annetaan ${n(a)} ml ${k} kertaa päivässä. Montako kokonaista päivää pullo riittää?`, pv, 'päivää', [`Päivässä kuluu ${n(a)} ml × ${k} = ${n(a * k)} ml`, `100 ÷ ${n(a * k)} ≈ ${(100 / (a * k)).toFixed(1).replace('.', ',')}`, `Kokonaisia päiviä ${pv}`]]; });
lisaa('perus', 3, () => { const ml = arvo([0.5, 1, 2, 3, 5]);
  return [`Adrenaliiniliuos on 1:10 000 (1 g / 10 000 ml). Montako mikrogrammaa on ${n(ml)} ml:ssa?`, ml * 100, 'µg', ['1 g / 10 000 ml = 1 000 mg / 10 000 ml = 0,1 mg/ml', '0,1 mg/ml = 100 µg/ml', `${n(ml)} ml × 100 µg/ml = ${n(ml * 100)} µg`]]; });
lisaa('perus', 3, () => { const a = arvo([1.5, 1.6, 1.8, 2]), d = arvo([50, 75, 100]), mg = a * d;
  return [`Potilaan kehon pinta-ala on ${n(a)} m². Annos on ${d} mg/m² ja vahvuus 10 mg/ml. Montako millilitraa tarvitaan?`, mg / 10, 'ml', [`Annos: ${n(a)} m² × ${d} mg/m² = ${n(mg)} mg`, `Määrä: ${n(mg)} mg ÷ 10 mg/ml = ${n(mg / 10)} ml`]]; });
lisaa('perus', 3, () => { const v = arvo([1, 2, 5]), c1 = arvo([50, 100]), c2 = arvo([5, 10, 20]), v2 = v * c1 / c2;
  return [`Sinulla on ${v} ml lääkettä, jonka vahvuus on ${c1} mg/ml. Haluat vahvuudeksi ${c2} mg/ml. Montako millilitraa laimenninta lisäät?`, v2 - v, 'ml', [`Lääkettä: ${v} ml × ${c1} mg/ml = ${n(v * c1)} mg`, `Lopputilavuus: ${n(v * c1)} mg ÷ ${c2} mg/ml = ${n(v2)} ml`, `Laimenninta: ${n(v2)} − ${v} = ${n(v2 - v)} ml`]]; });
lisaa('perus', 3, () => { const kg = arvo([10, 12, 16, 20]), k = arvo([2, 3]), max = kg * 60, saanut = kg * 15 * k;
  return [`Lapsi painaa ${kg} kg. Tehtävän enimmäisannos on 60 mg/kg vuorokaudessa. Hän on saanut ${n(kg * 15)} mg ${k} kertaa. Montako milligrammaa voi vielä antaa saman vuorokauden aikana?`, max - saanut, 'mg', [`Enimmäisannos: ${kg} kg × 60 mg/kg = ${n(max)} mg`, `Jo annettu: ${n(kg * 15)} mg × ${k} = ${n(saanut)} mg`, `Jäljellä: ${n(max)} − ${n(saanut)} = ${n(max - saanut)} mg`]]; });
lisaa('perus', 3, () => { const mg = arvo([80, 200, 400, 600]), p = arvo([10, 15, 25]), u = mg * (1 - p / 100);
  return [`Annos on ${mg} mg, ja sitä pienennetään ${p} %. Vahvuus on 20 mg/ml. Montako millilitraa uusi annos on?`, u / 20, 'ml', [`Vähennys: ${mg} mg × ${n(p / 100)} = ${n(mg * p / 100)} mg`, `Uusi annos: ${mg} − ${n(mg * p / 100)} = ${n(u)} mg`, `Määrä: ${n(u)} mg ÷ 20 mg/ml = ${n(u / 20)} ml`]]; });
lisaa('perus', 3, () => { const kg = arvo([58, 64, 72, 83]), d = arvo([5, 7.5]), mg = kg * d, kpl = Math.ceil(mg / 100);
  return [`Potilas painaa ${kg} kg. Annos on ${n(d)} mg/kg. Yhdessä ampullissa on 100 mg. Montako ampullia sinun pitää avata?`, kpl, 'ampullia', [`Annos: ${kg} kg × ${n(d)} mg/kg = ${n(mg)} mg`, `${n(mg)} ÷ 100 = ${n(mg / 100)}`, `Pyöristä ylöspäin: ${kpl} ampullia`]]; });
lisaa('perus', 3, () => { const a = arvo([10, 20, 30]), x = arvo([50, 100]), k = arvo([1, 3]), y = x * k, c = a * x / (x + y);
  return [`Sekoitat ${x} ml ${a}-prosenttista liuosta ja ${y} ml vettä. Kuinka monta prosenttia valmis liuos on?`, c, '%', [`Ainetta: ${x} ml × ${a} g / 100 ml = ${n(a * x / 100)} g`, `Lopputilavuus: ${x} + ${y} = ${x + y} ml`, `${n(a * x / 100)} g ÷ ${x + y} ml × 100 = ${n(c)} %`]]; });

// ---------- NESTEET JA INFUUSIOT, HELPPO ----------
lisaa('neste', 1, () => { const h = arvo([2, 4, 5, 8]), r = arvo([50, 100, 125]);
  return [`Infuusiopussissa on ${n(h * r)} ml, ja nopeus on ${r} ml/h. Montako tuntia infuusio kestää?`, h, 'h', ['Aika = määrä ÷ nopeus', `${n(h * r)} ml ÷ ${r} ml/h = ${h} h`]]; });
lisaa('neste', 1, () => { const m = arvo([30, 90, 120, 150]);
  return [`Infuusio kestää ${m} minuuttia. Montako tuntia se on?`, m / 60, 'h', ['1 h = 60 min', `${m} ÷ 60 = ${n(m / 60)} h`]]; });
lisaa('neste', 1, () => { const a = arvo([1800, 2100, 2500]), b = arvo([1200, 1450, 1600]);
  return [`Potilas on saanut nestettä ${n(a)} ml ja menettänyt ${n(b)} ml. Montako millilitraa nestetasapaino on plussalla?`, a - b, 'ml', ['Nestetasapaino = saatu − menetetty', `${n(a)} − ${n(b)} = ${n(a - b)} ml`]]; });
lisaa('neste', 1, () => { const h = arvo([3, 4, 6]), r = arvo([30, 45, 60, 80]);
  return [`Virtsaa on kertynyt ${h * r} ml ${h} tunnissa. Paljonko tuntidiureesi on?`, r, 'ml/h', ['Tuntidiureesi = määrä ÷ aika', `${h * r} ml ÷ ${h} h = ${r} ml/h`]]; });
lisaa('neste', 1, () => { const ml = arvo([5, 10, 50, 100]);
  return [`1 ml = 20 tippaa. Montako tippaa on ${ml} ml?`, ml * 20, 'tippaa', ['Tipat = millilitrat × 20', `${ml} × 20 = ${n(ml * 20)} tippaa`]]; });
lisaa('neste', 1, () => { const r = arvo([40, 50, 80, 100]);
  return [`Perusneste tippuu ${r} ml/h. Montako millilitraa potilas saa vuorokaudessa?`, r * 24, 'ml', ['Vuorokaudessa on 24 h', `${r} ml/h × 24 h = ${n(r * 24)} ml`]]; });
lisaa('neste', 1, () => { const h = arvo([2, 3, 5]), r = arvo([80, 100, 150]);
  return [`1 000 ml:n pussi on tippunut ${h} tuntia nopeudella ${r} ml/h. Paljonko pussissa on jäljellä?`, 1000 - h * r, 'ml', [`Tippunut: ${h} h × ${r} ml/h = ${h * r} ml`, `Jäljellä: 1 000 − ${h * r} = ${n(1000 - h * r)} ml`]]; });
lisaa('neste', 1, () => { const k = arvo([2, 3, 4]), ml = arvo([50, 100, 250]);
  return [`Antibiootti annetaan ${k} kertaa vuorokaudessa, aina ${ml} ml:ssa nestettä. Montako millilitraa nestettä siitä tulee vuorokaudessa?`, k * ml, 'ml', ['Nestemäärä = antokerrat × kertamäärä', `${k} × ${ml} ml = ${n(k * ml)} ml`]]; });

// ---------- NESTEET JA INFUUSIOT, KESKIVAIKEA ----------
lisaa('neste', 2, () => { const t = arvo([20, 30, 40, 50]);
  return [`Infuusio tippuu ${t} tippaa minuutissa. 1 ml = 20 tippaa. Mikä on nopeus millilitroina tunnissa?`, t * 3, 'ml/h', [`Tunnissa: ${t} × 60 = ${n(t * 60)} tippaa`, `${n(t * 60)} ÷ 20 = ${t * 3} ml/h`]]; });
lisaa('neste', 2, () => { const m = arvo([10, 20, 30, 40]);
  return [`Infuusionesteeseen lisätään ${m} mmol kaliumkloridia. Konsentraatin vahvuus on 2 mmol/ml. Montako millilitraa lisäät?`, m / 2, 'ml', ['Määrä = annos ÷ vahvuus', `${m} mmol ÷ 2 mmol/ml = ${m / 2} ml`, 'Konsentraattia ei koskaan anneta laimentamattomana.']]; });
lisaa('neste', 2, () => { const kg = arvo([50, 60, 80]), h = arvo([2, 4]), x = arvo([0.5, 1, 1.5]), ml = kg * h * x;
  return [`Potilas painaa ${kg} kg. Virtsaa on tullut ${n(ml)} ml ${h} tunnissa. Paljonko virtsaneritys on painokiloa kohti tunnissa?`, x, 'ml/kg/h', [`Tunnissa: ${n(ml)} ml ÷ ${h} h = ${n(ml / h)} ml/h`, `Kiloa kohti: ${n(ml / h)} ÷ ${kg} = ${n(x)} ml/kg/h`]]; });
lisaa('neste', 2, () => { const r = arvo([80, 100, 120, 150]), p = arvo([5, 10]);
  return [`${p}-prosenttinen glukoosiliuos tippuu ${r} ml/h. Montako grammaa glukoosia potilas saa tunnissa?`, r * p / 100, 'g', [`${p} % = ${p} g / 100 ml`, `${r} ml ÷ 100 ml × ${p} g = ${n(r * p / 100)} g`]]; });
lisaa('neste', 2, () => { const ml = arvo([50, 75, 100, 150]), r = arvo([100, 150, 300]), m = ml / r * 60;
  return [`Pussissa on jäljellä ${ml} ml, ja nopeus on ${r} ml/h. Montako minuuttia infuusio vielä kestää?`, m, 'min', ['Aika = määrä ÷ nopeus', `${ml} ml ÷ ${r} ml/h × 60 min/h = ${n(m)} min`]]; });
lisaa('neste', 2, () => { const h1 = arvo([2, 4]), r1 = arvo([100, 150]), h2 = arvo([4, 5]), j = 1000 - h1 * r1;
  return [`1 000 ml:n pussi on tippunut ${h1} h nopeudella ${r1} ml/h. Loput pitää antaa ${h2} tunnissa. Mikä on uusi nopeus?`, j / h2, 'ml/h', [`Tippunut: ${h1} × ${r1} = ${h1 * r1} ml`, `Jäljellä: 1 000 − ${h1 * r1} = ${j} ml`, `${j} ml ÷ ${h2} h = ${n(j / h2)} ml/h`]]; });
lisaa('neste', 2, () => { const c = arvo([1, 2, 5]), r = arvo([2.5, 4, 6, 8]);
  return [`Lääkeinfuusion pitoisuus on ${c} mg/ml ja nopeus ${n(r)} ml/h. Montako milligrammaa potilas saa tunnissa?`, c * r, 'mg', ['Annos = nopeus × pitoisuus', `${n(r)} ml/h × ${c} mg/ml = ${n(c * r)} mg/h`]]; });
lisaa('neste', 2, () => { const kg = arvo([48, 56, 64, 80]), v = kg * 30;
  return [`Potilas painaa ${kg} kg. Perusnestettä annetaan 30 ml/kg vuorokaudessa. Mikä on infuusionopeus?`, v / 24, 'ml/h', [`Vuorokaudessa: ${kg} kg × 30 ml/kg = ${n(v)} ml`, `${n(v)} ml ÷ 24 h = ${n(v / 24)} ml/h`]]; });

// ---------- NESTEET JA INFUUSIOT, VAIKEA ----------
lisaa('neste', 3, () => { const kg = arvo([12, 14, 16, 18]);
  return [`Lapsi painaa ${kg} kg. Laske perusnesteen tarve 4-2-1-säännöllä: 4 ml/kg/h ensimmäisistä 10 kilosta, 2 ml/kg/h kiloista 10–20 ja 1 ml/kg/h niiden yli menevistä.`, 40 + (kg - 10) * 2, 'ml/h', ['Ensimmäiset 10 kg: 10 × 4 = 40 ml/h', `Loput ${kg - 10} kg: ${kg - 10} × 2 = ${(kg - 10) * 2} ml/h`, `Yhteensä ${40 + (kg - 10) * 2} ml/h`]]; });
lisaa('neste', 3, () => { const d = arvo([2, 4, 5]), kg = arvo([60, 75, 80]), r = d * kg * 0.03;
  return [`Infuusio (2 mg/ml) kulkee ${n(r)} ml/h. Potilas painaa ${kg} kg. Montako mikrogrammaa hän saa kiloa kohti minuutissa?`, d, 'µg/kg/min', [`Tunnissa: ${n(r)} ml × 2 mg/ml = ${n(r * 2)} mg = ${n(r * 2000)} µg`, `Minuutissa: ${n(r * 2000)} ÷ 60 = ${n(d * kg)} µg`, `Kiloa kohti: ${n(d * kg)} ÷ ${kg} = ${d} µg/kg/min`]]; });
lisaa('neste', 3, () => { const kg = arvo([60, 70, 80, 90]), d = arvo([0.05, 0.1]), v = arvo([50, 100]), c = 50 / v;
  return [`Insuliinia on 50 ky ${v} ml:ssa. Potilas painaa ${kg} kg ja määräys on ${n(d)} ky/kg/h. Mikä on infuusionopeus?`, kg * d / c, 'ml/h', [`Pitoisuus: 50 ky ÷ ${v} ml = ${n(c)} ky/ml`, `Annos: ${kg} kg × ${n(d)} = ${n(kg * d)} ky/h`, `Nopeus: ${n(kg * d)} ÷ ${n(c)} = ${n(kg * d / c)} ml/h`]]; });
lisaa('neste', 3, () => { const kg = arvo([60, 70, 80]), d = arvo([12, 15, 18]);
  return [`Hepariinia on 25 000 IU 500 ml:ssa. Potilas painaa ${kg} kg ja määräys on ${d} IU/kg/h. Mikä on infuusionopeus?`, kg * d / 50, 'ml/h', ['Pitoisuus: 25 000 IU ÷ 500 ml = 50 IU/ml', `Annos: ${kg} kg × ${d} = ${n(kg * d)} IU/h`, `Nopeus: ${n(kg * d)} ÷ 50 = ${n(kg * d / 50)} ml/h`]]; });
lisaa('neste', 3, () => { const m = arvo([20, 40]), ml = arvo([500, 1000]), x = arvo([5, 10]), c = m / ml;
  return [`Infuusiossa on ${m} mmol kaliumia ${n(ml)} ml:ssa. Tässä tehtävässä kaliumia saa antaa enintään ${x} mmol/h. Mikä on suurin sallittu nopeus?`, x / c, 'ml/h', [`Pitoisuus: ${m} mmol ÷ ${n(ml)} ml = ${n(c)} mmol/ml`, `Nopeus: ${x} mmol/h ÷ ${n(c)} mmol/ml = ${n(x / c)} ml/h`]]; });
lisaa('neste', 3, () => { const c = arvo([1, 2, 4]), h1 = arvo([1, 2]), r1 = arvo([8, 10]), h2 = arvo([3, 4]), r2 = arvo([4, 5]), ml = h1 * r1 + h2 * r2;
  return [`Lääkeinfuusio (${c} mg/ml) kulkee ensin ${h1} h nopeudella ${r1} ml/h ja sitten ${h2} h nopeudella ${r2} ml/h. Montako milligrammaa potilas saa yhteensä?`, c * ml, 'mg', [`Määrä: ${h1} × ${r1} + ${h2} × ${r2} = ${ml} ml`, `Annos: ${ml} ml × ${c} mg/ml = ${c * ml} mg`]]; });
lisaa('neste', 3, () => { const kg = arvo([60, 70, 80]), m = arvo([20, 30]), ml = kg * 5 / 10;
  return [`Potilas painaa ${kg} kg. Latausannos on 5 mg/kg, ja se annetaan ${m} minuutissa. Pitoisuus on 10 mg/ml. Mikä on infuusionopeus?`, ml * 60 / m, 'ml/h', [`Annos: ${kg} kg × 5 mg/kg = ${kg * 5} mg`, `Määrä: ${kg * 5} mg ÷ 10 mg/ml = ${n(ml)} ml`, `Nopeus: ${n(ml)} ml ÷ ${m} min × 60 = ${n(ml * 60 / m)} ml/h`]]; });
lisaa('neste', 3, () => { const kg = arvo([60, 70, 80]), d = arvo([2, 3, 4]), c = arvo([1, 2]), r = d * kg * 0.06 / c;
  return [`50 ml:n ruiskussa on lääkettä ${c} mg/ml. Potilas painaa ${kg} kg ja saa ${d} µg/kg/min. Montako tuntia ruisku riittää? Pyöristä yhteen desimaaliin.`, 50 / r, 'h', [`Annos: ${d} × ${kg} × 60 = ${n(d * kg * 60)} µg/h = ${n(d * kg * 0.06)} mg/h`, `Nopeus: ${n(d * kg * 0.06)} ÷ ${c} = ${n(r)} ml/h`, `Aika: 50 ml ÷ ${n(r)} ml/h = ${n(50 / r)} h`], 1]; });

// ---------- LEIKKAUSSALI, HELPPO ----------
const suora = (laake, vahvuus, yks, annokset) => lisaa('sali', 1, () => { const a = arvo(annokset);
  return [`${laake} pyydetään ${n(a)} ${yks}. Vahvuus on ${n(vahvuus)} ${yks}/ml. Montako millilitraa annat?`, a / vahvuus, 'ml', ['Määrä = annos ÷ vahvuus', `${n(a)} ${yks} ÷ ${n(vahvuus)} ${yks}/ml = ${n(a / vahvuus)} ml`]]; });
suora('Glykopyrroniumia', 0.2, 'mg', [0.2, 0.3, 0.4]);
suora('Ondansetronia', 2, 'mg', [4, 5, 8]);
suora('Deksametasonia', 4, 'mg', [4, 6, 8]);
suora('Oksikodonia', 10, 'mg', [2, 3, 4, 5]);
suora('Esketamiinia', 5, 'mg', [10, 15, 25, 40]);
suora('Midatsolaamia', 5, 'mg', [1, 2, 2.5]);
suora('Fenyyliefriiniä', 100, 'µg', [50, 100, 150, 200]);
lisaa('sali', 1, () => { const k = arvo([1, 2, 4]), g = k * 0.75;
  return [`Ennen viiltoa annetaan kefuroksiimia ${n(g)} g. Yhdessä injektiopullossa on 750 mg. Montako pulloa tarvitset?`, k, 'pulloa', [`${n(g)} g = ${n(g * 1000)} mg`, `${n(g * 1000)} mg ÷ 750 mg = ${k}`]]; });

// ---------- LEIKKAUSSALI, KESKIVAIKEA ----------
const painolla = (laake, d, yks, vahvuus, painot) => lisaa('sali', 2, () => { const kg = arvo(painot), x = arvo(d), a = kg * x;
  return [`Potilas painaa ${kg} kg. ${laake} annetaan ${n(x)} ${yks}/kg, vahvuus ${n(vahvuus)} ${yks}/ml. Montako millilitraa?`, a / vahvuus, 'ml', [`Annos: ${kg} kg × ${n(x)} ${yks}/kg = ${n(a)} ${yks}`, `Määrä: ${n(a)} ${yks} ÷ ${n(vahvuus)} ${yks}/ml = ${n(a / vahvuus)} ml`]]; });
painolla('Propofolia', [1.5, 2, 2.5], 'mg', 10, [50, 60, 70, 80]);
painolla('Fentanyyliä', [1, 2, 3], 'µg', 50, [50, 60, 75, 80]);
painolla('Neostigmiiniä', [0.05], 'mg', 2.5, [50, 60, 70, 80]);
painolla('Traneksaamihappoa', [10], 'mg', 100, [55, 60, 75, 90]);
lisaa('sali', 2, () => { const ml = arvo([100, 200]), u = arvo([50, 100, 150]), c = 10000 / ml;
  return [`Fenyyliefriiniä 10 mg laimennetaan niin, että valmista liuosta on ${ml} ml. Montako millilitraa on ${u} µg?`, u / c, 'ml', ['10 mg = 10 000 µg', `Pitoisuus: 10 000 µg ÷ ${ml} ml = ${n(c)} µg/ml`, `Määrä: ${u} µg ÷ ${n(c)} µg/ml = ${n(u / c)} ml`]]; });
lisaa('sali', 2, () => { const c = arvo([2, 7.5]), ml = arvo([10, 15, 20, 30]);
  return [`Kirurgi infiltroi haavaan ${ml} ml ropivakaiinia, jonka vahvuus on ${n(c)} mg/ml. Montako milligrammaa kirjaat?`, c * ml, 'mg', ['Annos = määrä × vahvuus', `${ml} ml × ${n(c)} mg/ml = ${n(c * ml)} mg`]]; });
lisaa('sali', 2, () => { const imu = arvo([900, 1200, 1500]), hu = arvo([400, 500, 700]), kuiva = arvo([100, 200]), t = arvo([150, 250, 300]);
  return [`Imussa on ${n(imu)} ml, josta huuhtelunestettä on ${hu} ml. Veriset taitokset painavat ${kuiva + t} g ja samat kuivina ${kuiva} g. Paljonko vuoto on? 1 g ≈ 1 ml.`, imu - hu + t, 'ml', [`Imussa verta: ${n(imu)} − ${hu} = ${n(imu - hu)} ml`, `Taitoksissa: ${kuiva + t} − ${kuiva} = ${t} g ≈ ${t} ml`, `Yhteensä: ${n(imu - hu)} + ${t} = ${n(imu - hu + t)} ml`]]; });

// ---------- LEIKKAUSSALI, VAIKEA ----------
lisaa('sali', 3, () => { const kg = arvo([55, 60, 70, 85]), d = arvo([4, 6, 8]);
  return [`Potilas painaa ${kg} kg. Propofoli-infuusion määräys on ${d} mg/kg/h ja vahvuus 10 mg/ml. Mikä on infuusionopeus?`, kg * d / 10, 'ml/h', [`Annos: ${kg} kg × ${d} mg/kg/h = ${kg * d} mg/h`, `Nopeus: ${kg * d} mg/h ÷ 10 mg/ml = ${n(kg * d / 10)} ml/h`]]; });
lisaa('sali', 3, () => { const kg = arvo([50, 60, 70, 80]), d = arvo([0.1, 0.2, 0.25]), r = d * kg * 1.2;
  return [`Remifentaniili-infuusio (50 µg/ml) kulkee ${n(r)} ml/h. Potilas painaa ${kg} kg. Mikä on annos?`, d, 'µg/kg/min', [`Tunnissa: ${n(r)} ml × 50 µg/ml = ${n(r * 50)} µg`, `Minuutissa: ${n(r * 50)} ÷ 60 = ${n(d * kg)} µg`, `Kiloa kohti: ${n(d * kg)} ÷ ${kg} = ${n(d)} µg/kg/min`]]; });
lisaa('sali', 3, () => { const ml = arvo([100, 250]), d = arvo([5, 8, 10]), c = 4000 / ml;
  return [`Noradrenaliinia on 4 mg ${ml} ml:ssa. Määräys on ${d} µg/min. Mikä on infuusionopeus?`, d * 60 / c, 'ml/h', [`Pitoisuus: 4 000 µg ÷ ${ml} ml = ${n(c)} µg/ml`, `Tunnissa: ${d} × 60 = ${d * 60} µg`, `Nopeus: ${d * 60} ÷ ${n(c)} = ${n(d * 60 / c)} ml/h`]]; });
lisaa('sali', 3, () => { const kg = arvo([60, 70, 80]), a = arvo([10, 15, 20]), mg = kg * 3;
  return [`Puudutteen enimmäisannos on tässä tehtävässä 3 mg/kg ja vahvuus 5 mg/ml. Potilas painaa ${kg} kg ja on saanut jo ${a} ml. Montako millilitraa voi vielä enintään antaa?`, mg / 5 - a, 'ml', [`Enimmäisannos: ${kg} kg × 3 mg/kg = ${mg} mg`, `Enimmäismäärä: ${mg} mg ÷ 5 mg/ml = ${mg / 5} ml`, `Jäljellä: ${mg / 5} − ${a} = ${mg / 5 - a} ml`]]; });
lisaa('sali', 3, () => { const kg = arvo([60, 70, 80]), h0 = arvo([125, 140, 150]), h1 = arvo([80, 90]), v = kg * 70;
  return [`Potilas painaa ${kg} kg, ja veritilavuudeksi arvioidaan 70 ml/kg. Hb on ${h0} g/l ja alin hyväksytty Hb ${h1} g/l. Laske sallittu vuoto kaavalla veritilavuus × (Hb alussa − alin Hb) ÷ Hb alussa. Pyöristä kokonaisluvuksi.`, v * (h0 - h1) / h0, 'ml', [`Veritilavuus: ${kg} kg × 70 ml/kg = ${n(v)} ml`, `${n(v)} × (${h0} − ${h1}) ÷ ${h0} = ${n(Math.round(v * (h0 - h1) / h0))} ml`], 0]; });
lisaa('sali', 3, () => { const l = arvo([2, 5, 10]), b = arvo([130, 150, 170, 200]), v = arvo([5, 10]), x = l * (b - 50);
  return [`Siirrossa on ${l} litran happipullo, jonka paine on ${b} bar. Pulloon jätetään 50 bar varaa. Virtaus on ${v} l/min. Montako minuuttia happi riittää?`, x / v, 'min', [`Käytettävissä: ${b} − 50 = ${b - 50} bar`, `Happea: ${l} l × ${b - 50} bar ≈ ${n(x)} l`, `Aika: ${n(x)} l ÷ ${v} l/min = ${n(x / v)} min`]]; });
