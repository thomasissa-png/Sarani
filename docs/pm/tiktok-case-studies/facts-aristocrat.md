# Faits vérifiés : Aristocrat Gaming, G2E Asia 2026 (page 3/4)

> Matière brute pour la case study TikTok. Ce n'est pas la page. Collecte en cours.
> Date de collecte : 2026-12-14. Site : https://aristocratg2easia.com/

## 1. Faits vérifiés (avec source)

| # | Fait | Source |
|---|---|---|
| F1 | Titre de la page : « Aristocrat Gaming » | Site en ligne, balise title |
| F2 | Navigation principale : HOME / COUNTRIES / GAMES / CABINETS / CONTACT | Site en ligne, header |
| F3 | Mention de pied de page : « ©2026 Aristocrat Technologies Philippines PTY LTD. » + lien Privacy Policy | Site en ligne, footer |
| F4 | Thomas (fondateur) : « On a tout fait. » | Brief, propos de Thomas |
| F5 | Page Countries « Select Country » : 8 pays (Philippines, Singapore, Macau, Malaysia, Vietnam, Cambodia, Sri Lanka, Korea), chacun vers `/games/<pays>` | Site, /countries |
| F6 | Page Games « Select Game » : 8 familles de jeux (5 Dragons Collection, Lian Kai Xian Fu, Mo Mummy, Thunder Empire, 5 Dragons Link, Bao Zhu Zhao Fu Ignite, Dragon Link, Dragon Cash), chacune vers `/game-family/<jeu>` | Site, /games |
| F7 | Page pays : filtre par cabinet « All / Baron / MarsX » + regroupement par catégorie LINK / SAP / CORE + lien « Back to Country List » | Site, /games/philippines (et 7 autres) |
| F8 | Le catalogue varie selon le pays : 8 jeux pour 6 pays ; Macau = 7 (pas de Dragon Cash) ; Korea = 5 (Dragon Link, Thunder Empire, 5 Dragons Link, Bao Zhu Zhao Fu Ignite, Dragon Cash) | Site, crawl des 8 pages pays (filtre All) |
| F9 | Filtre Baron : 6 jeux (3 en Korea) ; filtre MarsX : Dragon Link + Dragon Cash (Dragon Link seul à Macau) | Site, clics sur les filtres |
| F10 | Fiche jeu : blocs GAMES (titres de la famille), HIGHLIGHTS, DENOM, CABINET, vidéo du jeu, bouton CONTACT US, « Back to Game List » | Site, /game-family/* |
| F11 | 23 titres au total dans les 8 familles (4+2+2+2+2+2+7+2) : ex. Dragon Link = Golden Century, Autumn Moon, Happy & Prosperous, Panda Magic, Spring Festival, Genghis Khan, Peace & Long Life | Site, 8 fiches jeux |
| F12 | Chaque fiche jeu intègre une vidéo : 7 en `<video>` hébergées sur un bucket Cloudflare R2 (r2.dev), 1 (Dragon Link) en embed Vimeo | Site, inspection DOM |
| F13 | Page Cabinets : 4 cabinets (Baron, MarsX, MarsX Slim, MarsX Slant) avec visuel produit, texte et « KEY FEATURES » ; boutons « MORE INFO » pointant vers `#` (aucune action observée au clic) | Site, /cabinets-overview |
| F14 | Page Contact : siège à Macau, nouveaux bureaux à Manille avec « the first dedicated showroom in the country », email MarketingAPAC@aristocrat.com, 2 adresses (Macau, Pasay City) | Site, /contact |
| F15 | Site construit sur Webflow (attribut `data-wf-site`, scripts servis par cdn.prod.website-files.com), langue `en` | Site, inspection DOM |
| F16 | Aucune mention de « CXS One Link » ni de QR code trouvée sur le site en ligne (prévue dans le wireframe, non publiée) | Site, recherche dans le HTML de /cabinets-overview + navigation |
| F17 | Accueil : logo Aristocrat Gaming, 4 gros boutons (Countries, Games, Cabinets, Contact), illustrations dragons / personnages ; aucun texte d'accroche visible (« The Home of the Dragons » du wireframe non visible en ligne) | Site, / |
| F18 | Pas de bannière cookies ni de pop-up à l'ouverture | Site, observation Playwright |

## 2. Ce qu'est le site (langage simple)

_En cours de vérification._

## 3. Comptes techniques

| Élément | Compte | Source |
|---|---|---|
| Pays | 8 | /countries |
| Familles de jeux (fiches) | 8 | /games |
| Titres de jeux listés dans les fiches | 23 | 8 fiches /game-family/* |
| Cabinets | 4 (Baron, MarsX, MarsX Slim, MarsX Slant) | /cabinets-overview |
| Filtres cabinet sur la page pays | 2 + « All » (Baron, MarsX) | /games/<pays> |
| Catégories de jeux | 3 (LINK, SAP, CORE) | /games/<pays> |
| Vidéos intégrées | 8 (1 par fiche jeu) | inspection DOM |
| Pages uniques | 21 (accueil, countries, games, cabinets, contact + 8 pages pays + 8 fiches jeux) | crawl Playwright de tous les liens internes |
| Gabarits | 5 pages statiques + 2 gabarits dynamiques (page pays, fiche jeu) | déduit de la structure des URL et du contenu identique par gabarit |

## 4. Parcours utilisateur

_En cours._

## 5. Visuels

_En cours._

## 6. Lien avec le brief TikTok (proposition)

_En cours._
