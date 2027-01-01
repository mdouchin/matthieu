---
skill: au-dro
method: On lit $b$ là où la droite coupe l’axe vertical. Puis on avance de $1$ : la droite monte ou descend de $a$.
---

# Lire l’équation d’une droite

## au-dro-01

- draw: a = -3..3 ; b = -3..3
- where: a ≠ 0 ; b ≠ 0 ; a ≠ b ; abs(a + b) ≤ 5
- figure: curve: {a}x + ({b}) | x: -5..5 | y: -5..5 | points: (0 ; {b}) (1 ; {a + b}) | numbers
- question: Quelle est l’équation réduite de cette droite ?
- expect: line
- answer: {a}x + {b}
- wrong: {-a}x + {b}
- wrong: {b}x + {a}
- wrong: {a}x + {-b}
- solution: La droite coupe l’axe vertical en ${b}$.
- solution: De $x = 0$ à $x = 1$, elle passe de ${b}$ à ${a + b}$ : le coefficient directeur est ${a}$.
- solution: L’équation est $y = {a}x + {b}$.

## au-dro-02

- draw: n = -4..4 ; d = 2 | 3 | 4 ; b = -4..4
- where: gcd(n;d) = 1 ; abs(b + n) ≤ 4 ; n ≠ 0
- figure: curve: {n/d}x + ({b}) | x: -5..5 | y: -5..5 | points: (0 ; {b}) ({d} ; {b + n}) | numbers
- question: Quel est le coefficient directeur de cette droite ?
- expect: number
- answer: {n/d}
- wrong: {d/n}
- wrong: {-n/d}
- wrong: {n}
- solution: D’un point marqué à l’autre, on avance de ${d}$ et on {if: n > 0 | monte | descend} de ${abs(n)}$.
- solution: Le coefficient directeur est ${n/d}$.

## au-dro-03

- draw: a = -2 | -1 | 1 | 2 ; b = -4..4
- where: b ≠ 0 ; b ≠ a ; b ≠ -a
- figure: curve: {a}x + ({b}) | x: -5..5 | y: -5..5 | numbers
- question: Quelle est l’ordonnée à l’origine de cette droite ?
- expect: number
- answer: {b}
- wrong: {a}
- wrong: {-b}
- wrong: {-b/a + 1}
- solution: C’est la hauteur où la droite coupe l’axe vertical, quand $x = 0$ : ${b}$.
