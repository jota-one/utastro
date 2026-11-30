---
id: TASK-1
title: Upgrade oxfmt to 0.79.x
status: To Do
assignee: []
created_date: '2026-11-18T06:58:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
oxfmt 0.79.0 est sorti ; ce projet est en 0.55.0.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `^0.55.0` |
| next.urban-training.ch | main | `^0.55.0` |

Déclaré dans : `package.json`

## Évaluation

**Difficulté 2/5 · Risque 2/5**

Rien ne casse côté config (semi/singleQuote/trailingComma/etc. inchangés). La 0.77.0 change le moteur de formatage des fichiers .vue (oxc_formatter_htmlish) : un `format --write` va probablement reformater tous les composants Vue existants.

## Changements cassants pour ce projet

- 0.77.0 : formatage des fichiers .vue passe à oxc_formatter_htmlish, gros diff possible sur tous les .vue du projet au prochain `oxfmt --write`.

## Sécurité

Aucun correctif de sécurité relevé.

## Étapes

- Monter oxfmt à ^0.79.0 dans package.json
- pnpm install
- Lancer `pnpm format` (oxfmt --write) sur une branche dédiée pour isoler le diff de reformatage
- Relire le diff des fichiers .vue en particulier (nouveau moteur de formatage)
- Commit séparé pour le reformatage automatique, avant tout autre changement de code

## Sources

- https://github.com/oxc-project/oxc/releases

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/oxc-project/oxc/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
