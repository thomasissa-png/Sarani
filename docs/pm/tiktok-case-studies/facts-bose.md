# Bose web : faits vérifiés (case study TikTok, page 4/4)

> Statut : EN COURS DE COLLECTE.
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

[suite en cours : QC Headphones 2nd Gen, autres revendeurs, visuels]
