# Relecture finale : PDF « Case studies for TikTok » (4 pages)

> @reviewer, 2026-12-14. Lecture critique uniquement : aucun autre fichier n'a été modifié.
> Sources lues : `case-studies.html` (texte intégral), `preview-page1.png` à `preview-page4.png`, `facts-lego.md`, `facts-aristocrat.md`, `facts-bose.md`, historique Sony dans `project-context.md` (l. 296-298), assets `lego-affiches-codes-2-variantes.jpg` et `bose-new-featured-showcase-desktop.jpg` à pleine résolution.
> Vérification externe : AV Awards, catégorie Control and Management Technology of the Year, remportée par Sony TEOS 3.0 Workplace Solutions (édition 2022, jury indépendant ; source ISCVE). Le badge est exact, et l'absence d'année respecte la consigne.
> Format : `[P0/P1/P2] emplacement : texte actuel → correction proposée, raison`. P0 = erreur ou risque, P1 = nette amélioration, P2 = finition.

## Contrôles transverses (tout le document)

- Tirets cadratins, demi-cadratins et apostrophes droites : **0** (Grep sur le HTML). Toutes les apostrophes sont courbes. PASS.
- Emoji : 0. Chiffre commercial (prix, budget, CA) : 0. PASS.
- Anglais britannique : catalogue, colour, co-organiser, organisation absent. Aucune forme américaine trouvée. PASS.
- Concurrents de TikTok : aucun dans le texte ni dans les visuels lus, sauf **Netflix** (voir page 1). Revendeur Bose : aucun nom visible, et la capture « live » ne montre que « Discover the Bose range ». PASS.
- Mots « 2020 » : 0. PASS.

### Incohérences entre pages

| # | Sujet | Constat | Correction proposée |
|---|---|---|---|
| T1 | [P1] Le mot « screens » a 4 sens | Sony : « office screens » (écrans physiques) et « 30+ screens designed » (vues d'interface). LEGO : « 13 screens shown live » (visuels diffusés) et « 3 screen sizes » (formats d'appareil). Bose : « 3 screen sizes ». Un lecteur qui survole confond ces sens. | Réserver « screen » aux écrans physiques et aux tailles d'écran. Sony : « 30+ dashboard views » (ou « pages »). LEGO : « 13 screen designs played on the event's giant screens ». |
| T2 | [P1] Le mot « built » | Sony, Aristocrat et LEGO (dans le sous-titre « built them with LEGO's team ») disent « built ». Les en-têtes d'encadré alternent « What we built for » (Sony, Aristocrat) et « What we did for » (LEGO, Bose). Le lecteur remarquera la différence et se demandera ce qu'elle cache. | Un en-tête unique sur les 4 pages : « What we did for [client] ». Le verbe précis reste dans les lignes. |
| T3 | [P1] Colonne « Your brief » : libellés hétérogènes | Sony : « Ads Manager », LEGO : « Microsite », pour le même projet 2. « Switching scenarios », « Faithful simulation », « Platform rules » et « Clickable prototype » ne ressemblent pas à des mots du brief TikTok. Seule « Mobile demo » revient sur les 4 pages. | Choisir 6 ou 7 libellés tirés du brief et ne réutiliser qu'eux : « QR code entry », « Mobile ad formats », « Ads Manager microsite », « Guided flow », « Presenter Mode », « Mobile demo ». Toujours dans le même ordre : projet 1, puis projet 2. |
| T4 | [P1] La ligne « Mobile demo » est redondante sur LEGO et Bose | Elle répète une stat ou une autre ligne de la même page (voir pages 2 et 4). | Remplacer par une preuve distincte (proposée page par page). |
| T5 | [P2] Le surtitre (eyebrow) n'a pas la même structure partout | P1 : « Catégorie · contexte ». P2 : pas de séparateur. P3 : « Catégorie · Designed and built by Sarani », ce qui répète le H1. P4 : « Catégorie · 3 livrables ». | Même schéma partout : « Type de projet · ce qui a été livré ». Propositions page par page. |
| T6 | [P1] Le H1 n'a pas le même modèle partout | P1, P3 et P4 commencent par « We designed (and built) [client]'s… ». P2 est une accroche narrative qui ne dit pas ce que Sarani a fait. | Aligner P2 (voir page 2). |
| T7 | [P2] L'encadré de droite change de nature à chaque page | P1 : citation. P2 : image. P3 : liste à puces. P4 : image. Si la citation de Carl est retirée, la page 1 n'aura plus d'encadré. | Viser image + légende courte sur les 4 pages (voir P3). |
| T8 | [P2] Blanc en bas de page inégal | L'espace entre le bloc du bas et le pied de page fait environ 5 mm en P1, contre environ 10 mm en P3 et P4. | Augmenter légèrement la hauteur du hero en P3 et P4, ou la marge du bloc `.bottom`, pour égaliser. |

---

## Page 1 : Sony

Lien avec le brief : **clair**. C'est la page la plus forte (dashboard dense, award, mobile). Citation de Carl : non commentée, comme demandé.

- [P1] H1 (l. 246) : « We designed and built Sony’s workplace software » → « We designed and built the interface of Sony’s workplace software, from web dashboard to mobile app ». Ou bien garder le H1 et assumer l'écart. Raison : le sous-titre limite le périmètre à « what users see and click ». Le journal de production (project-context l. 297) précise d'ailleurs que « le fait confirmé porte sur les interfaces, pas le back-end ». Le H1, que TikTok lira en premier, revendique donc plus que le sous-titre. À arbitrer par Thomas, qui a validé ce titre.
- [P1] Note de l'award (l. 273) : « Sony won it with the dashboard Sarani designed and built. » → « Sony won it with this software, whose dashboard Sarani designed and built. » Raison : selon les sources externes, le prix récompense la solution TEOS dans son ensemble, pas le dashboard seul. Cette formulation garde la demande de Thomas (dire clairement que Sony a gagné grâce à Sarani) sans attribuer à Sarani tout le produit primé.
- [P2] Sous-titre (l. 247) : « designed and developed » → « designed and built ». Raison : le reste de la page et le document entier disent « built ». Deux verbes pour la même idée.
- [P0] Stat 3, sous-texte (l. 329) : « Including Netflix, … » → retirer Netflix ou le remplacer (par exemple « Including LEGO, Siemens, Nestlé and Mango »). Raison : Netflix vend de la publicité (offre avec pub) et concurrente TikTok sur les budgets des annonceurs et sur le temps d'écran. Cela contredit la règle « zéro concurrent ». Décision à faire valider par Thomas, mais le risque est réel devant une équipe marketing TikTok.
- [P1] Stat 1 (l. 317-318) : « 30+ screens designed and built for the control dashboard » → « 30+ dashboard views designed and built ». Raison : voir T1. Le sous-titre parle d'« office screens » trois lignes plus haut, donc « screens » se lit d'abord comme des écrans physiques.
- [P2] Stat 3 (l. 328) : « companies use the software today » → « companies use the software ». Raison : « today » date l'affirmation sans source datée. Source interne : teos.solutions (l. 298).
- [P1] Encadré, ligne Presenter Mode (l. 341) : « A live list of connected devices: on/off status, remote control » → « Remote control of what each screen shows, live, from one dashboard ». Raison : une liste d'appareils avec leur statut ne ressemble pas à un Presenter Mode. Ce qui s'en rapproche, c'est de piloter à distance ce que les écrans affichent. Ce fait figure déjà dans le sous-titre (« what each screen shows »).
- [P2] Encadré, ligne Ads Manager (l. 338) : « A dense web dashboard » → « A data-heavy web dashboard ». Raison : « dense » peut se lire comme « surchargé ».
- [P2] Encadré, ligne Reporting (l. 340) : « and a PDF export ». Raison : l'export PDF n'est ni visible dans les vignettes (illisibles à l'impression), ni sourcé dans les fiches. Le garder seulement si Thomas le confirme.
- [P2] Légende du téléphone (l. 312) : « Mobile app » est la seule légende sans « titre : description ». Proposer « Mobile app: sign-in, then the same controls ». Raison : homogénéité avec la légende de gauche. Le visuel (un écran de connexion) prouve peu : si une autre capture mobile sans micro-texte à risque existe, la préférer.
- [P2] Vignettes de droite (l. 296-307) : leur contenu est illisible à l'impression (environ 30 mm de large). Acceptable comme ambiance, mais la ligne « Reporting » de l'encadré s'appuie sur une vignette qu'on ne peut pas lire. Option : agrandir la vignette Statistics, ou recadrer plus serré sur le graphique.

## Page 2 : LEGO

Lien avec le brief : **le plus direct des 4** (QR code vers téléphone, parcours guidé, écrans live). Mais deux affirmations clés reposent sur des faits mal raccordés.

### Occurrences de « site » à remplacer (4 visibles)

| Ligne | Texte actuel | Proposition |
|---|---|---|
| l. 374 (eyebrow) | « Campaign website, QR-coded print and live event screens » | « Campaign sign-up platform · QR-coded print and live event screens » |
| l. 376 (sous-titre) | « designed the campaign site and its landing pages » | « designed the campaign's sign-up platform » |
| l. 408 (stat 2) | « screen sizes for the sign-up site » | « screen sizes for the sign-up platform » |
| l. 424 (encadré) | « A sign-up site, designed for every screen » | « A sign-up platform, designed for every screen size » |

Terme recommandé : « sign-up platform ». Il reprend « sign-up », déjà employé 6 fois sur la page, et le fichier Figma s'appelle « Registration page ». Attention : « platform » sert déjà en page 4 (« another company's platform »). Cela reste acceptable, car le sens diffère. Sinon, « registration platform ».

### Corrections

- [P0] H1 (l. 375) : « From QR codes on print to 250+ teams on the Champs-Élysées » → « We designed LEGO’s tournament sign-up platform, from in-store QR code to 250+ teams on the Champs-Élysées ». Raison : le H1 actuel suggère que les QR codes imprimés ont amené les 250+ équipes. Or les 19 affiches (asset vérifié) sont celles de **La Chasse au Patrimoine du Comité Champs-Élysées** : le logo LEGO n'y figure pas, et leur QR code mène à une chasse au trésor (« explore les Champs-Élysées, gagne de nombreux cadeaux »), pas à l'inscription au tournoi. Seul le roll-up en magasin (« Participez ici ») menait à l'inscription. Le H1 corrigé reprend aussi le modèle des autres pages (T6).
- [P0] Stat 1 (l. 402-404) : « 19 QR-coded posters, one code each » et « One scan from the street to the phone. Plus an in-store roll-up opening the sign-up. » → « 19 QR-coded posters for the event's heritage hunt, each with its own hunt code » et « One scan from the street to the phone. An in-store roll-up opened the tournament sign-up. » Raison : à pleine résolution, les deux QR codes du panneau sont très proches et peut-être identiques (impossible de trancher à l'œil). Ce qui change, c'est le code à 4 chiffres (0133 et 0046). « One code each » laisse croire à 19 QR codes distincts. Si les 19 QR sont réellement différents, garder la formulation mais le vérifier en scannant 2 affiches. Le rattachement à la chasse doit apparaître dans la stat elle-même, pas seulement dans la légende du panneau.
- [P0] Stat 2 (l. 407-409) : « 3 / Desktop, tablet and mobile » → à confirmer. Raison : `facts-lego.md` §1.3 et §4 indiquent « gabarits mobile et tablette : non trouvés », et la page ne montre que desktop et mobile. Les 3 tailles ont été confirmées par Thomas pour Bose, pas pour LEGO. Si le Figma « Lego-Registration-page » ne contient pas de cadre tablette, écrire « 2 ».
- [P0] Sous-titre (l. 376) : « built them with LEGO’s team » → à confirmer, sinon « and delivered them to LEGO’s team ». Raison : `facts-lego.md` §1.2 dit « Développement du site : non trouvé » et recommande « designed », pas « built », tant que Thomas n'a pas confirmé. Cette confirmation ne figure pas dans la liste des décisions.
- [P1] Sous-titre (l. 376) : « the campaign site and its landing pages » → « the campaign's sign-up platform ». Raison : le livrable compte 2 pages. « Site + landing pages » laisse croire à un périmètre plus large.
- [P1] Légende gauche (l. 396) : « the QR code in store opens the sign-up page, on desktop and mobile » → « the in-store QR code opens the sign-up page (shown on desktop and mobile) ». Raison : un QR code s'ouvre sur un téléphone, jamais sur un ordinateur. En l'état, la phrase est illogique.
- [P1] Encadré, ligne Presenter Mode (l. 426) : « 13 screens shown live, round after round » → « 13 screen designs played on the event's giant screens, round after round ». Raison : voir T1. Surtout, **aucun visuel de ces écrans n'apparaît** alors qu'ils sont cités dans le surtitre, le sous-titre et l'encadré. Le montage `lego-ecrans-evenement-sequence.jpg` existe : le placer en petit sous la photo aérienne, ou à la place du roll-up si le roll-up passe dans le panneau.
- [P1] Encadré, ligne Mobile demo (l. 427) : « The sign-up page recomposed for the phone » → libellé « Vertical formats », texte « Key visual delivered in 9:16 with a safe zone, for phone screens ». Raison : la ligne répète « Microsite » et la stat 2 (T4). Le key visual 1080x1920 avec safe zone (`facts-lego.md` §3.4) est la preuve la plus « TikTok » du dossier, et elle n'est pas utilisée.
- [P2] Panneau (l. 433) : « for the heritage hunt run by the Comité Champs-Élysées » → « for the heritage treasure hunt run by the Comité Champs-Élysées ». Raison : « heritage hunt » seul est peu clair pour un lecteur anglophone.
- [P2] Visuels : tous les textes des captures sont en français (« Tic-tac ! Il vous reste… », « Participez ici »). Ajouter « (in French) » à la fin de la légende gauche. Raison : cela évite que le lecteur pense à une erreur.
- [P2] Visuels : « 256 équipes » est lisible dans les deux captures, et la stat dit « 250+ ». Pas de contradiction, mais `facts-lego.md` signale 3 chiffres (250+, 256, 232). Garder 250+, qui reste vrai quel que soit le chiffre final.
- [P2] En-tête : le logo LEGO (carré rouge de 8,4 mm) pèse visuellement le double des logos Sony et Bose. Le réduire à environ 7 mm.

## Page 3 : Aristocrat

Lien avec le brief : **correct** (démo produit explorable, mobile, sans installation). La page répète en revanche la même idée 4 fois, et le mot « games » y désigne deux choses différentes.

- [P1] Redondance « designed and built » (l. 459, 460, 461, 536) : le surtitre « Designed and built by Sarani », le H1 « We designed and built », le sous-titre « Sarani designed and built the whole site » et la puce « The whole site built, and live » disent la même chose. → Surtitre : « Interactive product catalogue · Web, desktop and mobile ». Sous-titre : supprimer la dernière phrase, ou la remplacer par « The site is live. »
- [P1] Sous-titre (l. 461) : « presents its gaming machines to casino operators in 8 Asian countries » → « presents its games and machines across 8 Asian markets ». Raison : (1) « casino operators » n'est pas sourcé : `facts-aristocrat.md` §2 laisse le public et l'usage sur salon en hypothèse ; (2) le catalogue présente surtout des jeux (8 fiches), les machines n'en sont qu'une partie ; (3) « casino » devant une équipe TikTok, dont la politique publicitaire encadre strictement les jeux d'argent, n'apporte rien et peut gêner. L'inclusion d'Aristocrat n'est pas remise en cause, seule la formulation l'est.
- [P1] « games » au double sens : la stat 1 (l. 506) parle de « 8, 7 or 5 games » (familles de jeux), alors que la stat 3 (l. 516) dit « 23 games ». Le lecteur voit 8 pages jeux, puis 23 jeux. → Stat 3, sous-texte : « 23 game titles in 8 game families, and 4 machines. »
- [P1] Ordre de lecture des étapes : « Step 1 » est dans la vignette du milieu à droite, « Step 2 » sous le laptop à gauche, « Step 3 » sous le téléphone, et « Home » (non numérotée) est en haut à droite. L'œil fait un zigzag. → Soit retirer les numéros (« Choose a country », « The country's games, filtered by machine », « The game page, on mobile »), soit mettre la vignette Countries en haut de la colonne. Raison : Sony n'a pas de numérotation, donc la structure diverge aussi.
- [P1] Encadré, ligne Guided flow (l. 526) : « Three steps: country, machine, game » → « Three steps: country, then games filtered by machine, then the game page, with a way back at each ». Raison : sur le site, la machine est un filtre et non une étape (`facts-aristocrat.md` §4). Les légendes de la page la décrivent d'ailleurs comme un filtre : l'encadré contredit les légendes.
- [P1] Encadré, ligne Video ad formats (l. 528) : « A video at the top of every game page » → libellé « Video-led demo », texte « Each game opens on its video, on desktop and mobile ». Raison : une vidéo produit en haut d'une page ne simule pas un format publicitaire. Un lecteur TikTok le verra tout de suite.
- [P2] Encadré, ligne Switching scenarios (l. 527) : ce libellé est du jargon. → « Content per scenario » ou « Scenario switching », seulement si le brief TikTok emploie ce terme. Sinon : « Content that adapts ».
- [P1] Panneau « What we delivered » (l. 533-540) : 4 puces sur 5 répètent la page (desktop et mobile, site live, 8 pays, 8 vidéos). « One navigation for every screen » est flou. → Remplacer la liste par un visuel, par exemple `aristocrat-menu-mobile.jpg` ou `aristocrat-home-mobile.jpg`, avec la légende « The mobile menu: every section one tap away ». Raison : P2 et P4 ont une image, et le mobile est central dans le brief (T7).
- [P2] Puce « 8 game videos built in » → « 8 game videos embedded ». Raison : « built » peut faire croire que Sarani a produit les vidéos, alors qu'Aristocrat les a fournies (`facts-aristocrat.md` F6).
- [P2] Stats : deux « 8 » sur la même ligne (8 countries, 8 videos). → Stat 3 : « 24 catalogue views », sous-texte « 8 countries × 3 machine filters, each showing different games ». Source : `facts-aristocrat.md` §3. Raison : c'est une meilleure preuve de « contenu qui change selon le scénario », un point central pour le microsite Ads Manager.

## Page 4 : Bose

Lien avec le brief : **le plus fragile**, mais l'angle « designed inside another platform's interface » est juste. Plusieurs formulations mélangent deux projets Bose distincts.

- [P0] Encadré, ligne Clickable prototype (l. 614) : « Interactive prototype, reviewed by Bose’s Creative Director » → « An interactive prototype of a new product landing page, reviewed by Bose’s Creative Director ». Raison : d'après `facts-bose.md` §B, la revue par la Creative Director portait sur le prototype de la landing page home cinema (projet d'avril 2026), et non sur la vitrine montrée dans la page. En l'état, le lecteur rattache la revue aux visuels affichés.
- [P1] Sous-titre (l. 568) : « with production-ready visuals and an interactive prototype » → « then delivered the production-ready visuals and an interactive prototype ». Même raison : ce sont deux livrables, pas une seule pièce.
- [P1] H1 (l. 567) : « every category, every colour, every screen size » → « every category, its colour collections, every screen size ». Raison : 7 coloris apparaissent dans les livraisons, mais seules 4 pages couleur figurent dans la version finale (la stat 1 dit d'ailleurs « 4 colour pages »). « Every colour » est une exagération vérifiable.
- [P1] Sous-titre (l. 568) : « Bose presents its whole range » → « Bose presents its range ». Raison : « whole » n'est pas sourcé. La vitrine couvre 5 catégories.
- [P1] Stat 3 (l. 600-602) : « 5 European markets / Bose visuals adapted for each market, on desktop and mobile » → « 5 European markets / Beyond this showcase, Bose visuals adapted for other retail platforms in Europe ». Raison : (1) ces 5 marchés viennent d'autres projets que la vitrine présentée (qui ne couvre que le Royaume-Uni), et la page ne le dit pas ; (2) « on desktop and mobile » est faux pour au moins un marché : aux Pays-Bas, les livrables existent en un seul format (`facts-bose.md` §D).
- [P1] Stat 2 (l. 597) et encadré, ligne Platform rules (l. 612) : le même texte « No scripts, no custom fonts, a fixed menu » apparaît deux fois, à 6 lignes d'écart. → Stat 2, sous-texte : « Desktop, tablet and mobile, each laid out separately. » L'encadré garde les règles.
- [P1] « a fixed menu » (l. 597 et 612) → « a menu set by the platform ». Raison : « fixed » se lit comme « collant » (sticky), alors que la vraie contrainte est que le menu est imposé par la plateforme hôte.
- [P1] Encadré, ligne Mobile demo (l. 615) : « The same page recomposed for the phone » répète la légende et la stat 2 (T4). → Libellé « Feasibility check », texte « What the platform allows, tested point by point before design ». Source : `facts-bose.md` §B, analyse de faisabilité. Raison : c'est exactement la compétence qu'il faut pour simuler fidèlement l'interface d'Ads Manager.
- [P1] Hero, légende « One page, three screens » (l. 585) : le desktop montre la grille des catégories (recadrage `object-position: 0 92.9%`), tandis que la tablette et le mobile montrent le bandeau photo et le danseur. Le lecteur voit trois pages différentes. → Recadrer le desktop sur la même section que la tablette et le mobile, ou écrire « The brand page, designed for desktop, tablet and mobile ».
- [P1] Vocabulaire : « product showcase » (H1, eyebrow), « brand page » (légende), « showcase » (panneau), « New & Featured page » (panneau). → Un seul terme pour l'ensemble : « showcase ». « page » sert uniquement pour une page précise. Légende : « the showcase home page as we designed it… ».
- [P2] Stat 2 (l. 596) : « screen sizes, each one designed » → « screen sizes, each designed in full ». Raison : la formulation actuelle sonne comme une traduction.
- [P2] Panneau « The live showcase » (l. 619-621) : la capture est minuscule et la colonne de navigation illisible. Le texte « Take the party to the max. » est rogné par la bordure. Le sous-texte répète la ligne « Product demo » de l'encadré. → Recadrer sur la navigation de gauche (« Explore New & Featured » et ses 4 couleurs), qui prouve « browse by category or colour ». Légende : « Live today: browse by category, or by one of the 4 colour collections. »
- [P2] Surtitre (l. 566) : « Design, interactive prototype, production-ready visuals » → « Design, prototype and web-ready visuals ». Raison : c'est plus court, et « production-ready » relève du jargon d'agence.

---

## Note globale, du point de vue de TikTok : 7/10

Le document répond bien à la question « Sarani peut-il gérer notre sujet techniquement ? » : la page Sony (dashboard dense, award, mobile) et la page LEGO (QR code vers téléphone, parcours guidé, écrans live) sont convaincantes en 20 secondes. Visuellement, c'est propre et homogène : même gabarit, mockups soignés, aucun signe de mise en page « template IA ». Trois choses retiennent la note :
1. des liens de cause à effet ou de périmètre qu'un lecteur attentif peut démonter (affiches LEGO, prototype Bose, 5 marchés Bose) ;
2. des correspondances forcées dans 3 encadrés sur 4 ;
3. un vocabulaire qui flotte : « screens », « site/page/platform », « games ».

Avec les P0 et P1 corrigés, le document peut viser 8,5/10.

## Les 3 corrections qui comptent le plus

1. **LEGO, H1 et stat 1 (P0).** Les 19 affiches viennent de la chasse au patrimoine du Comité : sans logo LEGO, elles ne mènent pas à l'inscription. Le H1 actuel laisse croire que ces QR codes ont amené les 250+ équipes. Réécrire le H1 autour de la sign-up platform et du roll-up en magasin, et rattacher les affiches à la chasse dans la stat elle-même. Confirmer au passage « 3 screen sizes » et « built with LEGO's team », deux affirmations absentes des faits.
2. **Bose : séparer les projets (P0/P1).** La revue par la Creative Director concerne une autre landing page, et les « 5 European markets » relèvent d'autres plateformes. Il faut aussi retirer « every colour » et « whole range ». La page doit montrer une seule vitrine, et dire honnêtement ce qui vient d'ailleurs.
3. **Encadrés « Why it's relevant » : des libellés tirés du brief TikTok, plus aucune ligne forcée ou redondante (P1).** Remplacer les correspondances forcées (Presenter Mode chez Sony, Video ad formats chez Aristocrat, Mobile demo chez LEGO et Bose) par les preuves inutilisées les plus « TikTok » : key visual 9:16 avec safe zone (LEGO), 24 vues de catalogue selon le scénario (Aristocrat), analyse de faisabilité dans l'interface d'un tiers (Bose).

À trancher par Thomas en plus : **Netflix** dans la liste des clients Sony. C'est un acteur publicitaire qui concurrence TikTok sur les budgets des annonceurs, donc à retirer à mon avis (P0).

Sources externes : [ISCVE, AV Awards 2022](https://iscve.org.uk/highlights-from-the-av-awards-2022-at-evolution-london/) ; [Sony Pro, Siemens et TEOS](https://pro.sony/en_CZ/press/siemens-selects-transform-workplace-av).
