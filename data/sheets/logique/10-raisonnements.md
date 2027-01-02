---
id: lo-raisonnements
level: methodes
skills: lo-rai
preview: absurde, cas, contraposée
---

# Trois façons de raisonner

> Vérifier une propriété sur dix nombres ne prouve rien : elle peut être fausse pour le onzième. Il faut un raisonnement qui couvre tous les cas.

Quand on ne trouve pas de preuve directe, on change d’angle : on sépare les cas, on suppose le contraire, ou on passe par la contraposée.

## Par disjonction de cas

On partage les possibilités en plusieurs cas, qui les couvrent *toutes*. On montre la propriété dans chacun.

plan: 14 6 | label: 1,3 c n | arrow: 2,2.6 5,1 | arrow: 2,3.4 5,5 | label: 6.5,1 c pair | label: 6.5,5 c impair | arrow: 8.3,1 11,2.5 | arrow: 8.5,5 11,3.5 | label: 12.5,3 c vrai

Montrons que $n(n + 1)$ est pair, pour tout entier $n$.

- Premier cas, $n$ est pair : un multiple d’un nombre pair est pair, donc $n(n + 1)$ est pair.
- Second cas, $n$ est impair : $n + 1$ est pair, donc $n(n + 1)$ est pair.
- Un entier est pair ou impair : la propriété est toujours vraie.

La valeur absolue $|x|$ se définit ainsi, avec deux cas : $|x| = x$ si $x ≥ 0$, et $|x| = -x$ si $x < 0$. De même, $|x - 3|$ vaut $x - 3$ si $x ≥ 3$, et $3 - x$ si $x < 3$.

## Par l’absurde

On suppose que la propriété est *fausse*. On en déduit une contradiction. La supposition était donc impossible.

plan: 14 3 | label: 1.6,1.5 c non P | arrow: 3.6,1.5 5.6,1.5 | label: 8.2,1.5 c impossible | force: 10.9,1.5 12.4,1.5 | label: 13.4,1.5 c P

Montrons qu’il n’existe pas de plus grand entier.

- Supposons qu’il en existe un, $N$.
- Alors $N + 1$ est un entier, et $N + 1 > N$.
- C’est une contradiction : $N$ n’était pas le plus grand.

Même idée pour un comptage. Parmi 13 personnes, deux au moins sont nées le même mois : sinon, chaque mois aurait une naissance au plus, et il y aurait 12 personnes au plus.

## Par contraposée

Pour montrer $P ⇒ Q$, on montre que non $Q$ entraine non $P$.

plan: 12 2 | label: 1.5,1 c non Q | arrow: 3.6,1 8.4,1 | label: 10.5,1 c non P

## Choisir

| On veut montrer | On essaie |
|---|---|
| une propriété avec une valeur absolue, ou des restes | les cas |
| « il n’existe pas », « ce n’est pas » | l’absurde |
| « si $P$, alors $Q$ », quand non $Q$ se calcule mieux | la contraposée |

## Examples

| Exemple | Explication |
|---|---|
| la valeur absolue de $x$ dépasse $x$, ou lui est égale | deux cas : $x ≥ 0$, ou $x < 0$ |
| $√2$ n’est pas rationnel | par l’absurde : on suppose $√2 = p/q$ |
| si $n^2$ est impair, alors $n$ est impair | par contraposée : on part de $n$ pair |

## Trap

Oublier un cas, c’est ne rien prouver. Et par l’absurde, on suppose la *négation exacte* de ce que l’on veut montrer.
