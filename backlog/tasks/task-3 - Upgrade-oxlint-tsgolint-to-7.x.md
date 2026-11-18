---
id: TASK-3
title: Upgrade oxlint-tsgolint to 7.x
status: To Do
assignee: []
created_date: '2026-11-18T06:59:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
oxlint-tsgolint 7.0.2007 est sorti ; ce projet est en 0.23.0.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `^0.23.0` |
| next.urban-training.ch | main | `^0.23.0` |

Déclaré dans : `package.json`

## Évaluation

**Difficulté 1/5 · Risque 2/5**

Rien ne casse pour cette app : oxlint-tsgolint n'est qu'un backend interne invoqué par `oxlint --type-aware`, pas d'API consommée directement. L'upgrade apporte des fixes et de nouvelles règles type-aware (ex. no-unsafe-enum-assignment), qui peuvent faire apparaître de nouveaux échecs de lint en CI.

## Changements cassants pour ce projet

Aucun relevé.

## Sécurité

Aucun correctif de sécurité relevé.

## Étapes

- Monter oxlint-tsgolint à ^7.0.2007 dans package.json
- Vérifier aussi la version de oxlint lui-même (actuellement ^1.69.0) car tsgolint est un backend couplé au CLI oxlint
- pnpm install puis `pnpm lint` en local pour détecter les nouvelles règles type-aware qui pourraient faire échouer le job CI de .github/workflows/deploy.yaml
- Corriger ou désactiver ponctuellement les nouvelles violations si certaines sont des faux positifs connus (ex. no-deprecated, no-unsafe-assignment ont eu plusieurs fixes de faux positifs entre 0.23 et 7.0.2007)

## Sources

-

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/oxc-project/tsgolint/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
