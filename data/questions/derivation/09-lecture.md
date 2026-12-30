---
skill: de-lec
sheet: lire-derivee
---

# Lire un nombre dérivé

## de-lec-01

- level: bases
- draw: p = -3..3 ; y = -3..3 ; s = -3..3 ; q = 1/4 | -1/4 | 1/2 | -1/2
- where: p ≠ 0 ; s ≠ 0 ; y ≠ s ; p ≠ s
- let: o = y - s*p
- question: La droite est la tangente à la courbe de $f$ au point marqué, d’abscisse ${p}$. Que vaut $f'({p})$ ?
- figure: curve: {q}(x - ({p}))^2 + {s}(x - ({p})) + {y} & {s}x + {o} | x: -5..5 | y: -5..5 | points: ({p} ; {y}) | numbers
- expect: number
- answer: {s}
- wrong: {y}
- wrong: {-s}
- wrong: {p}
- hint: Partez du point marqué, avancez de 1 vers la droite, et regardez de combien la tangente monte ou descend.
- solution: $f'({p})$ est la pente de la tangente au point d’abscisse ${p}$.
- solution: On part du point marqué et on avance de 1 : la tangente {if: s > 0 | monte | descend} de ${abs(s)}$.
- solution: $f'({p}) = {s}$

## de-lec-02

- level: bases
- draw: a = 1/2 | -1/2 | 1 | -1 ; m = -2..2 ; n = -2 | -1 | 0 | 1 | 2
- let: p = m + n ; k = -2*a ; y = a*n^2 + k ; g = a*n
- where: p ≠ 0
- question: On regarde la courbe de $f$ au point marqué, d’abscisse ${p}$. Quel est le signe de $f'({p})$ ?
- figure: curve: {a}(x - ({m}))^2 + {k} | x: -5..5 | y: -5..5 | points: ({p} ; {y})
- expect: choice
- answer: {if: g > 0 | $f'({p}) > 0$ | {if: g < 0 | $f'({p}) < 0$ | $f'({p}) = 0$}}
- wrong: {if: g > 0 | $f'({p}) < 0$ | $f'({p}) > 0$}
- wrong: {if: g = 0 | $f'({p}) < 0$ | $f'({p}) = 0$}
- hint: Imaginez la tangente en ce point : monte-t-elle ou descend-elle ?
- solution: On imagine la tangente au point marqué.
- solution: {if: g > 0 | Elle monte : sa pente est positive. | {if: g < 0 | Elle descend : sa pente est négative. | Elle est horizontale : sa pente est nulle.}}
- solution: Donc $f'({p}) {if: g > 0 | > | {if: g < 0 | < | =}} 0$.

## de-lec-03

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = -c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Pour quelles valeurs de $x$ a-t-on $f'(x) = 0$ ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: set
- answer: {r} ; {s}
- wrong: {r - 1} ; {s + 1}
- wrong: {m}
- wrong: {-s - 1} ; {-r - 1}
- hint: Cherchez les points où la tangente est horizontale.
- solution: $f'(x) = 0$ signifie que la tangente est horizontale.
- solution: C’est le cas au sommet de la bosse et au fond du creux.
- solution: On lit leurs abscisses : ${r}$ et ${s}$.

## de-lec-04

- level: methodes
- draw: p = -3..3 ; o = -3..3 ; s = -3..3 ; q = 1/4 | -1/4 | 1/2 | -1/2
- where: p ≠ 0 ; s ≠ 0 ; o ≠ s ; o ≠ 0 ; abs(s*p + o) ≤ 4
- let: y = s*p + o
- question: Lisez sur la figure l’équation réduite de la tangente au point marqué.
- figure: curve: {q}(x - ({p}))^2 + {s}(x - ({p})) + {y} & {s}x + {o} | x: -5..5 | y: -5..5 | points: ({p} ; {y}) | numbers
- expect: line
- answer: {s}x + {o}
- wrong: {o}x + {s}
- wrong: {-s}x + {o}
- wrong: {s}x + {-o}
- hint: Lisez la pente, puis le point où la droite coupe l’axe vertical.
- solution: L’équation réduite est de la forme $y = mx + p$.
- solution: Quand on avance de 1, la droite {if: s > 0 | monte | descend} de ${abs(s)}$ : $m = {s}$.
- solution: Elle coupe l’axe vertical en ${o}$ : $p = {o}$.
- solution: $y = {s}x + {o}$

## de-lec-05

- level: bases
- draw: a = 1 | -1 | 1/2 | -1/2 ; m = -3..3 ; k = -3..3
- where: k ≠ m ; m ≠ 0 ; k ≠ 0
- question: Pour quelle valeur de $x$ a-t-on $f'(x) = 0$ ?
- figure: curve: {a}(x - ({m}))^2 + {k} | x: -5..5 | y: -5..5 | numbers
- expect: number
- answer: {m}
- wrong: {k}
- wrong: {-m}
- wrong: 0
- hint: En quel point la tangente est-elle horizontale ?
- solution: $f'(x) = 0$ signifie que la tangente est horizontale.
- solution: Pour une parabole, c’est le cas au sommet seulement.
- solution: On lit l’abscisse du sommet : $x = {m}$.

## de-lec-06

- level: methodes
- draw: p = -2..2 ; y = -2..2 ; n = -3 | -1 | 1 | 3 ; q = 1/4 | -1/4
- where: p ≠ 0
- let: s = n/2 ; o = y - s*p
- question: La droite est la tangente à la courbe de $f$ au point marqué, d’abscisse ${p}$. Que vaut $f'({p})$ ?
- figure: curve: {q}(x - ({p}))^2 + ({s})(x - ({p})) + {y} & ({s})x + ({o}) | x: -5..5 | y: -5..5 | points: ({p} ; {y}) ({p + 2} ; {y + n}) | numbers
- expect: number
- answer: {s}
- wrong: {n}
- wrong: {2/n}
- wrong: {-s}
- hint: Entre les deux points marqués de la tangente, divisez ce que l’on monte par ce que l’on avance.
- solution: $f'({p})$ est la pente de la tangente. On la calcule avec les deux points marqués :
- solution: $f'({p}) = ({y + n} - ({y}))/({p + 2} - ({p})) = {n}/2$

## de-lec-07

- level: defis
- draw: p = -3..3 ; y = -3..3 ; s = -3..3 ; q = 1/4 | -1/4 | 1/2 | -1/2 ; n = 1 | 2
- where: p ≠ 0 ; s ≠ 0 ; y ≠ s ; y ≠ 0 ; p > 0
- let: o = y - s*p
- question: À l’aide de la tangente dessinée, donnez une valeur approchée de $f({dec: p + n/10})$.
- figure: curve: {q}(x - ({p}))^2 + {s}(x - ({p})) + {y} & {s}x + {o} | x: -5..5 | y: -5..5 | points: ({p} ; {y}) | numbers
- expect: number
- answer: {dec: y + s*n/10}
- wrong: {dec: y + n/10}
- wrong: {dec: y - s*n/10}
- wrong: {y + s}
- hint: Lisez $f({p})$ et $f'({p})$, puis utilisez $f(a + h) ≈ f(a) + f'(a)h$.
- solution: On lit l’ordonnée du point marqué : $f({p}) = {y}$.
- solution: On lit la pente de la tangente : $f'({p}) = {s}$.
- solution: Ici, $h = {dec: n/10}$ :
- solution: ${y} + ({s}) × {dec: n/10} = {y} + ({dec: s*n/10}) = {dec: y + s*n/10}$
- solution: $f({dec: p + n/10}) ≈ {dec: y + s*n/10}$

## de-lec-08

- level: defis
- draw: p = -2 | 2 ; o = -2..2 ; n = -3 | -1 | 1 | 3 ; q = 1/4 | -1/4
- where: o ≠ 0
- let: s = n/2 ; y = s*p + o
- question: Lisez sur la figure l’équation réduite de la tangente au point d’abscisse ${p}$.
- figure: curve: {q}(x - ({p}))^2 + ({s})(x - ({p})) + ({y}) & ({s})x + ({o}) | x: -5..5 | y: -5..5 | points: ({p} ; {y}) (0 ; {o}) | numbers
- expect: line
- answer: ({s})x + {o}
- wrong: ({-s})x + {o}
- wrong: {n}x + {o}
- wrong: ({s})x + {-o}
- hint: La tangente passe par les deux points marqués.
- solution: La tangente coupe l’axe vertical en ${o}$.
- solution: On calcule sa pente avec les deux points marqués :
- solution: $m = ({y} - ({o}))/({p} - 0) = {s*p}/({p}) = {s}$
- solution: $y = ({s})x + {o}$
