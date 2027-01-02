---
skill: tr-rel
sheet: relation-trigonometrique
---

# Du cosinus au sinus

## tr-rel-01

- level: bases
- draw: b = 2..9 ; a = 1..8 ; t = -1 | 1 ; f = 0 | 1
- where: a < b ; gcd(a;b) = 1
- let: p = t*a/b
- question: On sait que ${if: f = 0 | cos | sin}(x) = {p}$. Que vaut ${if: f = 0 | sin | cos}^2(x)$ ?
- expect: number
- answer: {1 - p^2}
- wrong: {1 - p}
- wrong: {p^2}
- wrong: {1 + p^2}
- hint: $cos^2(x) + sin^2(x) = 1$.
- solution: $cos^2(x) + sin^2(x) = 1$, donc ${if: f = 0 | sin^2(x) = 1 - cos^2(x) | cos^2(x) = 1 - sin^2(x)}$.
- solution: ${if: f = 0 | sin | cos}^2(x) = 1 - ({p})^2 = 1 - {a^2}/{b^2} = {1 - p^2}$

## tr-rel-02

- level: bases
- draw: k = 2..9 ; t = -1 | 1 ; m = 1..3
- question: Simplifiez ${k} {if: t > 0 | + | -} {m}cos^2(x) {if: t > 0 | + | -} {m}sin^2(x)$.
- expect: number
- answer: {k + t*m}
- wrong: {k}
- wrong: {k - t*m}
- wrong: {k + 2*t*m}
- hint: Regroupez $cos^2(x)$ et $sin^2(x)$.
- solution: On met {if: t > 0 | {m} | $-{m}$} en facteur :
- solution: ${k} {if: t > 0 | + | -} {m}(cos^2(x) + sin^2(x))$
- solution: $cos^2(x) + sin^2(x) = 1$, donc on obtient :
- solution: ${k} {if: t > 0 | + | -} {m} × 1 = {k + t*m}$

## tr-rel-03

- level: bases
- draw: m = 2..4 ; n = 1..3 ; g = 0 | 1 ; f = 0 | 1
- where: n < m ; gcd(m;n) = 1 ; m + n ≠ 4
- let: c = m^2 + n^2 ; a = g*(m^2 - n^2) + (1 - g)*2*m*n ; b = (1 - g)*(m^2 - n^2) + g*2*m*n
- question: $x$ est entre $0$ et $π/2$, et ${if: f = 0 | cos | sin}(x) = {a}/{c}$. Calculez ${if: f = 0 | sin | cos}(x)$.
- expect: number
- answer: {b/c}
- wrong: {1 - a/c}
- wrong: {-b/c}
- wrong: {c/b}
- hint: Calculez d’abord ${if: f = 0 | sin | cos}^2(x)$.
- solution: ${if: f = 0 | sin^2(x) = 1 - cos^2(x) | cos^2(x) = 1 - sin^2(x)} = 1 - {a^2}/{c^2} = {b^2}/{c^2}$
- solution: Entre $0$ et $π/2$, le cosinus et le sinus sont positifs :
- solution: ${if: f = 0 | sin | cos}(x) = {b}/{c}$

## tr-rel-04

- level: methodes
- draw: m = 2..4 ; n = 1..3 ; g = 0 | 1 ; f = 0 | 1 ; q = 1..3
- where: n < m ; gcd(m;n) = 1 ; m + n ≠ 4
- let: c = m^2 + n^2 ; a = g*(m^2 - n^2) + (1 - g)*2*m*n ; b = (1 - g)*(m^2 - n^2) + g*2*m*n ; h = π*(2*q + 1)/4 ; u = sign(cos(h)) ; v = sign(sin(h)) ; s = (1 - f)*u + f*v ; t = (1 - f)*v + f*u
- question: $x$ est entre ${pi: q/2}$ et ${pi: (q + 1)/2}$, et ${if: f = 0 | cos | sin}(x) = {s*a/c}$. Calculez ${if: f = 0 | sin | cos}(x)$.
- expect: number
- answer: {t*b/c}
- wrong: {-t*b/c}
- wrong: {1 - s*a/c}
- wrong: {t*a/c}
- hint: Le carré donne deux valeurs opposées. Le quart de cercle donne le signe.
- solution: ${if: f = 0 | sin^2(x) = 1 - cos^2(x) | cos^2(x) = 1 - sin^2(x)} = 1 - {a^2}/{c^2} = {b^2}/{c^2}$
- solution: Donc ${if: f = 0 | sin | cos}(x)$ vaut ${b}/{c}$ ou $-{b}/{c}$.
- solution: $x$ est entre ${pi: q/2}$ et ${pi: (q + 1)/2}$ : son point a une {if: f = 0 | ordonnée | abscisse} {if: t > 0 | positive | négative}.
- solution: ${if: f = 0 | sin | cos}(x) = {t*b/c}$

## tr-rel-05

- level: methodes
- draw: b = 2..7 ; a = 1..6 ; t = -1 | 1
- where: a < b ; gcd(a;b) = 1 ; isSquare(b^2 - a^2) = 0
- let: d = b^2 - a^2
- question: $x$ est entre {if: t > 0 | $0$ et $π/2$ | $π/2$ et $π$}, et $sin(x) = {a}/{b}$. Calculez la valeur exacte de $cos(x)$.
- expect: number
- answer: {if: t > 0 | {root: d}/{b} | -{root: d}/{b}}
- wrong: {if: t > 0 | -{root: d}/{b} | {root: d}/{b}}
- wrong: {t*d/b^2}
- wrong: {t*(b - a)/b}
- hint: Calculez $cos^2(x)$, puis choisissez le signe.
- solution: $cos^2(x) = 1 - sin^2(x) = 1 - {a^2}/{b^2} = {d/b^2}$
- solution: Entre {if: t > 0 | $0$ et $π/2$, le cosinus est positif | $π/2$ et $π$, le cosinus est négatif}.
- solution: $cos(x) = {if: t > 0 | {root: d}/{b} | -{root: d}/{b}}$

## tr-rel-06

- level: methodes
- draw: a = 2..9 ; b = 1..8
- where: a ≠ b
- question: Simplifiez $A = {a}cos^2(x) + {b}sin^2(x)$ : il ne doit rester qu’un seul $cos^2(x)$, ou un seul $sin^2(x)$.
- expect: trigo
- answer: {a - b}cos^2(x) + {b}
- wrong: {a + b}cos^2(x)
- wrong: {a - b}cos^2(x) + {a}
- wrong: {a + b}
- hint: Remplacez $sin^2(x)$ par $1 - cos^2(x)$.
- solution: $sin^2(x) = 1 - cos^2(x)$, donc :
- solution: $A = {a}cos^2(x) + {b}(1 - cos^2(x))$
- solution: $A = {a}cos^2(x) + {b} - {b}cos^2(x)$
- solution: $A = {a - b}cos^2(x) + {b}$
- solution: Avec le sinus, on trouve aussi $A = {a} + {b - a}sin^2(x)$.

## tr-rel-07

- level: defis
- draw: k = 2..6 ; m = -5..5
- where: m ≠ 0
- question: Simplifiez ${k}(cos(x) + sin(x))^2 + {k}(cos(x) - sin(x))^2 + {m}$.
- expect: number
- answer: {2*k + m}
- wrong: {k + m}
- wrong: {4*k + m}
- wrong: {m}
- hint: Développez chaque carré avec une identité remarquable.
- solution: Avec les identités remarquables $(a + b)^2 = a^2 + 2ab + b^2$ et $(a - b)^2 = a^2 - 2ab + b^2$ :
- solution: $(cos(x) + sin(x))^2 = 1 + 2cos(x)sin(x)$
- solution: $(cos(x) - sin(x))^2 = 1 - 2cos(x)sin(x)$
- solution: La somme de ces deux carrés est 2. L’expression vaut donc :
- solution: ${k} × 2 + {m} = {2*k + m}$

## tr-rel-08

- level: defis
- draw: b = 2..7 ; a = 1..9 ; t = -1 | 1
- where: a < 1.4*b ; gcd(a;b) = 1 ; a ≠ b
- let: s = t*a/b
- question: On sait que $cos(x) + sin(x) = {s}$. Que vaut $cos(x)sin(x)$ ?
- expect: number
- answer: {(s^2 - 1)/2}
- wrong: {(1 - s^2)/2}
- wrong: {s^2 - 1}
- wrong: {s^2/2}
- hint: Mettez la somme au carré.
- solution: On met la somme au carré, avec l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$ :
- solution: $(cos(x) + sin(x))^2 = 1 + 2cos(x)sin(x)$
- solution: Or ce carré vaut $({s})^2 = {s^2}$. Donc :
- solution: $2cos(x)sin(x) = {s^2} - 1$
- solution: $cos(x)sin(x) = {(s^2 - 1)/2}$

## tr-rel-09

- level: defis
- draw: k = 2..6 ; f = 0 | 1
- let: d = 1 + k^2
- question: $x$ est entre $0$ et $π/2$, et ${if: f = 0 | sin(x) = {k}cos(x) | cos(x) = {k}sin(x)}$. Calculez la valeur exacte de ${if: f = 0 | cos | sin}(x)$.
- expect: number
- answer: √{d}/{d}
- wrong: {1/d}
- wrong: {k}√{d}/{d}
- wrong: √{d}
- hint: Remplacez ${if: f = 0 | sin | cos}(x)$ dans $cos^2(x) + sin^2(x) = 1$.
- solution: On remplace dans $cos^2(x) + sin^2(x) = 1$ :
- solution: ${if: f = 0 | cos | sin}^2(x) + {k^2}{if: f = 0 | cos | sin}^2(x) = 1$
- solution: ${if: f = 0 | cos | sin}^2(x) = 1/{d}$
- solution: Entre $0$ et $π/2$, ce nombre est positif :
- solution: $1/√{d} = √{d}/{d}$
