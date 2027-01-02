---
id: ex-prb-5
level: methodes
skill: ex-prb
sheet: exp-algorithmes
draw: b = 1 | 2 ; n = 2 | 4
let: h = b/n
---

# Approcher une valeur avec des tangentes

On veut une valeur approchée de $e^{b}$ sans la touche exponentielle. On part du point $(0 ; 1)$ de la courbe de $f(x) = e^x$, et on suit {n} petits morceaux de tangente, de même largeur.

## Question

- question: On va de $x = 0$ à $x = {b}$ en {n} pas égaux. Quelle est la largeur $h$ d’un pas ?
- expect: number
- answer: {h}
- wrong: {n/b + 1}
- wrong: {b*n + 1}
- wrong: {h/2}
- hint: Partagez l’intervalle en {n}.
- solution: ${b}/{n} = {h}$

## Question

- sheet: exp-definition
- question: Au point de départ $(0 ; 1)$, quelle est la pente de la tangente ?
- expect: number
- answer: 1
- wrong: 0
- wrong: {h + 1}
- wrong: 1/e
- hint: La fonction est égale à sa dérivée.
- solution: $f'(0) = f(0) = 1$ : la pente est égale à l’ordonnée.

## Question

- question: On avance de ${h}$ sur cette tangente. Quelle ordonnée obtient-on ?
- expect: number
- answer: {1 + h}
- wrong: {h}
- wrong: {1 + 2*h}
- wrong: 1
- hint: L’ordonnée augmente de la pente multipliée par $h$.
- solution: $1 + {h} × 1 = {1 + h}$

## Question

- question: Au point suivant, on prend pour pente la nouvelle ordonnée, $y$. Après un pas, $y$ devient $y + {h}y$. Par quel nombre multiplie-t-on $y$ à chaque pas ?
- expect: number
- answer: {1 + h}
- wrong: {h}
- wrong: {n}
- wrong: {1 + h/2}
- hint: Mettez $y$ en facteur.
- solution: $y + {h}y = y(1 + {h})$
- solution: On multiplie par $1 + {h} = {1 + h}$.

## Question

- question: On part de 1, et on fait {n} pas. Quelle valeur approchée de $e^{b}$ obtient-on ?
- expect: number
- answer: {(1 + h)^n}
- wrong: {1 + b}
- wrong: {n*(1 + h)}
- wrong: {(1 + h)^(n + 1)}
- hint: Multipliez {n} fois par ${1 + h}$.
- solution: $({1 + h})^{n} = {(1 + h)^n}$
- solution: C’est environ {dec: round((1 + h)^n;2)}.

## Question

- question: La vraie valeur est $e^{b} ≈ {dec: round(exp(b);2)}$. Comment améliorer ce résultat ?
- expect: choice
- answer: faire plus de pas, plus petits
- wrong: faire moins de pas, plus grands
- wrong: partir d’un point plus haut
- wrong: c’est impossible
- hint: Une tangente est proche de la courbe seulement près du point de contact.
- solution: Une tangente ne suit la courbe que près du point de contact : il faut en changer plus souvent.
- solution: Avec 100 pas, on obtient environ {dec: round((1 + b/100)^100;2)}.
- solution: Le résultat reste toujours un peu trop petit, car la courbe est au-dessus de ses tangentes.
