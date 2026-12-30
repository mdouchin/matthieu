---
skill: de-log
sheet: nombre-derive
---

# Vrai ou faux

## de-log-01

- level: bases
- draw: a = 1..6 ; m = -5..7
- where: a ≠ m ; m ≠ 0
- question: Vrai ou faux ? Si $f'({a}) = {m}$, alors la courbe de $f$ passe par le point $({a} ; {m})$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: $f'({a})$ est la pente de la tangente, pas l’ordonnée du point.
- solution: La courbe passe par le point $({a} ; f({a}))$, et on ne connaît pas $f({a})$.
- solution: L’affirmation est fausse.

## de-log-02

- level: bases
- sheet: produit-derivee
- draw: a = 2..5 ; b = 2..5
- question: Vrai ou faux ? Si $f(x) = {a}x × {b}x$, alors $f'(x) = {a} × {b}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: La dérivée d’un produit n’est pas le produit des dérivées. On développe pour le voir :
- solution: $f(x) = {a}x × {b}x = {a*b}x^2$
- solution: $f'(x) = {a*b} × 2x = {2*a*b}x$
- solution: L’affirmation est fausse.

## de-log-03

- level: bases
- sheet: operations
- draw: c = 1..9 ; d = -9..-1 ; k = 1..4
- question: Vrai ou faux ? Les fonctions $f(x) = {k}x^2 + {c}$ et $g(x) = {k}x^2 + {d}$ ont la même dérivée.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: La dérivée d’une constante est nulle.
- solution: $f'(x) = {2*k}x$ et $g'(x) = {2*k}x$
- solution: L’affirmation est vraie. Les deux courbes sont décalées en hauteur, avec les mêmes pentes.

## de-log-04

- level: methodes
- sheet: operations
- draw: a = 2..7 ; k = 2..6
- question: Vrai ou faux ? Si $f'(x) = {2*k}x$ pour tout réel $x$, alors $f(x) = {k}x^2$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On cherche un contre-exemple, en ajoutant une constante :
- solution: $f(x) = {k}x^2 + {a}$
- solution: Sa dérivée est aussi ${2*k}x$, car la dérivée de ${a}$ est 0.
- solution: L’affirmation est fausse : la dérivée ne donne la fonction qu’à une constante près.

## de-log-05

- level: methodes
- sheet: tangente
- draw: a = 1 | 2 | 3
- let: m = 3*a^2 ; p = 2*a^3
- question: Vrai ou faux ? Une tangente à une courbe ne la rencontre jamais en un autre point.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Testez $f(x) = x^3$ et sa tangente au point d’abscisse ${a}$.
- solution: On cherche un contre-exemple avec $f(x) = x^3$.
- solution: Sa tangente au point d’abscisse ${a}$ a pour équation $y = {m}x - {p}$.
- solution: On calcule les deux ordonnées pour $x = {-2*a}$ :
- solution: $({-2*a})^3 = {-8*a^3}$
- solution: ${m} × ({-2*a}) - {p} = {-6*a^3} - {p} = {-8*a^3}$
- solution: La tangente rencontre encore la courbe en ${-2*a}$ : l’affirmation est fausse.

## de-log-06

- level: methodes
- draw: a = 1..5 ; m = -4..6 ; k = 1..5
- where: m ≠ 0
- question: Vrai ou faux ? Si le taux de variation de $f$ entre ${a}$ et ${a} + h$ est ${m} + {k}h$, alors $f$ est dérivable en ${a}$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: $f$ est dérivable en ${a}$ si son taux de variation tend vers un nombre quand $h$ tend vers 0.
- solution: Quand $h$ tend vers 0, ${m} + {k}h$ tend vers ${m}$, qui est bien un nombre.
- solution: L’affirmation est vraie, et $f'({a}) = {m}$.

## de-log-07

- level: defis
- sheet: non-derivable
- draw: a = 1..5 ; n = 0 | 1 ; d = 1..4
- let: b = a + n*d
- question: Vrai ou faux ? La fonction $f(x) = |x - {a}|$ est dérivable en ${b}$.
- expect: choice
- answer: {if: n = 0 | Faux | Vrai}
- wrong: {if: n = 0 | Vrai | Faux}
- solution: La courbe de $f$ fait un angle en ${a}$, là où $x - {a}$ s’annule. Ailleurs, c’est une droite.
- solution: {if: n = 0 | En ${a}$, la pente passe de $-1$ à 1 : il n’y a pas de tangente. | Près de ${b}$, $f(x) = x - {a}$ : la pente est 1, et $f'({b}) = 1$.}
- solution: L’affirmation est {if: n = 0 | fausse | vraie}.

## de-log-08

- level: defis
- sheet: non-derivable
- draw: k = 2..9
- question: Vrai ou faux ? La fonction $f(x) = {k}√x$ est définie en 0, donc elle est dérivable en 0.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On calcule son taux de variation entre 0 et $h$, avec $h > 0$ :
- solution: $({k}√h - 0)/h = ({k}√h)/(√h × √h) = {k}/√h$
- solution: Quand $h$ tend vers 0, ce taux devient aussi grand que l’on veut.
- solution: $f$ est définie en 0, mais n’y est pas dérivable : l’affirmation est fausse.

## de-log-09

- level: defis
- sheet: taux
- draw: n = 0 | 1 ; k = 2..5 ; c = 1..9 ; a = 1..4
- question: Vrai ou faux ? Pour $f(x) = {if: n = 0 | {k}x^2 | {k}x + {c}}$, le taux de variation entre ${a}$ et ${a} + h$ ne dépend pas de $h$.
- expect: choice
- answer: {if: n = 0 | Faux | Vrai}
- wrong: {if: n = 0 | Vrai | Faux}
- solution: On calcule ce taux de variation :
- solution: ${if: n = 0 | ({k}({a} + h)^2 - {k*a^2})/h = ({2*k*a}h + {k}h^2)/h = {2*k*a} + {k}h | ({k}({a} + h) + {c} - {k*a + c})/h = ({k}h)/h = {k}}$
- solution: {if: n = 0 | Il dépend de $h$ : l’affirmation est fausse. | Il est toujours égal à ${k}$ : l’affirmation est vraie. C’est propre aux fonctions affines.}

## de-log-10

- level: bases
- draw: a = 1..7
- question: Vrai ou faux ? Si la tangente au point d’abscisse ${a}$ est horizontale, alors $f({a}) = 0$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Une droite horizontale a une pente nulle.
- solution: On en déduit $f'({a}) = 0$, et non $f({a}) = 0$.
- solution: Contre-exemple : la courbe de $f(x) = (x - {a})^2 + 1$ a une tangente horizontale en ${a}$, mais $f({a}) = 1$.
- solution: L’affirmation est fausse.
