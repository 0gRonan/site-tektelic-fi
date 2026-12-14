---
layout: post
title: "Energiankulutuksen hallinta LoRaWANilla: yhdestä mittarista jokaiseen koneeseen"
description: "Miten LoRaWAN-verkko ja TEKTELIC-yhdyskäytävät mahdollistavat sähkön, lämmön ja veden mittaamisen monessa pisteessä ja säästökohteiden löytämisen."
date: 2026-12-14 08:00:00 +0200
slug: energianhallinta-lorawan-ds-energy
lang: fi
category: "Opas"
image: /assets/img/posts/energy-management-ds-energy.webp
image_alt: "Suurjännitealiasema auringonlaskussa — energiankulutuksen hallinta ja energiansäästö"
image_source: https://tektelic.com/projects/optimized-energy-management-using-lorawan-iot-networks/
translations:
  lt: https://blog.tektelic.lt/energijos-valdymas-lorawan-ds-energy/
  lv: https://blog.tektelic.lv/energijas-parvaldiba-lorawan-ds-energy/
  et: https://tektelic.ee/blogi/energiahaldus-lorawan-ds-energy/
  fi: https://tektelic.fi/blogi/energianhallinta-lorawan-ds-energy/
---

Energian hinta pakottaa kysymään yksinkertaisen kysymyksen: missä energiaa tarkalleen kuluu ja mikä siitä on turhaa? Monet yritykset ja kiinteistönhoitajat näkevät vain yhteisen pääsähkömittarin, joten energian hukka jää näkymättömiin. Tässä artikkelissa näytämme TEKTELICin projektikuvauksen pohjalta, miten LoRaWAN-mittauspisteet auttavat löytämään todellisia energiansäästön lähteitä.

## Ongelma: näkyvissä vain pääsähkömittari

Energianhallinta tarvitsee dataa: se on kerättävä, jäsenneltävä ja tarkasteltava, jotta toimintaprosesseista voidaan päättää. Aiemmin DS Energyn asiakkailla oli yleensä käytössään vain pääsähkömittarin data. Tyypillisiä ongelmia ovat energian hukka, suunnittelematon huolto, viallinen laitteisto, väärin säädetyt järjestelmät ja runsas manuaalinen työ.

## Ratkaisu: LoRaWAN-mittausverkko

DS Energy, energianhallintaratkaisujen toimittaja, joka lähteen mukaan hallinnoi yli 20 000 mittauspistettä, tarjoaa asiakkailleen TEKTELIC-yhdyskäytävillä rakennetun LoRaWAN-verkon. Langaton yhteys mahdollistaa tiedon keräämisen monista laitteista ja koneista asiakkaan tiloissa, ei vain yhteismittarilta. Tyypillisesti kerätään tietoa sähköstä, kaasusta, lämmöstä ja vedestä sekä lämpötilasta, kosteudesta, ilmavirrasta ja muista energiaan liittyvistä suureista.

Rakennuksiin ja tuotantotiloihin käytettiin kahta yhdyskäytävää:

- [KONA Micro](https://tektelic.fi/tuotteet/kona-micro/) — sisätilojen yhdyskäytävä pienempiin rakennuksiin. Siinä on enintään 4 tunnin varaakku, ja lähteen mukaan se kattaa yli sata LoRa-laitetta, joten useita yhdyskäytäviä ei tarvita.
- [KONA Macro](https://tektelic.fi/tuotteet/kona-macro/) — suuremmille alueille, tarvittaessa myös ulkoasennukseen. Siinä on IP67-kotelo ja integroitu kaistanpäästösuodatin, joka vähentää häiriöitä matkapuhelin- ja paging-verkoista.

Laajemman valikoiman löydät [tuotesivulta](https://tektelic.fi/tuotteet/).

## Lähteen mainitsemat tulokset

Lähteen mukaan asiakkaat saavuttavat LoRaWAN-yhteyden ja älykkäiden anturien avulla keskimäärin jopa 10–20 % säästön energiankulutuksessa kohteissa, joissa energianhallintajärjestelmä on käytössä.

Konkreettinen esimerkki: teolliseen rasvanpoistolaitteeseen oli asennettu sähkömittari, ja vasta LoRaWAN-seurannan lisäämisen jälkeen selvisi, että laite oli jatkuvasti valmiustilassa, vaikka tuotannossa sitä käytettiin harvoin. Viikonloppuisin se sammutettiin, ja kaikki prosessit siirrettiin 4 tunnin ikkunaan, jonka jälkeen laite sammutetaan. Tuloksena sähkönkulutus väheni 90 000 kWh vuodessa.

## Mitä datalla voi tehdä

Lähteen mukaan DS Energyn ratkaisu tarjoaa visualisoinnit, hälytykset, vertailut, analyysin, raportit ja datan viennin. LoRa-yhteys mahdollistaa tiedonsiirron pitkien matkojen päähän, ja yhdyskäytävien ominaisuudet pitävät alkuinvestoinnin järkevänä ja käytön käytännöllisenä. Toisin sanoen useampia laitteita voidaan seurata ilman suuria lisäkaapelointi- ja laitekuluja. Seurannan hyöty syntyy siitä, että data kootaan yhteen paikkaan, jossa sitä voi tarkastella ja vertailla, eikä se jää hajalleen koneiden luo.

## Mitä voi soveltaa Pohjolassa ja Baltiassa

1. **Aloita mittaamisesta, älä suurista investoinneista.** Muutama lisämittauspiste näyttää usein, missä energiaa kuluu turhaan.
2. **Mittaa useita energiamuotoja.** Sähkö, lämpö, vesi ja kaasu yhdessä mahdollistavat rakennusten ja prosessien vertailun.
3. **Käytä dataa päätöksentekoon.** Hälytykset, vertailut ja raportit auttavat havaitsemaan poikkeamat nopeasti ja vähentävät manuaalista työtä.

Lähteessä kuvattu projekti alkoi vuonna 2022, mutta periaate on sama: mitä enemmän luotettavia mittauspisteitä, sitä selvemmin näkee, missä voi säästää. Jos suunnittelet energiaseurantaa omaan rakennukseesi tai tehtaaseesi, ota yhteyttä — autamme valitsemaan yhdyskäytävät ja anturit.

TEKTELIC-tuotteita myy Suomessa E2Technologies OÜ.

Lähde ja kuva: [TEKTELIC](https://tektelic.com/projects/optimized-energy-management-using-lorawan-iot-networks/)
