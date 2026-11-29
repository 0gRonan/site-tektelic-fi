---
layout: post
title: "Kuinka valita maankosteusanturi"
description: "Miten tilavuusvesipitoisuus ja maan vesijännitys eroavat, mihin syvyyteen anturi asennetaan ja miten LoRaWAN siirtää tiedot pellolta."
date: 2026-11-29 09:00:00 +0200
slug: maankosteusanturit-kuinka-valita
lang: fi
category: "Opas"
image: /assets/img/posts/soil-moisture-sensors.webp
image_alt: "Maankosteusanturi juuristovyöhykkeellä kastelupäätöksiä varten"
image_source: https://tektelic.com/expertise/soil-moisture-sensors/
translations:
  lt: https://blog.tektelic.lt/dirvozemio-dregmes-jutikliai-kaip-pasirinkti/
  lv: https://blog.tektelic.lv/augsnes-mitruma-sensori-ka-izveleties/
  et: https://tektelic.ee/blogi/mullaniiskuse-andurid-kuidas-valida/
  fi: https://tektelic.fi/blogi/maankosteusanturit-kuinka-valita/
---

Kastelu kalenterin tai maanpinnan ulkonäön mukaan jättää usein tärkeät kysymykset auki: saavuttiko vesi syvemmät juuret, valusiko se jo juuriston ohi ja pystyvätkö kasvit enää ottamaan maahan jäänyttä vettä. Maankosteusanturi korvaa nämä arvailut juuristosta saatavalla luvulla, kun mittaus, syvyys ja tiedonsiirto on valittu oikein.

## Kaksi suuretta: kuinka paljon vettä ja kuinka tiukasti maa sitä pidättää

Jokainen tällainen anturi mittaa jompaakumpaa kahdesta asiasta. Tilavuuskosteus (VWC) kertoo, miten suuren osan maan tilavuudesta vesi täyttää, ja ilmoitetaan yleensä prosentteina. Se kertoo, kuinka paljon vettä on, mutta ei sitä, voiko kasvi käyttää sitä: sama VWC hiekassa ja savessa merkitsee kasville eri tilannetta, koska savi pidättää vettä huomattavasti tiukemmin.

Maan vesijännitys (soil water tension eli matric potential) mittaa voimaa, jonka juurten on käytettävä veden irrottamiseen. Yksiköt ovat kilopascaleita (kPa) tai sentibaareja — lukuarvoltaan ne yhtyvät. Kylläisessä maassa jännitys on lähellä 0 kPa ja nousee maan kuivuessa. Koska tämä suure kuvaa sitä, mitä kasvi itse kokee, sama väli merkitsee monissa maalajeissa samankaltaista tilaa ja sopii kasteluajankohdan valintaan paremmin kuin prosentit.

## Tekniikat pellolla

Kaupallisessa käytössä jää yleensä kaksi vaihtoehtoa. Kapasitiiviset (FDR) ja aika-alueheijastusmittauksen (TDR) anturit antavat VWC:n: ensimmäiset ovat nopea valinta jatkuvaan tallennukseen, mutta herkkiä kosketukselle, suolaisuudelle ja kalibroinnille; TDR on yleensä tarkempi, mutta kalliimpi. Tensometrit lukevat jännityksen suoraan eivätkä vaadi kalibrointia, mutta toimivat vain kosteammalla alueella ja tarvitsevat huoltoa. Rakeisen matriisin anturit (esimerkiksi Watermark-tyyppiset) mittaavat myös jännitystä: ne ovat kestäviä, kattavat laajemman alueen ja vaativat vähemmän huoltoa, mutta reagoivat hitaammin. Paljaiden elektrodien resistanssianturit sopivat lähinnä lyhytaikaiseen käyttöön, koska elektrodit syöpyvät. Käsikosteusmittari kelpaa yhden pisteen tarkistukseen, mutta ei näytä trendejä syvemmällä kastelun jälkeen.

## Miten valita: kysymys, maa ja syvyys

Paras anturi vastaa kastelukysymykseenne teidän maassanne ja niillä syvyyksillä, joita viljelykasvi käyttää. Jos on tiedettävä, milloin kastella ja ylsikö vesi juuriston pohjaan, mitatkaa jännitystä useammalla syvyydellä. Jos riittää tarkistaa, pysyykö pintakerros halutulla välillä, pintakosteus riittää.

Eri maalajeille tarvitaan omat mittauspaikat. Syväjuurisilla kasveilla — viiniköynnöksillä, hedelmäpuilla — sondien on ulotuttava syvemmälle kuin matalajuurisilla vihanneksilla. Kaksi tai useampi syvyys näyttää, miten vesi liikkuu juuristossa. Lisäsuureet — maan ja ilman lämpötila, suhteellinen kosteus, valaistus — auttavat ymmärtämään, miksi yksi lohko kuivuu nopeammin. Kenttälaitteen on kestettävä aurinkoa, sadetta, pakkasta ja työkoneita; etsikää IP67-koteloa ja usean vuoden akunkestoa. Arvioikaa koko järjestelmä, ei vain anturin hintaa.

TEKTELIC on koonnut näiden kriteerien ympärille kaksi LoRaWAN-anturia. [KIWI](https://tektelic.fi/tuotteet/kiwi/) mittaa maan vesijännitystä ja maan lämpötilaa kahdella syvyydellä sekä ilman lämpötilaa, suhteellista kosteutta ja valaistusta; se on tarkoitettu viinitarhoille, hedelmätarhoille, vihanneksille ja kasvihuoneille. [CLOVER](https://tektelic.fi/tuotteet/clover/) asennetaan pinnan tuntumaan: sisäänrakennetut piikit painetaan maahan ja ne mittaavat kosteuspitoisuutta ja lämpötilaa nurmelle ja golfkentille.

## Miten lukea lukemia ja päättää kastelusta

Yhtä „oikeaa“ kosteusprosenttia ei ole. VWC:n tulee olla kyseisen maan kenttäkapasiteetin ja täydennyspisteen välillä, ja nämä rajat eroavat hiekassa ja savessa. Jännitysvälit siirtyvät helpommin maasta toiseen. Lähteessä mainittujen suuntaa-antavien rajojen mukaan kenttäkapasiteetti on noin 10 kPa kevyissä maissa ja noin 33 kPa raskaissa; monilla kasveilla monissa maissa kastelu aloitetaan noin 20–40 kPa:ssa. Pysyvä lakastumispiste — noin 1 500 kPa — on jo kenttäanturien alueen ulkopuolella. Nämä ovat lähtöarvoja, jotka pitää varmistaa kasvin ulkonäön perusteella kauden aikana.

Kahden syvyyden vertailu näyttää, minne vesi meni. Aloittakaa kastelu, kun pääjuuriston jännitys saavuttaa kasvin ja maan kynnysarvon. Keston määrää syvempi sondi: kun se reagoi, vesi on yltänyt juuriston pohjaan; jos myöhemmissä kasteluissa se kostuu yhä lisää, lyhentäkää jaksoa.

Kun anturit ovat hajallaan monilla lohkoilla, kaupallisissa kohteissa käytetään usein langattomia LoRaWAN-antureita ja [KONA-sarjan yhdyskäytäviä](https://tektelic.fi/tuotteet/kona-macro/). Sama verkko voi sadonkorjuun jälkeen jatkaa seurantaa kylmäketjussa: [TUNDRA](https://tektelic.fi/tuotteet/tundra/) seuraa lämpötilaa ja suhteellista kosteutta kylmätiloissa ja kuljetuksessa ja tallentaa noin 3 000 lukemaa yhteyskatkojen varalta. Yleiskuvan [maan ja maatalouden seurannasta](https://tektelic.fi/ratkaisut/) löydätte ratkaisusivulta.

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ. Jos suunnittelette anturiverkkoa pelloille, autamme valitsemaan mittauksen, syvyydet ja yhdyskäytävät.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/expertise/soil-moisture-sensors/)
