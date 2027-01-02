---
skill: ex-def
sheet: exp-definition
---

# La fonction égale à sa dérivée

## ex-def-01

- level: bases
- draw: a = -2 | -1 | 2 | 3 | 4
- let: v = round(exp(a);2)
- question: Soit $f(x) = exp(x)$. On donne $f({a}) ≈ {dec: v}$. Donnez une valeur approchée de $f'({a})$.
- expect: number
- answer: {dec: v}
- wrong: {dec: round(a*exp(a - 1);2)}
- wrong: {dec: -v}
- wrong: 1
- hint: La fonction exponentielle est égale à sa dérivée.
- solution: La fonction exponentielle est égale à sa dérivée : $f'(x) = f(x)$.
- solution: $f'({a}) = f({a}) ≈ {dec: v}$

## ex-def-02

- level: bases
- draw: k = 2..9 ; m = -9..9
- where: m ≠ 0 ; k + m ≠ 0
- question: Calculez ${k}exp(0) + {m}$.
- expect: number
- answer: {k + m}
- wrong: {m}
- wrong: {k*m}
- wrong: {k}e + {m}
- hint: Que vaut l’exponentielle en 0 ?
- solution: $exp(0) = 1$, donc :
- solution: ${k} × 1 + {m} = {k + m}$

## ex-def-03

- level: bases
- draw: n = 1..4 ; k = 2..6
- question: Laquelle de ces fonctions est égale à sa dérivée ?
- expect: choice
- answer: ${k}exp(x)$
- wrong: $exp(x) + {k}$
- wrong: ${k}x$
- wrong: $exp(x) + {k}x$
- hint: Dérivez chaque fonction, et comparez.
- solution: La dérivée de ${k}exp(x)$ est ${k}exp(x)$ : elle est égale à sa dérivée.
- solution: La dérivée de $exp(x) + {k}$ est $exp(x)$ : le nombre ajouté disparaît.
- solution: La dérivée de ${k}x$ est ${k}$, et celle de $exp(x) + {k}x$ est $exp(x) + {k}$.

## ex-def-04

- level: methodes
- draw: k = 2..9 ; m = -6..6
- where: m ≠ 0 ; k + m ≠ 0
- question: Soit $f(x) = {k}exp(x) + {m}$. Donnez l’équation réduite de la tangente à sa courbe au point d’abscisse 0.
- expect: line
- answer: {k}x + {k + m}
- wrong: {k}x + {m}
- wrong: {k + m}x + {k}
- wrong: x + {k + m}
- hint: Calculez $f(0)$ et $f'(0)$, avec $exp(0) = 1$.
- solution: $f(0) = {k} × 1 + {m} = {k + m}$
- solution: $f'(x) = {k}exp(x)$, donc $f'(0) = {k}$.
- solution: $y = f(0) + f'(0)(x - 0)$
- solution: $y = {k}x + {k + m}$

## ex-def-05

- level: methodes
- draw: n = -9..9 ; k = 2..5
- where: n ≠ 0
- let: h = n/100
- question: Avec la tangente en 0, donnez une valeur approchée de ${k}exp({dec: h})$.
- expect: number
- answer: {dec: k*(1 + h)}
- wrong: {dec: 1 + h}
- wrong: {dec: k*h}
- wrong: {dec: k + h}
- hint: Quand $h$ est petit, $exp(h) ≈ 1 + h$.
- solution: La tangente en 0 a pour équation $y = 1 + x$. Près de 0, $exp(x) ≈ 1 + x$ :
- solution: $exp({dec: h}) ≈ 1 + ({dec: h})$, soit ${dec: 1 + h}$.
- solution: On multiplie par {k} :
- solution: ${k} × {dec: 1 + h} = {dec: k*(1 + h)}$

## ex-def-06

- level: methodes
- draw: y = 2..9 ; t = 0 | 1 ; k = 2..5
- where: k ≠ y
- question: Un point $M$ de la courbe de $f(x) = {if: t = 0 | exp(x) | {k}exp(x)}$ a pour ordonnée {y}. Quelle est la pente de la tangente en $M$ ?
- expect: number
- answer: {y}
- wrong: 1
- wrong: {if: t = 0 | {1/y} | {k*y}}
- wrong: {if: t = 0 | {y}e | {k}}
- hint: Comparez $f'(x)$ et $f(x)$.
- solution: $f'(x) = {if: t = 0 | exp(x) | {k}exp(x)} = f(x)$ : la pente en un point est égale à son ordonnée.
- solution: L’ordonnée de $M$ est {y}, donc la pente est {y}.

## ex-def-07

- level: defis
- draw: k = 2..6 ; c = -8..8
- where: c ≠ 0
- question: Soit $f(x) = {k}exp(x) + c$. Pour quelle valeur de $c$ a-t-on $f'(x) = f(x) + {c}$ pour tout $x$ ?
- expect: number
- answer: {-c}
- wrong: {c}
- wrong: 0
- wrong: {k + c}
- hint: Exprimez $f'(x)$, puis remplacez ${k}exp(x)$ par $f(x) - c$.
- solution: $f'(x) = {k}exp(x)$
- solution: Comme $f(x) = {k}exp(x) + c$, on a ${k}exp(x) = f(x) - c$.
- solution: Donc $f'(x) = f(x) - c$. On veut $-c = {c}$, soit $c = {-c}$.

## ex-def-08

- level: defis
- draw: k = 2..9 ; m = 2..5
- question: Une fonction vérifie $f' = f$ et $f(0) = {k}$. Exprimez $f(x)$.
- expect: function
- answer: {k}e^x
- wrong: e^({k}x)
- wrong: e^x + {k - 1}
- wrong: {k} + e^x
- hint: Une fonction égale à sa dérivée s’écrit $k × exp(x)$.
- solution: Une fonction égale à sa dérivée s’écrit $f(x) = k × exp(x)$.
- solution: $f(0) = k × exp(0) = k$, donc $k = {k}$.
- solution: $f(x) = {k}exp(x)$
- solution: $exp(x) + {k - 1}$ vaut aussi {k} en 0, mais sa dérivée est $exp(x)$ : elle ne convient pas.

## ex-def-09

- level: defis
- draw: a = -5..6
- where: a ≠ 1 ; a ≠ 0
- question: La tangente à la courbe de l’exponentielle au point d’abscisse ${a}$ a pour équation $y = exp({a})(x - ({a}) + 1)$. En quelle abscisse coupe-t-elle l’axe horizontal ?
- expect: number
- answer: {a - 1}
- wrong: {a + 1}
- wrong: {a}
- wrong: {-a}
- hint: Résolvez $y = 0$, en sachant que $exp({a})$ n’est pas nul.
- solution: Sur l’axe horizontal, $y = 0$ :
- solution: $exp({a})(x - ({a}) + 1) = 0$
- solution: $exp({a})$ n’est pas nul, donc $x - ({a}) + 1 = 0$.
- solution: $x = {a - 1}$
- solution: C’est toujours une unité avant le point de contact.
