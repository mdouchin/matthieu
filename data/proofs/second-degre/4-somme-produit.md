---
id: sd-dem-4
level: methodes
skill: sd-dem
sheet: somme
---

# Somme et produit des racines

## Statement

Soit $f(x) = ax^2 + bx + c$ une fonction du second degré de racines $x_1$ et $x_2$. Montrer que $x_1 + x_2 = -b/a$ et $x_1 x_2 = c/a$.

## Steps

1. Comme $x_1$ et $x_2$ sont les racines, $f(x) = a(x - x_1)(x - x_2)$ pour tout réel $x$.
2. On développe : $f(x) = ax^2 - a(x_1 + x_2)x + ax_1 x_2$.
3. Deux formes développées d’une même fonction ont les mêmes coefficients.
4. Donc $b = -a(x_1 + x_2)$ et $c = ax_1 x_2$.
5. On divise par $a$, qui n’est pas nul : $x_1 + x_2 = -b/a$ et $x_1 x_2 = c/a$.

## Extra

- Donc $b = a(x_1 + x_2)$ et $c = -ax_1 x_2$.

## Order

- 1 2 3 4 5
- 1 3 2 4 5
- 3 1 2 4 5

## Comment

On écrit la même fonction de deux façons, puis on compare les coefficients. L’étape en trop contient deux erreurs de signe.
