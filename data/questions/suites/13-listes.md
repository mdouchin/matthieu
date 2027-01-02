---
skill: su-lis
sheet: listes
---

# Listes en Python

## su-lis-01

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2..9 ; d = 2..9 ; i = 1 | 2
- where: a ≠ b ; a ≠ c ; a ≠ d ; b ≠ c ; b ≠ d ; c ≠ d
- figure: code: L = [{a}, {b}, {c}, {d}] | print(L[{i}])
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {if: i = 1 | {b} | {c}}
- wrong: {if: i = 1 | {a} | {b}}
- wrong: {if: i = 1 | {c} | {d}}
- wrong: {if: i = 1 | {d} | {a}}
- hint: Le premier indice est 0.
- solution: Les indices commencent à 0 : `L[0]` vaut {a}, et `L[1]` vaut {b}{if: i = 1 |  | , puis `L[2]` vaut {c}}.
- solution: Le programme affiche {if: i = 1 | {b} | {c}}.

## su-lis-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2..9 ; n = 3..8
- figure: code: L = [{a}, {b}, {c}] | for k in range({n}): | → L.append(k) | print(len(L))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n + 3}
- wrong: {n}
- wrong: {n + 2}
- wrong: {3*n}
- hint: `len(L)` compte les valeurs de la liste.
- solution: La liste contient 3 valeurs au départ.
- solution: La boucle fait {n} tours, et chaque tour ajoute une valeur :
- solution: $3 + {n} = {n + 3}$

## su-lis-03

- level: bases
- draw: a = 2..6 ; b = 1..9
- where: a ≠ b
- question: Quelle liste obtient-on avec `[{a}*n + {b} for n in range(4)]` ?
- expect: choice
- answer: `[{b}, {a+b}, {2*a+b}, {3*a+b}]`
- wrong: `[{a+b}, {2*a+b}, {3*a+b}, {4*a+b}]`
- wrong: `[{b}, {a+b}, {2*a+b}, {3*a+b}, {4*a+b}]`
- wrong: `[{a}, {a+b}, {a+2*b}, {a+3*b}]`
- hint: Quelles valeurs `n` prend-il dans `range(4)` ?
- solution: `n` prend les valeurs 0, 1, 2 et 3 : la liste a 4 valeurs.
- solution: Pour $n = 0$, on obtient {b}. Puis on ajoute {a} à chaque fois : `[{b}, {a+b}, {2*a+b}, {3*a+b}]`.

## su-lis-04

- level: methodes
- draw: a = 1..5 ; q = 2 | 3 ; b = 1..6
- let: u = q*a + b ; v = q*u + b ; w = q*v + b
- figure: code: L = [{a}] | for k in range(3): | → L.append({q}*L[-1] + {b}) | print(L[-1])
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {w}
- wrong: {v}
- wrong: {q*w + b}
- wrong: {q*a + 3*b}
- hint: `L[-1]` est la dernière valeur de la liste.
- solution: `L[-1]` est le dernier terme calculé. Chaque tour en ajoute un :
- solution: ${q} × {a} + {b} = {u}$
- solution: ${q} × {u} + {b} = {v}$
- solution: ${q} × {v} + {b} = {w}$
- solution: La liste est `[{a}, {u}, {v}, {w}]`, et le programme affiche {w}.

## su-lis-05

- level: methodes
- draw: d = 2..5 ; j = 3..6 ; r = 1 | 2
- question: Combien de valeurs la liste `[n for n in range(1, {d*j + r}) if n % {d} == 0]` contient-elle ?
- expect: number
- answer: {j}
- wrong: {d*j + r - 1}
- wrong: {j + 1}
- wrong: {d*j}
- hint: La condition garde seulement les multiples de {d}.
- solution: `n` va de 1 à {d*j + r - 1}. La condition garde les multiples de {d} : le premier est {d}, et le dernier {d*j}.
- solution: ${d*j}/{d} = {j}$ : il y en a {j}.

## su-lis-06

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a ≠ b ; b ≠ c ; a ≠ c
- figure: code: s = 0 | for x in [{a}, {b}, {c}]: | → s = s + x**2 | print(s)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a^2 + b^2 + c^2}
- wrong: {(a + b + c)^2}
- wrong: {a + b + c}
- wrong: {c^2}
- hint: `x` prend chaque valeur de la liste, et `x**2` est son carré.
- solution: `x` vaut {a}, puis {b}, puis {c}. À chaque tour, on ajoute son carré à `s` :
- solution: ${a}^2 + {b}^2 + {c}^2 = {a^2} + {b^2} + {c^2} = {a^2 + b^2 + c^2}$

## su-lis-07

- level: methodes
- draw: a = 2..9 ; b = 1..9
- figure: code: L = [] | for n in range(5): | → … | print(L)
- question: On veut la liste des cinq premiers termes de la suite $u_n = {a}n + {b}$. Quelle ligne manque ?
- expect: choice
- answer: `L.append({a}*n + {b})`
- wrong: `L = {a}*n + {b}`
- wrong: `L[n] = {a}*n + {b}`
- wrong: `L.append({a}*L[-1] + {b})`
- hint: La liste est vide au départ. Comment ajoute-t-on une valeur à la fin ?
- solution: `L.append(…)` ajoute une valeur à la fin de la liste : la ligne est `L.append({a}*n + {b})`.
- solution: `L = …` remplacerait la liste par un nombre.
- solution: `L[n] = …` provoque une erreur : la liste est vide, il n’y a pas encore de place d’indice `n`.

## su-lis-08

- level: defis
- draw: a = 1..6 ; b = 1..6
- figure: code: F = [{a}, {b}] | for k in range(4): | → s = F[-1] + F[-2] | → F.append(s) | print(F[5])
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {3*a + 5*b}
- wrong: {2*a + 3*b}
- wrong: {5*a + 8*b}
- wrong: {a + 5*b}
- hint: Chaque nouveau terme est la somme des deux derniers.
- solution: Chaque tour ajoute la somme des deux derniers termes :
- solution: ${a} + {b} = {a + b}$
- solution: ${b} + {a + b} = {a + 2*b}$
- solution: ${a + b} + {a + 2*b} = {2*a + 3*b}$
- solution: ${a + 2*b} + {2*a + 3*b} = {3*a + 5*b}$
- solution: La liste a 6 valeurs, d’indices 0 à 5 : `F[5]` est la dernière, {3*a + 5*b}.

## su-lis-09

- level: defis
- draw: a = 1..9 ; r = 2..6 ; m = 1..5
- where: m ≠ 3
- let: s = a + r*m
- question: Soit `L = [{a} + {r}*n for n in range(8)]`. Combien de valeurs la liste `[x for x in L if x > {s}]` contient-elle ?
- expect: number
- answer: {7 - m}
- wrong: {8 - m}
- wrong: {m}
- wrong: 8
- hint: Pour quels rangs $n$ a-t-on ${a} + {r}n > {s}$ ?
- solution: La liste contient les termes de `L` strictement plus grands que {s}.
- solution: ${a} + {r}n > {s}$
- solution: ${r}n > {r*m}$
- solution: $n > {m}$
- solution: `n` va de 0 à 7 : il reste les rangs de {m + 1} à 7, soit {7 - m} {if: m = 6 | terme | termes}.

## su-lis-10

- level: defis
- draw: k = 2..9
- question: Combien de nombres *différents* la liste `[n**2 for n in range(-{k}, {k + 1})]` contient-elle ?
- expect: number
- answer: {k + 1}
- wrong: {2*k + 1}
- wrong: {k}
- wrong: {2*k}
- hint: Deux nombres opposés ont le même carré.
- solution: `n` va de $-{k}$ à {k} : la liste contient {2*k + 1} valeurs.
- solution: Mais deux nombres opposés ont le même carré. Il reste les carrés de 0, 1, …, {k} : {k + 1} nombres différents.
- solution: Une liste garde les répétitions ; un ensemble ne les compte qu’une fois.
