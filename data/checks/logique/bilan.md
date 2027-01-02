---
level: bases
---

# Bilan de départ

## bi-lo-01

- about: Multiples et diviseurs
- draw: k = 3..9 ; m = 4..9 ; r = 1..2
- question: Lequel est un multiple de {k} ?
- expect: choice
- answer: {k*m}
- wrong: {k*m + r}
- wrong: {k*m - 1}
- wrong: {k*(m + 1) + 1}
- solution: ${k*m} = {k} × {m}$ : c’est un multiple de {k}. Les autres ne sont pas dans la table de {k}.

## bi-lo-02

- about: Nombres pairs et impairs
- draw: a = 3..30
- question: $k$ est un entier. Que peut-on dire de $2k + {2*a + 1}$ ?
- expect: choice
- answer: il est toujours impair
- wrong: il est toujours pair
- wrong: cela dépend de $k$
- solution: $2k$ est pair, et {2*a + 1} est impair.
- solution: La somme d’un nombre pair et d’un nombre impair est impaire.

## bi-lo-03

- about: Intervalles
- draw: a = -6..5 ; l = 2..8
- let: b = a + l
- question: Quel intervalle correspond à ${a} ≤ x < {b}$ ?
- expect: interval
- answer: [{a} ; {b}[
- wrong: ]{a} ; {b}]
- wrong: [{a} ; {b}]
- wrong: ]{a} ; {b}[
- solution: ${a}$ est compris, ${b}$ ne l’est pas : $[{a} ; {b}[$.

## bi-lo-04

- about: Équation avec un carré
- draw: k = 2..12
- question: Résolvez l’équation $x^2 = {k^2}$.
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2/2}
- wrong: {-k}
- solution: Deux nombres ont pour carré {k^2} : ${k}$ et ${-k}$.

## bi-lo-05

- about: Carré d’une somme
- draw: k = 2..9
- question: Développez $(x + {k})^2$.
- expect: expanded
- answer: x^2 + {2*k}x + {k^2}
- wrong: x^2 + {k^2}
- wrong: x^2 + {k}x + {k^2}
- wrong: 2x + {2*k}
- solution: $(x + {k})^2 = x^2 + 2 × {k}x + {k}^2 = x^2 + {2*k}x + {k^2}$

## bi-lo-06

- about: Nature d’un nombre
- draw: k = 3..12
- question: Lequel de ces nombres est un entier ?
- expect: choice
- answer: $√{k^2}$
- wrong: $√{k^2 + 1}$
- wrong: ${k}/{k + 1}$
- wrong: $0,{k}$
- solution: $√{k^2} = {k}$ : c’est un entier. Les autres sont entre deux entiers qui se suivent.
