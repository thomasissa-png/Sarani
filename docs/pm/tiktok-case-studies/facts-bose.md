# Bose web : faits vérifiés (case study TikTok, page 4/4)

> Statut : collecte terminée le 2026-12-14 (sources : SharePoint + emails Outlook + coolblue.nl en ligne).
> Matière pour la page 4. Pas de chiffre commercial. Chaque fait porte sa source.
> SP = SharePoint `SaraniAssets/Shared Documents/03. Customers/19. Bose/02. Projects/`

## 1. Faits vérifiés

### A. Currys UK : brand pages Bose financées par le fournisseur (projet 2025-09-30)

- **Cadre imposé par Currys** (SP `Bose UK/20250930_Bose_Brand_Page_Project-for_Currys/Source Files/Currys-Supplier-Funded-Brand-Pages (3).pdf`) : le fournisseur livre soit des PSD/Figma entièrement calqués, soit du HTML ; breakpoints 1366 / 768 / 375 px ; pas de JavaScript ; pas de police custom (Currys Sans ou sans-serif) ; pas d'onglets ; CSS confiné dans un conteneur ; largeur max 1600 px ; navigation gauche sticky imposée par Currys (menu déroulant sur mobile) ; build par l'équipe Digital Design de Currys (14 jours ouvrés min par page).
- **Point de départ** : un PowerPoint Bose (créé par Bose le 2025-07-21) montrant les pages Currys existantes "NOW" (homepage, Headphones, Wireless Speakers) et l'inspiration souhaitée (SP `.../Source Files/Currys Homepage Categories and Color Collections mock up.pptx`). Ce fichier est un INPUT client, pas une production Sarani.
- **Ce que Sarani a produit** : le design complet des pages dans Figma (fichier `Bose & Currys.fig`, lien Figma "Bose---Currys" envoyé à Currys le 2025-12-10) + le packaging des assets web par page et par section (images `.webp` nommées par section, vecteurs, vidéos) en 3 lots (SP `Batch 01`, `Batch 02`, `Batch 03`).
- **Pages conçues** (arborescence SP `Batch 01` et `Batch 02`) : 01 Homepage ; 02 Headphones & Earbuds ; 03 Portable Speakers ; 04 Home Cinema ; 05 Portable PA ; 06 New & Featured ; sous-pages couleur de New & Featured : Desert Gold, Midnight Violet, Driftwood Sand, Citrus Yellow, Petal Pink / Deep Plum, Twilight Blue (Batch 01) ; Moonlight Grey ajoutée en Batch 02 (Batch 02 ne contient plus Midnight Violet, Driftwood Sand ni Petal Pink).
- **Qui a codé / intégré** : l'équipe Digital Design de Currys a construit les pages dans son CMS à partir du Figma et des assets Sarani (email Jo Gurney, Currys, 2025-12-12 : "I have shared everything, internally, with my digital design team" ; 2026-01-14 : "See below / attached which has just come back to me from my digital design team. Please see screenshots of the pages attached"). Sarani n'a PAS codé le HTML final.
- **Rôle de Sarani pendant l'intégration** (fil "Brand Page – Final Version & Next Steps", 2025-11-20 → 2026-02-09, Emmanuel Gomez côté Sarani) : point de contact direct de l'équipe Currys, remplacement des coloris non référencés par Currys, recette des captures desktop et mobile envoyées par Currys (2026-01-19), demandes de corrections (police, marges). Currys a corrigé paddings, espacements et ratios d'images (2026-02-05) et a refusé l'alignement image/texte au pixel ("these will vary on device size due to the responsive design").
- **Mise en ligne** : non confirmée dans les sources lues. Dernier message trouvé : 2026-02-09, choix de police (Helvetica ou Arial) encore en discussion.

### B. Currys UK : landing page "ITH" (gamme home theater) dans le brand store (projet 2026-03-25)

- **Input Bose** : PDF de landing page Bose (`Supporting files/Bose_ITH_LandingPage_3_3_2026.pdf`, 36 Mo) et 2 vidéos de présentation Bose ("Part 1 - Intro+Design", "Part 2 - Functional Prototypes") montrant transitions, animations et interactivité.
- **Analyse de faisabilité Sarani** (`Bose Currys Feedback.pdf`, 2026-03-30) : ce qui est faisable ou non dans le système Currys (pas de JS, pas d'onglets, effets de rotation produit impossibles, alternatives à proposer).
- **Livrable Sarani** : un prototype interactif Figma de la landing page adaptée aux contraintes Currys, revu par la Creative Director de Bose (emails 2026-04-22 → 2026-04-28). Retours intégrés par Sarani le 2026-04-28 : header simplifié, carrousels au format Currys, vidéo retirée, interaction "room view" corrigée. Bose : "This has been developed in collaboration with our agency and is ready to be shared with Currys ahead of the ITH announcement date." Bose rappelle que les flèches et points de carrousel "are part of [Currys'] UI".
- Dossier `20260522_Bose Prototype` (SP) : fichier Figma `Bose & Currys Lifestyle.fig` + images sources.
- **Mise en ligne** : non trouvée.

### C. Currys UK : mise à jour QuietComfort Headphones (2nd Gen) (projet 2026-07-29)

- Input Bose : `Supporting/Curry Brand Page updates_ Mariah (QCHII).pptx` (modules à remplacer, "Please differentiate between the 1st Gen and 2nd Gen models") + `QCHII27_CopyGuide_enGB.pdf`.
- Livrable Sarani : Figma `Bose & Currys v2.fig` + dossier "New images for pages HP&EB & New&Featured" (6 images produit/lifestyle `.webp`). Pages touchées : Headphones & Earbuds et New & Featured. Donc Sarani maintient les pages dans la durée, pas une livraison unique.

### D. Autres revendeurs : assets web Bose produits par Sarani (dossiers SP `Bose GCD EU/`)

| Revendeur | Pays | Date dossier | Livrable Sarani vérifié (fichiers vus) |
|---|---|---|---|
| Webhallen | Suède | 2026-04-13 | Bandeau d'en-tête de brand page 1200×375 (4 versions + finale v3) ; bannières catégorie (dossier 2026-04-29, non ouvert) |
| Elkjøp | NO, SE, DK, "FL" (nom de dossier tel quel) | 2026-04-06 | Hero page d'accueil desktop 1600×600 + mobile 1024×768 localisés par pays ; images "Enriched PDP" 3200×1800 (soundbar, speakers, subwoofer) ; bannière catégorie niveau 3 |
| Joybuy | non trouvé (copy en anglais) | 2026-06-17 | Brand store : bannières desktop 1920×600 + mobile 1080×1350 par catégorie (Earbuds, Headphones, Soundbar, SoundLink) + bannière MDB desktop/mobile + 1029×387 ; images redimensionnées 488×292 et 576×346 |
| bol | non trouvé (bol opère NL/BE) | 2026-05-10 | "Branded Shelves" 1920×1080, 4 versions |
| Coolblue | Pays-Bas | 2026-04-30 | Visuel principal storefront 1337×744 + 6 blocs article 840×473 (adaptations de visuels Bose aux formats Coolblue) |

- **Coolblue, vérifié en ligne le 2026-12-14** (coolblue.nl/bose) : la page brand Bose affiche l'image du salon violet identique au fichier livré `main_storefronts-1337×744px.jpg`. Le bloc "De kleuren van Bose" affiche un autre visuel que le fichier livré `article_block-the_colours_of_bose`. La page elle-même est construite par Coolblue.

### E. Ce qui n'est PAS du web (à ne pas présenter comme tel)

- **Unieuro "Dedicated Page" (2026-02-10)** : format print 210×285 mm + 3 mm de fond perdu (noms de fichiers `Bose_EN_Unieuro_Dedicated_Page_210x285mm+3mm_bleed`). C'est une page de catalogue/dépliant, pas une page web.
- **Bose × Boulanger** (repo `docs/copy/case-studies-content.md`, cas 9) : catégorie "Graphic Design / Retail Campaign" (bannières, ILV, TV magasin). Pas une brand page web.
- "MEZZA PAGINA BRANDIZZATA BOSE" (2026-04-24, Italie) : format non vérifié (dossier non ouvert).

## 2. Comptes techniques

- **Brand pages Currys conçues par Sarani** : 6 pages principales (Homepage, Headphones & Earbuds, Portable Speakers, Home Cinema, Portable PA, New & Featured) + sous-pages couleur de New & Featured. Lot final (Batch 02, envoyé le 2025-12-10) : 6 pages + 4 sous-pages = **10 pages**. 7 coloris distincts apparaissent sur l'ensemble des lots.
- **+1 landing page ITH Currys** (prototype Figma interactif, avril 2026) et **1 mise à jour** (QC 2nd Gen, juillet 2026).
- **Revendeurs avec livrables web Bose vérifiés** : 6 (Currys, Webhallen, Elkjøp, Joybuy, bol, Coolblue).
- **Pays vérifiés** : Royaume-Uni, Suède, Norvège, Danemark, Pays-Bas + 1 dossier Elkjøp "FL". Pays Joybuy et bol : non trouvés.
- **Gabarits** : les gabarits sont ceux des revendeurs (Currys : nav gauche, barre catégories, bannière promo 2480×500 / 1200×600, breakpoints 1366/768/375). Nombre de gabarits Sarani : non trouvé.
- **Breakpoints effectivement livrés par Sarani** : non vérifié (Currys a renvoyé des captures desktop ET mobile des pages construites, 2026-01-19).
- **Mise en ligne des pages Currys** : non confirmée. Pages Currys en ligne : capture impossible (currys.co.uk renvoie une page de vérification anti-bot, 403).

## 3. Visuels (`assets/bose/`)

Aucune capture de page Currys complète n'est disponible : le design est dans des fichiers Figma de 355 à 815 Mo (au-delà de la limite de téléchargement), les captures envoyées par Currys ne sont pas dans la boîte mail accessible, et le site bloque les captures automatisées. Les visuels ci-dessous sont des livrables Sarani réels, pas des captures de pages en ligne.

| Fichier | Taille | Description |
|---|---|---|
| `bose-currys-uk-homepage-hero-strip.jpg` | 2400×480 | Currys UK : bandeau de section de la homepage brand Bose (asset `01_home_01_img.webp`, Batch 01), composé à partir de photos Bose |
| `bose-joybuy-brandstore-headphones-desktop.jpg` | 1920×600 | Joybuy : bannière desktop du brand store Bose, catégorie casques |
| `bose-joybuy-brandstore-headphones-mobile.jpg` | 900×1125 | Joybuy : la même bannière déclinée en mobile (recomposition verticale, pas un simple recadrage) |
| `bose-elkjop-no-hero-desktop.jpg` | 1600×600 | Elkjøp Norvège : hero de page d'accueil, Bose Lifestyle Collection, copy en norvégien |
| `bose-elkjop-no-hero-mobile.jpg` | 1024×768 | Elkjøp Norvège : le même hero recomposé pour mobile |
| `bose-webhallen-se-brandpage-header.jpg` | 1200×375 | Webhallen Suède : bandeau d'en-tête de la brand page Bose (version finale v3) |
| `bose-bol-branded-shelves.jpg` | 1920×1080 | bol : visuel "Branded Shelves" (v3), composition produit sans texte |

Vérifiés à l'œil : aucun logo de réseau social ni de concurrent de TikTok, aucun prix. Visuels non retenus : photos produit Bose brutes (PDP Elkjøp, sections ITH), maquettes "NOW" de Bose (input client), page print Unieuro.

## 4. Lien avec le brief TikTok (proposition à valider)

**Angle honnête : "rendre une marque fidèlement à l'intérieur de l'interface et des règles techniques d'une plateforme tierce, sur desktop et mobile".**

- **Ce qui colle** : sur Currys, Sarani a conçu des pages qui devaient vivre dans le système d'un autre (nav imposée, pas de JS, pas de police custom, pas d'onglets, composants carrousel du revendeur), puis a analysé point par point ce qui était faisable (Feedback PDF) et livré un **prototype Figma interactif** de la landing page ITH, revu par la Creative Director de Bose. C'est le même muscle que le projet 2 TikTok (simuler fidèlement des parcours Ads Manager) et que le projet 1 (reproduire les formats publicitaires TikTok sur mobile) : connaître les contraintes d'une UI tierce et produire quelque chose qui s'y fond.
- **Ampleur** : 6 revendeurs, au moins 5 pays, déclinaisons desktop/mobile systématiques, maintenance dans le temps (mise à jour QC 2nd Gen).
- **Limites à dire ou à éviter** : Sarani n'a PAS codé ces pages (intégration par les équipes des revendeurs) ; le "prototype" est un prototype Figma cliquable, pas une démo web codée ouverte par QR code ; aucune mise en ligne Currys confirmée ; aucun chiffre de performance disponible. Ne pas écrire "built" ou "developed" ; écrire "designed", "prototyped", "delivered production-ready assets".

## 5. Non trouvé / à confirmer avec Thomas

- Date de mise en ligne et URL des pages Currys (et captures desktop/mobile envoyées par Currys le 2026-01-14 et le 2026-01-19, à récupérer dans la boîte d'Emmanuel Gomez).
- Export PNG/PDF des frames Figma "Bose---Currys" (pages Currys + prototype ITH) : c'est le visuel le plus fort pour la page 4, à exporter depuis Figma.
- Pays Joybuy et bol ; signification du dossier Elkjøp "FL".
- Mise en ligne de la landing page ITH chez Currys.
