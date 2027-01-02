---
skill: gr-log
sheet: gr-cartesienne
---

# Vrai ou faux

## gr-log-01

- level: bases
- draw: a = 2..7 ; b = 2..7 ; c = 1..9 ; k = 2..4
- where: a ≠ b
- question: Vrai ou faux ? Les équations ${a}x + {b}y + {c} = 0$ et ${a*k}x + {b*k}y + {c*k} = 0$ décrivent la même droite.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: La seconde équation est la première, multipliée par ${k}$ : les mêmes points les vérifient.
- solution: L’affirmation est vraie.

## gr-log-02

- level: bases
- sheet: gr-normal
- draw: a = 2..7 ; b = 2..7 ; c = 1..9
- where: a ≠ b
- question: Vrai ou faux ? Le vecteur $vec(v)({a} ; {b})$ dirige la droite d’équation ${a}x + {b}y + {c} = 0$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: $({a} ; {b})$ est un vecteur *normal* à cette droite. Un vecteur directeur est $({-b} ; {a})$.
- solution: L’affirmation est fausse.

## gr-log-03

- level: bases
- sheet: gr-cercle
- draw: a = 2..9 ; b = 2..9 ; r = 2..9
- where: a ≠ b
- question: Vrai ou faux ? Le cercle d’équation $(x + {a})^2 + (y - {b})^2 = {r^2}$ a pour centre $({-a} ; {b})$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: $x + {a} = x - ({-a})$ : l’abscisse du centre est ${-a}$. Et $y - {b}$ donne l’ordonnée ${b}$.
- solution: L’affirmation est vraie.

## gr-log-04

- level: methodes
- sheet: gr-reconnaitre
- question: Vrai ou faux ? Toute équation de la forme $x^2 + y^2 + ax + by + c = 0$ est celle d’un cercle.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $x^2 + y^2 + 1 = 0$. Une somme de carrés n’est jamais égale à $-1$ : aucun point ne convient.
- solution: L’affirmation est fausse.

## gr-log-05

- level: methodes
- sheet: gr-positions
- question: Vrai ou faux ? Si deux droites ont des vecteurs normaux orthogonaux, alors elles sont perpendiculaires.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Chaque droite est perpendiculaire à son vecteur normal. Si les vecteurs normaux font un angle droit, les droites aussi.
- solution: L’affirmation est vraie.

## gr-log-06

- level: methodes
- sheet: gr-projete
- question: Vrai ou faux ? $H$ est le projeté orthogonal de $A$ sur une droite $d$. Pour tout point $M$ de $d$, on a $AM ≥ AH$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Si $M$ n’est pas en $H$, le triangle $AHM$ est rectangle en $H$ : $AM^2 = AH^2 + HM^2$, donc $AM > AH$.
- solution: Si $M$ est en $H$, $AM = AH$. L’affirmation est vraie.

## gr-log-07

- level: methodes
- sheet: gr-intersection
- question: Vrai ou faux ? Deux droites dont les vecteurs normaux sont colinéaires n’ont aucun point commun.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Elles sont parallèles, mais elles peuvent être confondues. Par exemple, $x + y = 0$ et $2x + 2y = 0$ décrivent la même droite.
- solution: L’affirmation est fausse.

## gr-log-08

- level: defis
- sheet: gr-tangente
- draw: r = 2..6
- question: Vrai ou faux ? Une droite à la distance ${r}$ du centre d’un cercle de rayon ${r}$ est tangente à ce cercle.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Le projeté $H$ du centre est à la distance ${r}$ : il est sur le cercle. Tous les autres points de la droite sont plus loin.
- solution: La droite touche le cercle en un seul point : l’affirmation est vraie.

## gr-log-09

- level: defis
- sheet: gr-tangente
- draw: r = 2..5 ; k = 1..3
- question: Vrai ou faux ? Deux cercles de rayons ${r}$ et ${r + k}$, dont les centres sont à la distance ${2*r + k + 1}$, se coupent.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: La somme des rayons est ${r} + {r + k} = {2*r + k}$. Elle est plus petite que la distance des centres, ${2*r + k + 1}$.
- solution: Les cercles sont l’un à côté de l’autre, sans se toucher : l’affirmation est fausse.

## gr-log-10

- level: defis
- sheet: gr-cercle
- question: Vrai ou faux ? Un cercle peut être la courbe d’une fonction.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Une fonction donne une seule image à chaque $x$. Or une droite verticale peut couper un cercle en *deux* points.
- solution: Par exemple, avec $x^2 + y^2 = 1$ et $x = 0$, on a $y = 1$ et $y = -1$. L’affirmation est fausse.
