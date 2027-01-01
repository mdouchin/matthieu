---
skill: au-uni
sheet: evenements
method: $A ∩ B$ : les deux à la fois. $A ∪ B$ : au moins un des deux. $P(A ∪ B) = P(A) + P(B) - P(A ∩ B)$.
---

# Réunion et intersection

## au-uni-01

- draw: a = 2..9 ; b = 1..6 ; c = 2..9 ; d = 1..8
- where: a + b + c + d = 20 ; a ≠ c ; a ≠ b
- let: n = 5*(a + b + c + d)
- figure: venn: {5*a} ; {5*b} ; {5*c} ; {5*d}
- question: Ce diagramme répartit {n} élèves selon deux options, $A$ et $B$. On en choisit un au hasard. Quelle est la probabilité $P(A ∪ B)$ ?
- expect: number
- answer: {dec: 5*(a + b + c)/n}
- wrong: {dec: 5*(a + c)/n}
- wrong: {dec: 5*(a + 2*b + c)/n}
- wrong: {dec: 5*b/n}
- solution: On compte les élèves qui ont au moins une option :
- solution: ${5*a} + {5*b} + {5*c} = {5*(a + b + c)}$
- solution: ${5*(a + b + c)}/{n} = {dec: 5*(a + b + c)/n}$

## au-uni-02

- draw: p = 2..7 ; q = 2..7 ; r = 1..4
- where: r < p ; r < q ; p + q - r ≤ 9
- question: On donne $P(A) = {dec: p/10}$, $P(B) = {dec: q/10}$ et $P(A ∩ B) = {dec: r/10}$. Combien vaut $P(A ∪ B)$ ?
- expect: number
- answer: {dec: (p + q - r)/10}
- wrong: {dec: (p + q)/10}
- wrong: {dec: (p + q + r)/10}
- wrong: {dec: p*q/100}
- solution: On retire l’intersection, comptée deux fois :
- solution: ${dec: p/10} + {dec: q/10} - {dec: r/10} = {dec: (p + q - r)/10}$

## au-uni-03

- draw: a = 2..9 ; b = 1..8 ; c = 2..9 ; d = 1..8
- where: a + b = 10 ; a + b + c + d = 20 ; a ≠ b ; b + c ≠ 10 ; c ≠ b
- figure: venn: {5*a} ; {5*b} ; {5*c} ; {5*d}
- question: Ce diagramme répartit 100 élèves selon deux options, $A$ et $B$. Quelle est la probabilité $P_A(B)$ ?
- expect: number
- answer: {dec: b/10}
- wrong: {dec: b/20}
- wrong: {b/(b + c)}
- wrong: {dec: (b + c)/20}
- solution: On se limite à l’option $A$ : ${5*a} + {5*b} = {5*(a + b)}$ élèves, dont ${5*b}$ ont aussi l’option $B$.
- solution: ${5*b}/{5*(a + b)} = {dec: b/10}$

## au-uni-04

- draw: p = 30 | 40 | 50 | 60 ; q = 20 | 30 | 40 | 50 ; r = 10 | 15 | 20
- where: r < q ; r < p ; p + q - r < 100
- question: Sur 100 vacanciers, {p} font de la voile, {q} du vélo et {r} les deux. Combien ne font ni l’un ni l’autre ?
- expect: number
- answer: {100 - p - q + r}
- wrong: {100 - p - q - r}
- wrong: {p + q - r}
- wrong: {100 - r}
- solution: Au moins une activité : ${p} + {q} - {r} = {p + q - r}$, car les {r} qui font les deux sont comptés deux fois.
- solution: $100 - {p + q - r} = {100 - p - q + r}$
