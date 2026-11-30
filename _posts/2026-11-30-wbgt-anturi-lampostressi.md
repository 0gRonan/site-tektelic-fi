---
layout: post
title: "WBGT-anturi: miksi pelkkä ilman lämpötila ei kerro lämpöstressistä"
description: "Mikä on WBGT, miten sitä mitataan ja miksi pelkkä lämpötila-anturi ei riitä lämpöstressin arviointiin. TEKTELICin LoRaWAN WBGT-anturi."
date: 2026-11-30 08:00:00 +0200
slug: wbgt-anturi-lampostressi
lang: fi
category: "Opas"
image: /assets/img/posts/wbgt-heat-stress-sensor.webp
image_alt: "TEKTELICin WBGT-anturi mustalla pallolla lämpöstressin mittaamiseen"
image_source: https://tektelic.com/expertise/wbgt-explained-heat-stress/
translations:
  lt: https://blog.tektelic.lt/wbgt-karscio-streso-daviklis/
  lv: https://blog.tektelic.lv/wbgt-sensors-karstuma-stress/
  et: https://tektelic.ee/blogi/wbgt-andur-kuumastress/
  fi: https://tektelic.fi/blogi/wbgt-anturi-lampostressi/
---

Sama ilman lämpötila voi olla kuivassa ja tuulisessa puistossa täysin siedettävä, mutta kostealla, aurinkoisella urheilukentällä vaarallinen. Tavallinen lämpömittari tai lämpötila-anturi ei näytä tätä eroa. WBGT (engl. Wet Bulb Globe Temperature) näyttää. Tässä artikkelissa kerromme, mitä WBGT mittaa, miten se lasketaan ja miten jatkuva paikallinen mittaus auttaa organisaatioita toimimaan aiemmin.

## Mikä on WBGT

WBGT on ympäristön lämpöstressi-indeksi, joka ilmaistaan celsiusasteina. Se yhdistää yhdeksi arvoksi ilman lämpötilan, kosteuden, säteilylämmön ja ilman liikkeen. Kansainvälinen standardi ISO 7243 kuvaa WBGT:n lämpöstressin seulontamenetelmänä.

Siksi WBGT eroaa lämpötiloista, joista tavallisesti puhutaan. Ilman (kuivan lämpömittarin) lämpötila kertoo, kuinka kuumaa ilma on. Märkälämpötila kuvaa ilman lämpötilaa ja kosteutta haihtumisjäähdytyksen kautta. Kehon lämpötila on ihmisen sisäinen lämpötila. WBGT-lukema 31 °C ei tarkoita, että ilma on 31 °C — se kuvaa ympäristötekijöiden yhteisvaikutusta.

## Miksi kosteus, aurinko ja ilmavirta muuttavat vaaraa

Kuumassa elimistö viilentyy pääasiassa hikoilemalla, mutta hiki viilentää vain haihtuessaan. Korkea kosteus hidastaa haihtumista. Aurinko ja kuumat pinnat lisäävät säteilylämpöä. Heikko ilmavirta vähentää viilennystä. Fyysinen työ tai urheilu tuottaa elimistöön lisälämpöä, joten samat olosuhteet ovat työn aikana riskialttiimpia. Riski ei ole kaikille sama: ikääntyneet, lapset ja ilmastoon tottumattomat voivat tarvita enemmän suojaa. Siksi yksi arvo, joka kattaa kaikki nämä olosuhteet, on parempi päätösten perusta kuin pelkkä ilman lämpötila.

## Miten WBGT mitataan

Perinteinen menetelmä käyttää kolmea lämpömittaria. Märällä sydänlangalla peitetty luonnollinen märkälämpömittari mittaa haihtumisjäähdytystä, joka riippuu kosteudesta ja ilman liikkeestä. Mustan pallon lämpömittari mittaa auringon ja kuumien pintojen säteilylämpöä. Kuiva lämpömittari mittaa ilman lämpötilaa.

Lukemat yhdistetään painotetuilla kaavoilla. Ulkona auringossa: WBGT = 0,7 × märkä + 0,2 × pallo + 0,1 × ilman lämpötila. Sisällä tai ilman auringonsäteilyä: WBGT = 0,7 × märkä + 0,3 × pallolämpötila. Molemmissa kaavoissa märkälämpötilan paino on 70 %, mikä osoittaa, kuinka voimakkaasti kosteus vaikuttaa lämpöstressiin.

Monet elektroniset mittarit laskevat osan komponenteista sen sijaan, että mittaisivat märällä sydänlangalla, joten laskentamenetelmä ja sen validointi ovat tärkeitä. Pelkästä ilman lämpötilasta ja kosteudesta tehty laskelma ei pysty itsenäisesti huomioimaan vaihtelevaa auringonsäteilyä ja ilmavirtaa. Mittari kannattaa sijoittaa sinne, missä ihmiset todella oleskelevat, ja sen on annettava tasaantua ohjeen mukaisen ajan.

## Mikä WBGT-taso on vaarallinen

Yleispätevää rajaa, jossa kaikkien pitäisi lopettaa kaikki toiminta, ei ole. Oikea toiminta riippuu työkuormasta, vaatetuksesta, totuttautumisesta, altistuksen kestosta ja terveydestä. Kansalliset ohjeet antavat kuitenkin vertailukohtia: esimerkiksi Japanin liikuntaohjeet suosittavat yleensä lopettamaan liikunnan, kun WBGT on 31 °C tai enemmän, ja Singapore luokittelee 33 °C ja sitä korkeammat lukemat korkeaksi lämpöstressiksi. Nämä ovat maakohtaisia toimenpiteitä, eivät yleisiä turvallisia rajoja; ulkotöissä noudata aina oman maasi työturvallisuusmääräyksiä.

## Miten TEKTELICin WBGT LoRaWAN -anturi auttaa

TEKTELICin WBGT LoRaWAN -anturi muuttaa lämpöstressin alueellisesta arviosta paikalliseksi, jatkuvasti päivittyväksi lukemaksi. Se lähettää lasketun WBGT-arvon paikoista, joissa ihmiset altistuvat kuumuudelle — varjoisalla taukopaikalla ja aurinkoisella kentällä riskitaso voi olla eri. Paristo kestää jopa 10 vuotta asetuksista ja käyttöolosuhteista riippuen.

Anturi lähettää lukemat LoRaWANin kautta yhdyskäytävälle, joka välittää ne verkkopalvelimen kautta sovellukseen; sovellus voi ohjata koontinäkymiä, julkisia näyttöjä ja ilmoituksia. Mittauspisteissä ei tarvita Wi-Fi-yhteyttä eikä SIM-korttia. TEKTELIC valmistaa myös LoRaWAN-yhdyskäytäviä, kuten ulkokäyttöön sopivat [KONA Macro](https://tektelic.fi/tuotteet/kona-macro/) ja [KONA Enterprise](https://tektelic.fi/tuotteet/kona-enterprise/), joten anturit ja verkon saa samalta toimittajalta; katso myös [ratkaisut](https://tektelic.fi/ratkaisut/).

Kaupungit ja puistojen ylläpitäjät voivat näyttää lämpöolosuhteet leikki- ja urheilukentillä, koulut sovittaa ulkotunnit ja välitunnit, ja työnantajat liittää kohteen tiedot lämpöriskien hallintaohjelmaansa. Anturi tuottaa ympäristötietoa: se ei mittaa ihmisen kehon lämpötilaa eikä diagnosoi lämpöhalvausta.

## Käyttöönoton tarkistuslista

- Sijoita anturit sinne, missä ihmiset altistuvat kuumuudelle, TEKTELICin asennusohjeiden mukaisesti.
- Ennen kuin käytät lukemia muodollisiin vaatimustenmukaisuuspäätöksiin, tarkista WBGT-laskentamenetelmä, tarkkuus ja soveltuvuus ympäristöön.
- Määritä lähetysvälit, raja-arvot ja vastuut, jotta kaikki tietävät, kuka toimii ja milloin.
- Laadi selkeät tiedotteet: sijainti, päivitysaika, riskitaso ja konkreettinen toimenpide.
- Pidä perusasiat kunnossa: varjo, viilennys, juomavesi ja hätätilanteen toimintaohje.

Lämpötilan seurannan perusteita käsittelimme myös artikkelissa [lämpötilan ja kylmäketjun seurannasta](/blogi/lampotilan-ja-kylmaketjun-seuranta/).

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/expertise/wbgt-explained-heat-stress/)
