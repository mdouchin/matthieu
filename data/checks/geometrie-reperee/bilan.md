---
level: bases
---

# Bilan de départ

## bi-gr-01

- about: Milieu d’un segment
- draw: a = -5..5 ; b = -5..5 ; p = 1..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; q ≠ 0 ; a ≠ b ; a ≠ p
- question: On donne $A({a - p} ; {b - q})$ et $B({a + p} ; {b + q})$. Quelles sont les coordonnées du milieu de $[AB]$ ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({p} ; {q})
- wrong: ({2*a} ; {2*b})
- wrong: ({b} ; {a})
- solution: $x = ({a - p} + ({a + p}))/2 = {a}$
- solution: $y = ({b - q} + ({b + q}))/2 = {b}$. Le milieu est $({a} ; {b})$.

## bi-gr-02

- about: Distance entre deux points
- draw: p = -4..5 ; q = -4..5 ; a = 3 | 4 | 6 | 8 ; b = 3 | 4 | 6 | 8 ; s = -1 | 1
- where: isSquare(a^2 + b^2) = 1 ; p ≠ 0 ; q ≠ 0
- question: Dans un repère orthonormé, on donne $A({p} ; {q})$ et $B({p + a} ; {q + s*b})$. Calculez la distance $AB$.
- expect: number
- answer: {root: a^2 + b^2}
- wrong: {a^2 + b^2}
- wrong: {a + b}
- wrong: {abs(a - b)}
- solution: $AB^2 = ({p + a} - ({p}))^2 + ({q + s*b} - ({q}))^2 = {a^2} + {b^2} = {a^2 + b^2}$
- solution: $AB = √{a^2 + b^2} = {root: a^2 + b^2}$

## bi-gr-03

- about: Équation réduite d’une droite
- draw: m = -5..5 ; p = -7..7
- where: m ≠ 0 ; p ≠ 0 ; abs(m) ≠ abs(p)
- question: Une droite a pour équation $y = {m}x + {p}$. Quelle est sa pente ?
- expect: number
- answer: {m}
- wrong: {p}
- wrong: {-m}
- wrong: {-p/m}
- solution: Dans $y = mx + p$, la pente est le nombre devant $x$ : ${m}$.

## bi-gr-04

- about: Système de deux équations
- draw: p = -5..6 ; q = -5..6
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q ; p + q ≠ 0
- question: Trouvez le point dont les coordonnées vérifient $x + y = {p + q}$ et $x - y = {p - q}$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: ({2*p} ; {2*q})
- wrong: ({p} ; {-q})
- solution: On ajoute les deux équations : $2x = {2*p}$, donc $x = {p}$.
- solution: ${p} + y = {p + q}$, donc $y = {q}$.

## bi-gr-05

- about: Vecteurs orthogonaux
- sheet: ps-orthogonalite
- draw: a = -6..6 ; b = -6..6
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: Dans un repère orthonormé, quel vecteur est orthogonal à $vec(u)({a} ; {b})$ ?
- expect: choice
- answer: $vec(v)({-b} ; {a})$
- wrong: $vec(v)({b} ; {a})$
- wrong: $vec(v)({-a} ; {-b})$
- wrong: $vec(v)({a} ; {-b})$
- solution: On échange les coordonnées et on change un signe : $vec(v)({-b} ; {a})$.
- solution: Vérification : ${a} × ({-b}) + ({b}) × ({a}) = 0$.

## bi-gr-06

- about: Forme canonique
- sheet: canonique
- draw: a = -7..7
- where: a ≠ 0 ; abs(a) ≠ 1 ; abs(a) ≠ 2
- question: Quelle écriture est égale à $x^2 + {2*a}x$ ?
- expect: choice
- answer: $(x + {a})^2 - {a^2}$
- wrong: $(x + {a})^2$
- wrong: $(x + {2*a})^2 - {4*a^2}$
- wrong: $(x + {a})^2 + {a^2}$
- solution: $(x + {a})^2 = x^2 + {2*a}x + {a^2}$
- solution: On soustrait ${a^2}$ : $x^2 + {2*a}x = (x + {a})^2 - {a^2}$.
