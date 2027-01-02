---
id: formes
level: bases
skills: sd-for
preview: $ax^2 + bx + c$
---

# Second degré : les trois formes

> La hauteur d’un ballon, l’aire d’un enclos : leur formule contient souvent un $x^2$. Quelle est la hauteur maximale ? Où le ballon retombe-t-il ? Selon la question, une écriture répond mieux qu’une autre.

Une fonction polynôme du second degré s’écrit $f(x) = ax^2 + bx + c$, avec $a ≠ 0$. La même fonction peut s’écrire de trois façons : on choisit la forme qui répond à la question.

curve: x^2 - 2x - 3 | x: -3..5 | y: -5..4 | points: (1 ; -4) (-1 ; 0) (3 ; 0) (0 ; -3) | names: s sommet ; nw x₁ ; ne x₂ ; w f(0)

Ici, $f(x) = x^2 - 2x - 3 = (x - 1)^2 - 4 = (x + 1)(x - 3)$. Chaque forme montre une partie de la courbe.

| forme | écriture | ce qu’on y lit |
|---|---|---|
| développée | $ax^2 + bx + c$ | $f(0) = c$ |
| canonique | $a(x - α)^2 + β$ | le sommet |
| factorisée | $a(x - x_1)(x - x_2)$ | les racines |

- Le nombre $a$ est le même dans les trois formes.
- La forme factorisée n’existe que si $f$ a une racine.
- Pour vérifier que deux formes sont égales, on développe.
- Pour développer $(x - 2)^2$, on utilise l’identité $(a - b)^2 = a^2 - 2ab + b^2$.

## Bien choisir

| question | forme utile |
|---|---|
| Résoudre $f(x) = 0$, étudier le signe | factorisée |
| Trouver le minimum ou le maximum | canonique |
| Calculer $f(0)$, ou ajouter deux fonctions | développée |

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = 2x^2 - 8x + 6$ | $a = 2$, $b = -8$ et $c = 6$ |
| $2(x - 1)(x - 3)$ | la même fonction : ses racines sont 1 et 3 |
| $2(x - 2)^2 - 2$ | encore la même : son minimum est $-2$, atteint en 2 |

## Trap

Dans $f(x) = 5 - 3x + x^2$, $a$ vaut 1 et $c$ vaut 5. Rangez les termes par degré avant de lire les coefficients.
