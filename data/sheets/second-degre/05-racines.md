---
id: racines
level: bases
skills: sd-rac
preview: $(x - x_1)(x - x_2)$
---

# Racines et forme factorisée

Une racine de $f$ est un nombre qui annule $f$ : une solution de $f(x) = 0$. La forme factorisée $a(x - x_1)(x - x_2)$ montre les racines $x_1$ et $x_2$.

- Un produit est nul si et seulement si l’un de ses facteurs est nul.
- Si $f$ s’annule en $x_1$ et en $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$, pour un certain nombre $a$.
- L’axe de symétrie de la parabole passe au milieu des racines : $α = (x_1 + x_2)/2$.

## Trouver les racines sans discriminant

| Équation | Ce que l’on fait |
|---|---|
| $x^2 = k$, avec $k > 0$ | $x = √k$ ou $x = -√k$ |
| $(x - m)^2 = k$, avec $k > 0$ | $x - m = √k$ ou $x - m = -√k$ |
| $ax^2 + bx = 0$ | $x$ en facteur : $x(ax + b) = 0$ |

La première règle vient de l’identité $a^2 - b^2 = (a - b)(a + b)$ : $x^2 - 9 = (x - 3)(x + 3)$.

## Trouver une fonction à partir de ses racines

- On écrit $f(x) = a(x - x_1)(x - x_2)$.
- On remplace $x$ par un nombre dont on connaît l’image.
- On résout l’équation d’inconnue $a$.

## Examples

| Exemple | Explication |
|---|---|
| $3(x - 2)(x + 5) = 0$ | $x = 2$ ou $x = -5$ |
| $(2x - 3)(x - 1) = 0$ | $x = 3/2$ ou $x = 1$ |
| $(x - 2)^2 = 9$ | $x - 2 = 3$ ou $x - 2 = -3$, donc $x = 5$ ou $x = -1$ |
| $f$ s’annule en 1 et 4, et $f(0) = 8$ | $f(0) = a × (-1) × (-4) = 4a = 8$, donc $f(x) = 2(x - 1)(x - 4)$ |

## Trap

$x + 5 = 0$ donne $x = -5$, et non 5. Pour lire une racine, demandez-vous quel nombre annule la parenthèse.
