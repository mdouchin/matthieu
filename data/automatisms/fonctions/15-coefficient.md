---
skill: au-cod
method: On divise la différence des ordonnées par celle des abscisses : $a = (y_B - y_A)/(x_B - x_A)$.
---

# Coefficient directeur avec deux points

## au-cod-01

- draw: p = -4..4 ; q = -5..5 ; d = 2..4 ; a = -4..4
- where: abs(a) > 1
- question: Une droite passe par $A({p} ; {q})$ et $B({p + d} ; {q + a*d})$. Quel est son coefficient directeur ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {1/a}
- wrong: {a*d}
- solution: Les ordonnées varient de ${a*d}$ quand les abscisses varient de ${d}$ :
- solution: ${a*d}/{d} = {a}$

## au-cod-02

- draw: p = -4..4 ; q = -5..5 ; d = 2..6 ; n = -5..5
- where: abs(n) > 1 ; gcd(n;d) = 1
- question: Une droite passe par $A({p} ; {q})$ et $B({p + d} ; {q + n})$. Quel est son coefficient directeur ?
- expect: number
- answer: {n/d}
- wrong: {d/n}
- wrong: {-n/d}
- wrong: {n*d}
- solution: Les ordonnées varient de ${n}$ quand les abscisses varient de ${d}$.
- solution: Le coefficient directeur est ${n/d}$.

## au-cod-03

- draw: p = 0..4 ; q = -5..5 ; d = 2..4 ; a = -4..4
- where: abs(a) > 1
- question: Une fonction affine $f$ vérifie $f({p}) = {q}$ et $f({p + d}) = {q + a*d}$. Quel est le coefficient directeur de sa droite ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {a*d}
- wrong: {1/a}
- solution: $f(x)$ varie de ${a*d}$ quand $x$ varie de ${d}$ :
- solution: ${a*d}/{d} = {a}$
