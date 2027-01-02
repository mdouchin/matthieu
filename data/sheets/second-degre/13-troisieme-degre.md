---
id: troisieme
level: defis
extra: oui
skills:
preview: $x^3 - 1$
---

# Pour aller plus loin : le troisième degré

> On sait résoudre une équation avec $x^2$. Et avec $x^3$ ? Si l’on connaît déjà une solution, on peut se ramener à ce que l’on sait faire.

Si un polynôme $P$ du troisième degré a une racine $r$, alors $P(x) = (x - r)(ax^2 + bx + c)$. On se ramène ainsi au second degré. C’est un approfondissement, il n’est pas exigible.

curve: x^3 - 2x^2 - x + 2 | x: -3..4 | y: -3..4 | points: (-1 ; 0) (1 ; 0) (2 ; 0) | numbers

Ici, $P(x) = x^3 - 2x^2 - x + 2 = (x - 1)(x^2 - x - 2)$. La racine 1 est simple à trouver ; $-1$ et 2 sont celles du second degré.

## Méthode

- On cherche une racine simple : 1, $-1$, 2, $-2$…
- On écrit $P(x) = (x - r)(ax^2 + bx + c)$.
- On développe, et on compare les coefficients pour trouver $a$, $b$ et $c$.
- On résout $ax^2 + bx + c = 0$ avec le discriminant.

## Une factorisation à connaître

- $x^3 - 1 = (x - 1)(x^2 + x + 1)$.
- Plus généralement, $x^n - 1$ se factorise par $x - 1$, et $x^n - a^n$ par $x - a$.

## Examples

| Exemple | Explication |
|---|---|
| $P(x) = x^3 - 6x^2 + 11x - 6$ | $P(1) = 1 - 6 + 11 - 6 = 0$ : 1 est racine |
| $P(x) = (x - 1)(x^2 - 5x + 6)$ | on compare les coefficients |
| $P(x) = (x - 1)(x - 2)(x - 3)$ | les racines de $x^2 - 5x + 6$ sont 2 et 3 |

## Trap

La racine $r$ reste une solution de $P(x) = 0$ : ne l’oubliez pas à la fin, à côté de celles du second degré.
