---
skill: ex-alg
sheet: exp-algorithmes
---

# Approcher e en Python

## ex-alg-01

- level: bases
- draw: h = 1/10 | 2/10 | 5/100 | 1/100 | 25/100 | 4/10
- question: On approche la courbe de l’exponentielle avec la méthode d’Euler, en partant du point $(0 ; 1)$. Quelle ordonnée obtient-on après un seul pas de {dec: h} ?
- expect: number
- answer: {dec: 1 + h}
- wrong: {dec: h}
- wrong: {dec: 1 + 2*h}
- wrong: 1
- hint: Au point $(0 ; 1)$, la tangente a pour pente 1.
- solution: Au point $(0 ; 1)$, la pente est égale à l’ordonnée, 1.
- solution: On avance de {dec: h} sur la tangente :
- solution: $1 + {dec: h} × 1 = {dec: 1 + h}$

## ex-alg-02

- level: bases
- draw: n = 1..4
- question: Calculez la valeur exacte de $(1 + 1/{n})^{n}$.
- expect: number
- answer: {(n + 1)^n}/{n^n}
- wrong: {1 + 1/n}
- wrong: {2 + 1/n}
- wrong: {n + 1}
- hint: Commencez par la parenthèse.
- solution: On commence par la parenthèse :
- solution: $1 + 1/{n} = {(n + 1)/n}$
- solution: $({(n + 1)/n})^{n} = {(n + 1)^n}/{n^n}$
- solution: C’est environ {dec: round((1 + 1/n)^n;2)}. Quand $n$ augmente, on se rapproche de $e ≈ 2,718$.

## ex-alg-03

- level: bases
- draw: n = 5 | 10 | 20 | 50 | 100
- figure: code: n = {n} | print((1 + 1/n)**n)
- question: On remplace {n} par des nombres de plus en plus grands. De quel nombre se rapproche ce qui est affiché ?
- expect: choice
- answer: $e$
- wrong: 1
- wrong: $+∞$
- wrong: $π$
- hint: Pour $n = {n}$, on trouve environ {dec: round((1 + 1/n)^n;3)}.
- solution: Pour $n = {n}$, on trouve environ {dec: round((1 + 1/n)^n;3)}.
- solution: Quand $n$ devient grand, $(1 + 1/n)^n$ se rapproche de $e ≈ 2,718$.

## ex-alg-04

- level: methodes
- figure: code: h = 0.1 | x = 0 | y = 1 | for k in range(10): | → … | → x = x + h | print(y)
- question: Ce programme approche $e$ avec la méthode d’Euler. Quelle ligne manque ?
- expect: choice
- answer: `y = y + h*y`
- wrong: `y = y + h`
- wrong: `y = h*y`
- wrong: `y = y + h*x`
- hint: La tangente a pour pente `y`, et on avance de `h`.
- solution: La fonction est égale à sa dérivée : au point où l’ordonnée est `y`, la pente est aussi `y`.
- solution: Quand on avance de `h`, on monte de `h*y` : la ligne est `y = y + h*y`.

## ex-alg-05

- level: methodes
- draw: h = 1/10 | 2/10 | 5/10 | 1/100 | 3/10 | 4/10 ; n = 2..3
- figure: code: h = {dec: h} | y = 1 | for k in range({n}): | → y = y + h*y | print(y)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {dec: (1 + h)^n}
- wrong: {dec: 1 + n*h}
- wrong: {dec: 1 + h}
- wrong: {dec: (1 + h)^(n + 1)}
- hint: À chaque tour, `y` est multiplié par $1 + {dec: h}$.
- solution: `y + h*y` est égal à `y*(1 + h)` : à chaque tour, `y` est multiplié par {dec: 1 + h}.
- solution: Il y a {n} tours :
- solution: ${dec: 1 + h}^{n} = {dec: (1 + h)^n}$

## ex-alg-06

- level: methodes
- draw: b = 1..4 ; n = 2 | 4 | 5 | 10 | 20
- question: Avec la méthode d’Euler, on part de $x = 0$ et on avance par pas de {dec: 1/n}. Combien de pas faut-il pour arriver à $x = {b}$ ?
- expect: number
- answer: {b*n}
- wrong: {b + n}
- wrong: {dec: b/n}
- wrong: {b*n + 1}
- hint: Divisez la distance par la longueur d’un pas.
- solution: On divise la distance par la longueur d’un pas :
- solution: ${b}/{dec: 1/n} = {b*n}$

## ex-alg-07

- level: defis
- draw: b = 2..5 ; n = 10 | 20 | 50 | 100
- question: On approche $e^{b}$ avec la méthode d’Euler, en allant de 0 à {b} en {n} pas égaux. Quelle expression obtient-on ?
- expect: choice
- answer: $(1 + {b}/{n})^{n}$
- wrong: $(1 + 1/{n})^{b}$
- wrong: $1 + {b}^{n}/{n}$
- wrong: $(1 + {n}/{b})^{n}$
- hint: Quelle est la longueur d’un pas ? Par combien multiplie-t-on à chaque pas ?
- solution: Chaque pas mesure ${b}/{n}$.
- solution: À chaque pas, l’ordonnée est multipliée par $1 + {b}/{n}$.
- solution: Après {n} pas, en partant de 1, on obtient $(1 + {b}/{n})^{n}$.

## ex-alg-08

- level: defis
- draw: b = 1..3 ; n = 5 | 10 | 50 | 1000
- question: On approche $e^{b}$ avec la méthode d’Euler, en {n} pas. Le résultat est-il plus petit ou plus grand que la vraie valeur ?
- expect: choice
- answer: plus petit, car la courbe est au-dessus de ses tangentes
- wrong: plus grand, car la courbe est en dessous de ses tangentes
- wrong: cela dépend du nombre de pas
- wrong: égal, car on suit exactement la courbe
- hint: Dessinez la courbe et une de ses tangentes.
- solution: On avance sur des tangentes, et la courbe de l’exponentielle est au-dessus de toutes ses tangentes.
- solution: À chaque pas, on passe un peu trop bas : le résultat est plus petit que $e^{b}$.
- solution: Plus les pas sont petits, plus l’erreur diminue. Mais elle ne disparaît jamais.

## ex-alg-09

- level: defis
- draw: s = 2 | 3 | 4 | 5 | 6
- figure: code: y = 1 | n = 0 | while y < {s}: | → y = y + 0.5*y | → n = n + 1 | print(n)
- let: n = 2 + sign(s - 2.25 + 0.0001)/2 + 1/2 + (sign(s - 3.375) + 1)/2 + (sign(s - 5.0625) + 1)/2
- question: Voici les puissances de 1,5 : 1,5 puis 2,25 puis 3,375 puis 5,0625 puis 7,59. Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n}
- wrong: {n - 1}
- wrong: {n + 1}
- wrong: {2*n}
- hint: À chaque tour, `y` est multiplié par 1,5. On s’arrête dès que `y` atteint {s}.
- solution: `y + 0.5*y` est égal à `1.5*y` : après `n` tours, `y` vaut $1,5^n$.
- solution: La boucle continue tant que `y` est plus petit que {s}.
- solution: $1,5^{n - 1} ≈ {dec: round(1.5^(n - 1);2)}$ est encore plus petit que {s}, mais $1,5^{n} ≈ {dec: round(1.5^n;2)}$ ne l’est plus.
- solution: Le programme affiche {n}.
