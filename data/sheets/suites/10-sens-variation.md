---
id: sens-variation
level: methodes
skills: su-var su-lec
preview: $u_(n+1) - u_n$
---

# Sens de variation d’une suite

> Une suite augmente-t-elle, ou diminue-t-elle ? Quelques termes donnent une idée, pas une certitude. Il faut comparer chaque terme au suivant, quel que soit le rang.

Une suite est *croissante* si chaque terme est plus petit que le suivant, ou égal : $u_(n+1) ≥ u_n$ pour tout $n$. Elle est *décroissante* si $u_(n+1) ≤ u_n$ pour tout $n$.

group: cloud: 1 ; 2 ; 3 ; 4 | y: 0..5 => croissante // cloud: 4 ; 2 ; 1 ; 0.5 | y: 0..5 => décroissante // cloud: 3 ; -2 ; 1.3 ; -0.9 | y: -3..4 => ni l’une ni l’autre

| Suite | Croissante si | Décroissante si |
|---|---|---|
| arithmétique | $r > 0$ | $r < 0$ |
| géométrique, $u_0 > 0$ | $q > 1$ | $0 < q < 1$ |
| géométrique, $u_0 < 0$ | $0 < q < 1$ | $q > 1$ |

Si $q < 0$, les termes changent de signe à chaque fois : la suite n’est ni croissante, ni décroissante.

## Trois méthodes

- *Différence.* On calcule $u_(n+1) - u_n$ et on étudie son signe. Positif : la suite est croissante.
- *Quotient.* Si tous les termes sont strictement positifs, on compare $u_(n+1)/u_n$ à 1. Plus grand que 1 : la suite est croissante.
- *Fonction.* Si $u_n = f(n)$ et si $f$ est croissante sur $[0 ; +∞[$, alors la suite est croissante. De même pour décroissante.

Une suite peut varier dans un seul sens *à partir d’un certain rang* seulement.

## Examples

| Exemple | Explication |
|---|---|
| $u_n = n^2 + 3n$ | $u_(n+1) - u_n = (n + 1)^2 + 3(n + 1) - n^2 - 3n = 2n + 4 > 0$ : croissante |
| $u_n = n^2 - 6n$ | $u_(n+1) - u_n = 2n - 5$, positif dès que $n ≥ 3$ : croissante à partir du rang 3 |
| $u_n = n × (1/3)^n$, $n ≥ 1$ | $u_(n+1)/u_n = (n + 1)/(3n)$, plus petit que 1 : décroissante |
| $u_n = 1/(n + 2)$ | $u_(n+1) - u_n = 1/(n + 3) - 1/(n + 2) = -1/((n + 2)(n + 3)) < 0$ : décroissante |

## Trap

$q > 1$ ne suffit pas : la suite $-5 × 2^n$ vaut $-5$, $-10$, $-20$… Elle est décroissante, car $u_0 < 0$.
