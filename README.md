# DZR drogéria

A DZR drogéria egy modern, reszponzív webáruház/weboldal, amely szépségápolási, kozmetikai és egészségmegőrző termékeket mutat be átlátható és esztétikus formában.

## Projektfelelős: Kriván Zoé Hajnal

## Projekt tagok: Bálint Ramóna Diána, Baranyi Ramóna

## Használt technológiák

* **HTML5** – oldalszerkezet
* **CSS3** – egyedi stílusok (`css/style.css`)
* **Bootstrap** – reszponzív elrendezés és navigációs elemek
* **JavaScript** – dinamikus tartalombeillesztés (`js/app.js`, `fetch` segítségével betöltött `header.html`)

## A weboldal funkciói[cite: 1]

* **Felhasználóbarát felépítés:** Tiszta, könnyen áttekinthető dizájn és logikus menürendszer a gyors böngészéshez
* **Reszponzív megjelenés:** A Bootstrapnek köszönhetően a weboldal asztali gépen, tableten és okostelefonon is optimálisan jelenik meg
* **Dinamikus fejléc:** A navigációs sáv (`header.html`) JavaScript segítségével automatikusan betöltődik minden aloldalon, így könnyen karbantartható.
* **Termékkategóriák és részletek:** Átlátható termékmegjelenítés kategóriákba rendezve (pl. smink, bőrápolás, hajápolás, illatszerek).
* **Gyors navigáció:** Egyszerű átjárhatóság a főoldal, a termékek, a rólunk és a kapcsolat aloldalak között.

## Projektstruktúra

```text
dzr-drogeria/
├── css/
│   └── style.css       # Egyedi megjelenés és formázások
├── js/
│   └── app.js          # Dinamikus tartalomkezelés (fetch)
├── header.html         # Közös navigációs sáv
├── index.html          # Főoldal
└── README.md           # Projekt dokumentáció

