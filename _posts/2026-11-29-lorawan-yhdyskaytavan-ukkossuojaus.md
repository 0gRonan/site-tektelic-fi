---
layout: post
title: "LoRaWAN-yhdyskäytävän ukkossuojaus: sisäänrakennettu vai lisätty"
description: "Miksi kaksi ulkoyhdyskäytävää voivat molemmat olla „ukkossuojattuja“, mutta myrskyssä käyttäytyä eri tavoin, ja mitä kysyä ennen ostoa."
date: 2026-11-29 09:00:00 +0200
slug: lorawan-yhdyskaytavan-ukkossuojaus
lang: fi
category: "Opas"
image: /assets/img/posts/lorawan-gateway-lightning-protection.webp
image_alt: "Ulkokäytön LoRaWAN-yhdyskäytävä katolla, jossa ukkossuojaus on tärkeää"
image_source: https://tektelic.com/expertise/lorawan-gateway-lightning-and-esd-protection-built-in-vs-external/
translations:
  lt: https://blog.tektelic.lt/lorawan-sliuzu-zaibosauga/
  lv: https://blog.tektelic.lv/lorawan-vartejas-zibensaizsardziba/
  et: https://tektelic.ee/blogi/valispaigalduse-lorawan-luusi-piksekaitse/
  fi: https://tektelic.fi/blogi/lorawan-yhdyskaytavan-ukkossuojaus/
---

Kahdella ulkokäyttöön tarkoitetulla LoRaWAN-yhdyskäytävällä voi olla tietolomakkeessa sama merkintä — „ukkossuojattu“ — mutta voimakkaassa myrskyssä ne käyttäytyvät hyvin eri tavoin. Toinen jatkaa toimintaansa, toinen voi pysähtyä ja vaatia korjausta. Ero ei ole niinkään iskussa kuin siinä, miten suojaus on suunniteltu ja kuinka monta erillistä maadoitusta asentajan on tehtävä kohteessa.

## Miksi salama, ESD ja ylijännite ovat katolla arkista työympäristöä

Katolle tai mastoon asennetulle laitteelle salama, sähköstaattinen purkaus sekä teho- ja datalinjojen häiriöt eivät ole poikkeus vaan tavanomainen rasitus. Avointen ja korkeiden kohteiden antennit ovat erityisen alttiita. Yhdyskäytävän antennista kohteen korkeimmassa pisteessä tulee yksi houkuttelevimmista teistä maahan.

Laitteeseen ei tarvitse osua suoraa iskua. Lähellä iskevä salama voi indusoida kaapeleihin ja johtimiin huomattavia jännitteitä ja virtoja. Suojauksen tehtävä on antaa tälle energialle pieniresistanssinen tie maahan, pois herkästä elektroniikasta. Se toimii vain, jos tämä tie on virralle todella helppo — ja jos jokainen ulkoinen liitäntä (antenni, teho, tiedonsiirto) tarjoaa saman tien. Jos jokin liitäntä jää suojatta, riski siirtyy heikoimpaan kohtaan.

Sama logiikka pätee rakennuksen ukkossuojauksessa: jos ukkosenjohdatin on kytketty omaan maadoitukseensa, ei rakennuksen päämaadoitukseen, kaksi maata voivat iskun hetkellä olla eri potentiaalissa. Sähkö yrittää tasata eron ja hyppää niiden välillä — tätä kutsutaan sivusalamaksi (side flash). Siksi säänökset vaativat yhtä yhteistä vertailupistettä. Kun sama ajatus kutistetaan yhdyskäytävän mittakaavaan — erilliset ylijännitesuojat antennille, teholle ja datalle, kullakin oma maadoituksensa — samat fysiikan lait pätevät pienemmässä koossa.

## Kaksi lähestymistapaa, joita kohteissa todella näkee

Lisätty suojaus tarkoittaa, että monissa yhdyskäytävissä itse laitteessa ei ole salama- ja ESD-suojausta. Tietolomake suosittaa ostamaan erilliset ylijännitesuojat antennille, teholle ja joskus datalle ja maadoittamaan ne paikan päällä. Tätä valitaan usein alemman perushinnan tai joustavuuden vuoksi. Matalan riskin, katoksen tai sisätilojen asennuksessa se voi riittää.

Sisäänrakennettu suojaus tarkoittaa, että jokainen ulkoinen liitäntä on suojattu jo tehtaalla ja koko suojaus on sidottu yhteen yhteiseen metalliseen maatasoon laitteen sisällä. Operaattoriluokan rakenteissa tämä taso on usein sama runko, joka toimii myös jäähdytyselementtinä. Molemmat tavat sallivat kirjoittaa tietolomakkeeseen „suojattu“, mutta pitkän aikavälin käyttäytyminen ulkona eroaa merkittävästi.

Lisätyn suojauksen täysi kustannus näkyy vasta kohteessa. Jokaiselle liitännälle on kiinnitettävä, kytkettävä ja maadoitettava erillinen laite; jokainen lisäsuoja merkitsee yleensä myös uutta kaapelin läpivientiä kotelossa, josta kosteus voi vuosien mittaan päästä sisään. Tulos riippuu asentajan taidosta. Jos maadoitukset ovat eri jännitteessä, lähellä iskevä salama voi luoda maasilmukan: virta kiertää suojien ohi elektroniikkaan. Suojauksen heikkenemistä (korroosio, löystynyt liitos) on myöhemmin vaikea huomata — usein vasta seuraavassa myrskyssä.

Jos suojaus on osa alkuperäistä rakennetta, kaikki liitännät on katettu, ei vain antenniliitin; maadoituksia on yksi, ei useita; järjestelmä on tehtaalla testattu kokonaisuutena; asennus on yksinkertaisempi ja koteloon tulee vähemmän aukkoja. Lähde toteaa, että tehtaan testi antaa usein suojauksen, joka ylittää minimistandardin selvästi, ja että tietoliikennekäytännössä hyvänä maadoitusresistanssina pidetään alle 5 ohmin arvoa — sen varmistaminen on tehtaalla yhdellä rungolla helpompaa kuin useilla erillisillä kohdemaadoituksilla.

## Milloin kumpi tapa sopii — ja mitä kysyä

Lisätty suojaus voi olla järkevä pienessä, vähän alttiissa asennuksessa: sisätiloissa tai katoksen alla, vähäsalamaisella alueella, lyhyessä hankkeessa tai kun kokenut oma tiimi valvoo jokaista asennusta. Sisäänrakennettu suojaus on vahvempi valinta, kun yhdyskäytävä on todella avoin: mastossa tai katolla, salama-alttiilla alueella, hajautetussa verkossa, jonka asentavat kolmannet osapuolet, tai siellä, missä kohdekäynti on kallis.

Ennen ostoa kannattaa kysyä konkreettisesti, ei yleistä „suojattu“-merkintää: missä ulkoisissa liitännöissä (radio, teho, tiedonsiirto) on ylijännitesuojaus ja millä tasolla; kuinka monta maadoitusta asentajan on tehtävä; onko kaikki piirit sidottu yhteen yhteiseen, pieniresistanssiseen pisteeseen; minkä standardin mukaan taso on varmennettu; testattiinko kokonainen, koottu yhdyskäytävä; tuleeko koteloon lisäaukkoja; miten tiedetään, milloin suojaus on ajan myötä heikentynyt. Pyytäkää kytkentäkaavio ja tehtaan testaustulokset koko laitteelle, ei osille.

Jos yhdyskäytävässä on sisäänrakennettu suojaus, useimmissa asennuksissa ei tarvitse lisätä erillisiä ylijännitesuojia; rakennuksen tai maston tason ukkossuojaus on erillinen asia ja sen on noudatettava paikallisia määräyksiä.

Näitä kysymyksiä kannattaa esittää vertailtaessa ulkoyhdyskäytäviä, kuten [KONA Macro](https://tektelic.fi/tuotteet/kona-macro/), [KONA Enterprise](https://tektelic.fi/tuotteet/kona-enterprise/) tai tiheämpään verkkoon [KONA Mega](https://tektelic.fi/tuotteet/kona-mega/). Tuotesivun yleinen suojausilmaus ei korvaa vastauksia maadoitusten määrästä, testistandardista ja tehtaan testistä. Yleiskuvan antaa myös [yksityisen LoRaWAN-verkon](https://tektelic.fi/ratkaisut/) sivu.

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/expertise/lorawan-gateway-lightning-and-esd-protection-built-in-vs-external/)
