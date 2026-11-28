---
layout: post
title: "LoRaWAN-yhdyskäytävän valinta hankkeeseen Suomessa"
description: "Käytännön opas LoRaWAN-yhdyskäytävän valintaan: sisä- vai ulkokäyttö, kanavien määrä, kotelointiluokka ja yhteys verkkopalvelimeen."
date: 2026-06-02 09:00:00 +0000
slug: lorawan-yhdyskaytavan-valinta
lang: fi
image: /assets/img/posts/lorawan-yhdyskaytavan-valinta.jpg
image_alt: "LoRaWAN-yhdyskäytävä rakennuksen katolla kaupungin kattavuuden varmistamiseksi"
category: "Opas"
---

LoRaWAN-yhdyskäytävä on verkon peruskivi: se kerää anturien lähettämät tiedot ja välittää ne verkkopalvelimelle ja sovellukseen. Oikea yhdyskäytävä ratkaisee kattavuuden, luotettavuuden ja hankkeen skaalautuvuuden. Tähän oppaaseen on koottu tärkeimmät kriteerit TEKTELIC KONA -sarjan yhdyskäytävän valintaan.

## Sisätilat vai ulkokäyttö

Ensimmäinen kysymys on asennusympäristö. KONA Micro on suunniteltu sisätiloihin (IP30), kuten toimistoihin ja kevyen teollisuuden kohteisiin. Ulkokäyttöön TEKTELIC tarjoaa IP67-luokan yhdyskäytäviä – KONA Enterprise, Macro ja Mega – jotka kestävät kosteutta ja pölyä. KONA Macro toimii laajalla lämpötila-alueella –40 °C – +60 °C, mikä on tärkeää ulkona, missä sää voi olla ankara.

## Kanavien määrä ja kapasiteetti

Kanavien määrä ratkaisee, kuinka monta laitetta ja viestiä yhdyskäytävä pystyy käsittelemään. KONA Micro ja Enterprise ovat 8-kanavaisia yhdyskäytäviä, jotka sopivat pieniin ja keskisuuriin kohteisiin. KONA Macro on 16-kanavainen operaattoriluokan yhdyskäytävä suurempiin kohteisiin ja kaupunkiverkkoihin, ja 64-kanavainen KONA Mega on tarkoitettu laajoihin verkkoihin, joissa on paljon laitteita.

## Yhteys ja virransyöttö

Arvioi käytettävissä oleva tiedonsiirtoyhteys (backhaul) ja virransyöttö. Mallista riippuen KONA-yhdyskäytävät tukevat Ethernetiä, PoE:ta ja mobiiliyhteyttä (cellular) sekä GPS-aikasynkronointia verkon tarpeisiin. Kohteissa, joissa ei ole vakaata internet-yhteyttä, mobiiliyhteys auttaa; ulkomasteissa ja pylväissä käytetään usein PoE:ta.

## Verkkopalvelin ja integraatio

Yhdyskäytävä yksin ei ole kokonaisratkaisu – tarvitaan LoRaWAN-verkkopalvelin, joka hallinnoi laitteita, tietoturvaa ja datavirtaa sovellukseesi tai rakennusautomaatiojärjestelmään. Suunnitteluvaiheessa valitaan verkkopalvelin ja integraatiotapa (esim. API tai MQTT). Tämä on osa yksityisen LoRaWAN-verkon ratkaisua.

## Näin valitset oikein

Aloita kohteen kartasta ja kattavuusvaatimuksista, ja arvioi sitten laitteiden määrä ja ympäristö. Pieniin sisätilahankkeisiin riittää KONA Micro -yhdyskäytävä; ulko- ja teollisuuskohteisiin valitse Enterprise tai Macro; laajoihin verkkoihin – Mega. Jos et ole varma, keskustele hankkeesta kanssamme – autamme valitsemaan sopivimman kokoonpanon.

## Lähteet

- [KONA Micro](https://tektelic.com/products/gateways/kona-micro-iot-gateway/)
- [KONA Enterprise](https://tektelic.com/products/gateways/kona-enterprise-gateway/)
- [KONA Macro](https://tektelic.com/products/gateways/kona-macro-iot-gateway/)
- [KONA Mega](https://tektelic.com/products/gateways/kona-mega-iot-gateway/)

## Aiheeseen liittyvää

- Tuote: [KONA Micro Gen 2](/tuotteet/#kona-micro) – LoRaWAN-yhdyskäytävä sisätiloihin: Ethernet, kahden SIM-kortin mobiiliyhteys ja varavirta-akku.
- Tuote: [KONA Macro](/tuotteet/#kona-macro) – IP67-koteloitu LoRaWAN-yhdyskäytävä laajoihin anturiverkkoihin.
- Ratkaisu: [Yksityinen LoRaWAN-verkko](/ratkaisut/#yksityinen-lorawan) – rakenna oma LoRaWAN-verkko KONA-yhdyskäytävillä.
