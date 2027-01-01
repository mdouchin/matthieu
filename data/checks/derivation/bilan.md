---
level: bases
---

# Bilan de départ

## bi-de-01

- about: Pente d’une droite
- draw: p = -3..2 ; d = 1..4 ; y = -5..5 ; m = -4..4
- where: m ≠ 0 ; d ≠ m
- question: Une droite passe par $A({p} ; {y})$ et $B({p + d} ; {y + m*d})$. Quelle est sa pente ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {m*d}
- wrong: {m + 1}
- solution: On divise la différence des ordonnées par celle des abscisses :
- solution: $({y + m*d} - ({y}))/({p + d} - ({p})) = {m*d}/{d} = {m}$

## bi-de-02

- about: Équation réduite d’une droite
- draw: m = -5..5 ; a = -3..4 ; p = -6..6
- where: m ≠ 0 ; a ≠ 0 ; p ≠ 0
- question: Une droite a pour pente ${m}$ et passe par $A({a} ; {m*a + p})$. Donnez son équation réduite.
- expect: line
- answer: {m}x + {p}
- wrong: {m}x + {m*a + p}
- wrong: {p}x + {m}
- wrong: {m}x + {-p}
- solution: L’équation est de la forme $y = ax + b$ (on écrit aussi $y = mx + p$). La pente est $a = {m}$.
- solution: Le point $A({a} ; {m*a + p})$ est sur la droite. On remplace $x$ par ${a}$ et $y$ par ${m*a + p}$ :
- solution: ${m*a + p} = {m} × ({a}) + b$
- solution: ${m*a + p} = {m*a} + b$
- solution: $b = {m*a + p} - ({m*a}) = {p}$
- solution: L’équation réduite est $y = {m}x + {p}$.

## bi-de-03

- about: Développer avec la lettre h
- draw: a = 2..7
- question: Développez $({a} + h)^2$.
- expect: function
- answer: {a^2} + {2*a}h + h^2
- wrong: {a^2} + h^2
- wrong: {a^2} + {a}h + h^2
- wrong: {2*a} + 2h
- solution: $({a} + h)^2 = {a}^2 + 2 × {a} × h + h^2 = {a^2} + {2*a}h + h^2$

## bi-de-04

- about: Simplifier une fraction par h
- draw: a = 2..9 ; k = 2..5
- question: Simplifiez $({a}h + {k}h^2)/h$, pour $h ≠ 0$.
- expect: function
- answer: {a} + {k}h
- wrong: {a} + {k}h^2
- wrong: {a}h + {k}h
- wrong: {a + k}h
- solution: On met $h$ en facteur, puis on simplifie :
- solution: $({a}h + {k}h^2)/h = (h({a} + {k}h))/h = {a} + {k}h$

## bi-de-05

- about: Écrire une puissance négative
- draw: n = 2..5
- question: Quelle autre écriture de $1/x^{n}$ est juste ?
- expect: choice
- answer: $x^(-{n})$
- wrong: $-x^{n}$
- wrong: $x^(1/{n})$
- wrong: $-{n}x$
- solution: Par définition, $x^(-n) = 1/x^n$.
- solution: Donc $1/x^{n} = x^(-{n})$.

## bi-de-06

- about: Réduire au même dénominateur
- draw: a = 2..5 ; b = 2..7
- where: a ≠ b ; gcd(a;b) = 1
- question: Calculez $1/{b} - 1/{a}$.
- expect: number
- answer: {1/b - 1/a}
- wrong: {1/a - 1/b}
- wrong: {1/(a*b)}
- wrong: {1/b + 1/a}
- solution: On écrit les deux fractions avec le dénominateur ${a*b}$ :
- solution: $1/{b} - 1/{a} = {a}/{a*b} - {b}/{a*b} = {a - b}/{a*b}$
