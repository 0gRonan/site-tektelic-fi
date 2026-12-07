---
layout: post
title: "Rakennusten energiansäästö: LoRaWAN-anturit olemassa olevan rakennusautomaation tueksi"
description: "Miten CO2-, läsnäolo- ja lämpötila-anturit LoRaWANilla auttavat vähentämään lämmitys-, ilmanvaihto- ja valaistuskuluja ilman BMS:n vaihtoa."
date: 2026-12-07 08:00:00 +0200
slug: rakennusten-energiansaasto-lorawan-bms
lang: fi
category: "Opas"
image: /assets/img/posts/building-energy-efficiency-lorawan-bms.webp
image_alt: "Käsi pitää hehkulamppua, jonka ympärillä CO2-, vesi- ja energiakuvakkeita — rakennusten energiansäästö"
image_source: https://tektelic.com/expertise/energy-efficiency-with-iot-solutions/
translations:
  lt: https://blog.tektelic.lt/energijos-taupymas-pastatuose-lorawan-bms/
  lv: https://blog.tektelic.lv/energijas-taupisana-ekas-lorawan-bms/
  et: https://tektelic.ee/blogi/hoonete-energiasaast-lorawan-bms/
  fi: https://tektelic.fi/blogi/rakennusten-energiansaasto-lorawan-bms/
---

Lämmityskustannukset ja sähkölaskut eivät ole kiinteistöjen ylläpitäjille enää vain yksi kulurivi. Energiasta on tullut vipu, josta riippuvat kannattavuus, vastuullisuustavoitteet ja työympäristön laatu. Useimmilla organisaatioilla on jo rakennusautomaatiojärjestelmä (BMS), mutta se ei usein näe sinne, missä energiaa todella hukataan — yksittäisiin tiloihin. Tässä artikkelissa kerromme TEKTELICin kokemuksen pohjalta, miten langattomat LoRaWAN-anturit täydentävät olemassa olevaa BMS:ää ja mistä energiansäästö syntyy.

## Miksi BMS on tilatasolla ”sokea”

TEKTELICin IEA:han viittaavien tietojen mukaan rakennukset kuluttavat noin 30 % maailman loppuenergiasta ja yli puolet maailman sähköstä. Rakennusten suurin yksittäinen kulutuskohde on yleensä lämmitys, ilmanvaihto ja jäähdytys (LVI/HVAC) — tyypillisesti noin 35 %. Siksi pienikin tehokkuuden parannus näkyy käyttökuluissa.

Perinteinen BMS on suunniteltu keskitettyyn ohjaukseen kerroksittain ja vyöhykkeittäin, ei jatkuvaan mittaukseen jokaisessa tilassa. Yleisimmät puutteet:

- läsnäoloon perustuva ohjaus puuttuu tila- tai vyöhyketasolla;
- CO2- ja sisäilmatietoa on liian vähän tarpeenmukaista ilmanvaihtoa varten;
- vähällä käytöllä olevia tiloja lämmitetään tai jäähdytetään liikaa;
- kunnossapito reagoi vikoihin sen sijaan, että ennakoisi niitä.

Uusien kaapeloitujen pisteiden asentaminen valmiisiin tiloihin on kallista, häiritsee toimintaa ja vanhoissa rakennuksissa joskus mahdotonta. Siksi moni hanke pysähtyy pilottivaiheeseen.

## Miksi LoRaWAN sopii rakennuksiin

LoRaWAN on suunniteltu pitkälle kantamalle ja pienelle virrankulutukselle. Se toimii alle 1 GHz:n taajuuksilla, joten signaali läpäisee seinät ja välipohjat. Muutama yhdyskäytävä kattaa usein monikerroksisen rakennuksen, eikä tähtitopologia vaadi monimutkaisen mesh-verkon ylläpitoa. Tyypilliset LoRaWAN-anturit toimivat paristolla 5–10 vuotta tai pidempään, tiedonsiirto on salattu AES-128:lla, eikä standardi sido yhteen toimittajaan.

## Tiedot suoraan BMS:ään

TEKTELICin yhdyskäytävissä on sisäänrakennettu LoRaWAN-verkkopalvelin (LNS). Anturitiedot — lämpötila, CO2, läsnäolo, vuodot, tärinä, energiankulutus — siirtyvät BMS:ään BACnet/IP:n, Modbus TCP:n (Node-REDin kautta), MQTT/HTTP:n tai REST API:n kautta. Ne näkyvät tavallisina BACnet- tai Modbus-objekteina samoissa kaavioissa, trendeissä ja hälytyksissä esimerkiksi Niagara-, Honeywell-, Schneider- tai Siemens-alustoilla. Katso myös [ratkaisumme](https://tektelic.fi/ratkaisut/).

## Mistä säästöt syntyvät

- **Tarpeenmukainen ilmanvaihto (DCV) CO2:n mukaan.** TEKTELICin viittaamien kenttä- ja simulaatiotutkimusten mukaan ilmanvaihdon energiaa säästyy noin 9–33 % ilmastosta ja lähtötilanteesta riippuen.
- **Läsnäoloon perustuva ohjaus.** Valaistuksen ohjausta koskevat meta-analyysit osoittavat keskimäärin noin 24–30 % säästöt; LVI:n läsnäolostrategiat tuovat monissa tutkimuksissa lisähyötyä.
- **Mittaus jokaisessa tilassa** lopettaa vähällä käytöllä olevien vyöhykkeiden ylilämmityksen ja -jäähdytyksen ja sovittaa ilmanvaihdon todelliseen tarpeeseen.
- **Pienempi riski:** vuotojen havaitseminen sekä moottorien ja pumppujen tärinän tai lämpötilan seuranta auttavat suunnittelemaan kunnossapitoa.

TEKTELIC suosittelee aloittamaan sisäilman seurannasta: CO2-, läsnäolo- sekä lämpötila- ja kosteusanturit mahdollistavat heti DCV:n, asetusarvojen pudotuksen käytön ulkopuolisina aikoina ja mukavuusmittarit. CO2-seurannan perusteita käsittelimme myös artikkelissa [CO2-seurannasta kouluissa ja toimistoissa](/blogi/co2-seuranta-kouluissa-ja-toimistoissa/).

## Käytännön esimerkki ja laitteet

Ranskan BACS-asetus edellyttää, että suurissa liikerakennuksissa on automaattiset ohjausjärjestelmät, jotka seuraavat energiankulutusta ja säätävät lämmitystä, jäähdytystä ja valaistusta automaattisesti. TEKTELIC tarjoaa tällaisiin hankkeisiin varavirta-akulla varustetun [KONA Micro](https://tektelic.fi/tuotteet/kona-micro/) -yhdyskäytävän ja anturit: [BREEZE-V](https://tektelic.fi/tuotteet/breeze-v/) (CO2, lämpötila, kosteus, valoisuus, ilmanpaine, läsnäolo), [COMFORT](https://tektelic.fi/tuotteet/comfort/) (lämpötila, kosteus, valoisuus, vuoto), VIVID (läsnäolo, lämpötila ja kosteus) sekä [TUNDRA](https://tektelic.fi/tuotteet/tundra/) (–40 °C … +70 °C).

## Käyttöönotto 90 päivässä

1. **Päivät 1–30:** pilotti potentiaaliltaan suurimmissa kerroksissa — yhdyskäytävät sekä CO2-, läsnäolo- ja lämpötila-anturit, pisteiden liittäminen BMS:ään.
2. **Päivät 31–60:** DCV ja läsnäoloon perustuvat aikataulut, vuotoanturit riskikohteisiin, lähtötason mittarit (kWh/m², ilmanvaihto suhteessa CO2:een, valitukset).
3. **Päivät 61–90:** samojen profiilien monistaminen muihin kerroksiin ja kohteisiin, kuukausittaiset energia- ja sisäilmaraportit.

Johtopäätös on yksinkertainen: energiansäästö ei vaadi BMS:n vaihtamista — se vaatii parempaa tietoa järjestelmään, jota jo käytät.

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/expertise/energy-efficiency-with-iot-solutions/)
