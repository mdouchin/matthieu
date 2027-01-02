---
skill: al-ech
sheet: al-echantillon
---

# Échantillons

## al-ech-01

- level: bases
- draw: a = 0..9 ; b = 0..9 ; c = 0..9 ; d = 0..9
- where: a ≠ b ; c ≠ d ; a + b + c + d > 0 ; (a + b + c + d)/4 ≠ (b + c)/2
- figure: code: t = [{a}, {b}, {c}, {d}] | print(sum(t)/len(t))
- question: `t` contient un échantillon. Qu’affiche ce programme ?
- expect: number
- answer: {dec: (a + b + c + d)/4}
- wrong: {a + b + c + d}
- wrong: {dec: (b + c)/2}
- wrong: {dec: (a + b + c + d)/5}
- hint: La somme, divisée par le nombre de valeurs.
- solution: Le programme affiche la moyenne de l’échantillon.
- solution: $({a} + {b} + {c} + {d})/4 = {dec: (a + b + c + d)/4}$

## al-ech-02

- level: bases
- draw: p = 1..9
- where: p ≠ 5
- figure: code: from random import random | if random() < {dec: p/10}: | → x = 1 | else: | → x = 0 | print(x)
- question: Quelle est la probabilité que ce programme affiche 0 ?
- expect: number
- answer: {dec: 1 - p/10}
- wrong: {dec: p/10}
- wrong: 0,5
- wrong: 0
- hint: `random()` donne un nombre au hasard entre 0 et 1.
- solution: `random() < {dec: p/10}` est vrai avec la probabilité {dec: p/10} : le programme affiche alors 1.
- solution: Il affiche 0 avec la probabilité $1 - {dec: p/10} = {dec: 1 - p/10}$.

## al-ech-03

- level: bases
- draw: n = 10 | 20 | 50
- question: On lance {n} fois un dé équilibré, et on calcule la moyenne des résultats. Que peut-on dire de cette moyenne ?
- expect: choice
- answer: elle est souvent proche de 3,5, et elle change d’une fois à l’autre
- wrong: elle est toujours égale à 3,5
- wrong: elle est toujours égale à 3
- wrong: elle est toujours un nombre entier
- hint: L’espérance d’un dé est 3,5, mais un échantillon dépend du hasard.
- solution: L’espérance d’un dé est 3,5 : la moyenne d’un échantillon en est souvent proche.
- solution: Mais un échantillon dépend du hasard : sa moyenne change à chaque fois.

## al-ech-04

- level: methodes
- draw: g = 5..20 ; p = 1..4 ; m = 1..3
- where: p*g ≠ (10 - p)*m
- figure: code: from random import random | s = 0 | for k in range(10000): | → if random() < {dec: p/10}: | → → s = s + {g} | → else: | → → s = s - {m} | print(s/10000)
- question: De quel nombre le résultat de ce programme est-il sans doute très proche ?
- expect: number
- answer: {dec: (p*g - (10 - p)*m)/10}
- wrong: {dec: (p*g + (10 - p)*m)/10}
- wrong: {g - m}
- wrong: {dec: p/10}
- hint: C’est la moyenne d’un grand échantillon. Calculez l’espérance.
- solution: Le programme affiche la moyenne de 10 000 gains : elle est très proche de l’espérance.
- solution: $E(X) = {g} × {dec: p/10} + ({-m}) × {dec: 1 - p/10} = {dec: (p*g - (10 - p)*m)/10}$

## al-ech-05

- level: methodes
- figure: code: from random import randint | def moyenne(n): | → s = 0 | → for k in range(n): | → → x = randint(1, 6) | → → s = s + x | → …
- question: Cette fonction doit renvoyer la moyenne de `n` lancers d’un dé. Quelle ligne manque ?
- expect: choice
- answer: `return s/n`
- wrong: `return s/6`
- wrong: `return s`
- wrong: `print(n)`
- hint: `s` contient la somme des `n` résultats.
- solution: `s` contient la somme des `n` résultats. Pour la moyenne, on divise par leur nombre, `n`.
- solution: La ligne est `return s/n`.

## al-ech-06

- level: methodes
- draw: s = 2..12 ; k = 2..10
- where: s ≠ k
- question: Une variable aléatoire a pour écart type $σ = {s}$. On prend un échantillon de taille $n = {k^2}$. Calculez $2σ/√n$.
- expect: number
- answer: {2*s/k}
- wrong: {2*s/k^2}
- wrong: {s/k}
- wrong: {2*s*k}
- hint: Calculez d’abord $√{k^2}$.
- solution: $√n = √{k^2} = {k}$
- solution: $2σ/√n = (2 × {s})/{k} = {2*s/k}$

## al-ech-07

- level: defis
- draw: d = 1..4 ; k = 3..12
- where: round(k*d/2) = k*d/2
- let: s = k*d/2
- question: Une variable aléatoire a pour écart type $σ = {s}$. À partir de quelle taille $n$ d’échantillon a-t-on $2σ/√n = {d}$ ?
- expect: number
- answer: {k^2}
- wrong: {k}
- wrong: {2*k}
- wrong: {k^2/4}
- hint: Trouvez d’abord $√n$.
- solution: $2 × {s} = {2*s}$, donc ${2*s}/√n = {d}$.
- solution: $√n = {2*s}/{d} = {k}$
- solution: $n = {k}^2 = {k^2}$

## al-ech-08

- level: defis
- draw: m = 20..60 ; s = 3..9 ; k = 5 | 6 | 10 ; u = 1..4 ; t = -1 | 1
- let: e = 2*s/k
- where: abs(u - e) > 1/4 ; u < 2*e + 1
- question: $X$ a pour espérance ${m}$ et pour écart type {s}. Un échantillon de taille {k^2} a pour moyenne ${m + t*u}$. L’écart entre cette moyenne et l’espérance dépasse-t-il $2σ/√n$ ?
- expect: choice
- answer: {if: u > e | oui | non}
- wrong: {if: u > e | non | oui}
- hint: Calculez $2σ/√n$, puis comparez avec l’écart.
- solution: L’écart est {u}.
- solution: $2σ/√n = (2 × {s})/{k} = {dec: round(e;2)}$
- solution: {if: u > e | L’écart est plus grand : c’est assez rare. | L’écart est plus petit : c’est ce qui arrive le plus souvent.}

## al-ech-09

- level: defis
- draw: p = 1..9 ; c = 85..99
- where: p ≠ 5
- figure: code: from random import random | c = 0 | for j in range(1000): | → s = 0 | → for k in range(100): | → → if random() < {dec: p/10}: | → → → s = s + 1 | → m = s/100 | → if abs(m - {dec: p/10}) < 0.1: | → → c = c + 1 | print(c/1000)
- question: Ce programme a affiché {dec: c/100}. Parmi les 1 000 échantillons simulés, combien ont une moyenne à moins de 0,1 de l’espérance ?
- expect: number
- answer: {10*c}
- wrong: {c}
- wrong: {1000 - 10*c}
- wrong: 100
- hint: `c` compte les échantillons qui conviennent.
- solution: L’espérance est {dec: p/10}. `c` compte les échantillons dont la moyenne en est à moins de 0,1.
- solution: Le programme affiche `c/1000`, donc $c = {dec: c/100} × 1000 = {10*c}$.
