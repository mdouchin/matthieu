---
skill: de-alg
sheet: pentes-secantes
---

# Pentes des sécantes en Python

## de-alg-01

- level: bases
- draw: a = 1..6 ; h = 1..4
- figure: code: def f(x): | → return x**2 | a = {a} | h = {h} | print((f(a + h) - f(a))/h)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {2*a + h}
- wrong: {(2*a + h)*h}
- wrong: {2*a}
- wrong: {h}
- hint: Calculez $f({a + h})$ et $f({a})$, puis la pente de la sécante.
- solution: Ici, $a + h = {a + h}$. On calcule la pente de la sécante :
- solution: $({a + h}^2 - {a}^2)/{h} = ({(a + h)^2} - {a^2})/{h} = {2*a + h}$

## de-alg-02

- level: bases
- draw: a = 1..9 ; n = 2 | 3
- question: La fonction $f(x) = x^{n}$ est écrite en Python, avec `a = {a}`. Quelle expression donne la pente de la sécante entre les points d’abscisses `a` et `a + h` ?
- expect: choice
- answer: `(f(a + h) - f(a))/h`
- wrong: `f(a + h) - f(a)/h`
- wrong: `(f(a + h) - f(a))/a`
- wrong: `f(a + h)/(a + h)`
- hint: On divise la différence des images par celle des abscisses.
- solution: La différence des images est `f(a + h) - f(a)`, et celle des abscisses est `h`.
- solution: La division se fait en dernier : il faut des parenthèses autour de la différence, `(f(a + h) - f(a))/h`.

## de-alg-03

- level: bases
- draw: a = 1..9 ; d = -9..9
- where: d ≠ 0 ; d ≠ a
- question: Un programme calcule les pentes des sécantes entre les points d’abscisses {a} et ${a} + h$. Pour $h = 0,1$, puis 0,01, puis 0,001, il affiche ${dec: d + 1/10}$, ${dec: d + 1/100}$ et ${dec: d + 1/1000}$. Quelle est la valeur probable de $f'({a})$ ?
- expect: number
- answer: {d}
- wrong: {d + 1}
- wrong: {a}
- wrong: 0
- hint: De quel nombre entier ces pentes se rapprochent-elles ?
- solution: Quand $h$ se rapproche de 0, les pentes se rapprochent de {d}.
- solution: Ce nombre est le nombre dérivé : $f'({a}) = {d}$. C’est une conjecture, que le calcul peut prouver.

## de-alg-04

- level: methodes
- draw: n = 3..6
- figure: code: h = 1 | for k in range({n}): | → print(h) | → h = h/2
- question: Ce programme affiche les écarts `h` utilisés pour les sécantes. Quel est le dernier nombre affiché ?
- expect: number
- answer: {1/2^(n-1)}
- wrong: {1/2^n}
- wrong: {1/(2*n)}
- wrong: {1/2^(n-2)}
- hint: Au premier tour, le programme affiche 1.
- solution: Il y a {n} tours. Au premier, le programme affiche 1, puis il divise `h` par 2.
- solution: Avant le dernier affichage, on a donc divisé {n - 1} fois par 2 :
- solution: $1/2^{n-1} = {1/2^(n-1)}$

## de-alg-05

- level: methodes
- draw: p = -4..4 ; i = 1..3
- where: 2*(p + i) + 1 ≠ i
- figure: code: def f(x): | → return x**2 | L = [] | for x in range({p}, {p + 5}): | → d = f(x + 1) - f(x) | → L.append(d) | print(L[{i}])
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {2*(p + i) + 1}
- wrong: {2*(p + i) - 1}
- wrong: {2*(p + i) + 3}
- wrong: {2*(p + i)}
- hint: `L[0]` correspond à $x = {p}$. À quelle valeur de $x$ correspond `L[{i}]` ?
- solution: Les indices commencent à 0 : `L[0]` correspond à $x = {p}$, et `L[{i}]` à $x = {p + i}$.
- solution: $f({p + i + 1}) - f({p + i}) = {(p + i + 1)^2} - {(p + i)^2} = {2*(p + i) + 1}$

## de-alg-06

- level: methodes
- draw: a = 1..5 ; n = 5..9
- figure: code: a = {a} | h = 1 | L = [] | for k in range({n}): | → d = f(a + h) - f(a) | → L.append(d/h) | → … | print(L)
- question: La fonction `f` est déjà écrite. On veut les pentes des sécantes pour des points de plus en plus proches. Quelle ligne manque ?
- expect: choice
- answer: `h = h/2`
- wrong: `a = a/2`
- wrong: `h = 0`
- wrong: `h = h + 1`
- hint: Le point d’abscisse `a` ne change pas. Que doit faire l’écart `h` ?
- solution: L’écart `h` entre les deux points doit diminuer à chaque tour, sans jamais être nul : `h = h/2`.
- solution: Avec `h = 0`, le tour suivant diviserait par 0. Et `a` ne change pas : c’est là que l’on cherche la pente de la tangente.

## de-alg-07

- level: methodes
- draw: k = 2..5 ; a = 1..4
- figure: code: def f(x): | → return {k}*x**2 | a = {a} | L = [] | for h in [1, 0.5]: | → d = f(a + h) - f(a) | → L.append(d/h) | print(L[1])
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {dec: 2*k*a + k/2}
- wrong: {2*k*a + k}
- wrong: {2*k*a}
- wrong: {dec: (2*k*a + k/2)/2}
- hint: `L[1]` est la deuxième valeur : elle correspond à $h = 0,5$.
- solution: `L[1]` est la pente obtenue avec $h = 0,5$.
- solution: $f({dec: a + 1/2}) = {k} × {dec: (a + 1/2)^2} = {dec: k*(a + 1/2)^2}$
- solution: $f({a}) = {k} × {a^2} = {k*a^2}$
- solution: $({dec: k*(a + 1/2)^2} - {k*a^2})/0,5 = {dec: 2*k*a + k/2}$

## de-alg-08

- level: defis
- draw: a = 1..5 ; p = 3/10 | 2/10 | 1/10 | 5/100 | 1/100
- figure: code: def pente(h): | → d = ({a} + h)**2 - {a}**2 | → return d/h | h = 1 | n = 0 | while pente(h) - {2*a} > {dec: p}: | → h = h/2 | → n = n + 1 | print(n)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {if: p > 1/4 | 2 | {if: p > 1/8 | 3 | {if: p > 1/16 | 4 | {if: p > 1/32 | 5 | 7}}}}
- wrong: {if: p > 1/4 | 1 | {if: p > 1/8 | 2 | {if: p > 1/16 | 3 | {if: p > 1/32 | 4 | 6}}}}
- wrong: {if: p > 1/4 | 3 | {if: p > 1/8 | 4 | {if: p > 1/16 | 5 | {if: p > 1/32 | 6 | 8}}}}
- wrong: {2*a + 9}
- hint: Simplifiez la pente $(({a} + h)^2 - {a^2})/h$.
- solution: La pente est $(({a} + h)^2 - {a^2})/h = ({2*a}h + h^2)/h = {2*a} + h$. On lui retire {2*a} : il reste $h$.
- solution: La boucle divise donc $h$ par 2 tant que $h > {dec: p}$ : 1, puis 0,5, puis 0,25…
- solution: {if: p > 1/4 | $1/2^1 = 0,5$ est trop grand, et $1/2^2 = 0,25$ convient. | {if: p > 1/8 | $1/2^2 = 0,25$ est trop grand, et $1/2^3 = 0,125$ convient. | {if: p > 1/16 | $1/2^3 = 0,125$ est trop grand, et $1/2^4 = 0,0625$ convient. | {if: p > 1/32 | $1/2^4 = 0,0625$ est trop grand, et $1/2^5 = 0,03125$ convient. | $1/2^6 = 0,015625$ est trop grand, et $1/2^7$, environ 0,0078, convient.}}}}
- solution: Le programme affiche {if: p > 1/4 | 2 | {if: p > 1/8 | 3 | {if: p > 1/16 | 4 | {if: p > 1/32 | 5 | 7}}}}.

## de-alg-09

- level: defis
- draw: a = 1..4 ; h = 1..3
- figure: code: def f(x): | → return x**3 | a = {a} | h = {h} | print((f(a + h) - f(a))/h)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {3*a^2 + 3*a*h + h^2}
- wrong: {3*a^2}
- wrong: {h^2}
- wrong: {3*a^2 + h^2}
- hint: `x**3` est le cube de `x`.
- solution: $({a + h}^3 - {a}^3)/{h} = ({(a + h)^3} - {a^3})/{h} = {3*a^2 + 3*a*h + h^2}$
- solution: La tangente a pour pente $f'({a}) = 3 × {a}^2 = {3*a^2}$ : avec un écart aussi grand, la sécante est encore loin d’elle.

## de-alg-10

- level: defis
- draw: m = 1..5 ; j = 2..6 ; i = 2..6
- where: i ≠ j ; i ≠ j + 1
- figure: code: def f(x): | → return (x - {m})**2 | n = 0 | for x in range({m - j}, {m + i}): | → if f(x + 1) < f(x): | → → n = n + 1 | print(n)
- question: Ce programme compte les sécantes de pente négative, entre `x` et `x + 1`. Quel nombre affiche-t-il ?
- expect: number
- answer: {j}
- wrong: {i}
- wrong: {j + 1}
- wrong: {i + j}
- hint: Sur quel intervalle la fonction $(x - {m})^2$ est-elle décroissante ?
- solution: La fonction est décroissante jusqu’à {m}, puis croissante.
- solution: La pente entre $x$ et $x + 1$ est négative tant que l’on n’a pas dépassé {m} : pour $x$ de {m - j} à {m - 1}.
- solution: Cela fait ${m} - ({m - j}) = {j}$ pentes négatives.
