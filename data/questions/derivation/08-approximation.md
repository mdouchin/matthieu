---
skill: de-app
sheet: approximation
---

# Approximation affine

## de-app-01

- level: methodes
- draw: a = 1..6 ; y = -5..9 ; m = -6..6 ; n = 1 | 2 | 3
- where: y ≠ 0 ; m ≠ 0 ; y ≠ m ; a ≠ y
- question: On sait que $f({a}) = {y}$ et $f'({a}) = {m}$. Donnez une valeur approchée de $f({dec: a + n/10})$ avec la tangente.
- expect: number
- answer: {dec: y + m*n/10}
- wrong: {dec: y + n/10}
- wrong: {dec: y - m*n/10}
- wrong: {y + m}
- hint: $f(a + h) ≈ f(a) + f'(a)h$.
- solution: ${dec: a + n/10} = {a} + {dec: n/10}$, donc $h = {dec: n/10}$.
- solution: $f({a} + h) ≈ f({a}) + f'({a})h$
- solution: On remplace :
- solution: ${y} + ({m}) × {dec: n/10} = {y} + ({dec: m*n/10}) = {dec: y + m*n/10}$
- solution: $f({dec: a + n/10}) ≈ {dec: y + m*n/10}$

## de-app-02

- level: methodes
- draw: a = 2..9 ; n = 1 | 2
- question: Avec l’approximation affine de $f(x) = x^2$ en ${a}$, quelle valeur approchée de ${dec: a + n/100}^2$ obtient-on ?
- expect: number
- answer: {dec: a^2 + 2*a*n/100}
- wrong: {dec: a^2 + n/100}
- wrong: {dec: a^2 + a*n/100}
- wrong: {dec: a^2 + 2*a*n/10}
- hint: $f(a + h) ≈ f(a) + f'(a)h$, avec $f'(x) = 2x$.
- solution: On pose $f(x) = x^2$, $a = {a}$ et $h = {dec: n/100}$.
- solution: $f({a}) = {a}^2 = {a^2}$
- solution: $f'(x) = 2x$, donc $f'({a}) = {2*a}$.
- solution: $f({a} + h) ≈ f({a}) + f'({a})h$ :
- solution: ${a^2} + {2*a} × {dec: n/100} = {a^2} + {dec: 2*a*n/100} = {dec: a^2 + 2*a*n/100}$

## de-app-03

- level: methodes
- draw: r = 2 | 4 | 5 | 10 ; n = 1 | 2
- let: a = r^2 ; b = a + n
- question: Avec l’approximation affine de $f(x) = √x$ en ${a}$, quelle valeur approchée de $√{b}$ obtient-on ?
- expect: number
- answer: {dec: r + n/(2*r)}
- wrong: {dec: r + n/r}
- wrong: {dec: r + n/2}
- wrong: {dec: r - n/(2*r)}
- hint: $f'(x) = 1/(2√x)$.
- solution: ${b} = {a} + {n}$, donc $a = {a}$ et $h = {n}$.
- solution: $f({a}) = √{a} = {r}$
- solution: $f'({a}) = 1/(2√{a}) = 1/{2*r}$
- solution: $f({a} + h) ≈ f({a}) + f'({a})h$ :
- solution: ${r} + 1/{2*r} × {n} = {r} + {dec: n/(2*r)} = {dec: r + n/(2*r)}$
- solution: $√{b} ≈ {dec: r + n/(2*r)}$

## de-app-04

- level: defis
- draw: a = 1 | 2 | 5 ; n = 1 | 2 | 3
- question: Avec l’approximation affine de $f(x) = 1/x$ en ${a}$, quelle valeur approchée de $1/({dec: a + n/100})$ obtient-on ?
- expect: number
- answer: {dec: 1/a - n/(100*a^2)}
- wrong: {dec: 1/a + n/(100*a^2)}
- wrong: {dec: 1/a - n/10}
- wrong: {dec: 1/a - n/(1000*a^2)}
- hint: $f'(x) = -1/x^2$.
- solution: ${dec: a + n/100} = {a} + {dec: n/100}$, donc $h = {dec: n/100}$.
- solution: $f({a}) = 1/{a} = {dec: 1/a}$
- solution: $f'({a}) = -1/{a}^2 = {dec: -1/a^2}$
- solution: $f({a} + h) ≈ f({a}) + f'({a})h$ :
- solution: ${dec: 1/a} + ({dec: -1/a^2}) × {dec: n/100} = {dec: 1/a} - {dec: n/(100*a^2)} = {dec: 1/a - n/(100*a^2)}$

## de-app-05

- level: bases
- draw: a = 1..6 ; y = -5..9 ; m = -6..6
- where: y ≠ 0 ; m ≠ 0 ; y ≠ m ; a ≠ y ; a ≠ m
- question: On sait que $f({a}) = {y}$ et $f'({a}) = {m}$. Pour $h$ proche de 0, à quoi $f({a} + h)$ est-il à peu près égal ?
- expect: choice
- answer: ${y} + {m}h$
- wrong: ${m} + {y}h$
- wrong: ${y} + {a}h$
- wrong: ${y} + {m}$
- solution: Près du point de contact, la courbe est presque confondue avec sa tangente.
- solution: $f({a} + h) ≈ f({a}) + f'({a})h$
- solution: $f({a} + h) ≈ {y} + {m}h$

## de-app-06

- level: defis
- draw: a = 2..9 ; n = 1..5
- question: L’approximation affine de $f(x) = x^2$ en ${a}$ donne $({a} + h)^2 ≈ {a^2} + {2*a}h$. Pour $h = {dec: n/10}$, quel est l’écart avec la valeur exacte ?
- expect: number
- answer: {dec: n^2/100}
- wrong: {dec: n/10}
- wrong: {dec: 2*a*n/10}
- wrong: 0
- hint: Développez $({a} + h)^2$ et comparez.
- solution: On développe la valeur exacte :
- solution: $({a} + h)^2 = {a^2} + {2*a}h + h^2$
- solution: L’approximation oublie le terme $h^2$. L’écart est donc $h^2$ :
- solution: $({dec: n/10})^2 = {dec: n^2/100}$

## de-app-07

- level: bases
- draw: a = -3..5 ; y = -5..6 ; m = -5..5
- where: a ≠ 0 ; y ≠ 0 ; m ≠ 0 ; y ≠ m
- question: On sait que $f({a}) = {y}$ et $f'({a}) = {m}$. Sur la tangente en ${a}$, de combien varie $y$ quand $x$ augmente de 1 ?
- expect: number
- answer: {m}
- wrong: {y}
- wrong: {y + m}
- wrong: 1
- solution: La tangente en ${a}$ est une droite de pente $f'({a}) = {m}$.
- solution: Quand $x$ augmente de 1, l’ordonnée d’un point de la droite varie de la pente : ${m}$.

## de-app-08

- level: bases
- draw: k = 4..11 ; d = 1 | 2 | -1 | -2
- let: b = k^2 + d
- question: On cherche une valeur approchée de $√{b}$ avec la tangente à la courbe de $√x$ en un nombre $a$. On veut $a$ proche de {b}, avec une racine carrée entière. Quel nombre $a$ prend-on ?
- expect: number
- answer: {k^2}
- wrong: {k}
- wrong: {b}
- wrong: {(k+1)^2}
- hint: Cherchez un carré parfait, comme 9, 16, 25…
- solution: On cherche un carré parfait proche de {b} : ${k}^2 = {k^2}$.
- solution: On prend $a = {k^2}$, dont la racine est {k}. L’écart est $h = {b} - {k^2} = {d}$.

## de-app-09

- level: defis
- draw: a = 5..20 ; n = 1..3
- let: h = n/10
- question: Le côté d’un carré mesure {a} cm. On l’augmente de {dec: h} cm. Avec l’approximation affine de $f(x) = x^2$ en {a}, de combien l’aire augmente-t-elle à peu près, en cm² ?
- expect: number
- answer: {dec: 2*a*h}
- wrong: {dec: a*h}
- wrong: {dec: h^2}
- wrong: {dec: a^2 + 2*a*h}
- hint: L’augmentation est à peu près $f'({a}) × h$.
- solution: On a $f({a} + h) ≈ f({a}) + f'({a})h$. L’aire augmente donc d’environ $f'({a})h$.
- solution: $f'(x) = 2x$, donc $f'({a}) = {2*a}$ :
- solution: ${2*a} × {dec: h} = {dec: 2*a*h}$
- solution: L’augmentation exacte est de {dec: 2*a*h + h^2} cm² : l’écart est de {dec: h^2} cm².
