---
id: lo-prb-5
level: methodes
skill: lo-prb
sheet: lo-implication
draw: k = 3..6 ; d = 1..9
let: c = k*(k - 1) - d
where: c > 0 ; c ≠ d ; d^2 - c > 0 ; d + 1 - k ≠ 0 ; d ≠ k
---

# Élever au carré sans se tromper

On veut résoudre l’équation $(E)$ : $√(x + {c}) = x - {d}$.

## Question

- question: Une racine carrée n’est jamais négative. Quelle condition est donc *nécessaire* pour que $x$ soit une solution ?
- expect: choice
- answer: $x ≥ {d}$
- wrong: $x ≤ {d}$
- wrong: $x ≥ 0$
- wrong: $x ≥ {c}$
- hint: Le membre de droite est égal à une racine carrée.
- solution: Si $x$ est une solution, $x - {d}$ est égal à une racine carrée, donc $x - {d} ≥ 0$.
- solution: Il faut que $x ≥ {d}$.

## Question

- question: On élève les deux membres au carré. Quelle équation obtient-on, une fois développée et rangée ?
- expect: choice
- answer: $x^2 - {2*d + 1}x + {d^2 - c} = 0$
- wrong: $x^2 - {2*d + 1}x + {d^2 + c} = 0$
- wrong: $x^2 - x - {d^2 + c} = 0$
- wrong: $x^2 - {2*d}x + {d^2 - c} = 0$
- hint: $(x - {d})^2 = x^2 - {2*d}x + {d^2}$.
- solution: $x + {c} = (x - {d})^2$, donc $x + {c} = x^2 - {2*d}x + {d^2}$.
- solution: On met tout du même côté : $x^2 - {2*d + 1}x + {d^2 - c} = 0$.

## Question

- question: Cette équation s’écrit aussi $(x - {d + k})(x - ({d + 1 - k})) = 0$. Calculez $x - {d}$ pour la plus petite des deux solutions.
- expect: number
- answer: {1 - k}
- wrong: {k}
- wrong: {k - 1}
- wrong: {d + 1 - k}
- hint: La plus petite solution est ${d + 1 - k}$.
- solution: Les solutions sont {d + k} et ${d + 1 - k}$.
- solution: ${d + 1 - k} - {d} = {1 - k}$
- solution: C’est négatif : ${d + 1 - k}$ ne peut pas être une solution de $(E)$.

## Question

- question: Donnez l’ensemble des solutions de $(E)$.
- expect: set
- answer: {d + k}
- wrong: {d + 1 - k} ; {d + k}
- wrong: {d + 1 - k}
- wrong: ∅
- hint: Il reste à vérifier {d + k} dans l’équation de départ.
- solution: $√({d + k} + {c}) = √{d + k + c} = {k}$
- solution: ${d + k} - {d} = {k}$
- solution: Les deux membres sont égaux : {d + k} est la seule solution.

## Question

- question: Pourquoi fallait-il vérifier ?
- expect: choice
- answer: élever au carré donne une implication, pas une équivalence
- wrong: élever au carré est une erreur
- wrong: une équation du second degré n’a qu’une solution
- wrong: il faut vérifier toutes les équations
- hint: $a = b$ entraine $a^2 = b^2$. Et dans l’autre sens ?
- solution: $a = b$ entraine $a^2 = b^2$, mais la réciproque est fausse : $(-3)^2 = 3^2$.
- solution: En élevant au carré, on garde toutes les solutions, mais on peut en ajouter de fausses.
