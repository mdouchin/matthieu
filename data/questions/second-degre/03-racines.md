---
skill: sd-rac
sheet: racines
---

# Racines et forme factorisée

## sd-rac-01

- level: bases
- draw: a = 2..5 ; t = -1 | 1 ; r = -7..7 ; s = -7..7
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Quelles sont les racines de $f(x) = {t*a}(x - {r})(x - {s})$ ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {t*a} ; {r} ; {s}
- wrong: {r*s} ; {r+s}
- hint: Un produit est nul si l’un de ses facteurs est nul.
- solution: $x - {r} = 0$ donne $x = {r}$, et $x - {s} = 0$ donne $x = {s}$. Le coefficient ${t*a}$ n’est jamais nul.

## sd-rac-02

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; s = -7..7
- where: s ≠ 0 ; a * s ≠ s
- question: Résolvez l’équation ${a}x^2 + {-a*s}x = 0$.
- expect: set
- answer: 0 ; {s}
- wrong: {s}
- wrong: 0 ; {-s}
- wrong: 0 ; {-a*s}
- hint: Mettez $x$ en facteur.
- solution: ${a}x^2 + {-a*s}x = {a}x(x - {s})$. Le produit est nul pour $x = 0$ ou $x = {s}$. En divisant par $x$, on perdrait la solution 0.

## sd-rac-03

- level: bases
- draw: k = 2..9
- question: Résolvez l’équation $x^2 = {k^2}$.
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2/2}
- wrong: ∅
- solution: $x^2 - {k^2} = (x - {k})(x + {k})$, donc $x = {k}$ ou $x = {-k}$. Il ne faut pas oublier la solution négative.

## sd-rac-04

- level: methodes
- draw: p = 2..5 ; q = -7..7 ; s = -6..6
- where: q ≠ 0 ; s ≠ 0 ; gcd(p;q) = 1 ; p * s ≠ q
- question: Résolvez l’équation $({p}x - {q})(x - {s}) = 0$.
- expect: set
- answer: {q/p} ; {s}
- wrong: {q} ; {s}
- wrong: {-q/p} ; {-s}
- wrong: {p/q} ; {s}
- solution: ${p}x - {q} = 0$ donne $x = {q/p}$, et $x - {s} = 0$ donne $x = {s}$.

## sd-rac-05

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 | -3 ; r = -5..5 ; s = -5..5
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Une fonction du second degré a pour racines ${r}$ et ${s}$, et le coefficient de $x^2$ vaut ${a}$. Donnez sa forme factorisée.
- expect: factored
- answer: {a}(x - {r})(x - {s})
- wrong: {a}(x + {r})(x + {s})
- wrong: {a}(x - {r})(x + {s})
- wrong: {-a}(x - {r})(x - {s})
- solution: La forme factorisée est $a(x - x_1)(x - x_2)$, donc ${a}(x - {r})(x - {s})$.

## sd-rac-06

- level: methodes
- draw: a = 2 | 3 | -1 | -2 | -3 ; r = -4..4 ; s = -4..4 ; n = -2..3
- where: r < s ; n ≠ r ; n ≠ s ; r ≠ 0 ; s ≠ 0
- let: g = (n-r)*(n-s) ; v = a*g
- question: On sait que $f(x) = a(x - {r})(x - {s})$ et que $f({n}) = {v}$. Que vaut $a$ ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {v}
- wrong: {a+1}
- hint: Remplacez $x$ par ${n}$.
- solution: $f({n}) = a × ({n-r}) × ({n-s}) = {g}a$. Donc ${g}a = {v}$, et $a = {a}$.

## sd-rac-07

- level: defis
- draw: a = 1 | 2 | 3 | -1 | -2 ; r = -5..5 ; s = -5..5
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- let: c = a*r*s
- question: Une fonction $f$ du second degré s’annule en ${r}$ et en ${s}$, et $f(0) = {c}$. Donnez la forme factorisée de $f(x)$.
- expect: factored
- answer: {a}(x - {r})(x - {s})
- wrong: {c}(x - {r})(x - {s})
- wrong: {a}(x + {r})(x + {s})
- wrong: {-a}(x - {r})(x - {s})
- hint: Écrivez $f(x) = a(x - {r})(x - {s})$, puis calculez $f(0)$.
- solution: $f(x) = a(x - {r})(x - {s})$, donc $f(0) = a × ({-r}) × ({-s}) = {r*s}a$. Comme $f(0) = {c}$, on a $a = {a}$, et $f(x) = {a}(x - {r})(x - {s})$.

## sd-rac-08

- level: defis
- draw: m = -5..5 ; n = 2 | 3 | 5 | 6 | 7 | 10 | 11
- where: m ≠ 0
- question: Résolvez l’équation $(x - {m})^2 = {n}$.
- expect: set
- answer: {m} - √{n} ; {m} + √{n}
- wrong: {m} + √{n}
- wrong: {-m} - √{n} ; {-m} + √{n}
- wrong: {m - n} ; {m + n}
- hint: Un nombre dont le carré vaut ${n}$ est $√{n}$ ou $-√{n}$.
- solution: $x - {m} = √{n}$ ou $x - {m} = -√{n}$, donc $x = {m} + √{n}$ ou $x = {m} - √{n}$.
