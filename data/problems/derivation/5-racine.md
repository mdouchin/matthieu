---
id: de-prb-5
level: methodes
skill: de-prb
sheet: approximation
draw: r = 4 | 5 | 10 ; n = 1 | 2
let: a = r^2 ; b = a + n ; m = 1/(2*r) ; w = r + n/(2*r)
---

# Une racine carrée sans calculatrice

On cherche une valeur approchée de $√{b}$ à la main. On étudie $f(x) = √x$ près de ${a}$, dont on connaît la racine.

## Question

- question: Donnez $f'(x)$ pour $x > 0$.
- expect: function
- answer: 1/(2√x)
- wrong: 2√x
- wrong: 1/√x
- wrong: -1/(2√x)
- solution: C’est une dérivée à connaître : $f'(x) = 1/(2√x)$.

## Question

- question: Calculez $f'({a})$.
- expect: number
- answer: {m}
- wrong: {r/2}
- wrong: {1/r}
- wrong: {r}
- solution: $f'({a}) = 1/(2√{a}) = 1/(2 × {r}) = {m}$

## Question

- question: Donnez l’équation réduite de la tangente à la courbe de $f$ au point d’abscisse ${a}$.
- expect: line
- answer: {m}x + {r/2}
- wrong: {m}x + {r}
- wrong: {r}x + {m}
- wrong: {m}x - {r/2}
- hint: $y = f(a) + f'(a)(x - a)$.
- solution: $f({a}) = {r}$ et $f'({a}) = {m}$ :
- solution: $y = {r} + {m}(x - {a}) = {r} + {m}x - {a*m} = {m}x + {r/2}$

## Question

- question: Quelle valeur approchée de $√{b}$ la tangente donne-t-elle ?
- expect: number
- answer: {dec: w}
- wrong: {dec: r + n/r}
- wrong: {dec: r - n/(2*r)}
- wrong: {dec: r + n/10 + n}
- solution: On remplace $x$ par ${b} = {a} + {n}$ :
- solution: ${r} + {m} × {n} = {r} + {dec: n/(2*r)} = {dec: w}$
- solution: $√{b} ≈ {dec: w}$

## Question

- question: Cette valeur est-elle trop grande ou trop petite ?
- expect: choice
- answer: Trop grande : la courbe est en dessous de sa tangente.
- wrong: Trop petite : la courbe est au-dessus de sa tangente.
- wrong: Exacte : la tangente et la courbe sont confondues.
- hint: Calculez le carré de ${dec: w}$.
- solution: On élève au carré : $({r} + h)^2 = {a} + {2*r}h + h^2$, avec $h = {dec: n/(2*r)}$.
- solution: On trouve ${b} + h^2$, un peu plus que ${b}$.
- solution: La valeur est donc un peu trop grande. L’écart est très petit.
