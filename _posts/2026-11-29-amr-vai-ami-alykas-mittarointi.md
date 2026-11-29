---
layout: post
title: "AMR vai AMI: kuinka valita älykäs mittarointi"
description: "Miten ajoneuvosta luettava järjestelmä (AMR) eroaa jatkuvasta AMI-verkosta, mitä se merkitsee vuodoille ja miten LoRaWAN yhdistää mittarit."
date: 2026-11-29 09:00:00 +0200
slug: amr-vai-ami-alykas-mittarointi
lang: fi
category: "Opas"
image: /assets/img/posts/amr-ami-smart-metering.webp
image_alt: "Vesimittareiden luku ja älykkään mittaroinnin verkko"
image_source: https://tektelic.com/expertise/amr-or-ami-which-to-choose-for-smart-metering/
translations:
  lt: https://blog.tektelic.lt/amr-ar-ami-ismanieji-skaitikliai/
  lv: https://blog.tektelic.lv/amr-vai-ami-vieda-skaititaju-nolasissana/
  et: https://tektelic.ee/blogi/amr-voi-ami-nutikas-arvestus/
  fi: https://tektelic.fi/blogi/amr-vai-ami-alykas-mittarointi/
---

Jokainen vesi-, kaasu-, sähkö- tai lämpöyhtiö tarvitsee luotettavia kulutustietoja laskutukseen, kysynnän seurantaan, poikkeamiin ja verkon suunnitteluun. Kun mittarit ovat hajallaan rakennuksissa, maanalaisissa kaivoissa ja kaukaisissa pisteissä, syntyy kysymys, miten tiedot kerätään. Kaksi yleistä arkkitehtuuria ovat automatisoitu mittarinluku (AMR) ja kehittynyt mittausinfrastruktuuri (AMI). Molemmat vähentävät tarvetta lukea näytöt silmämääräisesti jokaisessa pisteessä. Keskeinen ero on tie, jota pitkin tiedot saapuvat yhtiölle.

## AMR: luku automatisoidaan, reitti ei

AMR on yleensä yksisuuntainen viestintäjärjestelmä. Jokaiseen mittariin liitetään radiomoduuli. Työntekijä ajaa tai kävelee palvelualueella liikuteltavan vastaanottimen kanssa, ja kun se tulee kantamalle, kerätään mittarin tunnus, kertynyt kulutus, tila ja rajalliset hälytystiedot. Tiedot jäävät ensin käsikäyttöiseen laitteeseen tai ajoneuvoon ja siirretään myöhemmin laskutusalustalle. Jotkin järjestelmät lähettävät tiedot jo matkalla, toiset vasta reitin jälkeen.

Verrattuna täysin manuaaliseen lukemiseen AMR parantaa tehokkuutta ja turvallisuutta: jokaiseen kiinteistöön ei tarvitse mennä eikä jokaista näyttöä katsoa. Ajoneuvon tai kävelijän on silti kuljettava reitti. Tämä on AMR:n raja: luku on automatisoitu, reitti jää.

AMR voi sopia, kun yhtiö on pieni, mittaritiheys alhainen, lukemia tarvitaan vain kerran kuukaudessa, olemassa olevia mittareita voidaan täydentää moduulilla tai pääoma kiinteälle verkolle on toistaiseksi rajallinen. Sitä voidaan käyttää myös välivaiheena kohti AMI:a. Työ- ja kuljetuskustannukset kuitenkin toistuvat. Väliin jäänyt lähetys voi vaatia uuden käynnin, ja sää tai kulkurajoitukset voivat katkaista keruun. Harva data rajoittaa myös sitä, mitä voidaan nähdä: vuoto, joka alkaa heti kuukausiluvun jälkeen, voi jatkua viikkoja ennen seuraavaa laskua. Katkonainen vuoto, epätavallinen yökulutus, paluuvirtaus tai äkilliset muutokset jäävät vaikeasti havaittaviksi.

## AMI: pysyvästi kytketty mittausverkko

AMI käyttää kiinteää viestintäverkkoa. Älymittarit lähettävät tiedot itse yhdyskäytäville tai kerääjille, ja nämä välittävät ne matkaviestin-, Ethernet-, valokuitu- tai muuta paluuyhteyttä pitkin verkkopalvelimelle ja sovelluksiin. Tyypilliseen järjestelmään kuuluvat mittarit tai liitännät, radiomoduulit, kiinteät yhdyskäytävät, paluuyhteys, verkonhallintaohjelmisto, mittausdatan järjestelmä sekä laskutus- tai analyysisovellukset.

Paristokäyttöisissä vesi- ja kaasumittareissa radion ei tarvitse olla jatkuvasti päällä. Mittari voi mitata usein, tallentaa lukemat ja lähettää tiiviitä viestejä sovituin välein. Esimerkiksi vesimittari voi ilmoittaa neljä kertaa päivässä, ei kerran kuukaudessa. Näin kulutustiedoista tulee jaksottaisen laskutussyötteen sijaan operatiivista tietoa.

## Miten LoRaWAN toimii tässä

Älykästä mittausta voidaan rakentaa LoRaWAN-verkolla: mittarit ja anturit keräävät kulutusta ja tarvittaessa kosteutta tai laitteen tilaa. Laitteet lähettävät pieniä radioviestejä pitkälle etäisyydelle pienellä energiankulutuksella. TEKTELICin yhdyskäytävät, esimerkiksi [KONA Macro](https://tektelic.fi/tuotteet/kona-macro/) ulkoverkkoihin ja [KONA Micro](https://tektelic.fi/tuotteet/kona-micro/) sisätilojen kattavuuteen, vastaanottavat nämä viestit ja välittävät ne turvallisesti verkkopalvelimelle. Saman lähetyksen voi vastaanottaa useampi yhdyskäytävä, mikä parantaa kattavuutta ja luotettavuutta. Verkkopalvelin toimittaa tiedot laskutus-, analyysi- tai asiakassovelluksiin. Ulkokohteissa sopii myös [KONA Enterprise](https://tektelic.fi/tuotteet/kona-enterprise/). Yleiskuvan [yksityisestä LoRaWAN-verkosta](https://tektelic.fi/ratkaisut/) löydätte ratkaisusivulta.

Kulutustiedot voivat viitata mahdolliseen vuotoon, mutta se on päätelmä, ei todiste. [COMFORT v2](https://tektelic.fi/tuotteet/comfort/) auttaa lisäämään suorempaa näyttöä: pulssitulo voi lukea yhteensopivan vesimittarin, ja vuotoköydet tai anturit voidaan sijoittaa putkien, säiliöiden tai pumppujen luo. Kun poikkeava kosteus havaitaan, järjestelmä voi antaa hälytyksen; jos automaattinen sulku on asennettu, reaktio voi mennä ilmoitusta pidemmälle.

## Mitä AMI antaa laskun lisäksi — ja milloin AMR riittää

Hyvin rakennettu AMI-verkko mahdollistaa useita päivityksiä päivässä, jatkuvan virtauksen, vuotojen ja kosteushälytysten havaitsemisen, paluuvirtauksen tai väärinkäytön huomaamisen, muuttojen lukemisen ilman käyntiä ja asiakasportaalien tuen. Tärkeää on, että sama yhdyskäytäväverkko voi myöhemmin kantaa myös kaasumittareita, paine- ja virtausantureita, vedenlaadun mittauksia tai rakennusten ympäristöseurantaa. Infrastruktuurista tulee yhteinen alusta, ei yhden tehtävän lukujärjestelmä.

Lyhyesti: AMR kerää tiedot reitillä, yleensä kerran kuukaudessa, ja ajoneuvot jäävät tarpeellisiksi; AMI käyttää pysyviä yhdyskäytäviä ja voi antaa tietoja useita kertoja päivässä, yleensä ilman päivittäisiä käyntejä. AMR:n alkuvaiheen verkkoinvestointi on pienempi, mutta työkustannus jää korkeammaksi; AMI vaatii suuremman alkuinvestoinnin, mutta uusien laitteiden lisääminen olemassa olevaan verkkoon on helpompaa. Vuodot voivat AMI:ssa tulla näkyviin tunneissa, ei viikoissa. Nämä ovat lähteessä kuvatut toimintaperiaatteet, eivät hankkeen kustannuslaskelmaa.

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ. Jos arvioitte siirtymistä ajoreitin luvusta kiinteään verkkoon, autamme valitsemaan yhdyskäytävät ja anturit alueellenne.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/expertise/amr-or-ami-which-to-choose-for-smart-metering/)
