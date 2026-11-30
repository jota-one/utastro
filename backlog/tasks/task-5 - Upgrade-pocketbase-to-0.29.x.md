---
id: TASK-5
title: Upgrade pocketbase to 0.29.x
status: To Do
assignee: []
created_date: '2026-11-18T06:59:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
pocketbase 0.29.0 est sorti ; ce projet est en 0.27.0.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `^0.27.0` |
| next.urban-training.ch | main | `^0.27.0` |

Déclaré dans : `package.json`

## Évaluation

**Difficulté 1/5 · Risque 1/5**

Rien ne casse : les correctifs (filter(), realtime, logs.truncate) ne touchent aucune API utilisée dans ce projet. Mise à jour sans risque, apporte juste des corrections de bugs internes au SDK.

## Changements cassants pour ce projet

Aucun relevé.

## Sécurité

Aucun correctif de sécurité mentionné dans ces notes.

## Étapes

- Monter `pocketbase` à `^0.29.0` dans package.json
- Relancer l'install (npm/pnpm) et les tests e2e existants par précaution

## Sources

-

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/pocketbase/js-sdk/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
