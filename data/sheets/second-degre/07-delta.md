---
id: delta
level: methodes
skills: sd-equ
preview: $Δ = b^2 - 4ac$
---

# Résoudre une équation avec le discriminant

> Certaines équations, comme $x^2 + x - 1 = 0$, ne se factorisent pas à vue. Il faut une méthode qui marche toujours, et qui dit d’avance s’il y a des solutions.

Pour résoudre $ax^2 + bx + c = 0$, on calcule le discriminant $Δ = b^2 - 4ac$. Son signe donne le nombre de solutions.

group: curve: x^2 - 1 | x: -2..2 | y: -2..3 | points: (-1 ; 0) (1 ; 0) => $Δ > 0$ : deux racines // curve: x^2 | x: -2..2 | y: -2..3 | points: (0 ; 0) => $Δ = 0$ : une racine // curve: x^2 + 1 | x: -2..2 | y: -2..3 => $Δ < 0$ : aucune racine

| signe de $Δ$ | solutions | factorisation |
|---|---|---|
| $Δ > 0$ | $x = (-b ± √Δ)/(2a)$ | $a(x - x_1)(x - x_2)$ |
| $Δ = 0$ | $x_0 = -b/(2a)$ | $a(x - x_0)^2$ |
| $Δ < 0$ | aucune | aucune |

## Méthode

- On met tout dans le même membre, pour avoir « $= 0$ ».
- On repère $a$, $b$ et $c$, avec leurs signes.
- On calcule $Δ$, puis on conclut selon son signe.
- On vérifie : en remplaçant $x$ par la solution, on doit trouver 0.

## Quand s’en passer

- Si $c = 0$, on met $x$ en facteur : $x^2 - 7x = x(x - 7)$.
- Si $b = 0$, on isole $x^2$ : $x^2 = 9$ donne $x = 3$ ou $x = -3$.
- Une identité remarquable se factorise directement : $x^2 - 6x + 9 = (x - 3)^2$.
- Si 1 ou $-1$ est une racine évidente, l’autre se trouve avec le produit $c/a$.

## Examples

| Exemple | Explication |
|---|---|
| $2x^2 - 5x + 3 = 0$ | $Δ = 25 - 24 = 1$, donc $x = (5 ± 1)/4$ : 1 et $3/2$ |
| $x^2 - 6x + 9 = 0$ | $Δ = 36 - 36 = 0$, donc une seule solution : 3 |
| $x^2 + x + 1 = 0$ | $Δ = 1 - 4 = -3$ : aucune solution réelle |
| $x^2 - x - 1 = 0$ | $Δ = 1 + 4 = 5$, donc $x = (1 ± √5)/2$ |

## Trap

Si $b = -5$, alors $b^2 = (-5)^2 = 25$, et non $-25$. Et si $c$ est négatif, $-4ac$ devient positif quand $a$ est positif.
