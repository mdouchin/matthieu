---
skill: sd-log
sheet: formes
---

# Vrai ou faux

## sd-log-01

- level: bases
- draw: k = 2..9
- sheet: canonique
- question: Vrai ou faux ? Pour tout réel $x$, $(x + {k})^2 = x^2 + {k^2}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Il manque le double produit : $(x + {k})^2 = x^2 + {2*k}x + {k^2}$. Contre-exemple : pour $x = 1$, on trouve ${(1+k)^2}$ d’un côté et ${1+k^2}$ de l’autre.

## sd-log-02

- level: bases
- sheet: delta
- question: Vrai ou faux ? Toute fonction polynôme du second degré a au moins une racine réelle.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Un contre-exemple suffit : $x^2 + 1$ est toujours supérieur ou égal à 1, donc ne s’annule jamais.

## sd-log-03

- level: bases
- draw: a = 1..5 ; t = -1 | 1 ; n = 0 | 1
- sheet: parabole
- let: v = t*(1-2*n)
- question: Vrai ou faux ? La parabole d’équation $y = {t*a}x^2$ est tournée vers le {if: n = 0 | haut | bas}.
- expect: choice
- answer: {if: v > 0 | Vrai | Faux}
- wrong: {if: v > 0 | Faux | Vrai}
- solution: $a = {t*a}$ est {if: t > 0 | positif : elle est tournée vers le haut | négatif : elle est tournée vers le bas}.

## sd-log-04

- level: bases
- draw: r = 1..6 ; s = 1..6
- where: r < s
- sheet: racines
- question: Vrai ou faux ? Si $(x - {r})(x - {s}) = 0$, alors $x = {r}$ ou $x = {s}$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Un produit est nul si et seulement si l’un au moins de ses facteurs est nul.

## sd-log-05

- level: methodes
- draw: k = 2..9
- sheet: racines
- question: Vrai ou faux ? Si $x^2 = {k^2}$, alors $x = {k}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $x = {-k}$ vérifie aussi $x^2 = {k^2}$. En revanche, la réciproque est vraie : si $x = {k}$, alors $x^2 = {k^2}$.

## sd-log-06

- level: methodes
- sheet: delta
- question: Vrai ou faux ? Si $a$ et $c$ sont de signes contraires, alors $ax^2 + bx + c$ a deux racines.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Regardez le signe de $-4ac$.
- solution: Si $ac < 0$, alors $-4ac > 0$. Donc $Δ = b^2 - 4ac > 0$ : il y a deux racines.

## sd-log-07

- level: methodes
- sheet: delta
- question: Vrai ou faux ? Si $ax^2 + bx + c$ a deux racines, alors $a$ et $c$ sont de signes contraires.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Essayez avec $(x - 1)(x - 2)$.
- solution: Contre-exemple : $(x - 1)(x - 2) = x^2 - 3x + 2$ a deux racines, avec $a = 1$ et $c = 2$ de même signe. C’est la réciproque d’une implication vraie, et elle est fausse.

## sd-log-08

- level: methodes
- draw: r = -5..4 ; w = 1..4 ; n = 0 | 1
- sheet: variations
- let: s = r + 2*w ; m = r + w ; v = m + n
- question: Vrai ou faux ? Si les racines de $f$ sont ${r}$ et ${s}$, alors l’abscisse du sommet de sa parabole est ${v}$.
- expect: choice
- answer: {if: n = 0 | Vrai | Faux}
- wrong: {if: n = 0 | Faux | Vrai}
- hint: L’axe de symétrie passe par le milieu des racines.
- solution: L’abscisse du sommet est la moyenne des racines : $({r} + ({s}))/2 = {m}$.

## sd-log-09

- level: defis
- draw: k = 2..9
- sheet: signe
- question: Vrai ou faux ? Pour tout réel $x$, $x^2 ≥ {k^2}$ équivaut à $x ≥ {k}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $x = {-k-1}$ vérifie $x^2 ≥ {k^2}$, mais pas $x ≥ {k}$. La bonne équivalence est : $x ≤ {-k}$ ou $x ≥ {k}$.

## sd-log-10

- level: defis
- sheet: signe
- question: Vrai ou faux ? Si $Δ < 0$ et $f(0) > 0$, alors $f(x) > 0$ pour tout réel $x$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Si $Δ < 0$, $f$ garde toujours le même signe. Comme $f(0) > 0$, ce signe est positif partout.

## sd-log-11

- level: defis
- sheet: signe
- question: Quelle est la négation de « pour tout réel $x$, $f(x) > 0$ » ?
- expect: choice
- answer: il existe un réel $x$ tel que $f(x) ≤ 0$
- wrong: pour tout réel $x$, $f(x) ≤ 0$
- wrong: il existe un réel $x$ tel que $f(x) < 0$
- wrong: pour tout réel $x$, $f(x) < 0$
- solution: Pour nier « pour tout », il suffit d’un seul cas contraire. Et le contraire de $f(x) > 0$ est $f(x) ≤ 0$.

## sd-log-12

- level: defis
- sheet: delta
- question: Pour qu’une fonction du second degré ait deux racines, la condition $Δ ≥ 0$ est…
- expect: choice
- answer: nécessaire, mais pas suffisante
- wrong: suffisante, mais pas nécessaire
- wrong: nécessaire et suffisante
- wrong: ni nécessaire, ni suffisante
- hint: Que se passe-t-il quand $Δ = 0$ ?
- solution: Si $f$ a deux racines, alors $Δ > 0$, donc $Δ ≥ 0$ : la condition est nécessaire. Mais si $Δ = 0$, il n’y a qu’une racine : elle ne suffit pas.
