---
skill: au-nul
sheet: produit-nul
method: Un produit est nul si un de ses facteurs est nul : on résout une petite équation par facteur.
---

# Équation produit nul

## au-nul-01

- draw: a = -7..7 ; b = -7..7
- where: a ≠ 0 ; b ≠ 0 ; a ≠ b ; a ≠ -b
- question: Résolvez l’équation $(x + {-a})(x + {-b}) = 0$.
- expect: set
- answer: {a} ; {b}
- wrong: {-a} ; {-b}
- wrong: {a} ; {-b}
- wrong: {-a} ; {b}
- solution: $x + {-a} = 0$ donne $x = {a}$.
- solution: $x + {-b} = 0$ donne $x = {b}$.

## au-nul-02

- draw: p = 2..5 ; q = -7..7 ; r = -6..6
- where: q ≠ 0 ; r ≠ 0 ; gcd(p;q) = 1 ; q ≠ p*r
- question: Résolvez l’équation $({p}x + {q})(x + {r}) = 0$.
- expect: set
- answer: {-q/p} ; {-r}
- wrong: {q/p} ; {r}
- wrong: {-q} ; {-r}
- wrong: {-p/q} ; {-r}
- solution: ${p}x + {q} = 0$ donne $x = {-q/p}$.
- solution: $x + {r} = 0$ donne $x = {-r}$.

## au-nul-03

- draw: p = 2..6 ; a = -8..8
- where: a ≠ 0
- question: Résolvez l’équation ${p}x(x + {a}) = 0$.
- expect: set
- answer: 0 ; {-a}
- wrong: {-a}
- wrong: 0 ; {a}
- wrong: {-p} ; {-a}
- solution: Le facteur ${p}x$ s’annule en $0$.
- solution: $x + {a} = 0$ donne $x = {-a}$.

## au-nul-04

- draw: a = -9..9
- where: a ≠ 0
- question: Résolvez l’équation $(x + {a})^2 = 0$.
- expect: set
- answer: {-a}
- wrong: {a}
- wrong: {a} ; {-a}
- wrong: {a^2}
- solution: Un carré est nul si le nombre est nul : $x + {a} = 0$, donc $x = {-a}$.
