---
skill: au-pre
method: Un nombre premier a exactement deux diviseurs, 1 et lui-même. Les premiers sont 2, 3, 5, 7, 11, 13, 17, 19, 23 et 29. Le nombre 1 n’en est pas un.
---

# Nombres premiers et diviseurs

## au-pre-01

- draw: p = 11 | 13 | 17 | 19 | 23 | 29 | 31 | 37 | 41 | 43 | 47 ; k = 7 | 9 | 11 | 13 ; f = 5 | 7 ; h = 17 | 19 | 29
- question: Lequel de ces nombres est premier ?
- expect: choice
- answer: {p}
- wrong: {3*k}
- wrong: {7*f}
- wrong: {3*h}
- solution: Les trois autres ont un diviseur autre que 1 et eux-mêmes :
- solution: ${3*k} = 3 × {k}$
- solution: ${7*f} = 7 × {f}$
- solution: ${3*h} = 3 × {h}$
- solution: Le nombre premier est {p}.

## au-pre-02

- draw: n = 10 | 20 | 30
- question: Combien y a-t-il de nombres premiers plus petits que {n} ?
- expect: number
- answer: {if: n = 10 | 4 | {if: n = 20 | 8 | 10}}
- wrong: {if: n = 10 | 5 | {if: n = 20 | 9 | 11}}
- wrong: {if: n = 10 | 3 | {if: n = 20 | 7 | 9}}
- wrong: {if: n = 10 | 6 | {if: n = 20 | 10 | 12}}
- solution: On les compte, sans oublier 2 et sans compter 1 :
- solution: 2, 3, 5, 7{if: n > 10 | , 11, 13, 17, 19}{if: n > 20 | , 23, 29}.

## au-pre-03

- draw: p = 3 | 5 | 7 ; q = 5 | 7 | 11
- where: p < q
- question: Quelle est la décomposition de {4*p*q} en produit de facteurs premiers ?
- expect: choice
- answer: $2^2 × {p} × {q}$
- wrong: $4 × {p} × {q}$
- wrong: $2 × {p} × {q}$
- wrong: $2^2 × {p*q}$
- solution: On divise par 2 tant que c’est possible, puis par les nombres premiers suivants :
- solution: ${4*p*q} = 2 × 2 × {p} × {q}$
- solution: Les nombres 4 et {p*q} ne sont pas premiers.

## au-pre-04

- draw: k = 41..119
- question: Lequel de ces nombres est divisible par 3 ?
- expect: choice
- answer: {3*k}
- wrong: {3*k + 1}
- wrong: {3*k + 2}
- wrong: {3*k + 4}
- solution: On ajoute les chiffres : la somme doit être un multiple de 3.
- solution: C’est le cas pour {3*k}, et ${3*k} = 3 × {k}$.

## au-pre-05

- question: Vrai ou faux ? Le nombre 1 est un nombre premier.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Un nombre premier a *deux* diviseurs différents : 1 et lui-même. Le nombre 1 n’en a qu’un seul.
- solution: L’affirmation est fausse.
