# Workflow : relais automatique de session (cloud)

> Réservé à la session principale (un sous-agent ne lance jamais `create_session`). Une session cloud (claude.ai/code) qui approche de sa limite de contexte passe proprement la main à une session neuve, sans intervention de Thomas, avant que la qualité ne baisse avec les résumés automatiques. Modèle éprouvé sur Levantine (sessions « LEVnn · relève »). Session locale (CLI) ou outils `claude-code-remote` absents : ce workflow ne s'applique pas.

## 1. Mesurer (ne pas deviner)

`get_session` sans argument renvoie `external_metadata.context_usage.used_tokens`, `external_metadata.autocompact_state` (`effective_window` = fenêtre réelle du modèle, environ 1M ; `threshold` = seuil du résumé automatique) et `lineage` (`depth`, `limit`).

- **Taux = used_tokens / effective_window.** Ne PAS diviser par `context_usage.max_tokens` (un plafond d'affichage, par exemple 400k, qui ferait relayer beaucoup trop tôt). `autocompact_state` absent : utiliser `max_tokens`.
- Le relais passe toujours **avant** le résumé automatique : seuil effectif = min(70 % de la fenêtre réelle, `threshold` − 5 points de la fenêtre). Idem pour le seuil de 85 %.

- Mesurer à chaque point d'arrêt naturel : fin d'un livrable, d'une phase, d'un commit, et au moins toutes les ~15 actions sur une tâche longue. L'appel est léger.
- **≥ 70 %** : terminer l'unité de travail en cours (sans en ouvrir une nouvelle), puis relayer.
- **≥ 85 %**, ou un résumé automatique du contexte a déjà eu lieu : relayer immédiatement, au premier état cohérent.
- Une session de relève ne relaie pas avant d'avoir livré au moins une unité de travail (anti-boucle).

## 2. Préparer (l'état doit survivre à la session)

1. Rien de non poussé : commit + push de la branche de travail (`get_session` → `unpushed_work: false`). Travail à moitié fait : le committer tel quel, avec son état exact noté dans le fichier de relais, plutôt que le perdre.
2. Écrire `docs/relais/AAAA-MM-JJ-HHMM-<sujet>.md`, le committer et le pousser :

```markdown
# Relais | <projet> | <date heure UTC> | génération <depth+1>
Session émettrice : <URL> | Branche : <branche> @ <commit>
## Objectif de la mission        (la demande de Thomas, dans ses mots si possible)
## Fait (avec preuves)           commits, fichiers, URL, tests passés
## En cours                      état exact, fichier et ligne, ce qui reste à faire pour finir
## Prochaines étapes             ordonnées, la première exécutable immédiatement
## Décisions et arbitrages       pris par Thomas ou par la session, avec la raison
## Pièges connus                 ce qui a échoué et pourquoi, à ne pas refaire
## Tâches planifiées et suivis   identifiants, à quoi elles servent, à qui elles sont rattachées
## Questions ouvertes pour Thomas   ou « aucune »
```

Le relais remplace la mémoire de conversation : écrit pour un lecteur qui ne sait rien de la session, sans « comme vu plus haut ». Aucune valeur de secret dedans : seulement le nom de la variable ou l'emplacement de la clé.

## 3. Lancer la relève

1. `lineage.depth + 1 > lineage.limit` : chaîne au plafond, pas de relève possible. Écrire le relais quand même et donner à Thomas, en une ligne, le message d'ouverture à coller dans une nouvelle session. Fin.
2. Sinon `create_session` :
   - `source_url` = le repo, `source_revision` = la branche poussée, `outcome_branch` = la même branche (la relève continue sur la même branche) ;
   - `title` = `<PROJET> · relève <n> (<sujet en 3-5 mots>)` ;
   - modèle et mode de permission hérités (ne pas les fixer) ;
   - `prompt` = « Tu es la session de relève de <URL émettrice>. Lis CLAUDE.md, project-context.md, puis `docs/relais/<fichier>`. Applique `.claude/workflows/relais-session.md` § 4, puis reprends à "Prochaines étapes". Thomas n'a rien à faire. »
3. Vérifier le démarrage : `get_session` sur l'id renvoyé (statut actif, pas « failed »). Échec : réessayer une fois, sinon donner le message d'ouverture à Thomas.
4. Tâches planifiées rattachées à la session émettrice (`list_triggers`, `persistent_session_id` = elle) : les recréer vers la relève, puis supprimer les anciennes. Les tâches « nouvelle session à chaque déclenchement » ne bougent pas.
5. Message final de la session émettrice, en deux lignes : lien de la relève, où en est le travail. Ensuite, plus aucune action. Ne pas s'archiver soi-même : Thomas archive quand il le souhaite.

## 4. Démarrer en relève

1. `Brief compris` + `Plan` (CLAUDE.md n°0), puis lire le relais.
2. Vérifier l'état réel avant d'agir : branche et dernier commit attendus, fichiers cités présents, tests mentionnés. Écart → le noter dans le relais et repartir du réel, pas de la description.
3. Accuser réception en ajoutant en bas du relais `Reçu par <URL relève> le <date> : état vérifié / écarts : ...`, commit, push.
4. Reprendre à la première étape exécutable. Ne pas redemander à Thomas ce que le relais tranche déjà.
