---
id: sd-pro-14
level: defis
extra: oui
skill: sd-pro
sheet: puissances
draw: a = 2..6
let: c = a^3
---

# Un cube de volume donné

Un cube a un volume de {c} cm³. Son arête $x$, en cm, vérifie $x^3 = {c}$. On veut savoir si cette équation a d’autres solutions réelles. On note $P(x) = x^3 - {c}$.

## Question

- question: Quel nombre entier positif est une racine de $P$ ?
- expect: number
- answer: {a}
- wrong: {c}
- wrong: {a^2}
- wrong: {3*a}
- hint: Cherchez un entier dont le cube est {c}.
- solution: On essaie les premiers cubes, et on trouve :
- solution: ${a}^3 = {c}$
- solution: $P({a}) = {c} - {c} = 0$

## Question

- question: On factorise $x^3 - {a}^3$ avec la formule $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$. On obtient $P(x) = (x - {a})(x^2 + bx + c)$. Que vaut $c$ ?
- expect: number
- answer: {a^2}
- wrong: {a}
- wrong: {c}
- wrong: {-a^2}
- hint: Dans la formule, le dernier terme est $a^2$.
- solution: On remplace $a$ par {a} dans la formule :
- solution: $x^3 - {a}^3 = (x - {a})(x^2 + {a}x + {a^2})$
- solution: Le nombre $c$ vaut {a^2}, et $b$ vaut {a}.

## Question

- question: Calculez le discriminant de $x^2 + {a}x + {a^2}$.
- expect: number
- answer: {-3*a^2}
- wrong: {5*a^2}
- wrong: {3*a^2}
- wrong: {a - 4*a^2}
- hint: $Δ = b^2 - 4ac$, avec ici $1$, {a} et {a^2} comme coefficients.
- solution: $Δ = {a}^2 - 4 × 1 × {a^2} = {a^2} - {4*a^2} = {-3*a^2}$

## Question

- question: Combien de solutions réelles l’équation $x^3 = {c}$ a-t-elle ?
- expect: number
- answer: 1
- wrong: 0
- wrong: 2
- wrong: 3
- hint: Un produit est nul si l’un de ses facteurs est nul.
- solution: $x - {a} = 0$ donne $x = {a}$.
- solution: Le discriminant de l’autre facteur est strictement négatif : il ne s’annule jamais.
- solution: L’équation a une seule solution réelle : l’arête mesure {a} cm.

## Question

- question: Et l’équation $x^2 = {a^2}$ ? Combien de solutions réelles a-t-elle ?
- expect: number
- answer: 2
- wrong: 1
- wrong: 0
- wrong: 3
- hint: Factorisez $x^2 - {a^2}$.
- solution: On factorise une différence de deux carrés :
- solution: $x^2 - {a^2} = (x - {a})(x + {a})$
- solution: Les solutions sont {a} et $-{a}$ : il y en a deux, alors que l’équation avec un cube n’en a qu’une.
