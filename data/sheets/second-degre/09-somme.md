---
id: somme
level: methodes
skills: sd-som
preview: $x_1 + x_2 = -b/a$
---

# Somme et produit des racines

> On développe $(x - 2)(x - 3)$ : on obtient $x^2 - 5x + 6$. Or $2 + 3 = 5$ et $2 × 3 = 6$. Les coefficients cachent donc la somme et le produit des racines.

Si $ax^2 + bx + c$ a deux racines $x_1$ et $x_2$, alors leur somme est $-b/a$ et leur produit est $c/a$. On les connaît donc sans résoudre l’équation.

- Ces formules servent à vérifier des racines, ou à trouver la seconde quand on connaît la première.
- Si $a = 1$, la somme est $-b$ et le produit est $c$.

## Démonstration rapide

- $a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1 x_2$.
- On compare avec $ax^2 + bx + c$ : $b = -a(x_1 + x_2)$ et $c = ax_1 x_2$.

## Trouver deux nombres

- Deux nombres de somme $s$ et de produit $p$ sont les solutions de $x^2 - sx + p = 0$.
- S’ils sont entiers, on les trouve souvent de tête : on cherche deux nombres dont le produit est $p$, puis on contrôle la somme.

## Calculer sans connaître les racines

L’identité $(a + b)^2 = a^2 + 2ab + b^2$ donne $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 - 7x + 12$ | somme 7, produit 12 : les racines sont 3 et 4 |
| $3x^2 + 2x - 5$ | 1 est racine, le produit vaut $-5/3$ : l’autre est $-5/3$ |
| $x^2 - 7x + 12$, somme des carrés | $x_1^2 + x_2^2 = 7^2 - 2 × 12 = 25$ |
| somme 10 et produit 21 | $x^2 - 10x + 21 = 0$ : les nombres sont 3 et 7 |

## Trap

La somme est $-b/a$, avec un signe moins ; le produit est $c/a$, sans signe moins. Vérifiez d’abord que les racines existent.
