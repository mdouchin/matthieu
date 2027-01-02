---
id: identites
level: bases
skills: sd-ide
preview: $(a + b)^2 = a^2 + 2ab + b^2$
---

# Les trois identités remarquables

> $(x + 3)^2$ n’est pas égal à $x^2 + 9$ : avec $x = 1$, on trouve 16 d’un côté et 10 de l’autre. Que manque-t-il ?

Trois égalités à savoir par cœur. De gauche à droite, elles servent à *développer* sans tout distribuer ; de droite à gauche, à *factoriser*.

plan: 10 10 | zone: 0,0 7,0 7,7 0,7 | zone: 7,7 10,7 10,10 7,10 | shape: 0,0 10,0 10,10 0,10 | line: 7,0 7,10 | line: 0,7 10,7 | label: 7/2,7/2 c a² | label: 17/2,17/2 c b² | label: 17/2,7/2 c ab | label: 7/2,17/2 c ab | label: 7/2,0 n a | label: 17/2,0 n b | label: 0,7/2 w a | label: 0,17/2 w b

La première se voit sur cette figure. Le grand carré a pour côté $a + b$. Il contient un carré d’aire $a^2$, un carré d’aire $b^2$ et *deux* rectangles d’aire $ab$.

| Forme factorisée | Forme développée |
|---|---|
| $(a + b)^2$ | $a^2 + 2ab + b^2$ |
| $(a - b)^2$ | $a^2 - 2ab + b^2$ |
| $(a - b)(a + b)$ | $a^2 - b^2$ |

## Pour développer

- On repère $a$ et $b$. Dans $(3x + 5)^2$ : $a = 3x$ et $b = 5$.
- On calcule $a^2$, $2ab$ et $b^2$ : $9x^2$, $30x$ et 25.
- $(3x + 5)^2 = 9x^2 + 30x + 25$

## Pour factoriser

- Deux carrés séparés par un signe moins : c’est $a^2 - b^2$.
- Trois termes, dont deux carrés : on vérifie que le troisième est bien le double produit $2ab$, puis on lit son signe.

## Examples

| Exemple | Explication |
|---|---|
| $(x - 4)^2 = x^2 - 8x + 16$ | $a = x$, $b = 4$, $2ab = 8x$ |
| $4x^2 - 25 = (2x - 5)(2x + 5)$ | $a = 2x$ et $b = 5$ |
| $x^2 + 10x + 25 = (x + 5)^2$ | deux carrés, $x^2$ et $5^2$, et $2 × x × 5 = 10x$ |

## Trap

$(a + b)^2$ n’est pas $a^2 + b^2$ : il manque le double produit. Et $(3x)^2 = 9x^2$, pas $3x^2$.
