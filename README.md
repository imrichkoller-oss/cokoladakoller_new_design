# Čokoláda Koller — Luxusný e-shop & administrácia (Next.js + MariaDB/MySQL)

Kompletný moderný e-shop a administračný systém pre rodinnú čokoládovňu **Čokoláda Koller, s. r. o.** (Malinovo), migrovaný s celým pôvodným obsahom z `cokoladakoller.sk` (všetkých 30 produktov, 3 kategórie, príbeh, 13 partnerov, kontakty, doprava, platby, VOP, GDPR, Reklamácie a Odstúpenie od zmluvy).

## Technológie

- **Frontend & Backend:** Next.js (App Router, TypeScript)
- **Dizajn:** Vlastný luxusný Vanilla CSS dizajn systém (Tmavá čokoládová elegancia & matné zlato, *Cormorant Garamond* + *Plus Jakarta Sans* + *Ruthie*)
- **Databáza:** MariaDB 10.6+ / 11 alebo MySQL 8+ (`mysql2/promise`) — schéma v `db/schema.sql`, automatický seed pri prvom štarte
- **Platobný QR kód:** Generovanie SEPA/EPC QR kódu pre slovenské mobilné bankové aplikácie (`qrcode`)

## Hlavné funkcie

### E-shop (Zákaznícka časť)
- Úvodná stránka s luxusným hero vizuálom, troma kolekciami, výberom produktov, príbehom značky, prehľadom surovín, darčekovým balením a partnermi
- Kompletný katalóg (`/eshop`) s filtrovaním podľa kategórie, živým vyhľadávaním a radením
- Detail produktu (`/produkt/[slug]`) s galériou, zložením, hmotnosťou, podielom kakaa a súvisiacimi čokoládami
- Vysúvací košík s ukazovateľom minimálnej objednávky (`15 €`) a dopravy zdarma (`45 €`)
- Pokladňa (`/pokladna`) s výberom dopravy a platby z databázy, nákupom na firmu (IČO/DIČ), voliteľným darčekovým balením s venovaním a zľavovými kupónmi (`KOLLER10`, `SLADKYDARCEK`)
- Potvrdenie objednávky (`/objednavka/[orderNumber]`) s podkladmi na prevod (IBAN, VS, SEPA QR kód) a tlačou
- Právne stránky a overenie odstúpenia od zmluvy napojené na databázu

### Administrácia (`/admin`)
- Prihlásenie cez `ADMIN_EMAIL` / `ADMIN_PASSWORD` nastavené v `.env` / `.env.local` (pri chýbajúcom `ADMIN_PASSWORD` sa pri prvom založení vygeneruje jednorazové silné heslo do logu servera; heslo je možné kedykoľvek zmeniť priamo v `/admin` → *Nastavenia e-shopu*, prihlásenie je chránené rate-limitom)
- **Prehľad:** Tržby, nové a neuhradené objednávky, stav skladu
- **Produkty:** Pridávanie, úprava, mazanie, nahrávanie fotografií (`/uploads`), sklad, viditeľnosť a výber na úvodnú stránku
- **Objednávky:** Filtrovanie podľa stavu, zmena stavu objednávky a platby, interné poznámky a tlač dodacieho listu
- **Doprava a platby:** Pridávanie, úprava cien, hranice pre dopravu zdarma a zapínanie/vypínanie metód
- **Zľavové kupóny:** Percentuálne aj fixné zľavové kódy
- **Nastavenia:** Minimálna hodnota objednávky, sezónny oznam o teplom počasí, darčekové balenie, DPH a bankové údaje

## Spustenie

### 1. Rýchle spustenie cez Docker Compose (MariaDB 11 + Next.js)
```bash
cp .env.example .env
docker compose up --build -d
```
Aplikácia pobeží na `http://localhost:3000`, administrácia na `http://localhost:3000/admin`.

### 2. Lokálny vývoj s vlastnou MariaDB / MySQL databázou
1. Vytvorte databázu `cokoladakoller` (`utf8mb4_unicode_ci`) v MariaDB alebo MySQL.
2. Skopírujte `.env.example` na `.env.local` a doplňte prístupové údaje (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`).
3. Nainštalujte balíčky, naplňte databázu a spustite server:
```bash
npm install
npm run db:seed
npm run dev
```
*(Schému `db/schema.sql` je možné na klasickom hostingu naimportovať aj priamo cez phpMyAdmin / Adminer.)*
