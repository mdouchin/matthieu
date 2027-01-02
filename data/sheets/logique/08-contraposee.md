---
id: lo-contraposee
level: methodes
skills: lo-cop
preview: non $Q$ ⇒ non $P$
---

# La contraposée

> « S’il pleut, la route est mouillée. » Or la route est sèche : on sait donc qu’il ne pleut pas. Ce raisonnement est toujours sûr, et parfois plus facile que le raisonnement direct.

La *contraposée* de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ » : on échange les deux, *et* on les nie. Une implication et sa contraposée sont vraies, ou fausses, en même temps.

plan: 12 5 | label: 1,1 c P | arrow: 2.2,1 9.6,1 | label: 11,1 c Q | label: 11,4 c non Q | force: 9.4,4 2.8,4 | label: 1,4 c non P

« S’il pleut, alors le sol est mouillé » dit la même chose que « si le sol n’est pas mouillé, alors il ne pleut pas ».

## Pourquoi c’est pareil

plan: 12 7 | round: 6,3.5 3.5 | round: 6,4.3 2 | label: 6,1.3 c Q | label: 6,4.3 c P | label: 11,1 c non Q

$P$ est incluse dans $Q$. Un point hors du grand disque est forcément hors du petit : non $Q$ entraine non $P$.

## Trois phrases à distinguer

| Nom | Phrase | Même valeur que $P ⇒ Q$ ? |
|---|---|---|
| contraposée | non $Q$ ⇒ non $P$ | oui, toujours |
| réciproque | $Q ⇒ P$ | pas forcément |
| négation | $P$ *et* non $Q$ | non, c’est le contraire |

La négation d’une implication n’est pas une implication : « il pleut, *et pourtant* le sol n’est pas mouillé ».

## S’en servir pour démontrer

Pour montrer que $P ⇒ Q$, on peut supposer non $Q$, et en déduire non $P$. C’est utile quand non $Q$ donne quelque chose à calculer. Modèle : si $n^2$ est pair, alors $n$ est pair.

- On suppose que $n$ n’est *pas* pair : $n = 2k + 1$, avec $k$ entier.
- Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ : $n^2$ est impair.
- Par contraposée, si $n^2$ est pair, $n$ est pair.

## Examples

| Exemple | Explication |
|---|---|
| si $x > 2$, alors $x^2 > 4$ | contraposée : si $x^2 ≤ 4$, alors $x ≤ 2$ |
| si $ABCD$ est un carré, alors $AC = BD$ | contraposée : si $AC ≠ BD$, ce n’est pas un carré |
| si $n$ est multiple de 6, il est pair | contraposée : si $n$ est impair, il n’est pas multiple de 6 |

## Trap

Nier sans échanger donne « si non $P$, alors non $Q$ » : c’est la contraposée de la *réciproque*, et elle peut être fausse.
