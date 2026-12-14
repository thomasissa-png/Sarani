# Prototype Figma Bose : inventaire des écrans

Source : prototype Figma public fourni par le fondateur (fichier rTJcZbi57aEbWOf4fRjOMz), capturé le 2026-12-14 avec Playwright (rendu à densité 2x, puis redimensionné).

## Nombre total d'écrans du prototype

**3 écrans au total**, tous de la même page (page de marque Bose) déclinée en 3 formats :

| Format | Écrans | Taille native dans Figma | node-id |
|---|---|---|---|
| Desktop | 1 | 1366 x 2519 px | 1385-3140 |
| Tablette | 1 | 768 x 3094 px | 1385-3173 |
| Mobile | 1 | 375 x 1465 px | 1385-3206 |

Vérifications faites :
- Navigation flèche droite depuis le début du prototype : 3 écrans, puis fin (pas de boucle, pas d'autre écran).
- Clic sur chaque bouton « SHOP NOW », sur les vignettes, la vidéo et le logo : aucun ne mène à un autre écran (les boutons ont seulement un état au survol). Ils renvoient probablement vers le site en ligne, hors prototype.
- Pages Figma 0-2, 0-3, 0-4, 1-2 : vides ou inexistantes.
- Conclusion : le prototype ne contient **ni page catégorie, ni page couleur, ni landing home cinéma dédiée**. Ces univers existent uniquement sous forme de blocs sur la page de marque.

## Fichiers livrés

| Fichier | Taille | Contenu | Retouche |
|---|---|---|---|
| figma-bose-brand-page-desktop.jpg | 1440 x 2655 | Page de marque complète : bandeau logo Bose, 4 visuels lifestyle, vidéo d'ambiance, bloc « New & Featured » (NME Bose x Cloonee), puis 4 blocs catégories : Headphones & Earbuds, Portable Speakers, Portable PA, Home Cinema | Mention du revendeur masquée (voir plus bas) |
| figma-bose-brand-page-tablet.jpg | 900 x 3626 | Même page en version tablette, blocs catégories en pleine largeur l'un sous l'autre | Idem |
| figma-bose-brand-page-mobile.jpg | 750 x 2930 | Même page en version mobile, blocs empilés, boutons agrandis | Idem |

Page entière capturée en une seule fois (fenêtre de navigateur plus haute que l'écran), donc sans raccord visible. Aucune interface Figma visible. Le bloc vidéo montre sa première image.

## Retouche appliquée (les 3 fichiers)

Le bloc « New & Featured » contenait une ligne « (exclusive at + nom du revendeur) » sous « NME Bose x Cloonee ». Cette ligne a été recouverte par un aplat de la couleur exacte du fond du bloc (RVB 69, 32, 0, fond uni vérifié). Résultat propre, sans trace : seul un léger espace supplémentaire subsiste entre « NME Bose x Cloonee » et le bouton.

Aucune autre mention du revendeur (logo, en-tête, texte) n'apparaît dans les écrans : l'en-tête est uniquement le logo Bose. Aucun écran écarté.

## Écart par rapport à la consigne de nommage

Le prototype a un format tablette : il est livré en `-tablet.jpg` (900 px de large, plafond mobile appliqué), le format n'étant ni desktop ni mobile.
