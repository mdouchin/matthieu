---
id: lo-prb-1
level: bases
skill: lo-prb
sheet: lo-operations
draw: a = 20..40 ; b = 5..18 ; c = 15..35 ; d = 10..40
where: a ≠ c ; c ≠ d ; a ≠ d ; b ≠ d ; b ≠ c ; a ≠ b
---

# Théâtre et musique

Dans un lycée, on interroge {a + b + c + d} élèves. {a + b} font du théâtre, {b + c} font de la musique, et {b} font les deux. On note $T$ l’ensemble des élèves qui font du théâtre, et $M$ celui des élèves qui font de la musique.

## Question

- question: Combien d’élèves font du théâtre, mais pas de musique ?
- expect: number
- answer: {a}
- wrong: {a + b}
- wrong: {a + b + c}
- wrong: {b}
- hint: On cherche $Card(T ∖ M)$.
- solution: Parmi les {a + b} élèves de $T$, on retire les {b} qui font aussi de la musique :
- solution: ${a + b} - {b} = {a}$

## Question

- question: Calculez $Card(T ∪ M)$.
- expect: number
- answer: {a + b + c}
- wrong: {a + 2*b + c}
- wrong: {a + c}
- wrong: {b}
- hint: Dans ${a + b} + {b + c}$, les élèves qui font les deux sont comptés deux fois.
- solution: $Card(T ∪ M) = Card(T) + Card(M) - Card(T ∩ M)$
- solution: ${a + b} + {b + c} - {b} = {a + b + c}$

## Question

- question: Combien d’élèves ne font ni théâtre, ni musique ?
- expect: number
- answer: {d}
- wrong: {d + b}
- wrong: {a + b + c}
- wrong: {c + d}
- hint: C’est le complémentaire de $T ∪ M$.
- solution: Les élèves qui ne font ni l’un, ni l’autre forment le complémentaire de $T ∪ M$ :
- solution: ${a + b + c + d} - {a + b + c} = {d}$
- solution: venn: {a} ; {b} ; {c} ; {d}
- solution: Sur ce diagramme, $A$ est $T$, et $B$ est $M$.

## Question

- question: Un élève affirme : « Tous ceux qui font de la musique font aussi du théâtre. » Combien d’élèves interrogés sont des contre-exemples ?
- expect: number
- answer: {c}
- wrong: {b}
- wrong: {a}
- wrong: {d}
- hint: Un contre-exemple fait de la musique, mais pas de théâtre.
- solution: La phrase dit que $M ⊂ T$. Un contre-exemple est dans $M$, mais pas dans $T$ :
- solution: ${b + c} - {b} = {c}$
- solution: Un seul aurait suffi pour montrer que la phrase est fausse.
