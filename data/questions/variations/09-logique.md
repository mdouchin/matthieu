---
skill: va-log
sheet: extremums
---

# Vrai ou faux

## va-log-01

- level: bases
- draw: a = -4..5
- where: a ≠ 0
- question: Vrai ou faux ? Si $f'({a}) = 0$, alors $f$ a forcément un minimum ou un maximum en ${a}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Pensez à la fonction cube.
- solution: Il faut aussi que $f'(x)$ change de signe en ${a}$.
- solution: Contre-exemple : $f(x) = (x - {a})^3$, dont la dérivée est $3(x - {a})^2$.
- solution: Elle s’annule en ${a}$, mais reste positive des deux côtés : $f$ est croissante.
- solution: L’affirmation est fausse.

## va-log-02

- level: bases
- sheet: sens-derivee
- draw: k = 2..9
- question: Vrai ou faux ? Si $f'(x) = 0$ pour tout réel $x$, et si $f(0) = {k}$, alors $f(x) = {k}$ pour tout réel $x$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Une fonction dont la dérivée est nulle sur un intervalle est constante sur cet intervalle.
- solution: $f$ est constante, et vaut ${k}$ en 0 : elle vaut ${k}$ partout.
- solution: L’affirmation est vraie.

## va-log-03

- level: bases
- sheet: parite
- draw: a = 1..6 ; b = 1..6
- question: Vrai ou faux ? La fonction $f(x) = {a}x^2 + {b}x$ n’est pas paire, donc elle est impaire.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On compare deux images :
- solution: $f(1) = {a} + {b} = {a + b}$
- solution: $f(-1) = {a} - {b} = {a - b}$
- solution: $f(-1)$ n’est égal ni à $f(1)$ ni à $-f(1)$ : $f$ n’est ni paire ni impaire.
- solution: L’affirmation est fausse : ces deux mots ne sont pas contraires.

## va-log-04

- level: methodes
- sheet: sens-derivee
- draw: k = 1..5 ; c = 1..9
- question: Vrai ou faux ? Si $f'(x) > 0$ pour tout réel $x$, alors $f(x) > 0$ pour tout réel $x$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Le signe de $f'(x)$ donne le sens de variation, pas le signe de $f(x)$.
- solution: Contre-exemple : $f(x) = {k}x - {c}$. Sa dérivée, ${k}$, est positive.
- solution: Mais $f(0) = -{c}$ est négatif.
- solution: L’affirmation est fausse.

## va-log-05

- level: methodes
- draw: a = 1..4 ; d = 2..4 ; y = -5..5
- let: p = a - d ; q = a + d
- question: Vrai ou faux ? $f$ est dérivable sur $ℝ$, et a un maximum local en ${a}$. Alors $f'({a}) = 0$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Avant ${a}$, près du maximum, la courbe ne passe pas au-dessus. Après non plus.
- solution: La tangente en ${a}$ ne peut ni monter ni descendre : elle est horizontale.
- solution: Donc $f'({a}) = 0$ : l’affirmation est vraie. C’est sa réciproque qui est fausse.

## va-log-06

- level: methodes
- sheet: sens-derivee
- draw: a = 1..5
- question: Vrai ou faux ? $f(x) = -{a}/x$ a une dérivée strictement positive pour tout $x ≠ 0$. Donc $f(-1) < f(1)$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Calculez les deux images.
- solution: On calcule les deux images :
- solution: $f(-1) = {a}$
- solution: $f(1) = -{a}/1 = -{a}$
- solution: $f(-1) > f(1)$ : l’affirmation est fausse.
- solution: $f$ est croissante sur $]-∞ ; 0[$, et croissante sur $]0 ; +∞[$. Mais entre $-1$ et 1, il y a 0, où $f$ n’est pas définie.

## va-log-07

- level: defis
- draw: k = 1..5 ; q = 2..6
- question: Vrai ou faux ? Si $f$ est maximale en un point de $[0 ; {q}]$, alors sa dérivée s’annule en ce point.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Le maximum peut être au bord de l’intervalle.
- solution: Contre-exemple : $f(x) = {k}x$ sur $[0 ; {q}]$.
- solution: $f$ est croissante : son maximum est atteint en ${q}$, au bord de l’intervalle.
- solution: Mais $f'({q}) = {k}$, qui n’est pas nul.
- solution: L’affirmation est fausse. Il faut toujours regarder les bornes.

## va-log-08

- level: defis
- sheet: sens-derivee
- draw: n = 0 | 1 ; a = 1..4
- question: Vrai ou faux ? {if: n = 0 | La somme | Le produit} de deux fonctions croissantes sur $ℝ$ est une fonction croissante sur $ℝ$.
- expect: choice
- answer: {if: n = 0 | Vrai | Faux}
- wrong: {if: n = 0 | Faux | Vrai}
- hint: {if: n = 0 | Si $x$ augmente, que fait chacun des deux termes ? | Essayez avec $u(x) = {a}x$ et $v(x) = x$.}
- solution: {if: n = 0 | Si $x_1 < x_2$, alors $u(x_1) ≤ u(x_2)$ et $v(x_1) ≤ v(x_2)$. | On essaie avec $u(x) = {a}x$ et $v(x) = x$, toutes deux croissantes.}
- solution: {if: n = 0 | On ajoute ces deux inégalités : la somme garde l’ordre. | Leur produit est ${a}x^2$, qui est décroissant sur $]-∞ ; 0]$.}
- solution: L’affirmation est {if: n = 0 | vraie | fausse}.

## va-log-09

- level: defis
- sheet: parite
- draw: a = 1..5 ; b = 1..6
- question: Vrai ou faux ? $f(x) = {a}x^4 + {b}x^2$ est paire. Sa dérivée est donc paire aussi.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On dérive :
- solution: $f'(x) = {4*a}x^3 + {2*b}x$
- solution: $f'(-x) = -{4*a}x^3 - {2*b}x = -f'(x)$ : $f'$ est impaire.
- solution: L’affirmation est fausse. La dérivée d’une fonction paire est impaire : les pentes de deux points symétriques sont opposées.

## va-log-10

- level: bases
- sheet: position
- draw: k = 2..9
- question: Vrai ou faux ? Si $f(x) - g(x) = x^2 + {k}$ pour tout réel $x$, alors les deux courbes ne se coupent jamais.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Pour tout réel $x$, $x^2 + {k} ≥ {k}$ : la différence n’est jamais nulle.
- solution: On n’a donc jamais $f(x) = g(x)$ : les courbes n’ont aucun point commun.
- solution: L’affirmation est vraie. La courbe de $f$ est toujours au-dessus de celle de $g$.
