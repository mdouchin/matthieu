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
- solution: On résout $f(x) = 0$ :
- solution: ${t*a}(x - {r})(x - {s}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul, et ${t*a}$ n’est pas nul.
- solution: $x - {r} = 0$ ou $x - {s} = 0$
- solution: $x = {r}$ ou $x = {s}$
- solution: Les racines sont ${r}$ et ${s}$.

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
- solution: On met $x$ en facteur :
- solution: ${a}x^2 + {-a*s}x = 0$
- solution: $x({a}x + {-a*s}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x = 0$ ou ${a}x + {-a*s} = 0$
- solution: $x = 0$ ou ${a}x = {a*s}$
- solution: $x = 0$ ou $x = {s}$
- solution: Les solutions sont 0 et ${s}$. En divisant par $x$ au départ, on aurait perdu la solution 0.

## sd-rac-03

- level: bases
- draw: k = 2..9
- question: Résolvez l’équation $x^2 = {k^2}$.
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2/2}
- wrong: ∅
- solution: On ramène tout dans le même membre, puis on factorise :
- solution: $x^2 = {k^2}$
- solution: $x^2 - {k^2} = 0$
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = x$ et $b = {k}$ :
- solution: $(x - {k})(x + {k}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x - {k} = 0$ ou $x + {k} = 0$
- solution: $x = {k}$ ou $x = {-k}$
- solution: Les solutions sont ${-k}$ et ${k}$.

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
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $({p}x - {q})(x - {s}) = 0$
- solution: ${p}x - {q} = 0$ ou $x - {s} = 0$
- solution: ${p}x = {q}$ ou $x = {s}$
- solution: $x = {q/p}$ ou $x = {s}$
- solution: Les solutions sont ${q/p}$ et ${s}$.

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
- solution: Si $x_1$ et $x_2$ sont les racines, la forme factorisée est :
- solution: $f(x) = a(x - x_1)(x - x_2)$
- solution: On remplace avec $a = {a}$, $x_1 = {r}$ et $x_2 = {s}$ :
- solution: $f(x) = {a}(x - {r})(x - {s})$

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
- solution: On remplace $x$ par ${n}$ :
- solution: $f({n}) = a({n} - ({r}))({n} - ({s})) = a × ({n-r}) × ({n-s}) = {g}a$
- solution: Or $f({n}) = {v}$ :
- solution: ${g}a = {v}$
- solution: $a = {v}/{g} = {a}$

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
- solution: $f$ s’annule en ${r}$ et en ${s}$, donc il existe un nombre $a$ tel que :
- solution: $f(x) = a(x - {r})(x - {s})$
- solution: On calcule $f(0)$ avec cette forme :
- solution: $f(0) = a × (0 - ({r})) × (0 - ({s})) = a × ({-r}) × ({-s}) = {r*s}a$
- solution: Or $f(0) = {c}$ :
- solution: ${r*s}a = {c}$
- solution: $a = {c}/{r*s} = {a}$
- solution: On remplace $a$ :
- solution: $f(x) = {a}(x - {r})(x - {s})$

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
- solution: Deux nombres ont pour carré ${n}$ : $√{n}$ et $-√{n}$.
- solution: $(x - {m})^2 = {n}$
- solution: $x - {m} = √{n}$ ou $x - {m} = -√{n}$
- solution: $x = {m} + √{n}$ ou $x = {m} - √{n}$
- solution: Les solutions sont ${m} - √{n}$ et ${m} + √{n}$.

## sd-rac-09

- level: defis
- draw: a = 1 | 2 | -1 | -2 ; m = -3..3 ; r = -5..4
- let: s = 2*m - r ; c = a*r*s
- where: m ≠ 0 ; r < s ; r*s ≠ 0 ; s ≤ 8
- question: Une parabole a pour axe de symétrie la droite d’équation $x = {m}$. Elle coupe l’axe des abscisses en ${r}$, et elle passe par le point $(0 ; {c})$. Donnez la forme factorisée de la fonction $f$ qu’elle représente.
- expect: factored
- answer: {a}(x - {r})(x - {s})
- wrong: {-a}(x - {r})(x - {s})
- wrong: {a}(x + {r})(x + {s})
- wrong: {a}(x - {r})(x - {m})
- hint: Les deux racines sont à la même distance de l’axe de symétrie.
- solution: L’axe passe au milieu des racines : l’autre racine est à la même distance de ${m}$, de l’autre côté.
- solution: $x_2 = 2 × ({m}) - ({r}) = {s}$
- solution: Donc $f(x) = a(x - {r})(x - {s})$. On utilise $f(0) = {c}$ :
- solution: $a × ({-r}) × ({-s}) = {c}$
- solution: ${r*s}a = {c}$
- solution: $a = {c}/({r*s}) = {a}$
- solution: $f(x) = {a}(x - {r})(x - {s})$
