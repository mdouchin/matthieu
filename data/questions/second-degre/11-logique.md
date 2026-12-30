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
- solution: On développe le membre de gauche :
- solution: $(x + {k})^2 = x^2 + {2*k}x + {k^2}$
- solution: Il manque donc le double produit ${2*k}x$ dans l’égalité proposée.
- solution: Contre-exemple avec $x = 1$ :
- solution: $(1 + {k})^2 = {(1+k)^2}$
- solution: $1^2 + {k^2} = {1+k^2}$
- solution: Les deux résultats sont différents : l’affirmation est fausse.

## sd-log-02

- level: bases
- sheet: delta
- question: Vrai ou faux ? Toute fonction polynôme du second degré a au moins une racine réelle.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Pour montrer que l’affirmation est fausse, un contre-exemple suffit.
- solution: On prend $f(x) = x^2 + 1$.
- solution: Pour tout réel $x$, $x^2 ≥ 0$.
- solution: Donc $x^2 + 1 ≥ 1$ : $f(x)$ n’est jamais nul.
- solution: $f$ n’a aucune racine : l’affirmation est fausse.

## sd-log-03

- level: bases
- draw: a = 1..5 ; t = -1 | 1 ; n = 0 | 1
- sheet: parabole
- let: v = t*(1-2*n)
- question: Vrai ou faux ? La parabole d’équation $y = {t*a}x^2$ est tournée vers le {if: n = 0 | haut | bas}.
- expect: choice
- answer: {if: v > 0 | Vrai | Faux}
- wrong: {if: v > 0 | Faux | Vrai}
- solution: On regarde le signe du coefficient de $x^2$ : $a = {t*a}$.
- solution: $a$ est {if: t > 0 | positif, donc la parabole est tournée vers le haut | négatif, donc la parabole est tournée vers le bas}.
- solution: L’affirmation est {if: v > 0 | vraie | fausse}.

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
- solution: $(x - {r})(x - {s}) = 0$
- solution: $x - {r} = 0$ ou $x - {s} = 0$
- solution: $x = {r}$ ou $x = {s}$
- solution: L’affirmation est vraie.

## sd-log-05

- level: methodes
- draw: k = 2..9
- sheet: racines
- question: Vrai ou faux ? Si $x^2 = {k^2}$, alors $x = {k}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On résout l’équation :
- solution: $x^2 = {k^2}$
- solution: $(x - {k})(x + {k}) = 0$
- solution: $x = {k}$ ou $x = {-k}$
- solution: Contre-exemple : $x = {-k}$ vérifie $x^2 = {k^2}$, mais pas $x = {k}$.
- solution: L’affirmation est fausse. En revanche, sa réciproque est vraie : si $x = {k}$, alors $x^2 = {k^2}$.

## sd-log-06

- level: methodes
- sheet: delta
- question: Vrai ou faux ? Si $a$ et $c$ sont de signes contraires, alors $ax^2 + bx + c$ a deux racines.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Regardez le signe de $-4ac$.
- solution: $a$ et $c$ sont de signes contraires, donc $ac < 0$.
- solution: On multiplie par $-4$, qui est négatif : $-4ac > 0$.
- solution: De plus, $b^2 ≥ 0$.
- solution: Donc $Δ = b^2 - 4ac > 0$ : il y a deux racines.
- solution: L’affirmation est vraie.

## sd-log-07

- level: methodes
- sheet: delta
- question: Vrai ou faux ? Si $ax^2 + bx + c$ a deux racines, alors $a$ et $c$ sont de signes contraires.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Essayez avec $(x - 1)(x - 2)$.
- solution: On cherche un contre-exemple :
- solution: $(x - 1)(x - 2) = x^2 - 3x + 2$
- solution: Cette fonction a deux racines : 1 et 2.
- solution: Pourtant $a = 1$ et $c = 2$ sont de même signe.
- solution: L’affirmation est fausse : c’est la réciproque d’une implication vraie, et elle ne l’est pas.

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
- solution: La parabole a un axe de symétrie, qui passe au milieu des racines.
- solution: $α = (x_1 + x_2)/2 = ({r} + ({s}))/2 = {r+s}/2 = {m}$
- solution: L’abscisse du sommet est ${m}$ : l’affirmation est {if: n = 0 | vraie | fausse}.

## sd-log-09

- level: defis
- draw: k = 2..9
- sheet: signe
- question: Vrai ou faux ? Pour tout réel $x$, $x^2 ≥ {k^2}$ équivaut à $x ≥ {k}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On cherche un contre-exemple parmi les nombres négatifs : $x = {-k-1}$.
- solution: $({-k-1})^2 = {(k+1)^2}$
- solution: ${(k+1)^2} ≥ {k^2}$, mais ${-k-1}$ est plus petit que ${k}$.
- solution: L’affirmation est fausse. La bonne équivalence est :
- solution: $x^2 ≥ {k^2}$ équivaut à $x ≤ {-k}$ ou $x ≥ {k}$.

## sd-log-10

- level: defis
- sheet: signe
- question: Vrai ou faux ? Si $Δ < 0$ et $f(0) > 0$, alors $f(x) > 0$ pour tout réel $x$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: $Δ < 0$, donc $f$ n’a pas de racine.
- solution: $f(x)$ garde donc le même signe pour tout réel $x$.
- solution: Or $f(0) > 0$ : ce signe est positif.
- solution: Donc $f(x) > 0$ pour tout réel $x$ : l’affirmation est vraie.

## sd-log-11

- level: defis
- sheet: signe
- question: Quelle est la négation de « pour tout réel $x$, $f(x) > 0$ » ?
- expect: choice
- answer: il existe un réel $x$ tel que $f(x) ≤ 0$
- wrong: pour tout réel $x$, $f(x) ≤ 0$
- wrong: il existe un réel $x$ tel que $f(x) < 0$
- wrong: pour tout réel $x$, $f(x) < 0$
- solution: La négation de « pour tout » est « il existe ».
- solution: La négation de $f(x) > 0$ est $f(x) ≤ 0$.
- solution: La négation est donc : il existe un réel $x$ tel que $f(x) ≤ 0$.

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
- solution: $f$ a deux racines si et seulement si $Δ > 0$.
- solution: Si $f$ a deux racines, alors $Δ > 0$, donc $Δ ≥ 0$ : la condition est nécessaire.
- solution: Si $Δ ≥ 0$, on peut avoir $Δ = 0$, et alors une seule racine : la condition n’est pas suffisante.
