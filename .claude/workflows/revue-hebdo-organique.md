# Workflow : revue hebdomadaire organique (Claude × Grok)

> Fiche workflow, pas un agent. La **session principale** est le chef de projet : elle déroule ce flux, invoque les agents spécialisés au bon moment et reste responsable du résultat. Source : fusion de « Workflow Revue hebdomadaire SEO/GEO v1.1 » et « Claude × Grok Revue hebdomadaire v2.0 » (Thomas, 2026-12-06), adaptée au framework.

## 0. Mission, rôles, règles d'or

**Mission** : faire progresser chaque semaine l'audience organique qualifiée (SEO, GEO, réseaux sociaux, autorité) ET la qualité du système (stratégie, création, méthodes, autonomie). La revue est un cycle de décision et d'exécution, pas un rapport.

| Acteur | Rôle |
|---|---|
| Claude (session principale + agents) | Pilote la revue et la stratégie. SEO/GEO de bout en bout. **Prépare les posts** (textes + visuels finaux). Mesure, décide, contrôle la qualité, consolide. |
| Grok (agents Grok) | Opérationnel : **publie** les posts validés, **gère commentaires et interactions**, **envoie les emails de partenariat** validés (stratégie SEO/autorité) et suit les réponses, **demande l'indexation** des pages dans Google Search Console (et Bing si utile), **exécute ce que les robots de Claude ne peuvent pas** (sites, plateformes ou interfaces qui bloquent Claude). Collecte stats sociales et retours terrain, challenge la stratégie, critique posts et emails de Claude. |
| Thomas | Exigences, interdits, autorisations, arbitrages hors délégation. Reçoit une synthèse courte. |

Agents mobilisés par la session principale : @data-analyst (mesures), @seo, @geo, @social (stratégie et posts), @copywriter (textes), @design (visuels), @reviewer (arbitrage de désaccords). Jamais @legal en routine : seulement si un contenu soulève un risque précis.

**Règles d'or** (non négociables) :
1. Zéro donnée inventée : distinguer « zéro mesuré », « indisponible », « non applicable », « incomplet ».
2. Une seule source de vérité : le **dossier Drive organique** du projet (Grok ne lit pas GitHub). Pas de doublon, pas de nouveau fichier si un existant convient.
3. Ne jamais simuler Grok : ni sa réponse, ni sa validation, ni sa lecture d'un document. Pas de relais reçu = étape « en attente Grok », écrite comme telle.
4. Une action proposée n'est pas une action réalisée. Statuts : à faire / en cours / à valider / réalisé et vérifié / bloqué.
5. Qualité, crédibilité et règles de Thomas avant volume, portée ou viralité.
6. Pas de bruit : détails dans le Drive, jamais recopiés dans la revue.

## 1. Dossier Drive organique (structure fixe)

Nom : `ORGA-<projet>` dans le Drive de Thomas. Créé à la mise en place (§ 7), puis jamais recréé. Trois ensembles d'information, une zone par écrivain :

```
ORGA-<projet>/
├─ 00-LISEZMOI.md          règles du dossier, « Prochaine revue » (date, heure UTC, semaine AAAA-Wss),
│                          versions actives, qui écrit où
├─ 01-Referentiel/         exigences de Thomas, stratégie et playbook (SEO/GEO + social),
│                          fiche de ton (traits + exemples à imiter et à éviter, par plateforme),
│                          Test du lecteur, cartographie de couverture, infos de référence de la marque,
│                          registre robots/IA, jeu de 20-30 requêtes IA
├─ 02-Pilotage/            calendrier éditorial (4 sem. glissantes min.), plan d'actions (ID, P0-P2,
│                          statut, preuve), tableau de bord (indicateurs datés + sources), collaborations
├─ 03-Production/AAAA-Wss/ posts de la semaine : texte final + visuel final + statut qualité
├─ 04-Relais/
│  ├─ claude-vers-grok/    écrit UNIQUEMENT par Claude (AAAA-Wss.md)
│  └─ grok-vers-claude/    écrit UNIQUEMENT par Grok : AAAA-Wss-donnees.md + AAAA-Wss-diagnostic.md
└─ 05-Journal/             une entrée par revue : bilan, décisions, preuves, enseignements, méthodes
```

Écriture concurrente interdite : chacun écrit dans sa zone ; Claude consolide dans 01, 02, 03 et 05. `AAAA-Wss` = semaine ISO **de la revue Claude** (celle affichée dans « Prochaine revue »), même pour un dépôt de Grok la veille.

## 2. Accès aux données (Claude mesure lui-même)

| Source | Accès |
|---|---|
| Google Search Console | Compte de service `.json` dans le **même dossier Drive que `_Cles-API.md`** (chercher ce titre, puis lister son dossier parent) |
| Bing Webmaster Tools | Variable d'environnement `BING_WEBMASTER_API_KEY` ; sinon `_Cles-API.md` (Drive, dossier outils) |
| Umami | Variable d'environnement `UMAMI_API_KEY` (+ `NEXT_PUBLIC_UMAMI_WEBSITE_ID`), présente dans les sessions |
| Stats sociales, commentaires, retours terrain | Export de Grok dans `04-Relais/grok-vers-claude/` |
| Tests IA | Jeu de requêtes de `01-Referentiel/` : API avec recherche web quand une clé existe (OpenAI, Anthropic, Gemini, Perplexity) ; tests Grok exécutés par Grok ; plateforme sans accès = « indisponible » |

Lire un secret au moment de l'appel, **ne jamais recopier une valeur** dans le repo, le Drive, un relais, le chat ou un log. Le `.json` Search Console est téléchargé dans le scratchpad de la session (hors repo) et supprimé en fin de session. Accès manquant ou Claude bloqué (robots, pare-feu, connexion, interface sans API) : l'ajouter à § Demandes à Grok du relais Claude (action précise, URL, preuve attendue), donnée « indisponible » ou action « en attente Grok » d'ici là, jamais estimée ni déclarée faite.

**Flux de données (les sous-agents n'ont ni Bash ni Drive).** La session principale fait seule les appels API et les échanges Drive : elle dépose extraits et documents utiles dans `<scratchpad>/orga/AAAA-Wss/` (hors repo), puis passe des chemins locaux aux agents, qui écrivent leurs livrables au même endroit. Elle les relit, puis les publie dans le Drive. Visuels : @design produit en SVG/HTML, la session principale rend le PNG à la taille finale (Playwright), contrôle le rendu mobile, puis le dépose dans `03-Production/`.

## 3. Calendrier de la semaine (asynchrone, sans attente)

| Moment | Qui | Quoi |
|---|---|---|
| Au plus tard 12 h avant la revue | Grok | Dépose `AAAA-Wss-donnees.md` (stats sociales 7 j et 28 j, posts publiés avec liens, commentaires notables, incidents, opportunités) et, à part, `AAAA-Wss-diagnostic.md` |
| J (heure de reset du quota hebdo + 30 min) | Claude | Revue complète (§ 4), tâche planifiée créée à la mise en place |
| J+1 | Grok | Ouvre le `-donnees.md` de la semaine suivante (celle de « Prochaine revue ») avec § Critiques des posts soumis ; il complète les données avant la revue |
| J+2 | Claude | Passe courte sur ce § Critiques : posts refusés → corrections → nouvelle soumission ; accords reportés en « validé » dans `03-Production` ; demandes de Grok traitées. Rien à traiter → fin en une ligne |
| Continu | Grok | Publie aux dates prévues les posts qu'il a acceptés (son accord écrit dans son relais vaut validation), gère commentaires et interactions selon la méthode active, envoie les emails de partenariat validés et leurs relances, traite § À indexer et § Demandes à Grok sous 48 h |

## 4. La revue en 7 étapes

Chaque étape a un résultat vérifiable avant de passer à la suivante. Un blocage n'arrête pas les travaux indépendants : on garde le statut réel de l'étape.

**1. Reprendre.** `Brief compris` + `Plan`. Lire : dernière entrée de `05-Journal`, `AAAA-Wss-donnees.md` de Grok (PAS encore son diagnostic), plan d'actions ouvert, versions actives de `01-Referentiel`. Écrire l'accusé de réception (références lues + statut) en tête de `claude-vers-grok/AAAA-Wss.md`. Relais Grok absent → le noter, continuer avec les données propres à Claude.

**2. Mesurer.** La session principale extrait GSC, Bing, Umami et exécute les tests IA (sous-ensemble prioritaire du jeu de requêtes ; jeu complet à la dernière revue du mois) ; @data-analyst + @seo analysent ces extraits (7 j vs 7 j précédents, 28 j vs 28 j précédents, fenêtres comparables, délais de remontée). Stats sociales depuis `AAAA-Wss-donnees.md` de Grok. Prévu/réalisé : chaque engagement de la semaine passée → réalisé/non réalisé + preuve (URL, commit, capture). Tableau de bord mis à jour : source, période, valeur, comparaison, commentaire si variation significative. Petits échantillons signalés, médiane si valeurs atypiques.

**3. Diagnostiquer et se challenger.** Claude écrit son diagnostic dans le journal **avant** d'ouvrir `AAAA-Wss-diagnostic.md` de Grok : forces, problèmes, hypothèses causales, opportunités. Puis confrontation : accords, désaccords (tranchés par les preuves, la valeur pour l'audience et l'objectif), objections utiles conservées. Questions clés : quelle preuve établit ce qui a marché ? Progressons-nous par efficacité ou seulement par volume ? Qu'aurions-nous dû mieux faire, chacun ? Distinguer faits, hypothèses, décisions. Pas de changement de fond sur une fluctuation isolée. Contrôle santé : SEO technique rapide (indexation, sitemaps, robots, erreurs, CWV), cohérence des informations publiques (site, profils, données structurées, réponses IA) et patrimoine en rotation (pages stratégiques et en régression chaque semaine, le reste mensuellement).

**4. Décider.** 3 priorités P1 (5 maximum) hors P0, chacune : décision (conserver / arrêter / amplifier / améliorer / tester), preuve, modification concrète, responsable (Claude, Grok ou Thomas), échéance, critère de réussite, date de réévaluation. Actions ouvertes réévaluées avant d'en ajouter ; aucun retard reporté en silence. Expérimentations : 2-3 actives maximum, chacune avec hypothèse, variable unique, référence, métrique, durée, règle de décision. Pas de quota à remplir.

**5. Appliquer et produire.** Répercuter les décisions dans ce qui sert réellement à produire (stratégie, cartographie, calendrier, briefs, prompts, templates visuels, méthode de commentaires) AVANT de créer. Puis :
- Calendrier prolongé à 4 semaines glissantes ; **7 prochains jours produits** : @social + @copywriter pour les textes finaux, @design pour les visuels réellement réalisés (une description de visuel n'est pas un visuel), déposés dans `03-Production/AAAA-Wss/`.
- SEO/GEO : corrections et contenus du site autorisés appliqués (commit + déploiement par la chaîne existante), maillage dans les deux sens, IndexNow et sitemap si configurés, vérification du rendu réel en ligne. URL nouvelles ou modifiées listées dans § À indexer du relais (Grok demande l'indexation dans Search Console) ; la revue suivante contrôle leur état via l'API d'inspection d'URL.
- Partenariats et autorité : @seo (+ @growth si utile) choisit les cibles et le motif de pertinence dans `02-Pilotage/` (collaborations) ; @copywriter rédige un email personnalisé par cible dans `03-Production/AAAA-Wss/partenariats/`, soumis à la même grille et à la critique de Grok, puis envoyé par Grok. Une réponse de partenaire qui demande un contenu (article invité, citation, données) revient par le relais Grok ; Claude le produit à la passe J+2 ou à la revue suivante.
- Consignes de commentaires mises à jour pour Grok (cibles, ton, exemples à reproduire ou à éviter).

**6. Contrôler.** Chaque post et contenu suit la grille (§ 5) avec notation croisée entre agents Claude (le producteur ne se note jamais seul). Puis statut « à valider Grok » : Grok fait sa critique terrain sous 24 h. Son accord écrit vaut validation et il peut publier ; un refus motivé bloque le post jusqu'à la passe J+2. Les posts des 2 premiers jours sont donc soumis en priorité.

**7. Capitaliser, transmettre, clôturer.** Entrée unique dans `05-Journal` (format § 6). Changements de méthode arrivés à échéance évalués sur preuves (conserver / ajuster / retirer / prolonger). Relais `claude-vers-grok/AAAA-Wss.md` complété : décisions, posts validés + dates, § Partenariats (emails à envoyer), § À indexer (URL), § Demandes à Grok (actions où Claude est bloqué), consignes de commentaires, données attendues, version des documents. « Prochaine revue » de `00-LISEZMOI.md` avancée à la semaine suivante (date, heure UTC, `AAAA-Wss`). Synthèse courte en message final de la session (notification à Thomas).

## 5. Grille qualité commune (création et post-lancement)

Cible 10/10, **9/10 minimum sur chaque critère applicable**, aucune moyenne ne compense. Une note se justifie par le contenu observé.

| Critère | Seuil |
|---|---|
| Pertinence stratégique et audience visée | ≥ 9 |
| Valeur, substance, originalité | ≥ 9 |
| Copywriting (accroche, structure, clarté) | ≥ 9 |
| Ton et identité de marque | ≥ 9 |
| Visuel : direction artistique, lisibilité mobile, recadrage | ≥ 9 si applicable |
| Format et rendu sur la plateforme | ≥ 9 |
| SEO/GEO : compréhensible, relié, citable comme source | ≥ 9 si applicable |
| Exactitude, sources, droits | Conforme |
| **Test du lecteur** (`founder-preferences.md`) : intéressant, pas lourd, zéro auto-promotion, ton du projet, naturel | Conforme (bloquant) |
| Règles de Thomas et des plateformes, zéro tiret cadratin | Conforme |
| Décisions de la semaine intégrées | Vérifié |

Un contrôle obligatoire non conforme ou non vérifiable bloque. Après 3 itérations sous 9 : changer de concept, remplacer le contenu ou soumettre le point à Thomas. Jamais de publication par défaut. Commentaires courants de Grok : contrôle rapide (pertinence, valeur, naturel, exactitude, règles), avec un échantillon revu chaque semaine par Claude.

## 6. Entrée de journal et synthèse

```markdown
# Revue organique | AAAA-Wss | <projet> | Statut : clôturée / partielle / bloquée
Période : ... | Relais Grok lu : oui (fichier) / non (en attente)
## Résultats        indicateurs clés et comparaison, lien tableau de bord
## Décisions précédentes   appliquée / non / en cours, preuve, effet ou date de mesure
## Enseignements    faits, hypothèses, désaccords utiles, effets des changements de méthode
## Réalisé          action, résultat, preuve (contenus, visuels, site, distribution)
## Santé SEO et IA  anomalies, contrôles impossibles, divergences publiques
## Semaine suivante 3-5 priorités, responsables, échéances, posts produits et statut qualité
## Arbitrages Thomas   décision attendue + recommandation + conséquence, sinon « aucun »
## Tendance         1 ligne : performance, créativité, stratégie, maîtrise des exigences, autonomie
```

La synthèse envoyée à Thomas reprend uniquement Résultats (3 lignes), Réalisé (3 lignes) et Arbitrages.

## 7. Mise en place (une fois par projet, à la première revue)

1. Créer `ORGA-<projet>` (§ 1) **via le connecteur Drive** : il ne peut modifier que les fichiers qu'il a créés, donc Claude crée lui-même ses dossiers et documents (jamais repris d'un fichier créé à la main) ; y consolider la stratégie SEO/GEO/social issue des livrables de création (`docs/seo`, `docs/geo`, `docs/social`). Le Drive devient la source de vérité organique ; ajouter dans chaque doc repo concerné une ligne qui pointe vers le Drive.
2. Fiche de ton dans `01-Referentiel/`, tirée du `brand-voice` du projet (absent ou trop vague → @copywriter la produit avant tout post) ; Test du lecteur recopié mot pour mot (Grok ne lit pas le repo). Inventaire des accès réels (§ 2), référence initiale datée, jeu de requêtes IA, registre robots.
3. Lire `rate_limit_info` dans `get_session` (type `seven_day`, `resetsAt`) → créer avec `create_trigger` (nouvelle session à chaque déclenchement, connecteur Google Drive, notification push) la revue à `resetsAt + 30 min` et la passe J+2. Prompt de la tâche : « Applique `.claude/workflows/revue-hebdo-organique.md` pour <projet> (dossier Drive : <URL>). Mode : revue complète | passe J+2. » La session planifiée travaille sur la branche de déploiement du projet selon sa convention (CLAUDE.md / project-context du projet ; PR si le projet l'exige). À chaque revue, recontrôler `resetsAt` : dérive de plus d'1 h → `update_trigger` + mise à jour de « Prochaine revue » dans `00-LISEZMOI.md`.
4. Générer le brief Grok rempli (`.claude/workflows/brief-grok.md`) dans `00-LISEZMOI.md` et le donner à Thomas, à coller dans les instructions des agents Grok (Claude ne configure pas Grok).
5. Renseigner `project-context.md` § Post-lancement : URL du dossier Drive, jour et heure de revue, identifiants des tâches planifiées, autorisations.

**Autorisations** (confirmées par Thomas le 2026-12-06, révisables) : Claude corrige et déploie le contenu et le SEO du site ; suppressions, redirections d'URL stratégiques, politique des robots d'entraînement et dépenses restent soumis à Thomas. Claude n'envoie aucun email (brouillons uniquement). Grok publie les posts validés ou acceptés par écrit, commente selon la méthode active, **envoie les emails de partenariat validés** (exception explicite de Thomas à la règle des brouillons) et demande l'indexation des pages. Toute réponse qui engage de l'argent, un contrat, une exclusivité, un échange ou un achat de liens, la presse ou un sujet juridique est remontée à Thomas avant suite.

## 8. Fréquences

Hebdo : tout ce qui précède. Dernière revue du mois : jeu complet de requêtes IA, rotation complète du patrimoine, couverture thématique et concurrence, qualité de la mesure, réexamen des orientations. Trimestre : feuille de route, objectifs, piliers, canaux (arbitrage Thomas si changement de fond). Incident critique (site indisponible, désindexation, erreur factuelle grave, fuite) : traité immédiatement, sans attendre la revue.

**Clôture** : la revue est « clôturée » seulement si les étapes 1 à 7 ont leur résultat vérifiable ; sinon « partielle » ou « bloquée », avec la cause, le responsable et la prochaine action. Question finale : sommes-nous meilleurs que la semaine dernière, et quelle preuve le montre ?
