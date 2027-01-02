---
skill: ex-log
sheet: exp-regles
---

# Vrai ou faux

## ex-log-01

- level: bases
- sheet: exp-definition
- draw: k = 2..9 ; t = 0 | 1
- question: Vrai ou faux ? La fonction $f(x) = {if: t = 0 | exp(x) + {k} | {k}exp(x)}$ est égale à sa dérivée.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- solution: $f'(x) = {if: t = 0 | exp(x) | {k}exp(x)}$
- solution: {if: t = 0 | La constante a disparu : $f'(x)$ n’est pas $f(x)$. L’affirmation est fausse. | C’est $f(x)$ : l’affirmation est vraie. Mais $f(0) = {k}$, et non 1.}

## ex-log-02

- level: bases
- draw: a = 2..6 ; b = 2..6 ; t = 0 | 1
- question: Vrai ou faux ? $e^{a} {if: t = 0 | + | ×} e^{b} = e^({a + b})$.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- hint: La règle concerne-t-elle une somme ou un produit d’exponentielles ?
- solution: La règle est : $e^x × e^y = e^(x + y)$.
- solution: {if: t = 0 | Ici, c’est une somme : il n’y a pas de règle. L’affirmation est fausse. | C’est bien un produit : l’affirmation est vraie.}

## ex-log-03

- level: bases
- sheet: exp-signe
- draw: a = 2..50 ; t = 0 | 1
- question: Vrai ou faux ? Le nombre $e^(-{a})$ est {if: t = 0 | négatif | positif}.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- solution: $e^(-{a}) = 1/e^{a}$, et $e^{a}$ est positif.
- solution: Une exponentielle est toujours strictement positive : l’affirmation est {if: t = 0 | fausse | vraie}.

## ex-log-04

- level: methodes
- draw: n = 2..5 ; t = 0 | 1
- question: Vrai ou faux ? Pour tout réel $x$, $(e^x)^{n} = {if: t = 0 | e^(x^{n}) | e^({n}x)}$.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- hint: {if: t = 0 | Essayez avec $x = 1$. | Écrivez la puissance comme un produit.}
- solution: $(e^x)^{n}$ est un produit de {n} facteurs $e^x$ : on ajoute {n} fois l’exposant $x$.
- solution: $(e^x)^{n} = e^({n}x)$
- solution: {if: t = 0 | Contre-exemple avec $x = 1$ : $(e^1)^{n} = e^{n}$, mais $e^(1^{n}) = e$. L’affirmation est fausse. | L’affirmation est vraie.}

## ex-log-05

- level: methodes
- sheet: exp-signe
- draw: n = 1..4
- question: Vrai ou faux ? {if: n = 1 | Pour tout réel $x$, $e^x ≥ 1$. | {if: n = 2 | Pour tout réel $x ≥ 0$, $e^x ≥ 1$. | {if: n = 3 | Si $e^x < e^y$, alors $x < y$. | Pour tout réel $x$, $e^x > x^2$.}}}
- expect: choice
- answer: {if: n = 1 | Faux | {if: n = 4 | Faux | Vrai}}
- wrong: {if: n = 1 | Vrai | {if: n = 4 | Vrai | Faux}}
- hint: {if: n = 4 | Essayez avec $x = -1$. | Pensez à la courbe, et au point $(0 ; 1)$.}
- solution: {if: n = 1 | Contre-exemple : $e^(-1) = 1/e ≈ 0,37$, plus petit que 1. | {if: n = 2 | L’exponentielle est croissante : si $x ≥ 0$, alors $e^x ≥ e^0 = 1$. | {if: n = 3 | L’exponentielle est strictement croissante : elle range les exposants et les images dans le même ordre. | Contre-exemple avec $x = -1$ : $e^(-1) ≈ 0,37$, mais $(-1)^2 = 1$.}}}
- solution: L’affirmation est {if: n = 1 | fausse | {if: n = 4 | fausse | vraie}}.

## ex-log-06

- level: methodes
- sheet: exp-deriver
- draw: a = 2..9 ; t = 0 | 1
- question: Vrai ou faux ? La dérivée de $f(x) = e^({a}x)$ vérifie $f'(x) = {if: t = 0 | f(x) | {a}f(x)}$ pour tout $x$.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- solution: $f'(x) = {a}e^({a}x)$, c’est-à-dire ${a}f(x)$.
- solution: L’affirmation est {if: t = 0 | fausse : il manque le facteur {a} | vraie}.

## ex-log-07

- level: defis
- sheet: exp-equations
- draw: k = 2..9 ; n = 1..3
- question: Vrai ou faux ? L’équation {if: n = 1 | $e^(2x) + {k}e^x = 0$ | {if: n = 2 | $e^(2x) - {k}e^x = 0$ | $xe^x + {k}e^x = 0$}} n’a aucune solution.
- expect: choice
- answer: {if: n = 1 | Vrai | Faux}
- wrong: {if: n = 1 | Faux | Vrai}
- hint: Mettez $e^x$ en facteur.
- solution: On met $e^x$ en facteur, et $e^x$ n’est jamais nul :
- solution: {if: n = 1 | $e^x(e^x + {k}) = 0$ | {if: n = 2 | $e^x(e^x - {k}) = 0$ | $(x + {k})e^x = 0$}}
- solution: {if: n = 1 | $e^x + {k}$ est plus grand que {k} : il n’est jamais nul. L’affirmation est vraie. | {if: n = 2 | $e^x = {k}$ a une solution, car {k} est positif. L’affirmation est fausse. | $x = -{k}$ est une solution. L’affirmation est fausse.}}

## ex-log-08

- level: defis
- sheet: exp-etudier
- draw: k = 2..9
- question: Vrai ou faux ? $f(x) = xe^(-{k}x)$ est un produit dont le second facteur est décroissant. Donc $f$ est décroissante sur $ℝ$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Calculez $f'(0)$.
- solution: $f'(x) = e^(-{k}x) - {k}xe^(-{k}x) = (1 - {k}x)e^(-{k}x)$
- solution: $f'(0) = 1$ : la fonction est croissante autour de 0.
- solution: Elle augmente jusqu’à $x = 1/{k}$, puis elle diminue. L’affirmation est fausse.

## ex-log-09

- level: defis
- sheet: exp-modeliser
- draw: k = 1..9 ; t = 0 | 1
- question: Vrai ou faux ? La suite $u_n = e^(-{dec: k/10}n)$ est {if: t = 0 | décroissante, et finit par devenir négative | géométrique, et se rapproche de 0}.
- expect: choice
- answer: {if: t = 0 | Faux | Vrai}
- wrong: {if: t = 0 | Vrai | Faux}
- solution: $u_(n+1) = u_n × e^(-{dec: k/10})$ : la suite est géométrique, de raison $e^(-{dec: k/10})$.
- solution: Cette raison est entre 0 et 1 : la suite décroît et se rapproche de 0.
- solution: {if: t = 0 | Mais une exponentielle reste positive : l’affirmation est fausse. | L’affirmation est vraie.}

## ex-log-10

- level: methodes
- sheet: exp-courbes
- draw: k = 2..9 ; t = 0 | 1
- question: Vrai ou faux ? Les courbes de $e^({k}x)$ et de $e^(-{k}x)$ se coupent {if: t = 0 | en un seul point | en deux points}.
- expect: choice
- answer: {if: t = 0 | Vrai | Faux}
- wrong: {if: t = 0 | Faux | Vrai}
- hint: Résolvez $e^({k}x) = e^(-{k}x)$.
- solution: $e^({k}x) = e^(-{k}x)$ équivaut à ${k}x = -{k}x$, donc à $x = 0$.
- solution: Elles se coupent seulement au point $(0 ; 1)$ : l’affirmation est {if: t = 0 | vraie | fausse}.
