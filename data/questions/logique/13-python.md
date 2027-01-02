---
skill: lo-alg
sheet: lo-python
---

# Conditions en Python

## lo-alg-01

- level: bases
- draw: k = 2..6 ; r = 1..6
- where: r ≤ k
- figure: code: [n for n in range({3*k + r}) | → if n % {k} == 0]
- question: Donnez tous les nombres de cette liste.
- expect: elements
- answer: 0 ; {k} ; {2*k} ; {3*k}
- wrong: {k} ; {2*k} ; {3*k}
- wrong: 0 ; {k} ; {2*k}
- wrong: 0 ; {k} ; {2*k} ; {3*k} ; {4*k}
- hint: `n % {k} == 0` veut dire que $n$ est un multiple de {k}.
- solution: `range({3*k + r})` donne les entiers de 0 à {3*k + r - 1}.
- solution: On ne garde que les multiples de {k}. 0 en est un : $0 = {k} × 0$.
- solution: La liste contient 0, {k}, {2*k} et {3*k}.

## lo-alg-02

- level: bases
- draw: t = 0..2
- question: `A` et `B` sont deux listes. Quelle condition dit que `n` est {if: t = 0 | dans `A`, mais pas dans `B` | {if: t = 1 | dans les deux listes | dans l’une des deux listes au moins}} ?
- expect: choice
- answer: {if: t = 0 | `n in A and n not in B` | {if: t = 1 | `n in A and n in B` | `n in A or n in B`}}
- wrong: {if: t = 0 | `n in A or n not in B` | {if: t = 1 | `n in A or n in B` | `n in A and n in B`}}
- wrong: {if: t = 0 | `n in A and n in B` | `n not in A or n not in B`}
- wrong: {if: t = 0 | `n not in A and n in B` | `n not in A and n not in B`}
- hint: `and` veut dire « et », `or` veut dire « ou », `not` veut dire « non ».
- solution: {if: t = 0 | « Mais » veut dire « et » : `n in A`, et `n not in B`. | {if: t = 1 | Il faut être dans `A` *et* dans `B` : on écrit `and`. | Il suffit d’être dans `A` *ou* dans `B` : on écrit `or`.}}

## lo-alg-03

- level: bases
- draw: a = 1..5 ; b = 6..9 ; c = 10..15 ; x = 1..15 ; t = 0 | 1
- where: abs(x - a)*abs(x - b)*abs(x - c) < 30
- let: p = 1 - min(1;abs(x - a)*abs(x - b)*abs(x - c)) ; v = t*p + (1 - t)*(1 - p)
- figure: code: A = [{a}, {b}, {c}] | print({x} {if: t = 1 | in | not in} A)
- question: Qu’affiche ce programme ?
- expect: choice
- answer: {if: v = 1 | `True` | `False`}
- wrong: {if: v = 1 | `False` | `True`}
- hint: `True` veut dire « vrai », `False` veut dire « faux ».
- solution: `{x} {if: t = 1 | in | not in} A` veut dire : {x} {if: t = 1 | est dans | n’est pas dans} la liste `A`.
- solution: {x} {if: p = 1 | y est | n’y est pas} : le programme affiche {if: v = 1 | `True` | `False`}.

## lo-alg-04

- level: methodes
- draw: a = 2..8 ; l = 3..9 ; r = 3..9
- let: b = a + l ; n = b + r
- figure: code: L = [n for n in range({n}) | → if n > {a} and n <= {b}] | print(len(L))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {l}
- wrong: {l + 1}
- wrong: {l - 1}
- wrong: {n}
- hint: `len(L)` est le nombre d’éléments de la liste. {a} est-il gardé ? et {b} ?
- solution: On garde les entiers $n$ tels que ${a} < n ≤ {b}$ : de {a + 1} à {b}.
- solution: ${b} - {a + 1} + 1 = {l}$

## lo-alg-05

- level: methodes
- draw: a = 2..8 ; l = 3..9 ; r = 3..9
- let: b = a + l ; n = b + r
- where: a + r - 1 ≠ l
- figure: code: L = [n for n in range({n}) | → if n < {a} or n > {b}] | print(len(L))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a + r - 1}
- wrong: {a + r}
- wrong: {a + r - 2}
- wrong: 0
- hint: Comptez séparément les petits nombres et les grands.
- solution: Les entiers $n < {a}$ vont de 0 à {a - 1} : il y en a {a}.
- solution: Les entiers $n > {b}$ vont de {b + 1} à {n - 1} : il y en a ${n - 1} - {b + 1} + 1 = {r - 1}$.
- solution: ${a} + {r - 1} = {a + r - 1}$

## lo-alg-06

- level: methodes
- draw: m = 3..9 ; n = 3..9
- where: m ≠ n
- figure: code: L = [(x, y) | → for x in range({m}) | → for y in range({n})] | print(len(L))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {m*n}
- wrong: {m + n}
- wrong: {(m - 1)*(n - 1)}
- wrong: {m*n - 1}
- hint: Chaque élément de la liste est un couple.
- solution: `x` prend {m} valeurs, de 0 à {m - 1}. Pour chacune, `y` en prend {n}.
- solution: La liste contient le produit cartésien :
- solution: ${m} × {n} = {m*n}$

## lo-alg-07

- level: defis
- draw: n = 4..12
- figure: code: L = [(x, y) | → for x in range({n}) | → for y in range({n}) | → if x < y] | print(len(L))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n*(n - 1)/2}
- wrong: {n^2}
- wrong: {n*(n - 1)}
- wrong: {n*(n + 1)/2}
- hint: Parmi les couples où `x` et `y` sont différents, la moitié vérifie `x < y`.
- solution: Sans la condition, il y a ${n} × {n} = {n^2}$ couples.
- solution: On retire les {n} couples où `x` et `y` sont égaux : ${n^2} - {n} = {n^2 - n}$.
- solution: La moitié vérifie `x < y` : ${n^2 - n}/2 = {n*(n - 1)/2}$.

## lo-alg-08

- level: defis
- draw: a = 10..30 ; b = 1..9 ; t = 0 | 1
- question: La boucle `while n < {a} {if: t = 0 | and | or} m > {b}:` s’arrête dès que…
- expect: choice
- answer: `n >= {a} {if: t = 0 | or | and} m <= {b}`
- wrong: `n >= {a} {if: t = 0 | and | or} m <= {b}`
- wrong: `n > {a} {if: t = 0 | or | and} m < {b}`
- wrong: `n < {a} {if: t = 0 | or | and} m > {b}`
- hint: La boucle continue tant que la condition est vraie. Cherchez sa négation.
- solution: La boucle s’arrête quand la condition devient *fausse* : on écrit sa négation.
- solution: « {if: t = 0 | Et » devient « ou | Ou » devient « et} », `<` devient `>=`, et `>` devient `<=`.
- solution: On obtient `n >= {a} {if: t = 0 | or | and} m <= {b}`.

## lo-alg-09

- level: defis
- draw: k = 4..15 ; r = 3..20
- figure: code: for n in range(1, {k + r}): | → if n*n < {k}*n: | → → print(n)
- question: Ce programme cherche des contre-exemples à « pour tout entier $n ≥ 1$, $n^2 ≥ {k}n$ ». Combien en affiche-t-il ?
- expect: number
- answer: {k - 1}
- wrong: {k}
- wrong: 0
- wrong: {k + r - 1}
- hint: Pour quels entiers positifs a-t-on $n × n < {k} × n$ ?
- solution: $n$ est positif : on peut diviser par $n$ sans changer le sens de l’inégalité.
- solution: $n^2 < {k}n$ équivaut à $n < {k}$.
- solution: Le programme affiche les entiers de 1 à {k - 1} : il y en a {k - 1}.
- solution: Un seul aurait suffi pour montrer que la proposition est fausse.
