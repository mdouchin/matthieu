---
skill: tr-ass
sheet: angles-associes
---

# Angles associés

## tr-ass-01

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 ; f = 0 | 1
- let: v = round(4*cos(π*a)^2) ; w = 4 - v
- question: Calculez ${if: f = 0 | cos | sin}(-{pi: a})$.
- expect: number
- answer: {if: f = 0 | {cos: a} | {sin: -a}}
- wrong: {if: f = 0 | {cos: 1 - a} | {sin: a}}
- wrong: {if: f = 0 | -{root: v} | -{root: w}}
- wrong: 0
- hint: Les points associés à $x$ et $-x$ sont symétriques par rapport à l’axe horizontal.
- solution: {if: f = 0 | Deux réels opposés ont le même cosinus : $cos(-x) = cos(x)$. | Deux réels opposés ont des sinus opposés : $sin(-x) = -sin(x)$.}
- solution: ${if: f = 0 | cos(-{pi: a}) = cos({pi: a}) = {cos: a} | sin(-{pi: a}) = -sin({pi: a}) = {sin: -a}}$

## tr-ass-02

- level: bases
- draw: n = 1..6
- question: Simplifiez ${if: n = 1 | cos(-x) | {if: n = 2 | sin(-x) | {if: n = 3 | cos(π - x) | {if: n = 4 | sin(π - x) | {if: n = 5 | cos(π + x) | sin(π + x)}}}}}$.
- expect: trigo
- answer: {if: n = 1 | cos(x) | {if: n = 2 | -sin(x) | {if: n = 3 | -cos(x) | {if: n = 4 | sin(x) | {if: n = 5 | -cos(x) | -sin(x)}}}}}
- wrong: {if: n = 1 | -cos(x) | {if: n = 2 | sin(x) | {if: n = 3 | cos(x) | {if: n = 4 | -sin(x) | {if: n = 5 | cos(x) | sin(x)}}}}}
- wrong: {if: n = 1 | -sin(x) | {if: n = 2 | -cos(x) | {if: n = 3 | -sin(x) | {if: n = 4 | -cos(x) | {if: n = 5 | -sin(x) | -cos(x)}}}}}
- wrong: {if: n = 1 | sin(x) | {if: n = 2 | cos(x) | {if: n = 3 | sin(x) | {if: n = 4 | cos(x) | {if: n = 5 | sin(x) | cos(x)}}}}}
- hint: Placez $x$ dans le premier quart du cercle, puis l’autre point.
- solution: Le point associé à ${if: n < 3 | -x | {if: n < 5 | π - x | π + x}}$ est le symétrique de celui de $x$ par rapport {if: n < 3 | à l’axe horizontal | {if: n < 5 | à l’axe vertical | au centre $O$}}.
- solution: circle: x 0.5 ; {if: n < 3 | -x -0.5 | {if: n < 5 | π-x π-0.5 | π+x π+0.5}} | drop
- solution: {if: n = 1 | L’abscisse ne change pas : $cos(-x) = cos(x)$. | {if: n = 2 | L’ordonnée change de signe : $sin(-x) = -sin(x)$. | {if: n = 3 | L’abscisse change de signe : $cos(π - x) = -cos(x)$. | {if: n = 4 | L’ordonnée ne change pas : $sin(π - x) = sin(x)$. | {if: n = 5 | L’abscisse change de signe : $cos(π + x) = -cos(x)$. | L’ordonnée change de signe : $sin(π + x) = -sin(x)$.}}}}}

## tr-ass-03

- level: bases
- draw: n = 1..6 ; a = 1..8 ; b = 3..9 ; t = -1 | 1
- where: a < b ; gcd(a;b) = 1
- let: p = t*a/b
- question: On sait que ${if: n = 1 | cos | {if: n = 3 | cos | {if: n = 5 | cos | sin}}}(x) = {p}$. Que vaut ${if: n = 1 | cos(-x) | {if: n = 2 | sin(-x) | {if: n = 3 | cos(π - x) | {if: n = 4 | sin(π - x) | {if: n = 5 | cos(π + x) | sin(π + x)}}}}}$ ?
- expect: number
- answer: {if: n = 1 | {p} | {if: n = 4 | {p} | {-p}}}
- wrong: {if: n = 1 | {-p} | {if: n = 4 | {-p} | {p}}}
- wrong: {1 - p}
- wrong: {1 + p}
- hint: Seul le signe peut changer. Lisez-le sur le cercle.
- solution: Les deux points sont symétriques par rapport {if: n < 3 | à l’axe horizontal | {if: n < 5 | à l’axe vertical | au centre $O$}}.
- solution: {if: n = 1 | $cos(-x) = cos(x)$ | {if: n = 2 | $sin(-x) = -sin(x)$ | {if: n = 3 | $cos(π - x) = -cos(x)$ | {if: n = 4 | $sin(π - x) = sin(x)$ | {if: n = 5 | $cos(π + x) = -cos(x)$ | $sin(π + x) = -sin(x)$}}}}}
- solution: Le résultat est donc ${if: n = 1 | {p} | {if: n = 4 | {p} | {-p}}}$.

## tr-ass-04

- level: methodes
- draw: q = 3 | 4 | 6 ; n = 2..11 ; f = 0 | 1
- where: gcd(n;q) = 1 ; n > q/2 ; n < 2*q
- let: a = n/q ; b = abs(1 - a) ; r = min(b;2 - a) ; v = round(4*cos(π*a)^2)
- question: Calculez ${if: f = 0 | cos | sin}({pi: a})$.
- expect: number
- answer: {if: f = 0 | {cos: a} | {sin: a}}
- wrong: {if: f = 0 | {cos: 1 - a} | {sin: -a}}
- wrong: {if: v = 2 | 1/2 | {if: f = 0 | {sin: a} | {cos: a}}}
- wrong: {if: v = 2 | √3/2 | √2/2}
- hint: Écrivez cet angle {if: a < 3/2 | avec $π$ : ${if: a < 1 | π - … | π + …}$ | en enlevant un tour}.
- solution: On se ramène à un angle du premier quart :
- solution: ${pi: a} = {if: a < 1 | π - {pi: r} | {if: a < 3/2 | π + {pi: r} | 2π - {pi: r}}}$
- solution: {if: a < 1 | $cos(π - x) = -cos(x)$ et $sin(π - x) = sin(x)$. | {if: a < 3/2 | $cos(π + x) = -cos(x)$ et $sin(π + x) = -sin(x)$. | Un tour de moins ne change pas le point : c’est celui de $-{pi: r}$. Le cosinus ne change pas, le sinus change de signe.}}
- solution: ${if: f = 0 | cos({pi: a}) = {if: a < 3/2 | -}cos({pi: r}) = {cos: a} | sin({pi: a}) = {if: a > 1 | -}sin({pi: r}) = {sin: a}}$

## tr-ass-05

- level: methodes
- draw: q = 3 | 4 | 6 ; n = -5..5 ; k = -3..3 ; f = 0 | 1
- where: gcd(n;q) = 1 ; abs(n) < q ; k ≠ 0
- let: a = n/q ; b = a + 2*k ; v = round(4*cos(π*a)^2)
- question: Calculez ${if: f = 0 | cos | sin}({pi: b})$.
- expect: number
- answer: {if: f = 0 | {cos: a} | {sin: a}}
- wrong: {if: f = 0 | {cos: 1 - a} | {sin: -a}}
- wrong: {if: v = 2 | 1/2 | {if: f = 0 | {sin: a} | {cos: a}}}
- wrong: {if: v = 2 | √3/2 | √2/2}
- hint: Un tour mesure $2π = {2*q}π/{q}$. Enlevez ou ajoutez des tours.
- solution: On {if: k > 0 | enlève | ajoute} {abs(k)} tour{if: abs(k) > 1 | s} :
- solution: ${pi: b} {if: k > 0 | - | +} {2*abs(k)}π = {pi: a}$
- solution: {if: abs(a) < 1/2 | On lit l’abscisse et l’ordonnée du point sur le cercle : | On se ramène au premier quart : ${pi: a} = {if: a > 0 | π - {pi: 1 - a} | -π + {pi: 1 + a}}$. On lit les signes sur le cercle :}
- solution: circle: {pi: a} | parts: {2*q} | drop
- solution: ${if: f = 0 | cos({pi: b}) = cos({pi: a}) = {cos: a} | sin({pi: b}) = sin({pi: a}) = {sin: a}}$

## tr-ass-06

- level: methodes
- draw: a = 2..7 ; b = 2..7 ; c = 1..5
- where: a - b - c ≠ 0
- let: d = a - b - c
- question: Simplifiez $A = {a}cos(-x) + {b}cos(π - x) + {c}cos(π + x)$.
- expect: trigo
- answer: {d}cos(x)
- wrong: {a + b + c}cos(x)
- wrong: {a - b + c}cos(x)
- wrong: {-a - b - c}cos(x)
- hint: Remplacez chaque cosinus par $cos(x)$ ou $-cos(x)$.
- solution: $cos(-x) = cos(x)$, $cos(π - x) = -cos(x)$ et $cos(π + x) = -cos(x)$.
- solution: $A = {a}cos(x) - {b}cos(x) - {c}cos(x)$
- solution: $A = {d}cos(x)$

## tr-ass-07

- level: defis
- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a - b + c ≠ 0 ; b ≠ c
- let: d = a - b + c
- question: Simplifiez $B = {a}sin(π - x) + {b}sin(-x) + {c}cos(π/2 - x)$.
- expect: trigo
- answer: {d}sin(x)
- wrong: {a - b}sin(x) + {c}cos(x)
- wrong: {a + b + c}sin(x)
- wrong: {c - a - b}sin(x)
- hint: Avec $π/2 - x$, le cosinus devient un sinus.
- solution: $sin(π - x) = sin(x)$, $sin(-x) = -sin(x)$ et $cos(π/2 - x) = sin(x)$.
- solution: $B = {a}sin(x) - {b}sin(x) + {c}sin(x)$
- solution: $B = {d}sin(x)$

## tr-ass-08

- level: methodes
- draw: n = 1..4 ; a = 1..8 ; b = 3..9 ; t = -1 | 1
- where: a < b ; gcd(a;b) = 1
- let: p = t*a/b
- question: On sait que ${if: n < 3 | sin(x) | cos(x)} = {p}$. Que vaut ${if: n = 1 | cos(π/2 - x) | {if: n = 2 | cos(π/2 + x) | {if: n = 3 | sin(π/2 - x) | sin(π/2 + x)}}}$ ?
- expect: number
- answer: {if: n = 2 | {-p} | {p}}
- wrong: {if: n = 2 | {p} | {-p}}
- wrong: {1 - p}
- wrong: {1 + p}
- hint: Avec un angle droit, le cosinus et le sinus s’échangent. Il reste à trouver le signe.
- solution: {if: n = 1 | $cos(π/2 - x) = sin(x)$ | {if: n = 2 | $cos(π/2 + x) = -sin(x)$ | {if: n = 3 | $sin(π/2 - x) = cos(x)$ | $sin(π/2 + x) = cos(x)$}}}
- solution: Le résultat est donc ${if: n = 2 | {-p} | {p}}$.

## tr-ass-09

- level: defis
- draw: a = 4/5 | 6/5 | -1/5 | 9/5 | 11/5 | -4/5
- let: t = sign(cos(π*a))
- question: On admet que $cos(π/5) = (1 + √5)/4$. Calculez $cos({pi: a})$.
- expect: number
- answer: {if: t > 0 | (1 + √5)/4 | -(1 + √5)/4}
- wrong: {if: t > 0 | -(1 + √5)/4 | (1 + √5)/4}
- wrong: (1 - √5)/4
- wrong: (4 + √5)/5
- hint: Écrivez cet angle avec $π/5$ et $π$.
- solution: ${pi: a} = {if: a = 4/5 | π - π/5 | {if: a = 6/5 | π + π/5 | {if: a = -1/5 | -π/5 | {if: a = 9/5 | 2π - π/5 | {if: a = 11/5 | 2π + π/5 | -π + π/5}}}}}$
- solution: {if: t > 0 | Le point a la même abscisse que celui de $π/5$ : le cosinus ne change pas. | Le point a une abscisse opposée à celle du point de $π/5$ : le cosinus change de signe.}
- solution: $cos({pi: a}) = {if: t > 0 | (1 + √5)/4 | -(1 + √5)/4}$

## tr-ass-10

- level: defis
- draw: n = 5 | 7 | 9 | 11 ; a = 1..5 ; k = 2..6 ; m = -5..5
- where: 2*a < n ; gcd(a;n) = 1 ; m ≠ 0
- question: Sans calculatrice, calculez ${k}cos({pi: a/n}) + {k}cos({pi: 1 - a/n}) + {m}$.
- expect: number
- answer: {m}
- wrong: {2*k + m}
- wrong: {k + m}
- wrong: {m - k}
- hint: Calculez la somme des deux angles.
- solution: La somme des deux angles est $π$ :
- solution: ${pi: 1 - a/n} = π - {pi: a/n}$
- solution: Comme $cos(π - x) = -cos(x)$, les deux premiers termes sont opposés : leur somme est nulle.
- solution: Il reste ${m}$.

## tr-ass-11

- level: bases
- draw: a = 1/8 | 1/6 | 1/5 | 1/3 ; n = 1..3
- question: $M$ est associé au réel $x$. Les points $M$ et $N$ sont symétriques par rapport {if: n = 1 | à l’axe horizontal | {if: n = 2 | à l’axe vertical | au centre $O$}}. Quel réel correspond à $N$ ?
- figure: circle: M {pi: a} ; N {if: n = 1 | {pi: -a} | {if: n = 2 | {pi: 1 - a} | {pi: 1 + a}}} | drop
- expect: choice
- answer: {if: n = 1 | $-x$ | {if: n = 2 | $π - x$ | $π + x$}}
- wrong: {if: n = 1 | $π - x$ | {if: n = 2 | $π + x$ | $-x$}}
- wrong: {if: n = 1 | $π + x$ | {if: n = 2 | $-x$ | $π - x$}}
- wrong: $2x$
- hint: Partez de $I$ et tournez jusqu’à $N$.
- solution: {if: n = 1 | De $I$ à $N$, on tourne autant que pour $M$, mais dans l’autre sens : c’est $-x$. | {if: n = 2 | On fait un demi-tour, puis on revient en arrière de $x$ : c’est $π - x$. | On avance de $x$, puis d’un demi-tour : c’est $π + x$.}}
