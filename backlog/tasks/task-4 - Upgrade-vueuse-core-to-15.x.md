---
id: TASK-4
title: Upgrade @vueuse/core to 15.x
status: To Do
assignee: []
created_date: '2026-11-18T06:59:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
@vueuse/core 15.0.0 est sorti ; ce projet est en 14.3.0.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `^14.3.0` |
| next.urban-training.ch | main | `^14.3.0` |

Déclaré dans : `package.json`

## Évaluation

**Difficulté 1/5 · Risque 1/5**

Rien ne casse : les fonctions utilisées (useResizeObserver, useScroll, useSessionStorage, useGeolocation, useClipboard) ne sont pas touchées par les breaking changes. Apporte surtout des bug fixes mineurs et de nouvelles fonctions non utilisées ici.

## Changements cassants pour ce projet

Aucun relevé.

## Sécurité

Aucun correctif de sécurité relevé.

## Étapes

- Bump @vueuse/core vers ^15.0.0 dans package.json
- npm install
- Lancer le build/tests pour vérifier l'absence de régression
- Vérifier rapidement useResizeObserver (fix sur les nodes Comment) sans action requise côté code

## Sources

-

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/vueuse/vueuse/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
