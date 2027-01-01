---
skill: sd-for
sheet: formes
---

# Reconnaître et développer

## sd-for-01

- level: bases
- draw: a = -5..5 ; b = -6..6 ; c = -9..9
- where: a ≠ 0 ; a ≠ 1 ; b ≠ 0 ; c ≠ 0 ; a ≠ b ; a ≠ c ; b ≠ c
- question: Soit $f(x) = {c} + {b}x + {a}x^2$. Quel est le coefficient $a$, celui de $x^2$ ?
- expect: number
- answer: {a}
- wrong: {b}
- wrong: {c}
- wrong: {-a}
- solution: On range les termes, du plus grand degré au plus petit :
- solution: $f(x) = {c} + {b}x + {a}x^2 = {a}x^2 + {b}x + {c}$
- solution: On compare avec $ax^2 + bx + c$ : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: Le coefficient de $x^2$ est donc ${a}$.

## sd-for-02

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; r = -5..5 ; s = -5..5
- where: r < s ; r + s ≠ 0 ; r * s ≠ 0
- let: b = -a*(r+s) ; c = a*r*s
- question: Développez et réduisez $f(x) = {a}(x - {r})(x - {s})$.
- expect: expanded
- answer: {a}x^2 + {b}x + {c}
- wrong: {a}x^2 + {-b}x + {c}
- wrong: {a}x^2 + {b}x + {-c}
- wrong: {a}x^2 + {c}
- hint: Développez d’abord les deux parenthèses, puis multipliez par le coefficient.
- solution: On développe d’abord les deux parenthèses :
- solution: $(x - {r})(x - {s}) = x^2 - {s}x - {r}x + {r*s} = x^2 - {r+s}x + {r*s}$
- solution: On remplace dans $f(x)$, puis on multiplie chaque terme par ${a}$ :
- solution: $f(x) = {a}(x^2 - {r+s}x + {r*s}) = {a}x^2 + {b}x + {c}$

## sd-for-03

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; b = -5..5 ; c = -8..8 ; n = -3..-1
- where: b ≠ 0 ; c ≠ 0
- let: v = a*n^2 + b*n + c
- question: Soit $f(x) = {a}x^2 + {b}x + {c}$. Calculez $f({n})$.
- expect: number
- answer: {v}
- wrong: {-a*n^2 + b*n + c}
- wrong: {a*n^2 - b*n + c}
- wrong: {2*a*n + b*n + c}
- hint: Le carré d’un nombre négatif est positif.
- solution: On remplace chaque $x$ par ${n}$, entre parenthèses :
- solution: $f({n}) = {a} × ({n})^2 + ({b}) × ({n}) + ({c}) = {a} × {n^2} + ({b*n}) + ({c}) = {a*n^2} + ({b*n}) + ({c}) = {v}$

## sd-for-04

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -4..4 ; k = -6..6
- where: m ≠ 0 ; k ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k
- question: Développez et réduisez $f(x) = {a}(x - {m})^2 + {k}$.
- expect: expanded
- answer: {a}x^2 + {b}x + {c}
- wrong: {a}x^2 + {c}
- wrong: {a}x^2 + {-b}x + {c}
- wrong: {a}x^2 + {b}x + {c+1}
- hint: $(x - m)^2 = x^2 - 2mx + m^2$.
- solution: On développe d’abord le carré, avec $(x - m)^2 = x^2 - 2mx + m^2$ :
- solution: $(x - {m})^2 = x^2 - {2*m}x + {m^2}$
- solution: On remplace dans $f(x)$ :
- solution: $f(x) = {a}(x^2 - {2*m}x + {m^2}) + {k} = {a}x^2 + {b}x + {a*m^2} + {k} = {a}x^2 + {b}x + {c}$

## sd-for-05

- level: bases
- draw: a = 2..5 ; b = 2..6 ; c = 1..9
- question: Laquelle de ces expressions définit une fonction polynôme du second degré ?
- expect: choice
- answer: ${b}x - {a}x^2$
- wrong: ${a}x^3 + {b}x^2 + {c}$
- wrong: ${b}x + {c}$
- wrong: ${a}/x^2 + {c}$
- solution: Une fonction polynôme du second degré s’écrit $ax^2 + bx + c$, avec $a ≠ 0$.
- solution: ${a}x^3 + {b}x^2 + {c}$ a un terme en $x^3$ : elle est du troisième degré.
- solution: ${b}x + {c}$ n’a pas de terme en $x^2$ : c’est une fonction affine.
- solution: ${a}/x^2 + {c}$ a un $x$ au dénominateur : ce n’est pas un polynôme.
- solution: ${b}x - {a}x^2 = -{a}x^2 + {b}x$
- solution: C’est bien la forme demandée, avec $a = -{a}$, $b = {b}$ et $c = 0$.

## sd-for-06

- level: methodes
- draw: n = 1..3
- question: On connaît les trois formes d’une même fonction $f$ du second degré. Laquelle donne tout de suite {if: n = 1 | les solutions de $f(x) = 0$ | {if: n = 2 | le minimum ou le maximum de $f$ | l’image de 0}} ?
- expect: choice
- answer: {if: n = 1 | la forme factorisée | {if: n = 2 | la forme canonique | la forme développée}}
- wrong: {if: n = 1 | la forme canonique | {if: n = 2 | la forme développée | la forme factorisée}}
- wrong: {if: n = 1 | la forme développée | {if: n = 2 | la forme factorisée | la forme canonique}}
- wrong: aucune des trois
- solution: La forme factorisée $a(x - x_1)(x - x_2)$ montre les racines : ce sont les solutions de $f(x) = 0$.
- solution: La forme canonique $a(x - α)^2 + β$ montre le sommet, donc le minimum ou le maximum $β$.
- solution: La forme développée $ax^2 + bx + c$ montre l’image de 0, car $f(0) = c$.
- solution: Ici, c’est donc {if: n = 1 | la forme factorisée | {if: n = 2 | la forme canonique | la forme développée}}.

## sd-for-07

- level: methodes
- draw: p = -6..6 ; q = 2..7 ; c = 1..9
- where: p ≠ 0 ; abs(p) ≠ q
- question: Soit $f(x) = (m - {p})x^2 + {q}x + {c}$. Pour quelle valeur de $m$ cette fonction n’est-elle *pas* du second degré ?
- expect: number
- answer: {p}
- wrong: {-p}
- wrong: 0
- wrong: {q}
- solution: $f$ est du second degré si le coefficient de $x^2$ n’est pas nul.
- solution: Ce coefficient est $m - {p}$. On cherche quand il est nul :
- solution: $m - {p} = 0$
- solution: $m = {p}$
- solution: Pour $m = {p}$, il reste $f(x) = {q}x + {c}$ : $f$ est une fonction affine.

## sd-for-08

- level: defis
- draw: a = 1 | 2 | 3 | -1 | -2 ; r = -4..4 ; s = -4..4
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0 ; abs(r) ≠ 1 ; abs(s) ≠ 1
- let: b = -a*(r+s) ; c = a*r*s
- question: Soit $f(x) = ax^2 + bx + c$ avec $f(0) = {c}$, $f(1) = {a+b+c}$ et $f(-1) = {a-b+c}$. Donnez la forme développée de $f(x)$.
- expect: expanded
- answer: {a}x^2 + {b}x + {c}
- wrong: {a}x^2 + {-b}x + {c}
- wrong: {b}x^2 + {a}x + {c}
- wrong: {a}x^2 + {b}x + {-c}
- hint: Écrivez les trois égalités avec $a$, $b$ et $c$, puis ajoutez les deux dernières.
- solution: $f(0) = c$, donc $c = {c}$.
- solution: $f(1) = a + b + c$, donc $a + b = {a+b+c} - ({c}) = {a+b}$.
- solution: $f(-1) = a - b + c$, donc $a - b = {a-b+c} - ({c}) = {a-b}$.
- solution: On ajoute les deux dernières égalités :
- solution: $2a = {a+b} + ({a-b}) = {2*a}$
- solution: Donc $a = {a}$, puis $b = {a+b} - ({a}) = {b}$.
- solution: $f(x) = {a}x^2 + {b}x + {c}$

## sd-for-09

- level: defis
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -4..4 ; k = -6..6
- where: abs(m) > 1 ; k ≠ 0 ; a*m^2 + k ≠ 0
- let: c = a*m^2 + k
- question: Une fonction $f$ du second degré a pour sommet le point $({m} ; {k})$, et $f(0) = {c}$. Donnez la forme développée de $f(x)$.
- expect: expanded
- answer: {a}x^2 + {-2*a*m}x + {c}
- wrong: {a}x^2 + {2*a*m}x + {c}
- wrong: {a}x^2 + {-2*a*m}x + {k}
- wrong: {-a}x^2 + {-2*a*m}x + {c}
- hint: Écrivez la forme canonique avec $a$ inconnu, puis utilisez $f(0)$.
- solution: Le sommet donne $α = {m}$ et $β = {k}$ dans la forme canonique :
- solution: $f(x) = a(x - ({m}))^2 + ({k})$
- solution: On cherche $a$ avec $f(0) = {c}$ :
- solution: ${m^2}a + ({k}) = {c}$
- solution: ${m^2}a = {c-k}$
- solution: $a = {c-k}/{m^2} = {a}$
- solution: On développe :
- solution: $f(x) = {a}(x - ({m}))^2 + ({k}) = {a}x^2 + {-2*a*m}x + {c}$

## sd-for-10

- level: defis
- draw: r = -4..4 ; a = 2..4 ; b = -6..6
- where: abs(r) > 1 ; b ≠ 0 ; b - r*a ≠ 0 ; abs(b) ≠ a
- let: m = b - r*a ; c = -r*b
- question: Pour tout réel $x$, $(x - {r})(ax + b) = {a}x^2 + {m}x + {c}$. Que vaut $b$ ?
- expect: number
- answer: {b}
- wrong: {c}
- wrong: {-b}
- wrong: {m}
- hint: Développez le membre de gauche, puis comparez les termes sans $x$.
- solution: On développe le membre de gauche. Son terme sans $x$ est le produit de ${-r}$ et de $b$.
- solution: Les deux formes sont égales pour tout $x$, donc leurs termes sans $x$ sont égaux :
- solution: ${-r}b = {c}$
- solution: $b = {c}/({-r}) = {b}$
