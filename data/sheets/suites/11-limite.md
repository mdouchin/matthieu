---
id: limite
level: methodes
skills: su-lim su-lec
preview: 'cloud: 5 ; 3 ; 2 ; 1.5 ; 1.25 | y: 0..6'
---

# Limite d’une suite

> Un café refroidit, et se rapproche de la température de la pièce. Une épargne régulière, elle, grandit sans arrêt. Que deviennent les termes d’une suite si l’on attend très longtemps ?

On regarde ce que deviennent les termes quand $n$ est très grand. En première, on observe un tableau ou un graphique, et on *conjecture* la limite.

| Les termes… | On dit |
|---|---|
| se rapprochent autant qu’on veut d’un nombre $L$ | la suite a pour limite $L$ |
| dépassent tout nombre, aussi grand soit-il | la suite a pour limite $+∞$ |
| descendent sous tout nombre | la suite a pour limite $-∞$ |
| ne font rien de tout cela | la suite n’a pas de limite |

cloud: 5 ; 3 ; 2 ; 1.5 ; 1.25 ; 1.125 | y: 0..6

Ici, la limite semble être 1.

## Les suites à connaître

- $n$ et $n^2$ ont pour limite $+∞$.
- $1/n$ et $1/n^2$ ont pour limite 0. De même pour $5/n$.
- $q^n$ a pour limite 0 si $0 < q < 1$, et $+∞$ si $q > 1$.
- $(-1)^n$ n’a pas de limite : ses termes valent 1, $-1$, 1, $-1$…

On en déduit les autres : $5 + 3/n$ se rapproche de 5, car $3/n$ se rapproche de 0. Et $-2 × 3^n$ a pour limite $-∞$.

## Un quotient

On divise chaque terme du haut par $n$ : $(3n + 2)/n = 3 + 2/n$. La limite est 3.

## Examples

| Exemple | Explication |
|---|---|
| $u_n = 7 - 2n$ | limite $-∞$ : on retire 2 à chaque étape |
| $u_n = 4 + 0,5^n$ | limite 4, car $0,5^n$ se rapproche de 0 |
| $1 + 1/2 + ⋯ + (1/2)^n$ | la somme vaut $2 - (1/2)^n$ : sa limite est 2 |

## Trap

Une suite croissante n’a pas toujours pour limite $+∞$ : $4 - 1/n$ augmente toujours, mais reste sous 4.
