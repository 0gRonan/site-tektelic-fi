---
layout: post
title: "Lämpötilan ja kylmäketjun seuranta"
description: "Miten LoRaWAN-lämpötila-antureilla ja ulkoisilla antureilla seurataan jatkuvasti jääkaappeja, pakastimia ja kylmäketjua."
date: 2026-06-16 09:00:00 +0000
slug: lampotilan-ja-kylmaketjun-seuranta
lang: fi
image: /assets/img/posts/lampotilan-ja-kylmaketjun-seuranta.jpg
image_alt: "Kylmävaraston käytävä metalliseinineen"
category: "Opas"
---

Elintarvikkeiden ja lääkkeiden turvallisuus riippuu suoraan jatkuvasta lämpötilan valvonnasta. Käsin mittaaminen on työlästä ja puutteellista, ja lämpötilanvaihtelut voivat jäädä huomaamatta. Langaton seuranta takaa valvonnan ympäri vuorokauden.

## Miksi seuranta on tarpeen

Kylmäketjussa jo lyhytaikainen lämpötilapoikkeama voi vaikuttaa tuotteiden laatuun ja turvallisuuteen. Automaattinen seuranta tallentaa mittaushistorian, jota voi käyttää vaatimustenmukaisuuden (esim. HACCP) osoittamiseen, ja hälyttää poikkeamista ajoissa.

## TUNDRA kylmäketjuun

TEKTELIC TUNDRA on suunniteltu matalien lämpötilojen ympäristöihin – se toimii alueella –40 °C – 70 °C ja IP67-suojauksella. Jääkaapeissa ja pakastimissa käytetään ulkoista termistorianturia, jonka mittausalue on enintään –40 °C…105 °C ja tarkkuus noin ±2 °C. Näin mittaus onnistuu tarkasti paikassa, johon itse laitetta ei voi sijoittaa.

## Miten tämä otetaan käyttöön

Anturit mittaavat lämpötilaa säännöllisesti ja lähettävät tiedot LoRaWAN-verkon kautta KONA-yhdyskäytävän välityksellä alustalle. Siellä määritetään raja-arvot, hälytykset ja raportit. Ulkoinen anturi valitaan seurattavan ympäristön mukaan (jääkaappi, pakastin, varasto).

## Mitä on otettava huomioon

Matalien lämpötilojen tarkkaan mittaamiseen tarvitaan sopiva ulkoinen anturi sekä LoRaWAN-yhdyskäytävä ja verkkopalvelin. Yhdessä ne muodostavat kylmäketjun seurantaratkaisun, joka vähentää käsityötä ja inhimillisten virheiden riskiä.

## Lähteet

- [TUNDRA-tietolehti](https://tektelic.com/wp-content/uploads/TEKTELIC-TUNDRA-Spec-Sheet_May-26.pdf)
- [TUNDRA-kylmäketjun ulkoinen anturi](https://tektelic.com/wp-content/uploads/TUNDRA-Cold-Chain-Monitoring-External-Probe.pdf)

## Aiheeseen liittyvää

- Tuote: [TUNDRA](/tuotteet/tundra/) – LoRaWAN-lämpötila- ja kosteusanturi kylmätiloihin, jääkaappeihin ja pakastimiin; valinnainen ulkoinen anturi.
- Ratkaisu: [Kylmäketjun seuranta](/ratkaisut/#kylmaketju) – jatkuva lämpötilan seuranta jääkaapeissa, pakastimissa ja kylmäketjussa automaattisella dokumentoinnilla ja hälytyksillä.
