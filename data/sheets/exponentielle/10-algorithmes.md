---
id: exp-algorithmes
level: methodes
skills: ex-alg
preview: $(1 + 1/n)^n$
---

# Approcher l’exponentielle : Euler et Python

> La calculatrice affiche $e^2$ en un instant. Comment trouver cette valeur avec seulement des additions et des multiplications ?

On ne sait pas calculer $e^x$ directement. La *méthode d’Euler* remplace la courbe par de petits morceaux de tangentes, en partant du point $(0 ; 1)$.

curve: e^x | x: -1..2 | y: -1..8 | stretch: 3 | path: (0 ; 1) (0.5 ; 1.5) (1 ; 2.25) (1.5 ; 3.375) (2 ; 5.0625) | points: (0 ; 1) (0.5 ; 1.5) (1 ; 2.25) (1.5 ; 3.375) (2 ; 5.0625) | numbers

Ici, 4 pas de 0,5. La ligne brisée suit la courbe de $e^x$, mais elle reste en dessous.

## Un pas de la méthode

Au point $(x ; y)$ de la courbe, la pente est $y$, car $f' = f$. Quand on avance de $h$, la tangente monte de $h × y$.

- Nouvelle abscisse : $x + h$.
- Nouvelle ordonnée : $y + h × y = y(1 + h)$.

À chaque pas, l’ordonnée est multipliée par $1 + h$. Après $n$ pas, elle vaut $(1 + h)^n$.

code: h = 0.5 | x = 0 | y = 1 | for k in range(4): | → y = y + h*y | → x = x + h | print(x, y)

Ce programme avance de 4 pas de 0,5. Il affiche 2.0 et 5.0625, car $(1 + 0,5)^4 = 5,0625$. La vraie valeur est $e^2 ≈ 7,39$ : il faut des pas plus petits.

## Le nombre e

Pour aller de 0 à 1 en $n$ pas, on prend $h = 1/n$. On obtient $(1 + 1/n)^n$.

| $n$ | $(1 + 1/n)^n$ |
|---|---|
| 1 | 2 |
| 2 | $(3/2)^2 = 2,25$ |
| 10 | environ 2,594 |
| 100 | environ 2,705 |
| 1000 | environ 2,717 |

Quand $n$ devient grand, ce nombre se rapproche de $e ≈ 2,718$.

- La courbe est au-dessus de ses tangentes : la méthode donne toujours une valeur un peu trop *petite*.

## Examples

| Exemple | Explication |
|---|---|
| un pas de 0,1 depuis $(0 ; 1)$ | $1 + 0,1 × 1 = 1,1$ |
| deux pas de 0,1 | $1,1^2 = 1,21$, pour $e^(0,2) ≈ 1,2214$ |
| de 0 à 3 avec $h = 0,25$ | $3/0,25 = 12$ pas |

## Trap

Dans la boucle, on calcule avec l’*ancien* `y`. Et `(1 + 1/n)**n` n’est pas `1 + 1/n**n` : les parenthèses comptent.
