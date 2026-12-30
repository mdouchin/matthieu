---
id: newton
level: defis
skills:
preview: $x - f(x)/f'(x)$
---

# Pour aller plus loin : la méthode de Newton

Pour approcher une solution de $f(x) = 0$, on part d’un nombre $a$ proche d’elle, et on suit la tangente jusqu’à l’axe des abscisses. On trouve $a - f(a)/f'(a)$, en général bien plus proche de la solution. Puis on recommence.

curve: 1/2x^2 - 2 & 3x - 6.5 | x: -1..5 | y: -3..5 | points: (3 ; 2.5) (2.1667 ; 0)

## Pourquoi cela marche

- La tangente en $a$ a pour équation $y = f(a) + f'(a)(x - a)$.
- Elle coupe l’axe quand $f(a) + f'(a)(x - a) = 0$.
- On isole $x$ : $x = a - f(a)/f'(a)$.

## Approcher la racine de 2

Avec $f(x) = x^2 - 2$, on part de 1 :

| Étape | Valeur |
|---|---|
| départ | 1 |
| 1 | $1 + 1/2 = 1,5$ |
| 2 | environ 1,4167 |
| 3 | environ 1,414216 |

La valeur exacte commence par 1,414213 : trois étapes suffisent.

## Examples

| Exemple | Explication |
|---|---|
| $√5$ en partant de 2 | $2 - (4 - 5)/4 = 2,25$ |
| $√10$ en partant de 3 | $3 + 1/6$, environ 3,167 |
| $x^3 = 2$ en partant de 1 | $1 + 1/3$, environ 1,333 |

## Trap

La méthode échoue si $f'(a) = 0$ : la tangente est horizontale et ne coupe pas l’axe. Il faut aussi partir assez près de la solution.
