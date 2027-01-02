---
skill: de-nom
sheet: nombre-derive
---

# Nombre dérivé

## de-nom-01

- level: bases
- draw: a = -4..6 ; m = -8..8 ; k = -3..3
- where: a ≠ 0 ; m ≠ 0 ; k ≠ 0 ; k ≠ 1 ; m ≠ k ; a ≠ m
- question: Le taux de variation de $f$ entre ${a}$ et ${a} + h$ est ${m} + {k}h$. Que vaut $f'({a})$ ?
- expect: number
- answer: {m}
- wrong: {k}
- wrong: {m + k}
- wrong: {a}
- hint: Que devient cette expression quand $h$ se rapproche de 0 ?
- solution: $f'({a})$ est la limite du taux de variation quand $h$ tend vers 0.
- solution: Quand $h$ tend vers 0, ${k}h$ tend vers 0.
- solution: Donc ${m} + {k}h$ tend vers ${m}$ : $f'({a}) = {m}$.

## de-nom-02

- level: methodes
- draw: b = -6..6 ; c = -5..5 ; a = -4..5
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; 2*a + b ≠ 0
- let: m = 2*a + b
- question: Soit $f(x) = x^2 + {b}x + {c}$. Calculez $f'({a})$ à partir du taux de variation.
- expect: number
- answer: {m}
- wrong: {a^2 + a*b + c}
- wrong: {2*a}
- wrong: {a + b}
- hint: Calculez $(f({a} + h) - f({a}))/h$, puis faites tendre $h$ vers 0.
- solution: On développe $f({a} + h)$ :
- solution: $f({a} + h) = ({a} + h)^2 + ({b})({a} + h) + ({c}) = {a^2 + a*b + c} + {m}h + h^2$
- solution: $f({a}) = ({a})^2 + ({b}) × ({a}) + ({c}) = {a^2 + a*b + c}$
- solution: On calcule le taux de variation :
- solution: $(f({a} + h) - f({a}))/h = ({m}h + h^2)/h = {m} + h$
- solution: Quand $h$ tend vers 0, ${m} + h$ tend vers ${m}$ : $f'({a}) = {m}$.

## de-nom-03

- level: bases
- draw: a = -4..5 ; m = -6..6
- where: a ≠ m ; m ≠ 0 ; a ≠ 0
- question: On sait que $f'({a}) = {m}$. Que peut-on en déduire ?
- expect: choice
- answer: Au point d’abscisse ${a}$, la tangente a pour pente ${m}$.
- wrong: La courbe passe par le point $({a} ; {m})$.
- wrong: Au point d’abscisse ${m}$, la tangente a pour pente ${a}$.
- wrong: La tangente coupe l’axe vertical en ${m}$.
- solution: Le nombre entre parenthèses, ${a}$, est l’abscisse du point.
- solution: Le nombre dérivé $f'({a})$ est la pente de la tangente en ce point : ${m}$.
- solution: Pour savoir par où passe la courbe, il faudrait connaître $f({a})$.

## de-nom-04

- level: methodes
- draw: a = 1..6 ; m = -7..7 ; k = -4..4
- where: m ≠ 0 ; k ≠ 0 ; m ≠ k
- question: On a calculé $f({a} + h) - f({a}) = {m}h + {k}h^2$. Que vaut $f'({a})$ ?
- expect: number
- answer: {m}
- wrong: 0
- wrong: {k}
- wrong: {m + k}
- hint: Ce n’est pas encore le taux de variation : il faut diviser par $h$.
- solution: On divise par $h$ pour obtenir le taux de variation :
- solution: $(f({a} + h) - f({a}))/h = ({m}h + {k}h^2)/h = {m} + {k}h$
- solution: Quand $h$ tend vers 0, ce taux tend vers ${m}$.
- solution: $f'({a}) = {m}$

## de-nom-05

- level: defis
- draw: a = 2..6 ; k = 1..5
- question: Le taux de variation de $f$ entre ${a}$ et ${a} + h$ est $-{k}/({a}({a} + h))$. Que vaut $f'({a})$ ?
- expect: number
- answer: {-k/a^2}
- wrong: {k/a^2}
- wrong: {-k/a}
- wrong: 0
- hint: Remplacez $h$ par un nombre très proche de 0 pour deviner la limite.
- solution: Quand $h$ tend vers 0, ${a} + h$ tend vers ${a}$.
- solution: Le dénominateur ${a}({a} + h)$ tend donc vers ${a} × {a} = {a^2}$.
- solution: $f'({a}) = -{k}/{a^2} = {-k/a^2}$

## de-nom-06

- level: bases
- draw: a = 2..9 ; m = 10..30
- where: a ≠ m
- question: $f(t)$ est la distance parcourue par une voiture, en mètres, au bout de $t$ secondes. Que signifie $f'({a}) = {m}$ ?
- expect: choice
- answer: À l’instant ${a}$ s, sa vitesse est de ${m}$ m/s.
- wrong: Au bout de ${a}$ s, elle a parcouru ${m}$ m.
- wrong: Pendant les ${a}$ premières secondes, sa vitesse moyenne est de ${m}$ m/s.
- wrong: À l’instant ${m}$ s, sa vitesse est de ${a}$ m/s.
- solution: Le taux de variation de la distance est une vitesse moyenne.
- solution: Quand la durée tend vers 0, la vitesse moyenne tend vers la vitesse à un instant précis.
- solution: $f'({a})$ est donc la vitesse instantanée à l’instant ${a}$ s : ${m}$ m/s.

## de-nom-07

- level: defis
- draw: k = 2..9
- question: Pour $h > 0$, le taux de variation de $f$ entre 0 et $h$ est ${k}/√h$. Que peut-on dire de $f$ ?
- expect: choice
- answer: Elle n’est pas dérivable en 0.
- wrong: $f'(0) = 0$
- wrong: $f'(0) = {k}$
- wrong: Elle n’est pas définie en 0.
- hint: Calculez ce taux pour $h = 0,01$, puis pour $h = 0,0001$.
- solution: Pour $h = 0,01$, le taux vaut :
- solution: ${k}/√(0,01) = {k}/(0,1) = {10*k}$
- solution: Pour $h = 0,0001$, il vaut :
- solution: ${k}/√(0,0001) = {k}/(0,01) = {100*k}$
- solution: Quand $h$ tend vers 0, le taux devient aussi grand que l’on veut : il ne tend vers aucun nombre.
- solution: $f$ n’est donc pas dérivable en 0.

## de-nom-08

- level: defis
- draw: p = -6..8 ; b = -9..9
- where: b ≠ 0 ; p ≠ 0 ; 2*p + b ≠ 0
- let: v = 2*p + b
- question: Soit $f(x) = x^2 + {b}x$. Son taux de variation entre $a$ et $a + h$ est $2a + {b} + h$. Pour quelle valeur de $a$ a-t-on $f'(a) = {v}$ ?
- expect: number
- answer: {p}
- wrong: {v}
- wrong: {2*p}
- wrong: {-p}
- hint: Vers quel nombre le taux tend-il quand $h$ tend vers 0 ?
- solution: Quand $h$ tend vers 0, le taux tend vers $2a + {b}$ : c’est $f'(a)$. On résout :
- solution: $2a + {b} = {v}$
- solution: $2a = {2*p}$
- solution: $a = {p}$

## de-nom-09

- level: bases
- draw: t = 0..2
- question: {if: t = 0 | On a $y = f(x)$. | {if: t = 1 | La distance parcourue $x$ dépend du temps $t$ : $x = f(t)$. | La charge électrique $q$ dépend du temps $t$ : $q = f(t)$.}} Que désigne ${if: t = 0 | (dy)/(dx) | {if: t = 1 | (dx)/(dt) | (dq)/(dt)}}$ ?
- expect: choice
- answer: la dérivée, ${if: t = 0 | f'(x) | f'(t)}$
- wrong: le quotient ${if: t = 0 | y/x | {if: t = 1 | x/t | q/t}}$
- wrong: le produit ${if: t = 0 | dy × dx | {if: t = 1 | dx × dt | dq × dt}}$
- hint: C’est l’écriture des physiciens.
- solution: ${if: t = 0 | (Δy)/(Δx) | {if: t = 1 | (Δx)/(Δt) | (Δq)/(Δt)}}$ est un taux de variation. Avec des $d$, c’est ce vers quoi il tend : la dérivée.
- solution: ${if: t = 0 | (dy)/(dx) = f'(x) | {if: t = 1 | (dx)/(dt) = f'(t) | (dq)/(dt) = f'(t)}}${if: t = 1 | . C’est la vitesse. | {if: t = 2 | . C’est l’intensité du courant. | .}}
