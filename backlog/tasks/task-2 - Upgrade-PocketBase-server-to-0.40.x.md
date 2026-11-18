---
id: TASK-2
title: Upgrade PocketBase server to 0.40.x
status: To Do
assignee: []
created_date: '2026-11-18T06:59:00Z'
labels:
  - dependencies
  - à-valider
dependencies: []
type: chore
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
PocketBase server 0.40.6 est sorti ; ce projet est en 0.38.2.

| Instance | Branche | Déclaré |
| --- | --- | --- |
| never.urban-training.ch | develop | `v0.38.2` |
| next.urban-training.ch | main | `v0.38.2` |

Déclaré dans : `pb/.pbversion`

## Évaluation

**Difficulté 2/5 · Risque 2/5**

Rien ne casse pour ut-astro : pas de code Go, uniquement des hooks JSVM qui n'utilisent aucune API touchée (OAuth2 redirectURL, geoDistance, thumbs, $app typé). L'upgrade apporte surtout des correctifs de sécurité et de stabilité.

## Changements cassants pour ce projet

- Aucun changement cassant identifié dans pb/pb_hooks (pas d'usage OAuth2 redirectURL, geoDistance, thumbs ou $app typé)
- Migration interne vers encoding/json/v2 (v0.40.0) peut légèrement changer le JSON émis — à surveiller sur les réponses API, pas de fichier Go concerné ici

## Sécurité

Correctifs pour un panic non géré dans les goroutines internes (v0.39.7), un DoS potentiel via net/http (Go 1.27.2, v0.40.5), une limite anti-OOM sur la taille des thumbnails générés (v0.40.6), et le remplacement de ozzo-validation dont le mainteneur original n'est plus fiable (v0.39.7).

## Étapes

- Mettre à jour pb/.pbversion de v0.38.2 à v0.40.6
- Tester le démarrage du serveur en dev et vérifier les logs au premier boot (migration v0.40.4 fixait un deadlock de migration)
- Lancer les hooks JSVM (subscriptions, attendees, users, legacy_auth, settings, impersonate) et vérifier qu'aucune réponse JSON n'a changé de forme
- Vérifier le comportement des endpoints d'auth si OAuth2 est utilisé en prod (CORS wildcard subdomain plus strict depuis v0.40.5)
- Déployer d'abord sur la review/dev avant la prod, comme recommandé par les notes de release pour le saut Go 1.27/json v2

## Sources

-

_Évalué par Claude (sonnet) le 2026-11-18._

Release notes : https://github.com/pocketbase/pocketbase/releases
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 La version déclarée est sur la ligne cible du titre
- [ ] #2 Chaque changement cassant listé est traité ou écarté
- [ ] #3 L'upgrade passe sur une instance de review avant la prod
<!-- AC:END -->
