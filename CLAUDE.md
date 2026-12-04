@AGENTS.md

## Blog automat — VoSmart

VoSmart este **firma de cenzorat cu AI** pentru asociatii de proprietari. NU se ocupa de administrare imobile — face EXCLUSIV cenzorat asociatii de proprietari.

Tagline: **"Primul cenzorat cu AI"**

**CECCAR (fapt confirmat de Octav, 11.10.2026):** VoSmart are colaborator, pe baza de contract, un expert contabil membru CECCAR. Scrie EXACT asa — nu „VoSmart e atestata/membra CECCAR”, nu „toti cenzorii nostri sunt CECCAR”. Legea 196/2018 NU cere CECCAR pentru cenzor (art. 60). Fiecare pagina are cuvantul ei, nu le amesteca in titluri: `/` = servicii de cenzorat, `/firma-de-cenzorat` = firma de cenzorat, `/cenzorat-asociatii` = cenzorat asociatii, `/cenzorat-ceccar` = cenzorat CECCAR — articolele leaga spre ele cu exact aceste cuvinte.

**Cadenta:** o data la **3 zile** intre 11.10 si 24.10.2026, la **5 zile** intre 25.10 si 07.11.2026, apoi **o data pe saptamana** (hotarat de Octav pe 11.10.2026; zilele exacte sunt in rutina cloud, care le verifica singura), **2 articole noi** (rutina cloud „VoSmart Blog”). VoSmart e PRIORITAR (aduce venituri); cuvinte cheie: servicii cenzorat, cenzorat asociatii, firma de cenzorat, cenzorat CECCAR. Subiecte: cenzorat asociatii proprietari, obligatii legale ale cenzorului, digitalizarea cenzoratului sau legislatie asociatii din Romania.

> **DecoImob** (`C:\Projects\decoimob`, administrare imobile) este firma separata din ecosistem. **NU adauga pagini noi in decoimob** — sitemap-ul lui e deja lansat in Search Console. Articolele VoSmart pot lega catre paginile DecoImob EXISTENTE (ex. `https://decoimob.ro/administrare-imobile`), ca firma separata de administrare, acolo unde e natural (cenzorul verifica administratorul). Fiecare proiect isi pastreaza subiectul EXCLUSIV: VoSmart doar cenzorat, DecoImob doar administrare.

### Reguli obligatorii pentru fiecare articol:

1. **Format fisier**: `content/blog/slug-articol.md`
2. **Frontmatter obligatoriu**:
```
---
title: "Titlul articolului"
description: "Descriere SEO (max 160 caractere)"
date: "YYYY-MM-DD"
dateModified: "YYYY-MM-DD"   # data ultimei actualizari (initial = date)
category: "Cenzorat"
readTime: "X min"
keywords: ["cuvant1", "cuvant2", ...]
---
```
3. **Lungime**: minim 600 cuvinte, structurat cu `##` si `###`
4. **Ton**: profesional si de incredere, in limba romana
5. **VoSmart = cenzorat EXCLUSIV** — nu mentiona "administrare imobile" ca serviciu VoSmart
6. **Sectiune FAQ obligatorie** — pentru ca schema `FAQPage` sa se genereze automat, fiecare articol trebuie sa contina o sectiune cu titlul exact `## Intrebari frecvente` (sau `## Întrebări frecvente ...`), iar fiecare intrebare sa fie pe o linie proprie in **bold**, urmata de raspuns:
```
## Intrebari frecvente

**Intrebarea 1?**
Raspunsul 1.

**Intrebarea 2?**
Raspunsul 2.
```
7. **Linking intern obligatoriu** — in corpul articolului, insereaza 2–3 linkuri contextuale catre alte articole existente din `content/blog/` (verifica lista inainte). Ex: `[verificarea listelor de intretinere](/blog/verificarea-listelor-de-intretinere-de-catre-cenzor)`. Foloseste cai relative `/blog/slug`. (Modulul "Articole similare" se genereaza automat din categorie + keywords, nu il scrie manual.)
8. **URL-uri canonice** — toate linkurile absolute catre VoSmart folosesc `https://www.vosmart.ro` (cu `www`, https).
9. **Cross-links obligatorii la finalul articolului**:
   - Link spre **[SpokInvoice](https://www.spokinvoice.ro)** — facturare online (cont gratuit de testare, fără card)
   - Link spre **[SpokApp](https://www.spokapp.ro)** — ecosistemul din care face parte VoSmart
   - **[SpokPass](https://spokpass.ro)** — manager de parole criptate. Natural la subiecte despre CINE tine conturile si parolele asociatiei (SPV/ANAF, banca, emailul asociatiei), la predarea-primirea administrarii si la securitatea datelor. Nu-l baga in articole despre liste de plata sau contabilitate: un link fara legatura nu ajuta nimanui si slabeste subiectul paginii.
   - **[SpokRank](https://spokrank.ro)** — monitorizare pozitii in Google. Natural DOAR cand articolul e chiar despre prezenta online a firmei. Rar.
   - **[Automatizari AI pentru companii](https://www.spokapp.ro/automatizari-ai)** — consultanta si implementare AI pentru firme din orice domeniu. Natural la subiectele despre AI si automatizare cand se vorbeste despre FIRME (inclusiv firme de cenzorat), nu despre asociatia de proprietari.
   - Cand articolul atinge zona administrarii (administrator, gestiune, mentenanta), trimite catre **[DecoImob](https://decoimob.ro)** ca **firma separata de administrare imobile** — formulat ca serviciu complementar, independent de cenzorat (cenzorul verifica administratorul; nu sunt aceeasi firma). NU prezenta administrarea ca serviciu VoSmart.
10. **Nu repeta subiecte** — verifica fisierele existente din `content/blog/` inainte de a scrie

### Subiecte recomandate (rotatie):
- Obligatiile cenzorului conform Legii 196/2018
- Rapoarte de cenzorat trimestrial si anual
- Cum functioneaza cenzoratul cu AI
- Firma de cenzorat vs cenzor individual
- Verificarea listelor de intretinere de catre cenzor
- Adunari generale si rolul cenzorului
- Fondul de rulment — cum il verifica cenzorul
- Greseli frecvente in cenzoratul asociatiilor
- Ce documente verifica cenzorul

### Dupa scriere:
```
git add content/blog/articol-nou.md
git commit -m "Blog: titlul articolului"
git push
```

## Blogul nu concureaza cu paginile-tinta (regula din 11.10.2026)

Fiecare cuvant cheie principal are O singura pagina care il poarta in titlu si H1:

- **servicii de cenzorat** → https://www.vosmart.ro/
- **firmă de cenzorat** → https://www.vosmart.ro/firma-de-cenzorat
- **cenzorat asociații (de proprietari)** → https://www.vosmart.ro/cenzorat-asociatii
- **cenzorat CECCAR** → https://www.vosmart.ro/cenzorat-ceccar

Un articol de blog care incepe titlul (sau titlul SEO) cu unul din aceste cuvinte concureaza cu
pagina lui: Google le alterneaza si niciuna nu urca (s-a vazut pe DecoImob, VoSmart, SpokAdmin,
SpokInvoice, SpokRank). De aceea, la fiecare articol nou:

1. **Nu pune cuvantul principal la inceputul titlului.** Articolul tinteste o intrebare / o varianta
   lunga („cum alegi…”, „ce verifici…”, „greseli la…”, „ghid pentru…”), nu cuvantul paginii.
2. **Trimite spre pagina-tinta** cel putin o data, cu textul linkului EXACT cuvantul ei
   (ex. „servicii de cenzorat” → https://www.vosmart.ro/).
3. Nu face articole care repeta continutul unei pagini-tinta — completeaza-l.

## Blogul automat e OPRIT din 04.12.2026 — se lucrează după `SEO-DIRECTIE.md` (hotărât de Octav)

Rutina cloud „VoSmart Blog” (`trig_015GXg2biqpBzS3ggPaxoXBJ`) e dezactivată: paginile care vând (/firma-de-cenzorat,
/cenzorat-blocuri) stăteau pe locul ~74, îngropate de articole proprii pe aceeași întrebare. 10 articole s-au unit în
ele, cu 301 (`ARTICOLE_UNITE` din `next.config.ts`). Nu o reporni în forma „2 articole NOI”. Regulile din
`SEO-DIRECTIE.md` țin și pentru clipurile YouTube / postările Facebook.

## Blogul automat: până pe 31.01.2027 + direcția SEO săptămânală (hotărât de Octav, 26.11.2026)

Regulile de aici au prioritate față de promptul rutinei de blog (inclusiv față de „fără dată de sfârșit”).

1. **Data de sfârșit.** Rutina de blog publică o dată pe săptămână, sâmbăta, **până pe 31.01.2027 inclusiv**. Rulează `date +%Y%m%d`: dacă e mai mare decât `20270131`, oprește-te imediat — nu instala, nu modifica, nu publica nimic; răspunde doar „Rutina s-a încheiat pe 31.01.2027 — aștept hotărârea lui Octav dacă o prelungim.”
2. **Direcția săptămânii: `SEO-DIRECTIE.md`.** Dacă în rădăcina repo-ului există `SEO-DIRECTIE.md`, citește-l INTEGRAL înainte să alegi subiectele. Îl scrie analiza SEO săptămânală (pozițiile reale din Google pe cuvintele cheie, făcută luni pe PC-ul lui Octav). Urmează-l la:
   - alegerea subiectelor / intențiilor de căutare;
   - ce trebuie EVITAT (cuvinte care concurează o pagină-țintă sau un articol care aduce deja clicuri);
   - linkurile interne (cu textul exact al cuvântului pentru pagina-țintă).
   Dacă se contrazice cu restul acestui fișier (granițe, fapte reale, prețuri din cod, regula paginilor-țintă), restul fișierului are prioritate. Nu modifica și nu șterge `SEO-DIRECTIE.md`. Dacă lipsește, continuă ca până acum.
3. Commit-urile „SEO: direcția articolelor …” sunt ale analizei săptămânale, nu articole — nu le număra la poarta „s-a publicat deja”.
