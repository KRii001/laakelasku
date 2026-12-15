# Lääkelaskuharjoittelu

Harjoittelusovellus hoitajille ja hoitoalan opiskelijoille. Toimii nyt selaimessa, ja tavoitteena on julkaista se myös App Storessa ja Google Playssa.

**Vain harjoitteluun.** Annokset ovat esimerkkejä, eivät hoito-ohjeita. Sovellusta ei saa käyttää potilaan annoksen laskemiseen.

## Ominaisuudet

- Kolme tasoa: helppo, keskivaikea ja vaikea
- Aiheet: peruslaskut, nesteet ja infuusiot, leikkaussali, anestesiamonitori, anestesialaite, ruiskutarrat
- Aiheita voi valita useita kerralla
- Suomi ja englanti
- Valinnainen aikapaine
- Luvut arvotaan joka kerta uudelleen
- Ratkaisu näytetään vaiheittain
- Ei kirjautumista, ei potilastietoja. Paras tulos tallentuu vain omaan laitteeseen.

## Tiedostot

- `index.html`: ulkoasu ja toiminta
- `tehtavat.js`: tehtävät ja ohje uusien lisäämiseen
- `monitori.js`: anestesiamonitorin tehtävät ja näytön piirto
- `laite.js`: anestesialaitteen käyttöönottotarkistus ja erikoistilanteet
- `tarrat.js`: ruiskutarrojen värit
- `en.js`: englanninkieliset tekstit
- `sw.js`: käyttö ilman verkkoa
- `manifest.webmanifest` ja `kuvake.png`: nimi ja kuvake puhelimen kotivalikossa

## Tekninen suunnitelma

Sama koodi toimii kaikkialla:

1. **Selain:** GitHub Pages
2. **Puhelimen kotivalikko:** asennettava verkkosovellus, joka toimii ilman verkkoa
3. **App Store ja Google Play:** sama sovellus paketoidaan Capacitorilla

## Vaiheet

- [x] 1. Laskut, kolme tasoa, aikapaine ja leikkaussaliaihe
- [x] 2. Julkaisu selaimeen
- [x] 3. Anestesiamonitorin tulkinta: mitä arvot ja käyrät tarkoittavat
- [x] 4. Anestesialaitteen käyttö ja lisää leikkaussalilääkkeitä
- [ ] 5. Toinen ammattilainen tarkistaa tehtävät, ja käyttäjät testaavat
- [x] 6. Kuvake, käyttö ilman verkkoa ja asennus kotivalikkoon
- [ ] 7. Tietosuojaseloste ja kauppojen kuvat ja tekstit
- [ ] 8. App Store ja Google Play
