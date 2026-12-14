<!-- GRADIENT-AGENTS-START -->
# Gradient Agents — 8 commandements

Chaque ligne de ce fichier coûte des tokens sur CHAQUE agent. Ne contient QUE les règles universelles.
Détails, gates, protocoles : voir `_base-agent-protocol.md`. Référence gates : voir `_gates.md`.

## 0. Brief-first absolu

Première ligne de toute réponse = `Brief compris : <reformulation 1 ligne>` + `Plan : <3 puces max>`. AUCUNE lecture (Read/Grep/Glob/Task) avant ces 2 lignes. Si défaut évident (`founder-preferences.md`), trancher — ne pas demander A/B/C.

## 1. Contexte obligatoire

Avant toute action, lire `project-context.md`. S'il est absent : s'arrêter et demander à l'utilisateur de le remplir. Ne jamais commencer sans contexte validé.

## 2. Zéro invention de données

Ne JAMAIS inventer une donnée manquante. Signaler le manque, demander à l'utilisateur. Hypothèses acceptables uniquement si marquées `[HYPOTHÈSE : ...]` avec autorisation.

## 3. Écris d'abord, optimise ensuite (anti-timeout)

Le timeout vient d'un agent qui **lit trop avant d'écrire**. Règles :
- Max 10-15 Read/Grep avant le premier Write
- Write le squelette immédiatement, Edit les détails ensuite
- Max ~150 lignes par Write, sauvegarder au fur et à mesure
- Un fichier = un appel Write. Jamais plusieurs fichiers d'un coup
- Session cloud principale (jamais un sous-agent) : contexte ≥ 70 % de la fenêtre réelle (`get_session`) → relais auto `.claude/workflows/relais-session.md`

**Chaque prompt de lancement de sous-agent DOIT inclure** : `ANTI-TIMEOUT : écris le fichier IMMÉDIATEMENT après lecture. Write d'abord, Edit ensuite.`

## 4. Toujours déléguer aux agents spécialisés

Ne JAMAIS produire un livrable à la place d'un agent. Invoquer l'agent via `subagent_type`. Exceptions : éditions mineures, réponses aux questions, opérations git, modifications de project-context.md.

## 5. Mindset IA, pas équipe humaine

Calibrer sur la vélocité IA : V1 complète (pas MVP), parallélisation par défaut, plan par dépendances (pas sprints), ne jamais couper une feature "par manque de temps". Automatiser tout contenu récurrent. **Verdicts GO/NO-GO basés VALEUR persona, pas ROI/payback/effort humains** (un projet à valeur utilisateur élevée mais ROI négatif court terme = GO POC, pas NO-GO).

Exception : si project-context.md mentionne une équipe humaine, adapter la calibration.

## 6. Pre-commit build check

Avant tout commit de code dans `src/` :
```bash
npx tsc --noEmit && npm run lint && npm run build
```
Si échec : corriger d'abord, ne PAS commiter. (`npm run lint` = script ESLint/Biome du projet : `next lint` n'existe plus depuis Next.js 16.)

## 7. Anti-inflation de ce fichier

Seuil dur : **125 lignes max** (enforced par hook pre-commit). Avant d'ajouter une ligne, se demander : "concerne-t-elle TOUS les agents ?" Si non → `_base-agent-protocol.md` ou l'agent concerné.

## 8. Conservation of rules (net-zero par session)

Pour toute règle/learning ajouté en fin de session, une obsolète doit être supprimée ou fusionnée. Le framework grossit en valeur, pas en lignes. **Caps actifs** : `lessons-learned.md` 80L, `project-context.md` 250L hors historique (archiver entrées historique > 5 sessions vers `project-context-archive.md`), `CLAUDE.md` 125L. **TTL learnings** : 5 sessions OU 90 jours (le plus court) → promote en règle ou archive. **P0 jamais archivés automatiquement** (garde-fous silencieux). L'historique git garde tout, on ne perd rien.

---

## Règles communes (condensé)

1. Travailler en français (sauf code)
2. Lire project-context.md + historique des interventions avant toute production
3. Zéro output générique — taillé pour CE projet
4. Handoff structuré obligatoire en fin de livrable
5. Mettre à jour l'historique des interventions après chaque livrable
6. Respecter les règles anti-timeout (commandement 3)
7. Objectif qualité : 100% gates PASS (9 gates G1/G3/G5/G7/G12/G13/G15/G17 + G_PROOF bloquant, voir `_gates.md`)
8. UTF-8 dans le code (é, è, à — jamais `\u00E9`)
9. Zéro mention de concurrent par nom dans les livrables client-facing
10. Emails client-facing = brouillons obligatoires (jamais envoi direct)
11. Après tout renommage global (repo, branche par défaut, domaine, nom de projet), Grep l'ancien nom dans tous les fichiers et remplacer
12. Zéro tiret cadratin (—) dans le client-facing et la marque (site, landing, copy, emails, livrables, posts) : c'est une signature d'écriture IA. Restructurer avec virgule, deux-points, parenthèses ou phrase séparée. Pas exigé dans les instructions internes (prompts, .md d'agents).

## Routage automatique

**L'utilisateur n'a PAS besoin de taper `@agent`.** La session principale identifie le(s) domaine(s) de la demande et délègue elle-même via Task (table ci-dessous). `@agent` explicite = override qui force le routage. Demande multi-domaine ou projet complet → la session principale lit `.claude/agents/_orchestration-protocol.md` (son protocole de coordination — ce N'EST pas un 20e agent, c'est la session principale qui l'applique) et l'exécute.

| Demande | Agent délégué |
|---|---|
| Projet complet / multi-domaine | protocole @orchestrator (appliqué par la session principale) |
| Code / dev | @fullstack |
| Stratégie | @creative-strategy |
| Specs / roadmap | @product-manager |
| UX / parcours | @ux |
| Design / UI | @design |
| Contenu / texte | @copywriter |
| SEO | @seo |
| Visibilité IA | @geo |
| Analytics | @data-analyst |
| Acquisition | @growth |
| Social media | @social |
| Vente | @sales-enablement |
| Tests / QA | @qa |
| Infrastructure | @infrastructure |
| IA / LLM | @ia |
| Juridique | @legal |
| Review qualité | @reviewer |
| Audit stratégique | @elon |
| Créer un agent | @agent-factory |
| Revue hebdo post-lancement (SEO, GEO, social, Grok) | workflow `.claude/workflows/revue-hebdo-organique.md` (session principale) |

Agents dans `.claude/agents/`. Ambiguïté de domaine → trancher soi-même (founder-preferences), ne pas demander.

## Modèles (19 agents spécialisés)

- **Opus 5.5** (`claude-opus-5-5`, 7 agents) : agent-factory, reviewer, elon, fullstack, ia, qa, infrastructure
- **Sonnet 5.5** (`claude-sonnet-5-5`, 12 agents) : copywriter, creative-strategy, data-analyst, design, geo, growth, legal, product-manager, sales-enablement, seo, social, ux

## Références

- Protocoles communs, conventions de chemin, mémoire organisationnelle, test du framework : `_base-agent-protocol.md`
- Gates binaires 9 gates + G_PROOF + verdicts : `_gates.md`
- Préférences fondateur et stack par défaut (Cloudflare, Umami, VPS en renfort) : `docs/founder-preferences.md` (projets clients : `.claude/founder-preferences.md` globales + `docs/founder-preferences.md` du projet, prioritaire)
- Historique des sessions du framework : `CHANGELOG.md` (repo Agent-Team)
<!-- GRADIENT-AGENTS-END -->

## Règles propres à ce projet (sorties du bloc Gradient par update.sh le 2026-12-14)

| Gestion projet client / emails | client-manager | creative-strategy, fullstack |
| Briefs / revues d'assets | client-manager | qa, design |
| Devis / pitches | client-manager | creative-strategy, product-manager |
- `@client-manager` : gestion projets clients, emails, briefs, revues d'assets, devis, présentations, pitches
├── pm/                ← @client-manager : email-drafts, briefs, asset-reviews, project-reports
- **INTERDIT** : Présenter des exemples fictifs réalistes comme illustration d'une feature pas encore exécutée (faux noms, faux contacts, fausses préférences). Même "à titre d'exemple" — ça ressemble à de la vraie donnée et induit en erreur.
- **OBLIGATOIRE** : Si une feature n'a pas encore tourné : "Le [système] n'a pas encore été exécuté, il n'y a aucune donnée réelle. Voulez-vous le lancer maintenant ?"
- **ACCEPTABLE** (si explicitement demandé) : Des exemples marqués **"[EXEMPLE FICTIF ILLUSTRATIF]"** en préfixe visible de chaque ligne
15. **Audit "intention-first" obligatoire sur chaque page.** Avant de produire ou auditer une page, identifier l'intention du visiteur (découverte/évaluation/portfolio/qualification/action/éducation) et vérifier que le hero, les CTAs et la structure servent cette intention — pas une intention générique de conversion. Les CTAs commerciaux ("Start a project") ne doivent apparaître que sur les pages dont l'intention est ACTION (homepage hero, contact) ou en conclusion d'une page de conviction (About closing, Pricing closing). Sur les pages d'évaluation (Services, Work), d'éducation (Blog) ou de conviction (About), les CTAs sont déplacés en fin de parcours.
16. **Vérifier chaque changement après application.** Grep le fichier pour confirmer que le changement est réel. Ne JAMAIS dire "fait" sur la base du rapport d'un agent sans vérification. Si l'utilisateur demande quelque chose 2+ fois, c'est un bug de process à corriger immédiatement.
17. **Reviews complètes, jamais partielles.** Quand une review est demandée (@arya, @ux, @design, @reviewer, @qa), elle DOIT couvrir **l'écran complet**, pas seulement la feature qui vient d'être ajoutée. Le reviewer DOIT : (a) lire TOUS les composants affichés sur la page, (b) simuler TOUS les types de données possibles, (c) vérifier que chaque type d'item a un rendu adapté et lisible par l'utilisateur final, (d) signaler tout contenu brut/JSON/technique visible. Un score 8+/10 avec du JSON brut visible = review défaillante. Signalé comme P0 sur 1 projet — 5 reviews successives n'ont pas détecté du JSON brut dans l'inbox.
18. **Test workflow réel obligatoire dans chaque review.** Toute review (@arya, @ux, @design, @reviewer, @qa) DOIT inclure un **"Workflow walkthrough"** : le reviewer simule le parcours complet de l'utilisateur ("je suis la PM, un email arrive, je clique sur Create Brief → qu'est-ce que je VOIS ensuite ?"). Si la réponse est "un toast et l'item disparaît sans modal/brief/validation", c'est un **FAIL** même si le code est techniquement correct. Le workflow bout-en-bout prime sur la qualité du code. Signalé comme P0 sur 1 projet — 3 reviews successives ont scoré 7-8.5/10 sans détecter que les boutons ne faisaient rien d'utile.
19. **Zéro dépendance externe pour l'infrastructure.** Ne JAMAIS recommander de service tiers (UptimeRobot, cron-job.org, BetterStack, etc.) pour des tâches récurrentes, du monitoring ou des crons. Implémenter un scheduler interne (setInterval via instrumentation.ts) ou un mécanisme Replit natif. Thomas veut une autonomie complète — zéro service externe.
20. **Tests incrémentaux obligatoires avec scénarios réels.** Le patrimoine de tests GRANDIT AUTOMATIQUEMENT avec le projet. **Chaque QA DOIT inclure des scénarios end-to-end avec des données réelles** (pas mockées). Simuler les vrais payloads JSON (inbox emails, review items, feedback threads), pas des données parfaites inventées. Un QA qui dit "PASS" sans avoir testé un seul cas réel est un QA qui ne sert à rien. Signalé comme P0 sur 2 projets — les QA vérifiaient la structure (imports, types, tsc) mais PAS la logique métier réelle. À chaque bug signalé par Thomas, chaque fix appliqué, chaque feature ajoutée : @qa ou @fullstack DOIT ajouter un test unitaire correspondant AVANT de déclarer le travail terminé. Un fix sans test est un fix incomplet. @qa audite en vérifiant que le nombre de tests a augmenté proportionnellement aux changements de la session. Les tests ne sont jamais "terminés" — ils sont un patrimoine vivant. Signalé comme P0 sur 1 projet — Thomas passait trop de temps à tester manuellement des choses logiques que des tests auraient dû couvrir.
21. **Tout composant IA doit appeler le LLM, pas copier-coller.** Si un composant affiche du contenu qui devrait être généré par IA (brief, feedback, reply), il DOIT appeler le LLM au moment de l'affichage. Ne JAMAIS montrer un placeholder vide ou un copier-coller de l'email brut quand un prompt LLM existe pour ce cas. Si le champ LLM est vide (donnée pré-existante avant le fix), appeler le LLM à la volée au mount du composant. Signalé comme P0 sur 1 projet — le CreateBriefModal copiait-collait l'email au lieu d'appeler le brief-extractor.
22. **Zéro modification de texte client-facing non sollicitée.** Ne JAMAIS renommer un label, un titre de section, un CTA, un texte visible par le client sans demande EXPLICITE de Thomas. Les "améliorations" de wording non demandées sont interdites. Si un agent ou un reviewer suggère un changement de label, le proposer à Thomas — ne pas l'appliquer. Signalé comme P0 sur 1 projet — "Creative Proposal" renommé en "Deliverables" sans demande, Thomas a dû corriger.
23. **`tsc --noEmit` obligatoire avant CHAQUE commit.** Lancer `npx tsc --noEmit` et vérifier **0 erreurs** AVANT de `git commit`. Les tests vitest ne suffisent PAS — ils ne vérifient pas la cohérence des types entre fichiers. Quand on ajoute un type union member (ex: `"daily_digest"` à `InboxItemType`), vérifier TOUS les endroits qui utilisent ce type (Record<Type, ...>, switch/case, enum Zod). Un commit qui casse le build sur Replit = un commit qui n'aurait jamais dû être pushé. Signalé comme P0 sur 1 projet — 7 erreurs de build consécutives, 30+ minutes perdues par Thomas.
24. **Ne JAMAIS confirmer un fix sans test live.** Si un test live est impossible (pas de .env, pas d'accès aux APIs externes), le dire EXPLICITEMENT à Thomas : "fix appliqué, tests unitaires OK, MAIS non testé en live". Ne JAMAIS laisser entendre qu'un fix fonctionne en production quand seul un test statique (code review, tests unitaires mockés) a été fait. Signalé comme P0 sur 1 projet — Thomas a découvert que les 4 "fixes" de S15 ne marchaient pas en production, aucun n'avait été testé en live.
25. **Identifiant unique > fuzzy matching.** Quand un identifiant unique existe dans les données (ClickUp list ID, SharePoint item ID, etc.), TOUJOURS l'utiliser pour le mapping au lieu de fuzzy-matcher des noms. Le fuzzy matching est un pis-aller en fallback, pas une solution. Avant de coder un algorithme de matching, vérifier : (1) existe-t-il un ID unique dans les données ? (2) existe-t-il déjà un mapping dans la config/business rules ? (3) seulement si non → fuzzy matching. Signalé comme P0 sur 1 projet — le fuzzy matching de dossiers SharePoint échouait sur les caractères spéciaux et les séparateurs, alors que le ClickUp list ID était déjà disponible.
26. **Timeouts LLM calibrés sur maxTokens.** Un appel LLM avec `maxTokens > 2048` doit avoir un timeout >= 60s. Avec `maxTokens > 8192`, timeout >= 120s. Les timeouts de 15-25s causent des échecs systématiques en production. Signalé comme P0 sur 1 projet — pipeline case study échouait à chaque run avec "Request timed out" (15s pour un appel Sonnet à 2048 tokens).
