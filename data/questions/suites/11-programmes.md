---
skill: su-alg
sheet: algorithmes
---

# Programmes en Python

## su-alg-01

- level: bases
- draw: a = 1..20 ; r = 2..9 ; n = 4..9
- figure: code: u = {a} | for k in range({n}): | → u = u + {r} | print(u)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a + n*r}
- wrong: {a + (n-1)*r}
- wrong: {a + r}
- wrong: {a + (n+1)*r}
- hint: Combien de tours la boucle fait-elle ?
- solution: `range({n})` donne {n} tours. À chaque tour, on ajoute {r} :
- solution: ${a} + {n} × {r} = {a + n*r}$

## su-alg-02

- level: bases
- draw: a = 1..6 ; b = 1..5
- let: c = 2*a + b ; d = 2*c + b ; k = 2*d + b
- figure: code: u = {a} | for k in range(3): | → u = 2*u + {b} | print(u)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {k}
- wrong: {d}
- wrong: {6*a + b}
- wrong: {2*k + b}
- hint: Notez la valeur de `u` après chaque tour.
- solution: La boucle fait 3 tours. On note la valeur de `u` après chacun :
- solution: $2 × {a} + {b} = {c}$
- solution: $2 × {c} + {b} = {d}$
- solution: $2 × {d} + {b} = {k}$

## su-alg-03

- level: bases
- draw: p = 1..4 ; n = 6..12
- question: Quelles valeurs `k` prend-il dans `for k in range({p}, {n}):` ?
- expect: choice
- answer: de {p} à {n-1}
- wrong: de {p} à {n}
- wrong: de 0 à {n-1}
- wrong: de {p+1} à {n}
- hint: Le dernier nombre n’est jamais atteint.
- solution: `range({p}, {n})` commence à {p}, et s’arrête juste avant {n} : `k` va de {p} à {n-1}.

## su-alg-04

- level: methodes
- draw: a = 2..5 ; b = 1..9
- where: a ≠ b
- question: Soit $u_(n+1) = {a}u_n + {b}$. Quelle ligne faut-il écrire dans la boucle, pour passer d’un terme au suivant ?
- expect: choice
- answer: `u = {a}*u + {b}`
- wrong: `u = {a}*k + {b}`
- wrong: `u = u + {a}*u + {b}`
- wrong: `{a}*u + {b} = u`
- hint: La variable `u` contient le terme actuel.
- solution: On calcule ${a}u_n + {b}$ avec l’ancien `u`, puis on range le résultat dans `u`.
- solution: La variable à remplir est toujours à gauche du signe `=`.

## su-alg-05

- level: methodes
- draw: n = 10..40
- figure: code: s = 0 | for k in range(1, {n+1}): | → s = s + k | print(s)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n*(n+1)/2}
- wrong: {(n+1)*(n+2)/2}
- wrong: {n}
- wrong: {n*(n-1)/2}
- hint: Quelle somme calcule-t-il ?
- solution: `k` va de 1 à {n}. Le programme calcule $1 + 2 + ⋯ + {n}$ :
- solution: $({n} × {n+1})/2 = {n*(n+1)/2}$

## su-alg-06

- level: methodes
- draw: a = 1..9 ; q = 2 | 3 ; m = 50 | 100 | 200 | 500 ; n = 3..8
- where: a*q^(n-1) < m ; a*q^n > m
- figure: code: u = {a} | n = 0 | while u < {m}: | → u = {q}*u | → n = n + 1 | print(n)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {a*q^n}
- hint: Il affiche `n`, le nombre de tours, et non `u`.
- solution: À chaque tour, on multiplie `u` par {q}, et `n` compte les tours. On continue tant que `u` est plus petit que {m}.
- solution: Après {n-1} tours, `u` vaut {a*q^(n-1)} : on continue.
- solution: Après {n} tours, `u` vaut {a*q^n} : on s’arrête. Le programme affiche {n}.

## su-alg-07

- level: methodes
- draw: m = 5..9
- let: b = 100*m
- question: Une suite croissante est calculée dans la variable `u`. On cherche le premier rang où $u_n > {b}$. Quelle ligne convient ?
- expect: choice
- answer: `while u <= {b}:`
- wrong: `while u > {b}:`
- wrong: `for k in range({b}):`
- wrong: `if u > {b}:`
- hint: La condition dit quand *continuer*.
- solution: On continue tant que le seuil n’est pas dépassé, donc tant que `u <= {b}`.
- solution: Avec `while u > {b}:`, la boucle s’arrêterait tout de suite.

## su-alg-08

- level: defis
- draw: n = 3..7
- let: p = n*(n-1)*max(n-2;1)*max(n-3;1)*max(n-4;1)*max(n-5;1)
- figure: code: p = 1 | for k in range(1, {n+1}): | → p = p*k | print(p)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {p}
- wrong: {p*(n+1)}
- wrong: {n*(n+1)/2}
- wrong: {p/n}
- hint: `k` vaut 1, puis 2, et ainsi de suite jusqu’à {n}.
- solution: On multiplie `p` par tous les entiers de 1 à {n}. C’est {n}!, « factorielle {n} » :
- solution: ${if: n = 3 | 1 × 2 × 3 | {if: n = 4 | 1 × 2 × 3 × 4 | {if: n = 5 | 1 × 2 × 3 × 4 × 5 | {if: n = 6 | 1 × 2 × 3 × 4 × 5 × 6 | 1 × 2 × 3 × 4 × 5 × 6 × 7}}}} = {p}$

## su-alg-09

- level: defis
- draw: a = 1..4 ; b = 1..5
- where: a ≠ b
- let: c = a+b ; d = b+c ; k = c+d
- figure: code: a = {a} | b = {b} | for k in range(3): | → a, b = b, a + b | print(b)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {k}
- wrong: {d}
- wrong: {d+k}
- wrong: {a + 3*b}
- hint: Notez `a` et `b` après chaque tour. Ils changent en même temps.
- solution: À chaque tour, `a` prend l’ancienne valeur de `b`, et `b` la somme des deux anciennes valeurs.
- solution: Tour 1 : `a` vaut {b}, et `b` vaut ${a} + {b} = {c}$.
- solution: Tour 2 : `a` vaut {c}, et `b` vaut ${b} + {c} = {d}$.
- solution: Tour 3 : `a` vaut {d}, et `b` vaut ${c} + {d} = {k}$.

## su-alg-10

- level: defis
- draw: k = 1..12
- let: a = 2*k + 1 ; b = 3*a + 1 ; c = b/2 ; r = c - 2*round(c/2 - 0.25)
- figure: code: n = {a} | for k in range(3): | → if n % 2 == 0: | → → n = n // 2 | → else: | → → n = 3*n + 1 | print(n)
- question: Ce programme calcule des termes de la suite de Syracuse. Quel nombre affiche-t-il ?
- expect: number
- answer: {if: r = 0 | {c/2} | {3*c + 1}}
- wrong: {c}
- wrong: {b}
- wrong: {if: r = 0 | {3*c + 1} | {round(c/2)}}
- hint: `n % 2 == 0` veut dire « $n$ est pair ».
- solution: La boucle fait 3 tours.
- solution: {a} est impair : $3 × {a} + 1 = {b}$.
- solution: {b} est pair : ${b}/2 = {c}$.
- solution: {if: r = 0 | {c} est pair : ${c}/2 = {c/2}$. | {c} est impair : $3 × {c} + 1 = {3*c + 1}$.}

## su-alg-11

- level: bases
- draw: a = 1..9 ; r = 2..9 ; n = 4..9
- figure: code: u ← {a} | Pour k allant de 1 à {n} : | → u ← u + {r} | Afficher u
- question: Quel nombre cet algorithme affiche-t-il ?
- expect: number
- answer: {a + n*r}
- wrong: {a + (n-1)*r}
- wrong: {a + r}
- wrong: {n*r}
- hint: « De 1 à {n} » compte le {n}.
- solution: La flèche ← range une valeur dans la variable. De 1 à {n}, il y a {n} tours.
- solution: À chaque tour, on ajoute {r} :
- solution: ${a} + {n} × {r} = {a + n*r}$

## su-alg-12

- level: methodes
- draw: n = 5..20
- question: Comment écrit-on en Python « Pour k allant de 1 à {n} » ?
- expect: choice
- answer: `for k in range(1, {n + 1}):`
- wrong: `for k in range(1, {n}):`
- wrong: `for k in range({n}):`
- wrong: `while k <= {n}:`
- hint: Dans `range`, le dernier nombre n’est jamais atteint.
- solution: `range(1, {n + 1})` donne les entiers de 1 à {n}.
- solution: Avec `range(1, {n})`, on s’arrêterait à {n - 1}.
