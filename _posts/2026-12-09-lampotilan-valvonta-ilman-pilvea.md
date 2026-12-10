---
layout: post
title: "Lämpötilaseuranta ilman pilveä: lämpötilavalvonta omalla palvelimella"
description: "Lämpötilaseuranta ja lämpötilavalvonta omalla palvelimella ilman pilvipalvelua: LoRaWAN-anturit, yksityinen verkko, hälytykset ja käyttöönotto."
date: 2026-12-09 10:00:00 +0200
slug: lampotilan-valvonta-ilman-pilvea
lang: fi
category: "Opas"
image: /assets/img/posts/temperature-monitoring-on-premise.webp
image_alt: "TEKTELIC KONA Micro -yhdyskäytävä, TUNDRA- ja COMFORT-anturit"
translations:
  lt: https://blog.tektelic.lt/temperaturos-stebejimas-be-debesijos/
  lv: https://blog.tektelic.lv/temperaturas-monitorings-bez-makona/
  et: https://tektelic.ee/blogi/temperatuuri-seire-ilma-pilveta/
  fi: https://tektelic.fi/blogi/lampotilan-valvonta-ilman-pilvea/
---
Elintarvike-, lääke- ja logistiikkayrityksille lämpötilaseuranta ja lämpötilavalvonta eivät ole vapaaehtoisia. Jokaisen kylmähuoneen, jääkaapin ja pakastimen on pysyttävä sallituissa rajoissa, ja kirjausten on oltava valmiina seuraavaa auditointia varten. Useimmat langattomat valvontaratkaisut ovat nykyään kuukausimaksullisia pilvipalveluita. Jos IT-osasto haluaa tuotantotietojen pysyvän paikallisverkossa, on olemassa toinen vaihtoehto: yksityinen LoRaWAN-verkko ja yrityksen omalle palvelimelle asennettu valvonta-alusta.

## Lämpötilaseuranta ja lämpötilavalvonta – mitä eroa?

**Lämpötilaseuranta** on jatkuvaa mittaamista ja mittaushistorian tallentamista jokaisesta pisteestä. **Lämpötilavalvonta** lisää siihen pistekohtaiset raja-arvot, hälytykset, eskaloinnin ja kuittaukset. Alla kuvattu järjestelmä tekee molemmat samalla alustalla omalla palvelimellanne.

## Miksi valvonta kannattaa pitää omalla palvelimella

- **Tiedot pysyvät talossa.** Mittaukset, hälytykset ja historia tallennetaan omalle palvelimellenne, ja niitä tarkastellaan selaimella paikallisverkossa.
- **Ei kuukausimaksua.** Alusta lisensoidaan kerran; anturi- tai käyttäjäkohtaista pilvimaksua ei ole.
- **Sopii tiukkaan IT-politiikkaan.** Ei ulkoisia tilejä, tiedot eivät poistu yrityksestä, ja IT-tiiminne hallitsee palvelinta ja sen varmuuskopioita.
- **Ei riippuvuutta ulkoisesta palvelusta.** Verkkopalvelin ja alusta toimivat paikallisesti, joten tallennus ei riipu kolmannen osapuolen pilvestä.

## Miltä arkkitehtuuri näyttää

**Anturit.** [TEKTELIC COMFORT](https://tektelic.fi/tuotteet/comfort/) -anturit mittaavat viileitä ja tasalämpöisiä tiloja. Teolliset [TEKTELIC TUNDRA](https://tektelic.fi/tuotteet/tundra/) -anturit (IP67) kattavat kylmähuoneet, jääkaapit, pakastimet ja kontit. Oletuksena mitataan 30 minuutin välein (etäasetuksella jopa 5 minuutin välein), ja raja-arvon ylitys lähetetään heti. TUNDRA tallentaa mittaukset paikalliseen muistiin ja lähettää ne uudelleen yhteyskatkon jälkeen, joten historiaan ei jää aukkoja.

**Yhdyskäytävät.** Ethernet- ja LTE-varayhteydellä varustetut [KONA Micro](https://tektelic.fi/tuotteet/kona-micro/) -sisäyhdyskäytävät vastaanottavat radiosignaalit. Yleensä muutama sisäyhdyskäytävä kattaa koko kohteen; jos jokin piste jää kuuluvuusalueen ulkopuolelle, voidaan lisätä ylimääräinen tai ulkoyhdyskäytävä.

**Palvelin.** LoRaWAN-verkkopalvelin, MQTT-välittäjä ja valvonta-alusta toimivat Docker-sovelluksina yhdessä virtuaalikoneessa (2 vCPU:ta, 4 Gt muistia, 50 Gt levytilaa, Ubuntu 22.04 LTS tai uudempi).

## Mitä alustan pitää osata

- näkymät vyöhykkeittäin ja mittauspisteittäin;
- raja-arvot ja hälytysviive jokaiselle pisteelle, jotta oven avaaminen ei aiheuta turhaa hälytystä;
- eskalointi sähköpostilla ja tekstiviestillä usealla tasolla, esimerkiksi vuoroesimies, tuotantopäällikkö ja sitten johtaja;
- päivittäinen Excel-raportti sähköpostilla laatutiimille;
- käyttäjätilit roolipohjaisin oikeuksin;
- lokitiedot hälytyksistä, kuittauksista ja asetusmuutoksista;
- rajaton tietohistoria.

## Miten projekti etenee

1. **Pisteluettelo.** Sovimme yhdessä mittauspisteet ja niiden raja-arvot.
2. **Laitteet.** Anturit ja yhdyskäytävät toimitetaan asennusvalmiina asennusohjeen kanssa. Oma henkilöstönne asentaa ne; pyynnöstä asennuksen voi tehdä paikallinen asentaja.
3. **Etäkäyttöönotto.** Määritämme yhdyskäytävät, verkkopalvelimen ja MQTT-tietovirran, asennamme ja kovennamme alustan palvelimellenne, otamme varmuuskopioinnin käyttöön ja tarkistamme jokaisen pisteen.
4. **Luovutus.** Etäkoulutus, käyttöohje ja käyttöönottoraportti.

Valmistelkaa ennen käyttöönottoa virtuaalikone ylläpitäjän oikeuksin, SMTP-välityspalvelin sähköpostia varten, yrityksen nimissä oleva SMS API -tili ja LTE-SIM-kortit yhdyskäytäviin.

## Erittäin matalat lämpötilat ja tarkastus

Pakastimet, jotka toimivat selvästi tavallista pakastinlämpötilaa kylmempänä, tarvitsevat lähettimen, jossa on kyseiselle alueelle mitoitettu ulkoinen anturi; malli varmistetaan valmistajan kanssa projektikohtaisesti. Anturit toimitetaan valmistajan kalibrointitietojen ja EU-vaatimustenmukaisuusvakuutusten kanssa. Virallisen metrologisen tarkastuksen tekee akkreditoitu laboratorio, ja autamme tarvittaessa yhteydenotossa.

## Yksi toimittaja alusta loppuun

Pisteluettelosta toimivaan järjestelmään — anturit, yhdyskäytävät, verkko, alusta ja koulutus yhdeltä tiimiltä. Katso koko ratkaisusivu [Lämpötilaseuranta ja lämpötilavalvonta ilman pilveä](https://tektelic.fi/ratkaisut/lampotilan-ja-kosteuden-valvonta-ilman-pilvea/) tai pyydä tarjous omaan kohteeseenne. Kylmäketjun anturivalinnasta kerrotaan lisää artikkelissa [Lämpötilan ja kylmäketjun seuranta](https://tektelic.fi/blogi/lampotilan-ja-kylmaketjun-seuranta/).

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ.
