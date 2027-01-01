---
skill: de-tan
sheet: tangente
---

# Équation de tangente

## de-tan-01

- level: bases
- draw: a = -4..5 ; y = -6..6 ; m = -5..5
- where: a ≠ 0 ; m ≠ 0 ; y ≠ m ; y - m*a ≠ 0 ; y ≠ 0
- let: p = y - m*a
- question: On sait que $f({a}) = {y}$ et $f'({a}) = {m}$. Donnez l’équation réduite de la tangente au point d’abscisse ${a}$.
- expect: line
- answer: {m}x + {p}
- wrong: {m}x + {y}
- wrong: {y}x + {m - y*a}
- wrong: {m}x + {y + m*a}
- hint: $y = f(a) + f'(a)(x - a)$.
- solution: On écrit la formule avec $a = {a}$ :
- solution: $y = f({a}) + f'({a})(x - ({a}))$
- solution: On remplace, on développe, puis on réduit :
- solution: $y = {y} + ({m})(x - ({a})) = {y} + ({m})x + ({-m*a}) = {m}x + {p}$

## de-tan-02

- level: bases
- draw: a = -3..5 ; m = -6..6 ; p = -7..7
- where: m ≠ 0 ; p ≠ 0 ; m ≠ p ; a ≠ 0
- question: La tangente à la courbe de $f$ au point d’abscisse ${a}$ a pour équation $y = {m}x + {p}$. Que vaut $f'({a})$ ?
- expect: number
- answer: {m}
- wrong: {p}
- wrong: {m*a + p}
- wrong: {-m}
- solution: Dans $y = mx + p$, la pente est $m$, le nombre qui multiplie $x$.
- solution: $f'({a})$ est la pente de la tangente au point d’abscisse ${a}$.
- solution: $f'({a}) = {m}$

## de-tan-03

- level: bases
- draw: a = -3..5 ; m = -6..6 ; p = -7..7
- where: m ≠ 0 ; p ≠ 0 ; a ≠ 0 ; a ≠ 1 ; m*a + p ≠ m
- question: La tangente à la courbe de $f$ au point d’abscisse ${a}$ a pour équation $y = {m}x + {p}$. Que vaut $f({a})$ ?
- expect: number
- answer: {m*a + p}
- wrong: {m}
- wrong: {p}
- wrong: {m*a - p}
- hint: Le point de contact est à la fois sur la courbe et sur la tangente.
- solution: Le point d’abscisse ${a}$ de la courbe est aussi sur la tangente.
- solution: Son ordonnée est donc :
- solution: $f({a}) = {m} × ({a}) + ({p}) = {m*a} + ({p}) = {m*a + p}$

## de-tan-04

- level: methodes
- draw: b = -5..5 ; c = -6..6 ; a = -3..4
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; 2*a + b ≠ 0 ; c ≠ a^2
- let: m = 2*a + b ; y = a^2 + a*b + c ; p = c - a^2
- question: Soit $f(x) = x^2 + {b}x + {c}$. Donnez l’équation réduite de la tangente au point d’abscisse ${a}$.
- expect: line
- answer: {m}x + {p}
- wrong: {m}x + {y}
- wrong: {m}x + {c}
- wrong: {-m}x + {y + m*a}
- hint: Calculez $f({a})$, puis $f'({a})$, et remplacez dans $y = f(a) + f'(a)(x - a)$.
- solution: On calcule l’image :
- solution: $f({a}) = ({a})^2 + ({b}) × ({a}) + ({c}) = {y}$
- solution: On dérive, puis on calcule le nombre dérivé :
- solution: $f'(x) = 2x + {b}$
- solution: $f'({a}) = 2 × ({a}) + ({b}) = {m}$
- solution: On remplace dans la formule, puis on réduit :
- solution: $y = {y} + ({m})(x - ({a})) = {y} + ({m})x + ({-m*a}) = {m}x + {p}$

## de-tan-05

- level: methodes
- draw: a = -2 | -1 | 1 | 2 ; c = -6..6
- where: c ≠ 0 ; c ≠ 2*a^3 ; c ≠ -a^3
- let: m = 3*a^2 ; y = a^3 + c ; p = c - 2*a^3
- question: Soit $f(x) = x^3 + {c}$. Donnez l’équation réduite de la tangente au point d’abscisse ${a}$.
- expect: line
- answer: {m}x + {p}
- wrong: {m}x + {y}
- wrong: {m}x + {c}
- wrong: {-m}x + {y + m*a}
- hint: La dérivée de $x^3$ est $3x^2$.
- solution: $f({a}) = ({a})^3 + ({c}) = {y}$
- solution: $f'(x) = 3x^2$
- solution: $f'({a}) = 3 × ({a})^2 = {m}$
- solution: On remplace dans la formule, puis on réduit :
- solution: $y = {y} + {m}(x - ({a})) = {y} + {m}x + ({-m*a}) = {m}x + {p}$

## de-tan-06

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; n = 1..3
- let: k = n*a^2 ; y = n*a ; p = 2*n*a
- question: Soit $f(x) = {k}/x$. Donnez l’équation réduite de la tangente au point d’abscisse ${a}$.
- expect: line
- answer: -{n}x + {p}
- wrong: {n}x + {p}
- wrong: -{n}x + {y}
- wrong: {n}x
- hint: La dérivée de $1/x$ est $-1/x^2$.
- solution: $f({a}) = {k}/({a}) = {y}$
- solution: $f'(x) = -{k}/x^2$
- solution: $f'({a}) = -{k}/({a})^2 = -{k}/{a^2} = -{n}$
- solution: On remplace dans la formule, puis on réduit :
- solution: $y = {y} + (-{n})(x - ({a})) = {y} - {n}x + ({n*a}) = -{n}x + {p}$

## de-tan-07

- level: defis
- draw: r = -4..3 ; d = 2 | 4 ; c = -5..5
- where: c ≠ 0 ; r ≠ 0 ; r + d ≠ 0 ; 2*r + d ≠ 0
- let: s = r + d ; b = -3*(r + s)/2 ; m = 3*r*s
- question: Soit $f(x) = x^3 + {b}x^2 + {m}x + {c}$. En quelles abscisses la tangente à la courbe est-elle horizontale ?
- expect: set
- answer: {r} ; {s}
- wrong: {-r} ; {-s}
- wrong: {r}
- wrong: 0 ; {r + s}
- hint: Une droite horizontale a une pente nulle : résolvez $f'(x) = 0$.
- solution: Une tangente horizontale a pour pente 0. On dérive :
- solution: $f'(x) = 3x^2 + {2*b}x + {m}$
- solution: On résout $f'(x) = 0$ :
- solution: $3x^2 + {2*b}x + {m} = 0$
- solution: $Δ = b^2 - 4ac = ({2*b})^2 - 4 × 3 × ({m}) = {4*b^2 - 12*m}$
- solution: $√Δ = √{4*b^2 - 12*m} = {3*d}$
- solution: $x_1 = ({-2*b} - {3*d})/(2 × 3) = {6*r}/6 = {r}$
- solution: $x_2 = ({-2*b} + {3*d})/(2 × 3) = {6*s}/6 = {s}$
- solution: La tangente est horizontale aux abscisses ${r}$ et ${s}$.

## de-tan-08

- level: defis
- draw: b = -5..5 ; c = -6..6 ; a = -4..4 ; p = -9..9
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; 2*a + b ≠ 0 ; p ≠ c - a^2 ; p ≠ 0
- let: m = 2*a + b
- question: Soit $f(x) = x^2 + {b}x + {c}$. En quelle abscisse la tangente est-elle parallèle à la droite d’équation $y = {m}x + {p}$ ?
- expect: number
- answer: {a}
- wrong: {m}
- wrong: {2*a}
- wrong: {-a}
- hint: Deux droites parallèles ont la même pente.
- solution: La droite a pour pente ${m}$. Des droites parallèles ont la même pente.
- solution: On cherche donc $x$ tel que $f'(x) = {m}$ :
- solution: $2x + {b} = {m}$
- solution: $2x = {2*a}$
- solution: $x = {a}$

## de-tan-09

- level: defis
- draw: a = -4..4 ; b = -6..6 ; c = -8..8
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; 2*a + b ≠ 0 ; c - a^2 ≠ 0
- let: m = 2*a + b ; p = c - a^2 ; y = m*a + p
- question: Soit $f(x) = x^2 + {b}x + c$. La tangente à sa courbe au point d’abscisse ${a}$ a pour équation $y = {m}x + {p}$. Que vaut $c$ ?
- expect: number
- answer: {c}
- wrong: {p}
- wrong: {p - a^2}
- wrong: {y}
- hint: Le point d’abscisse ${a}$ est à la fois sur la tangente et sur la courbe.
- solution: Le point de contact est sur la tangente. On calcule son ordonnée :
- solution: ${m} × ({a}) + ({p}) = {y}$
- solution: Il est aussi sur la courbe, donc $f({a}) = {y}$ :
- solution: $({a})^2 + ({b}) × ({a}) + c = {y}$
- solution: ${a^2 + a*b} + c = {y}$
- solution: $c = {c}$
