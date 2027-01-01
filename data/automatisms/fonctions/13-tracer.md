---
skill: au-tra
method: On place l’ordonnée à l’origine $b$ sur l’axe vertical. Puis on avance de $1$ et on monte de $a$, ou on descend si $a$ est négatif.
---

# Tracer une droite

## au-tra-01

- draw: a = -3..3 ; b = -3..3
- where: a ≠ 0 ; b ≠ 0 ; a ≠ b
- question: Quelle est la droite d’équation $y = {a}x + {b}$ ?
- expect: choice
- answer: curve: {a}x + ({b}) | x: -4..4 | y: -4..4
- wrong: curve: {-a}x + ({b}) | x: -4..4 | y: -4..4
- wrong: curve: {b}x + ({a}) | x: -4..4 | y: -4..4
- wrong: curve: {a}x + ({-b}) | x: -4..4 | y: -4..4
- solution: Elle coupe l’axe vertical à la hauteur ${b}$.
- solution: Quand on avance de $1$, elle {if: a > 0 | monte | descend} de ${abs(a)}$.

## au-tra-02

- draw: p = -2..2 ; q = -2..2 ; a = -3 | -2 | 2 | 3
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q
- question: Quelle droite passe par le point $A({p} ; {q})$ et a pour coefficient directeur ${a}$ ?
- expect: choice
- answer: curve: {a}x + ({q - a*p}) | x: -4..4 | y: -4..4 | points: ({p} ; {q})
- wrong: curve: {-a}x + ({q + a*p}) | x: -4..4 | y: -4..4 | points: ({p} ; {q})
- wrong: curve: {1/a}x + ({q - p/a}) | x: -4..4 | y: -4..4 | points: ({p} ; {q})
- wrong: curve: {a}x + ({p - a*q}) | x: -4..4 | y: -4..4 | points: ({q} ; {p})
- solution: On place $A$ : ${p}$ se lit sur l’axe horizontal, ${q}$ sur l’axe vertical.
- solution: De ce point, on avance de $1$ et on {if: a > 0 | monte | descend} de ${abs(a)}$.

## au-tra-03

- draw: a = -4..4 ; b = -5..5 ; p = -4..4
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; v ≠ p
- let: v = a*p + b
- question: Pour tracer la droite d’équation $y = {a}x + {b}$, on peut placer le point…
- expect: choice
- answer: $A({p} ; {v})$
- wrong: $A({v} ; {p})$
- wrong: $A({p} ; {a*p - b})$
- wrong: $A({-p} ; {v})$
- solution: On remplace $x$ par ${p}$ :
- solution: ${a} × ({p}) + ({b}) = {v}$
