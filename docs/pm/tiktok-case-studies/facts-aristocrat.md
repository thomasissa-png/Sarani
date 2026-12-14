# Faits vérifiés : Aristocrat Gaming, catalogue produit G2EA 2026 (page 3/4)

> Matière brute pour la case study TikTok, pas la page elle-même. Collecte du 2026-12-14.
> Site : https://aristocratg2easia.com/ · SharePoint : `03. Customers/11. Aristocrat/02. Projects/20260330_Aristocrat Asia - G2EA Product Brochure App`
> Aucun chiffre commercial dans ce document (un tracker financier Aristocrat existe dans SharePoint et a été volontairement ignoré).

## 1. Faits vérifiés (avec source)

| # | Fait | Source |
|---|---|---|
| F1 | Rôle de Sarani, selon Thomas : « On a tout fait. » | Brief, propos de Thomas |
| F2 | Le projet est nommé « Aristocrat Asia - G2EA Product Brochure App » et daté du 30/03/2026 | SharePoint, nom du dossier projet |
| F3 | Le cahier des charges est un fichier Excel « G2EA 2026 Product guide » de 19 onglets : Wireframe, une fiche produit + une répartition par cabinet pour chacun des 8 pays, Cabinets, Contact Us | SharePoint, `Supporting files/Copy of G2EA 2026 Product guide.xlsx` |
| F4 | Wireframe : Home (« The Home of the Dragons ») → Games → pays → « Choose Baron or MarsX » → liste des jeux ; + Cabinets (Baron Upright, MarsX Upright, Slim, Slant), CXS One Link, Contact Us | SharePoint, xlsx, onglet Wireframe |
| F5 | Note du client dans le wireframe : Malaysia, Cambodia, Vietnam et Sri Lanka ont le même line-up de jeux ; chaque pays a malgré tout sa propre entrée de menu « to show they are important » | SharePoint, xlsx, onglet Wireframe |
| F6 | Le client a fourni des fichiers sources : brand guidelines (PDF, logos, polices), dossiers par jeu (5 Dragons Collection, 5 Dragons Link, Bao Zhu Zhao Fu Ignite, Dragon Cash, Dragon Link, Lian Kai Xian Fu, Mo Mummy, Thunder Empire) et 8 vidéos de jeux en MP4 | SharePoint, `Supporting files/` |
| F7 | Un tour de retours client (« Commets_ G2EA APP.docx », dossier « Feedback 752026 », fichier modifié le 07/05/2026) liste 11 points : visuels des cabinets, lecture auto de la vidéo Dragon Link, jeux manquants ou en double à Singapore, titres de 5 Dragons Collection, retrait de Bao Zhu Zhao Fu des cabinets MarsX, logo « A » en haut à gauche, regroupement par segment Link / Core / SAP, visuel d'accueil 5 Dragons | SharePoint, `Supporting files/Feedback 752026/` |
| F8 | Les points 4, 7, 9 et 10 des retours sont visibles en ligne (4 titres pour 5 Dragons Collection, Bao Zhu Zhao Fu absent du filtre MarsX, monogramme « A », segments LINK / SAP / CORE). Le point 2 ne l'est pas : Dragon Link passe toujours par un lecteur Vimeo intégré | Site en ligne vs retours client |
| F9 | Navigation : HOME / COUNTRIES / GAMES / CABINETS / CONTACT. En mobile, menu hamburger qui ouvre un panneau plein écran | Site, header (desktop et iPhone 13) |
| F10 | Accueil : logo Aristocrat Gaming, 4 gros boutons (Countries, Games, Cabinets, Contact) sur des illustrations de dragons. Le texte « The Home of the Dragons » n'apparaît pas en ligne | Site, / |
| F11 | Countries, « Select Country » : 8 pays (Philippines, Singapore, Macau, Malaysia, Vietnam, Cambodia, Sri Lanka, Korea) | Site, /countries |
| F12 | Page pays : filtre par cabinet (All / Baron / MarsX), jeux groupés par segment (LINK, SAP, CORE), lien « Back to Country List » | Site, /games/<pays> |
| F13 | Le catalogue change selon le pays : 8 jeux dans 6 pays, 7 à Macau (sans Dragon Cash), 5 en Korea. Le site suit le fichier Excel | Site, 8 pages pays + xlsx |
| F14 | Avec le filtre Baron : 6 jeux (3 en Korea). Avec le filtre MarsX : Dragon Link + Dragon Cash (Dragon Link seul à Macau) | Site, clic sur chaque filtre |
| F15 | Games, « Select Game » : 8 familles de jeux, chacune avec sa fiche | Site, /games |
| F16 | Fiche jeu : vidéo du jeu, puis GAMES (titres de la famille), HIGHLIGHTS, DENOM, CABINET, bouton CONTACT US et « Back to Game List » | Site, /game-family/* |
| F17 | Vidéos : 7 fiches lisent une vidéo hébergée sur Cloudflare R2 (r2.dev), 1 fiche (Dragon Link) utilise un lecteur Vimeo intégré | Site, inspection du DOM |
| F18 | Cabinets : 4 fiches (Baron, MarsX, MarsX Slim, MarsX Slant) avec visuel produit, texte et « KEY FEATURES » ; les textes MarsX et MarsX Slim reprennent l'Excel | Site, /cabinets-overview + xlsx, onglet Cabinets |
| F19 | Contact : siège à Macau, nouveaux bureaux à Manille « with the first dedicated showroom in the country », email marketing APAC, 2 adresses de bureau | Site, /contact |
| F20 | Construit sur Webflow (attribut `data-wf-site`, scripts servis par cdn.prod.website-files.com), langue `en` | Site, inspection du DOM |
| F21 | Pied de page : « ©2026 Aristocrat Technologies Philippines PTY LTD. » + Privacy Policy | Site, footer |
| F22 | CXS One Link (présent dans le wireframe) : non trouvé sur le site en ligne. QR code lié au site : non trouvé (ni sur le site, ni dans le dossier SharePoint du projet) | Site + SharePoint |
| F23 | Aucune bannière cookies ni pop-up à l'ouverture | Site, observation Playwright |

## 2. Ce qu'est le site, en langage simple

Un **catalogue produit interactif** des jeux et cabinets (machines) d'Aristocrat Gaming pour l'Asie. Le visiteur choisit son pays, filtre les jeux par cabinet, ouvre la fiche d'un jeu (vidéo + caractéristiques), puis consulte les cabinets ou contacte l'équipe commerciale. Le contenu est éditorial et le site ne vend rien en ligne.

- **Lien avec le salon G2E Asia : à vérifier.** « G2EA » figure dans le domaine, dans le nom du projet et dans celui du fichier Excel « G2EA 2026 Product guide ». En revanche, aucune source consultée ne dit explicitement que le site a servi sur le salon (pas de stand, de date, de QR code ni d'usage sur place). [HYPOTHÈSE : G2EA = G2E Asia, le salon professionnel du jeu. À confirmer par Thomas, comme l'usage réel du site sur place.]
- Le projet s'appelle « Product Brochure **App** », mais le livrable en ligne est un **site web responsive** et non une application à installer.

## 3. Comptes techniques

| Élément | Compte | Source |
|---|---|---|
| Pays | 8 | /countries, xlsx |
| Familles de jeux (fiches) | 8 | /games |
| Titres de jeux dans les fiches | 23 (4+2+2+2+2+2+7+2) | 8 fiches /game-family/* |
| Cabinets | 4 (Baron, MarsX, MarsX Slim, MarsX Slant) | /cabinets-overview |
| Filtres cabinet sur la page pays | All + 2 (Baron, MarsX) | /games/<pays> |
| Segments de jeux | 3 (LINK, SAP, CORE) | /games/<pays>, xlsx |
| Vidéos intégrées | 8 (1 par fiche jeu) | DOM, SharePoint `Videos/` (8 MP4) |
| Pages uniques | 21 : 5 pages fixes (accueil, countries, games, cabinets, contact) + 8 pages pays + 8 fiches jeux | crawl Playwright de tous les liens internes |
| Gabarits | 7 : 5 pages fixes + 2 gabarits dynamiques (page pays, fiche jeu) | déduit des URL et de la structure répétée |
| Combinaisons pays × cabinet | 8 pays × 3 vues (All / Baron / MarsX) = 24 vues de catalogue | déduit de F12 |

## 4. Parcours utilisateur (vérifié en ligne)

1. **Accueil** : logo + 4 boutons (Countries, Games, Cabinets, Contact).
2. **Countries** : choix d'un des 8 pays.
3. **Page pays** : jeux disponibles dans ce marché, groupés LINK / SAP / CORE. Filtre **All / Baron / MarsX** (le « Choose Baron or MarsX » du wireframe, réalisé sous forme de filtre plutôt que d'étape séparée).
4. **Fiche jeu** : vidéo, titres, highlights, dénominations, cabinets compatibles, puis « Contact us » ou « Back to Game List ».
5. Autres accès directs : **Games** (les 8 jeux, sans filtre pays), **Cabinets** (les 4 machines), **Contact**.

Le même parcours fonctionne en desktop et en mobile (menu hamburger, boutons empilés pleine largeur).

## 5. Visuels (`assets/aristocrat/`)

| Fichier | Format | Description |
|---|---|---|
| `aristocrat-home-desktop.jpg` | 1440×900 | Accueil desktop : logo Aristocrat Gaming, 4 boutons de navigation, illustrations de dragons |
| `aristocrat-countries-desktop.jpg` | 1440×1000 | « Select Country » : les 8 marchés asiatiques en boutons |
| `aristocrat-country-filter-desktop.jpg` | 1440×1100 | Page Philippines : filtre All / Baron / MarsX et jeux groupés LINK / SAP / CORE |
| `aristocrat-game-detail-desktop.jpg` | 1440×1959 | Fiche 5 Dragons Link complète : vidéo, titres, highlights, denom, cabinets, CTA |
| `aristocrat-cabinets-desktop.jpg` | 1440×1500 | Cabinets : fiches Baron et MarsX avec visuels produits et key features |
| `aristocrat-home-mobile.jpg` | 900×1532 | Accueil mobile (iPhone 13) : logo et boutons pleine largeur |
| `aristocrat-menu-mobile.jpg` | 900×1532 | Menu hamburger ouvert en mobile |
| `aristocrat-country-filter-mobile.jpg` | 900×1532 | Page Philippines en mobile : filtre par cabinet et segment LINK |
| `aristocrat-game-detail-mobile.jpg` | 900×3042 | Fiche 5 Dragons Link complète en mobile |

Écartés : la fiche Dragon Link (le lecteur Vimeo affichait une erreur en desktop et la marque Vimeo en mobile) et une vue du filtre MarsX. Aucun concurrent de TikTok n'est visible dans les visuels retenus.

## 6. Lien avec le brief TikTok (proposition)

| Besoin TikTok | Ce que montre Aristocrat G2EA |
|---|---|
| Démo produit interactive (projet 1) | Un catalogue produit interactif qui sert de démo : le visiteur explore le produit (jeux, vidéos, machines) au lieu de lire une brochure |
| Web mobile, sans app | Site web responsive, même parcours en mobile et en desktop, aucune installation |
| Parcours guidé en plusieurs étapes (projet 2) | Navigation en 3 niveaux : pays → cabinet → jeu, avec retours en arrière (« Back to… ») |
| Contenu qui change selon le contexte | Catalogue différent selon le marché (8, 7 ou 5 jeux) et selon le cabinet choisi |
| Vidéo au cœur de l'expérience | 1 vidéo par fiche jeu, comme les formats publicitaires vidéo à simuler |
| De la spec client au produit en ligne | Wireframe Excel du client (19 onglets) → site en ligne, après un tour de retours intégré |
| Usage sur salon / en présentation | **Non vérifié** : à confirmer par Thomas avant de l'écrire (voir §2) |

## 7. Points à signaler à Thomas (internes, hors case study)

- Le téléphone de Macau en ligne est « (853) 2872 277 », alors que l'Excel indique « (853) 2872 2777 » : il manque probablement un chiffre sur le site.
- Les 4 boutons « MORE INFO » de la page Cabinets pointent vers `#` (aucune action).
- En 1440×900, le pied de page chevauche le segment « CORE » de la page pays (le problème disparaît dans une fenêtre plus haute).
- Le retour client n°2 (lecture auto de la vidéo Dragon Link) ne semble pas appliqué : le lecteur Vimeo est toujours là.
- À confirmer : rôle exact de Sarani (design + développement Webflow + intégration ?), date de mise en ligne, usage réel sur le salon.
