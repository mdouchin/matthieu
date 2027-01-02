---
level: bases
---

# Formules à connaître

## fo-ex-01

- sheet: exp-definition
- question: Quelles conditions définissent la fonction exponentielle ?
- answer: $f' = f$ et $f(0) = 1$
- wrong: $f' = f$ et $f(0) = 0$
- wrong: $f' = f$ et $f(1) = 0$
- wrong: $f'(x) = x$ et $f(0) = 1$
- note: C’est la seule fonction qui convient.

## fo-ex-02

- sheet: exp-definition
- name: L’exponentielle en 0
- left: exp(0)
- answer: 1
- gap: …
- fill: 1
- wrong: 0
- wrong: e
- wrong: -1
- note: La courbe passe par le point $(0 ; 1)$.

## fo-ex-03

- sheet: exp-regles
- name: L’exponentielle d’une somme
- left: e^(x + y)
- answer: e^x × e^y
- gap: e^x × …
- fill: e^y
- gap: e^x … e^y
- fill: ×
- wrong: e^x + e^y
- wrong: e^(xy)
- wrong: e^x - e^y
- mistake: e^x + e^y
- why: il a gardé la somme, au lieu d’écrire un produit
- other: il a oublié une exponentielle
- other: il fallait multiplier les exposants
- note: Comme pour les puissances : $2^3 × 2^4 = 2^7$.

## fo-ex-04

- sheet: exp-regles
- name: L’exponentielle de l’opposé
- left: e^(-x)
- answer: 1/e^x
- gap: 1/…
- fill: e^x
- wrong: -e^x
- wrong: 1/e^(-x)
- wrong: 1 - e^x
- note: En effet, $e^x × e^(-x) = e^0 = 1$.

## fo-ex-05

- sheet: exp-regles
- name: L’exponentielle d’une différence
- left: e^(x - y)
- answer: e^x/e^y
- gap: e^x/…
- fill: e^y
- wrong: e^x - e^y
- wrong: e^y/e^x
- wrong: e^x × e^y
- note: On divise, comme pour les puissances.

## fo-ex-06

- sheet: exp-regles
- name: La puissance d’une exponentielle
- left: (e^x)^n
- answer: e^(nx)
- gap: e^(…)
- fill: nx
- wrong: e^(x^n)
- wrong: e^(x + n)
- wrong: ne^x
- note: $(e^x)^2 = e^x × e^x = e^(x + x) = e^(2x)$.

## fo-ex-07

- sheet: exp-transformer
- name: Développez
- left: (e^x + 1)^2
- answer: e^(2x) + 2e^x + 1
- gap: e^(2x) + … + 1
- fill: 2e^x
- wrong: e^(2x) + 1
- wrong: e^(2x) + e^x + 1
- wrong: e^(x^2) + 2e^x + 1
- note: Identité remarquable $(a + b)^2$, avec $a = e^x$ et $b = 1$.

## fo-ex-08

- sheet: exp-signe
- question: Quel est le signe de $e^x$ ?
- answer: toujours strictement positif
- wrong: celui de $x$
- wrong: positif ou nul
- wrong: négatif si $x$ est négatif
- note: Même $e^(-100)$ est positif. Une exponentielle ne s’annule jamais.

## fo-ex-09

- sheet: exp-signe
- question: Quel est le sens de variation de la fonction exponentielle sur $ℝ$ ?
- answer: strictement croissante
- wrong: strictement décroissante
- wrong: décroissante, puis croissante
- note: Sa dérivée est elle-même, donc positive.

## fo-ex-10

- sheet: exp-equations
- question: À quoi équivaut $e^a = e^b$ ?
- answer: $a = b$
- wrong: $a = -b$
- wrong: $a + b = 1$
- wrong: $a = b$ ou $a = -b$
- note: La fonction est strictement croissante : elle ne prend jamais deux fois la même valeur.

## fo-ex-11

- sheet: exp-deriver
- name: La dérivée de $e^(ax)$
- left: (e^(ax))'
- answer: ae^(ax)
- gap: …e^(ax)
- fill: a
- wrong: e^(ax)
- wrong: axe^(ax)
- wrong: ae^x
- mistake: e^(ax)
- why: il a oublié le facteur $a$
- other: il s’est trompé d’exposant
- other: il fallait diviser par $a$
- situation: Quelle est la dérivée de $e^(-4x)$ ?
- right: $-4e^(-4x)$
- trap: $e^(-4x)$
- trap: $-4xe^(-4x)$
- note: L’exposant ne change pas, et son coefficient passe devant.

## fo-ex-12

- sheet: exp-etudier
- question: $f'(x) = (x - 2)e^x$. Comment trouve-t-on son signe ?
- answer: c’est celui de $x - 2$, car $e^x > 0$
- wrong: on résout $e^x = 0$
- wrong: c’est toujours positif, car $e^x > 0$
- wrong: c’est celui de $x$
- note: On factorise par l’exponentielle, puis on ne regarde que l’autre facteur.

## fo-ex-13

- sheet: exp-courbes
- question: Soit $k > 0$. Quel est le sens de variation de $e^(-kx)$ ?
- answer: décroissante
- wrong: croissante
- wrong: décroissante, puis croissante
- note: Sa dérivée, $-ke^(-kx)$, est toujours négative.

## fo-ex-14

- sheet: exp-modeliser
- question: Quelle est la nature de la suite $u_n = e^(an)$ ?
- answer: géométrique, de raison $e^a$
- wrong: géométrique, de raison $a$
- wrong: arithmétique, de raison $a$
- wrong: arithmétique, de raison $e^a$
- note: $e^(a(n+1)) = e^(an) × e^a$ : on multiplie toujours par $e^a$.

## fo-ex-15

- sheet: exp-algorithmes
- question: De quel nombre se rapproche $(1 + 1/n)^n$ quand $n$ devient très grand ?
- answer: $e$
- wrong: 1
- wrong: $+∞$
- wrong: 2
- note: $e ≈ 2,718$. Avec $n = 1000$, on trouve environ 2,717.
