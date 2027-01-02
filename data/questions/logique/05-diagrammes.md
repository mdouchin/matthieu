---
skill: lo-dia
sheet: lo-operations
---

# Lire un diagramme

## lo-dia-01

- level: bases
- draw: t = 0..3
- figure: sets: {if: t = 0 | inter | {if: t = 1 | union | {if: t = 2 | not | minus}}}
- question: Quel ensemble est colorié ?
- expect: choice
- answer: ${if: t = 0 | A ∩ B | {if: t = 1 | A ∪ B | {if: t = 2 | ~A | A ∖ B}}}$
- wrong: ${if: t = 0 | A ∪ B | {if: t = 1 | A ∩ B | {if: t = 2 | B | B ∖ A}}}$
- wrong: ${if: t = 2 | B ∖ A | ~A}$
- wrong: ${if: t = 3 | A ∩ B | A ∖ B}$
- hint: Prenez un point colorié. Est-il dans $A$ ? dans $B$ ?
- solution: {if: t = 0 | Seule la partie commune est coloriée : les points sont dans $A$ *et* dans $B$. | {if: t = 1 | Tout ce qui est dans $A$ *ou* dans $B$ est colorié. | {if: t = 2 | Tout est colorié, sauf $A$ : c’est le complémentaire de $A$. | Les points coloriés sont dans $A$, mais pas dans $B$.}}}
- solution: C’est ${if: t = 0 | A ∩ B | {if: t = 1 | A ∪ B | {if: t = 2 | ~A | A ∖ B}}}$.

## lo-dia-02

- level: bases
- draw: a = 1..9 ; p = 1..4 ; q = 1..4 ; r = 1..4
- let: b = a + p ; c = b + q ; d = c + r ; e = d + 2
- figure: plan: 12 6 | shape: 0,0 12,0 12,6 0,6 | round: 4.4,3 2.6 | round: 7.6,3 2.6 | label: 1.7,0.9 c A | label: 10.3,0.9 c B | label: 3.2,2.2 c {a} | label: 3.4,4 c {c} | label: 6,3 c {b} | label: 8.7,3 c {d} | label: 11.2,5.3 c {e}
- question: Donnez tous les éléments de $A$.
- expect: elements
- answer: {a} ; {b} ; {c}
- wrong: {a} ; {c}
- wrong: {a} ; {b} ; {c} ; {d}
- wrong: {b}
- hint: La partie commune est aussi dans $A$.
- solution: On lit tout ce qui est dans le disque de gauche, avec la partie commune aux deux disques.
- solution: $A = \{{a} ; {b} ; {c}\}$

## lo-dia-03

- level: bases
- draw: a = 4..15 ; b = 2..9 ; c = 4..15 ; d = 1..8
- where: a ≠ c
- figure: venn: {a} ; {b} ; {c} ; {d}
- question: Ce diagramme donne le nombre d’éléments de chaque partie. Calculez $Card(A)$.
- expect: number
- answer: {a + b}
- wrong: {a}
- wrong: {a + b + c}
- wrong: {b + c}
- hint: Le disque $A$ a deux morceaux.
- solution: Le disque $A$ contient {a} éléments qui ne sont que dans $A$, et {b} qui sont aussi dans $B$ :
- solution: ${a} + {b} = {a + b}$

## lo-dia-04

- level: methodes
- draw: a = 4..15 ; b = 2..9 ; c = 4..15 ; d = 1..8
- where: a ≠ c + d
- figure: venn: {a} ; {b} ; {c} ; {d}
- question: Ce diagramme donne le nombre d’éléments de chaque partie. Calculez $Card(~A)$.
- expect: number
- answer: {c + d}
- wrong: {d}
- wrong: {c}
- wrong: {b + c + d}
- hint: $~A$ est tout ce qui est hors du disque $A$.
- solution: Hors du disque $A$, il y a {c} éléments qui ne sont que dans $B$, et {d} qui ne sont dans aucun des deux :
- solution: ${c} + {d} = {c + d}$

## lo-dia-05

- level: methodes
- draw: a = 1..9 ; p = 1..4 ; q = 1..4 ; r = 1..4 ; t = 0 | 1
- let: b = a + p ; c = b + q ; d = c + r ; e = d + 2
- figure: plan: 12 6 | shape: 0,0 12,0 12,6 0,6 | round: 4.4,3 2.6 | round: 7.6,3 2.6 | label: 1.7,0.9 c A | label: 10.3,0.9 c B | label: 3.2,2.2 c {a} | label: 3.4,4 c {c} | label: 6,3 c {b} | label: 8.7,2.2 c {d} | label: 8.5,4 c {e}
- question: Donnez tous les éléments de ${if: t = 0 | A ∖ B | B ∖ A}$.
- expect: elements
- answer: {if: t = 0 | {a} ; {c} | {d} ; {e}}
- wrong: {if: t = 0 | {a} ; {b} ; {c} | {b} ; {d} ; {e}}
- wrong: {if: t = 0 | {d} ; {e} | {a} ; {c}}
- wrong: {b}
- hint: On retire la partie commune.
- solution: On prend les éléments de ${if: t = 0 | A | B}$, et on retire ceux qui sont aussi dans ${if: t = 0 | B | A}$ : ici, {b}.
- solution: Il reste {if: t = 0 | {a} et {c} | {d} et {e}}.

## lo-dia-06

- level: methodes
- draw: t = 0..3
- figure: sets: {if: t = 0 | neither | {if: t = 1 | either | {if: t = 2 | union | minus}}}
- question: Quelle phrase décrit la partie coloriée ?
- expect: choice
- answer: {if: t = 0 | ni dans $A$, ni dans $B$ | {if: t = 1 | dans un seul des deux ensembles | {if: t = 2 | dans l’un des deux au moins | dans $A$, mais pas dans $B$}}}
- wrong: {if: t = 0 | pas dans $A$ | {if: t = 1 | dans l’un des deux au moins | dans un seul des deux ensembles}}
- wrong: dans les deux à la fois
- wrong: {if: t = 3 | pas dans $B$ | dans $A$}
- hint: Décrivez un point de chaque morceau colorié.
- solution: {if: t = 0 | Tout ce qui est hors des deux disques est colorié. | {if: t = 1 | Les deux disques sont coloriés, sauf leur partie commune. | {if: t = 2 | Les deux disques sont coloriés en entier, avec leur partie commune. | Le disque $A$ est colorié, sauf ce qui est dans $B$.}}}
- solution: La phrase est : « {if: t = 0 | ni dans $A$, ni dans $B$ | {if: t = 1 | dans un seul des deux ensembles | {if: t = 2 | dans l’un des deux au moins | dans $A$, mais pas dans $B$}}} ».

## lo-dia-07

- level: defis
- draw: a = 4..15 ; b = 2..9 ; c = 4..15 ; d = 1..8
- figure: venn: {a} ; {b} ; {c} ; {d}
- question: Ce diagramme donne le nombre d’éléments de chaque partie. Calculez $Card(~A ∪ ~B)$.
- expect: number
- answer: {a + c + d}
- wrong: {d}
- wrong: {a + c}
- wrong: {a + b + c}
- hint: $~A ∪ ~B$ est le complémentaire d’un ensemble plus simple.
- solution: Un élément de $~A ∪ ~B$ manque à l’un des deux ensembles au moins : il n’est pas dans $A ∩ B$.
- solution: On compte donc tout, sauf les {b} éléments communs :
- solution: ${a} + {c} + {d} = {a + c + d}$

## lo-dia-08

- level: defis
- draw: a = 3..12 ; b = 2..9 ; c = 3..12 ; d = 1..8
- where: a ≠ b ; a ≠ c
- figure: venn: {a} ; {b} ; {c} ; {d}
- question: Ce diagramme donne le nombre d’éléments de chaque partie. On choisit au hasard un élément *de $A$*. Quelle est la probabilité qu’il soit aussi dans $B$ ?
- expect: number
- answer: {b/(a + b)}
- wrong: {b/(a + b + c + d)}
- wrong: {b/a}
- wrong: {b/(b + c)}
- hint: On ne choisit que parmi les éléments de $A$.
- solution: $Card(A) = {a} + {b} = {a + b}$
- solution: Parmi eux, {b} sont aussi dans $B$.
- solution: La probabilité est ${b}/{a + b}{if: gcd(b;a + b) > 1 | = {b/(a + b)} | }$.

## lo-dia-09

- level: defis
- draw: t = 0..2
- figure: sets: {if: t = 0 | neither | {if: t = 1 | either | notboth}}
- question: Quel ensemble est colorié ?
- expect: choice
- answer: ${if: t = 0 | ~A ∩ ~B | {if: t = 1 | (A ∪ B) ∖ (A ∩ B) | ~A ∪ ~B}}$
- wrong: ${if: t = 0 | ~A ∪ ~B | {if: t = 1 | ~A ∪ ~B | ~A ∩ ~B}}$
- wrong: ${if: t = 0 | ~A | {if: t = 1 | A ∪ B | ~A}}$
- wrong: ${if: t = 1 | ~A ∩ ~B | (A ∪ B) ∖ (A ∩ B)}$
- hint: {if: t = 0 | Un point colorié n’est ni dans $A$, ni dans $B$. | {if: t = 1 | On part de la réunion, et on retire quelque chose. | Seule la partie commune n’est pas coloriée.}}
- solution: {if: t = 0 | Un point colorié n’est pas dans $A$, *et* il n’est pas dans $B$. | {if: t = 1 | Les deux disques sont coloriés, sauf leur partie commune : on retire $A ∩ B$ de $A ∪ B$. | Un point colorié n’est pas dans $A$, *ou* il n’est pas dans $B$ : il manque à l’un des deux au moins.}}
- solution: C’est ${if: t = 0 | ~A ∩ ~B | {if: t = 1 | (A ∪ B) ∖ (A ∩ B) | ~A ∪ ~B}}$.
