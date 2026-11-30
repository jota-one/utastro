---
id: TASK-6
title: Upgrade postcss-nested to 9.x
status: To Do
assignee: []
created_date: '2026-11-18T06:59:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
postcss-nested 9.0.1 est sorti ; ce projet est en 7.0.2.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `^7.0.2` |
| next.urban-training.ch | main | `^7.0.2` |

Déclaré dans : `package.json`

## Évaluation

**Difficulté 1/5 · Risque 1/5**

Rien ne casse pour cette app : seul usage via postcss.config.cjs, aucune API consommée directement. La 9.x corrige des bugs de nesting avec Sass et l'ordre des déclarations après règles imbriquées dans les at-rules.

## Changements cassants pour ce projet

- v8 passe le package en ESM pur, mais Node 24.11 (engines) supporte require() d'ESM depuis un .cjs sans impact.
- v8 abandonne Node 18/20 ; sans effet, le projet cible déjà Node 24.11.

## Sécurité

Aucun correctif de sécurité mentionné dans l'intervalle.

## Étapes

- Monter la version dans package.json en ^9.0.1
- Réinstaller (pnpm install) et vérifier que postcss.config.cjs charge toujours le plugin sans erreur
- Lancer un build CSS/dev local pour vérifier qu'aucune règle imbriquée ne produit un CSS différent
- Vérifier en particulier les fichiers .pcss utilisant du Sass-style nesting ou des at-rules avec déclarations après règles imbriquées

## Sources

-

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/postcss/postcss-nested/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
