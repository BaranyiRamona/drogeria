# DZR drogéria

A DZR drogéria egy modern, reszponzív webáruház/weboldal, amely szépségápolási, kozmetikai és egészségmegőrző termékeket mutat be átlátható és esztétikus formában.

## Projektfelelős: Kriván Zoé Hajnal

## Projekt tagok: Bálint Ramóna Diána, Baranyi Ramóna[cite: 1]

## Használt technológiák[cite: 1]

* **HTML5** – oldalszerkezet[cite: 1]
* **CSS3** – egyedi stílusok (`css/style.css`)[cite: 1]
* **Bootstrap** – reszponzív elrendezés és navigációs elemek[cite: 1]
* **JavaScript** – dinamikus tartalombeillesztés (`js/app.js`, `fetch` segítségével betöltött `header.html`)[cite: 1]

## A weboldal funkciói[cite: 1]

* **Felhasználóbarát felépítés:** Tiszta, könnyen áttekinthető dizájn és logikus menürendszer a gyors böngészéshez[cite: 1].
* **Reszponzív megjelenés:** A Bootstrapnek köszönhetően a weboldal asztali gépen, tableten és okostelefonon is optimálisan jelenik meg[cite: 1].
* **Dinamikus fejléc:** A navigációs sáv (`header.html`) JavaScript segítségével automatikusan betöltődik minden aloldalon, így könnyen karbantartható[cite: 1].
* **Termékkategóriák és részletek:** Átlátható termékmegjelenítés kategóriákba rendezve (pl. smink, bőrápolás, hajápolás, illatszerek).
* **Gyors navigáció:** Egyszerű átjárhatóság a főoldal, a termékek, a rólunk és a kapcsolat aloldalak között.

## Projektstruktúra

```text
dzr-drogeria/
├── css/
│   └── style.css       # Egyedi megjelenés és formázások[cite: 1]
├── js/
│   └── app.js          # Dinamikus tartalomkezelés (fetch)[cite: 1]
├── header.html         # Közös navigációs sáv[cite: 1]
├── index.html          # Főoldal
└── README.md           # Projekt dokumentáció

