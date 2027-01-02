---
skill: al-alg
sheet: al-python
---

# Espérance en Python

## al-alg-01

- level: bases
- draw: y = 2..5 ; z = 6..10 ; b = 1..5 ; c = 1..4
- where: b + c < 10
- figure: code: x = [0, {y}, {z}] | p = [{dec: 1 - (b + c)/10}, {dec: b/10}, {dec: c/10}] | e = 0 | for i in range(3): | → e = e + x[i]*p[i] | print(e)
- question: Qu’affiche ce programme ?
- expect: number
- answer: {dec: (y*b + z*c)/10}
- wrong: {y + z}
- wrong: {dec: z*c/10}
- wrong: 1
- hint: Il ajoute les produits d’une valeur par sa probabilité.
- solution: Le programme calcule l’espérance : il ajoute chaque valeur multipliée par sa probabilité.
- solution: $0 + {y} × {dec: b/10} + {z} × {dec: c/10} = {dec: (y*b + z*c)/10}$

## al-alg-02

- level: bases
- draw: t = 0 | 1 | 2
- figure: code: x = [1, 4, 9] | p = [0.5, 0.3, 0.2] | s = 0 | for i in range(3): | → s = s + {if: t = 0 | x[i]*p[i] | {if: t = 1 | p[i] | x[i]**2*p[i]}} | print(s)
- question: `x` contient les valeurs de $X$, et `p` leurs probabilités. Que calcule ce programme ?
- expect: choice
- answer: {if: t = 0 | l’espérance $E(X)$ | {if: t = 1 | la somme des probabilités, égale à 1 | l’espérance du carré, $E(X^2)$}}
- wrong: {if: t = 0 | l’espérance du carré, $E(X^2)$ | l’espérance $E(X)$}
- wrong: {if: t = 1 | l’espérance du carré, $E(X^2)$ | la somme des probabilités, égale à 1}
- wrong: l’écart type $σ(X)$
- hint: Regardez ce que l’on ajoute à chaque tour.
- solution: À chaque tour, on ajoute {if: t = 0 | une valeur multipliée par sa probabilité | {if: t = 1 | une probabilité | le carré d’une valeur, multiplié par sa probabilité}}.
- solution: C’est {if: t = 0 | l’espérance $E(X)$ | {if: t = 1 | la somme des probabilités : elle vaut 1 | l’espérance du carré, $E(X^2)$}}.

## al-alg-03

- level: bases
- draw: w = 0 | 1 | 2 | 3
- figure: code: t = "{if: w = 0 | banane | {if: w = 1 | abracadabra | {if: w = 2 | cacao | ananas}}}" | print(t.count("a"))
- question: Qu’affiche ce programme ?
- expect: number
- answer: {if: w = 0 | 2 | {if: w = 1 | 5 | {if: w = 2 | 2 | 3}}}
- wrong: {if: w = 0 | 6 | {if: w = 1 | 11 | {if: w = 2 | 5 | 6}}}
- wrong: 1
- wrong: {if: w = 0 | 3 | {if: w = 1 | 4 | {if: w = 2 | 3 | 2}}}
- hint: Comptez les « a ».
- solution: `t.count("a")` compte les « a » du mot.
- solution: Il y en a {if: w = 0 | 2 | {if: w = 1 | 5 | {if: w = 2 | 2 | 3}}}.

## al-alg-04

- level: methodes
- figure: code: e = esperance(x, p) | v = 0 | for i in range(len(x)): | → d = x[i] - e | → … | print(v)
- question: La fonction `esperance` est déjà écrite. Ce programme doit afficher la variance de $X$. Quelle ligne manque ?
- expect: choice
- answer: `v = v + p[i]*d**2`
- wrong: `v = v + p[i]*d`
- wrong: `v = p[i]*d**2`
- wrong: `v = v + x[i]*d**2`
- hint: La variance est la moyenne des carrés des écarts.
- solution: `d` est l’écart entre une valeur et l’espérance. On ajoute son carré, multiplié par la probabilité.
- solution: La ligne est `v = v + p[i]*d**2`. Sans le `v +`, on perdrait les tours précédents.

## al-alg-05

- level: methodes
- draw: a = -5..-1 ; g = 2..12 ; q = 1..9
- where: a*(10 - q) + g*q ≠ 0
- figure: code: def f(x, p): | → s = 0 | → for i in range(2): | → → s = s + x[i]*p[i] | → return s | x = [{a}, {g}] | p = [{dec: 1 - q/10}, {dec: q/10}] | print(f(x, p))
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {dec: (a*(10 - q) + g*q)/10}
- wrong: {a + g}
- wrong: {dec: g*q/10}
- wrong: {dec: (g*q - a*(10 - q))/10}
- hint: La fonction calcule l’espérance.
- solution: La fonction `f` renvoie l’espérance de la loi.
- solution: ${a} × {dec: 1 - q/10} + {g} × {dec: q/10} = {dec: (a*(10 - q) + g*q)/10}$

## al-alg-06

- level: methodes
- draw: y = 2..9 ; b = 1..9
- figure: code: x = [0, {y}] | p = [{dec: 1 - b/10}, {dec: b/10}] | e = 0 | m = 0 | for i in range(2): | → e = e + x[i]*p[i] | → m = m + x[i]**2*p[i] | print(m - e**2)
- question: Qu’affiche ce programme ?
- expect: number
- answer: {dec: y^2*b*(10 - b)/100}
- wrong: {dec: y*b/10}
- wrong: {dec: y^2*b/10}
- wrong: {dec: y^2*b^2/100}
- hint: `m` contient $E(X^2)$. Reconnaissez une formule.
- solution: À la fin, `e` contient $E(X) = {y} × {dec: b/10} = {dec: y*b/10}$.
- solution: `m` contient $E(X^2) = {y^2} × {dec: b/10} = {dec: y^2*b/10}$.
- solution: Le programme affiche $E(X^2) - (E(X))^2$, c’est-à-dire $V(X)$ : ${dec: y^2*b/10} - {dec: y*b/10}^2 = {dec: y^2*b*(10 - b)/100}$.

## al-alg-07

- level: defis
- draw: m = 2..9 ; d = 1..6
- figure: code: x = [{m - d}, {m + d}] | e = sum(x)/2 | v = 0 | for a in x: | → v = v + (a - e)**2/2 | print(v**0.5)
- question: Qu’affiche ce programme ?
- expect: number
- answer: {d}
- wrong: {d^2}
- wrong: {m}
- wrong: {2*d}
- hint: `v**0.5` est la racine carrée de `v`.
- solution: Les deux valeurs ont la probabilité $1/2$ : `e` vaut ${m}$.
- solution: `v` vaut $({-d})^2/2 + {d}^2/2 = {d^2}$ : c’est la variance.
- solution: Le programme affiche l’écart type : $√{d^2} = {d}$.

## al-alg-08

- level: defis
- draw: a = 1..4 ; b = 5..9 ; p = 2..8
- where: p ≠ 5
- figure: code: x = [{a}, {b}] | p = [{dec: p/10}, {dec: 1 - p/10}] | for i in range(2): | → e = 0 | → e = e + x[i]*p[i] | print(e)
- question: Un élève voulait calculer l’espérance, mais il a écrit `e = 0` *dans* la boucle. Quel nombre son programme affiche-t-il ?
- expect: number
- answer: {dec: b*(10 - p)/10}
- wrong: {dec: (a*p + b*(10 - p))/10}
- wrong: 0
- wrong: {dec: a*p/10}
- hint: À chaque tour, `e` revient à 0.
- solution: À chaque tour, `e` revient à 0 : seul le dernier produit compte.
- solution: Au dernier tour, `i` vaut 1 : ${b} × {dec: 1 - p/10} = {dec: b*(10 - p)/10}$.

## al-alg-09

- level: defis
- draw: w = 0 | 1 | 2
- figure: code: t = "{if: w = 0 | tomate | {if: w = 1 | attention | elle est belle}}" | n = 0 | for c in t: | → if c == "{if: w = 2 | l | t}": | → → n = n + 1 | print(n/len(t))
- question: Qu’affiche ce programme ? Donnez la valeur exacte. {if: w = 2 | Une espace compte comme un caractère. | }
- expect: number
- answer: {if: w = 0 | 1/3 | {if: w = 1 | 1/3 | 2/7}}
- wrong: {if: w = 0 | 2 | {if: w = 1 | 3 | 4}}
- wrong: {if: w = 0 | 1/6 | {if: w = 1 | 1/9 | 1/14}}
- wrong: {if: w = 0 | 1/2 | {if: w = 1 | 2/9 | 1/3}}
- hint: `n` compte une lettre, et `len(t)` tous les caractères.
- solution: `n` compte les « {if: w = 2 | l | t} » : il y en a {if: w = 0 | 2 | {if: w = 1 | 3 | 4}}.
- solution: Le texte a {if: w = 0 | 6 | {if: w = 1 | 9 | 14}} caractères. La fréquence est ${if: w = 0 | 2/6 = 1/3 | {if: w = 1 | 3/9 = 1/3 | 4/14 = 2/7}}$.
