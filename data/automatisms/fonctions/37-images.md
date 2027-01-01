---
skill: au-ima
method: L’image se lit sur l’axe vertical, en partant de l’abscisse. Les antécédents se lisent sur l’axe horizontal, en partant de l’ordonnée.
---

# Image et antécédents sur un graphique

## au-ima-01

- draw: s = -1 | 1 ; m = -2..2 ; g = -2 | -1 | 1 | 2 ; c = -4..4
- where: abs(y) ≤ 4 ; v ≠ y
- let: v = m + g ; y = c + s*g^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe de $f$. Quelle est l’image de ${v}$ par $f$ ?
- expect: number
- answer: {y}
- wrong: {v}
- wrong: {-y}
- wrong: {if: c = y | {y + 1} | {c}}
- solution: On part de $x = {v}$, on rejoint la courbe, puis on lit la hauteur : $f({v}) = {y}$.
- solution: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | points: ({v} ; {y}) | numbers

## au-ima-02

- draw: s = -1 | 1 ; m = -2..2 ; g = 1 | 2 ; c = -4..4
- where: abs(y) ≤ 4 ; m ≠ 0
- let: y = c + s*g^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe de $f$. Quels sont les antécédents de ${y}$ par $f$ ?
- expect: set
- answer: {m - g} ; {m + g}
- wrong: {m + g}
- wrong: {-m - g} ; {-m + g}
- wrong: {y} ; {c}
- solution: On part de ${y}$ sur l’axe vertical, et on rejoint la courbe en deux points.
- solution: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | points: ({m - g} ; {y}) ({m + g} ; {y}) | numbers

## au-ima-03

- draw: s = -1 | 1 ; m = -2..2 ; g = -2 | -1 | 1 | 2 ; c = -4..4
- where: abs(y) ≤ 4 ; abs(v) ≠ abs(y)
- let: v = m + g ; y = c + s*g^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | points: ({v} ; {y}) | numbers
- question: Voici la courbe de $f$, avec un point marqué. Quelle phrase est vraie ?
- expect: choice
- answer: ${v}$ est un antécédent de ${y}$
- wrong: ${y}$ est un antécédent de ${v}$
- wrong: ${v}$ est l’image de ${y}$
- wrong: $f({y}) = {v}$
- solution: Le point a pour coordonnées $({v} ; {y})$ : $f({v}) = {y}$.
- solution: ${y}$ est l’image de ${v}$, et ${v}$ est un antécédent de ${y}$.
