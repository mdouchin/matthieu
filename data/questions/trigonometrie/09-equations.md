---
skill: tr-equ
sheet: equations-cercle
---

# Équations sur le cercle

## tr-equ-01

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6
- question: Résolvez $cos(x) = {cos: a}$ dans $]-π ; π]$.
- expect: set
- answer: {pi: -a} ; {pi: a}
- wrong: {pi: a}
- wrong: {pi: a} ; {pi: 1 - a}
- wrong: {pi: a - 1} ; {pi: 1 - a}
- hint: Deux points du cercle ont cette abscisse. Ils sont symétriques par rapport à l’axe horizontal.
- solution: On connaît une solution : $cos({pi: a}) = {cos: a}$.
- solution: circle: {pi: a} ; {pi: -a} | x: {cos: a}
- solution: L’autre point est son symétrique par rapport à l’axe horizontal.
- solution: $x = {pi: -a}$ ou $x = {pi: a}$

## tr-equ-02

- level: bases
- draw: r = 1/6 | 1/4 | 1/3 ; t = -1 | 1
- question: Résolvez $sin(x) = {if: t > 0 | {sin: r} | {sin: -r}}$ dans $[0 ; 2π[$.
- expect: set
- answer: {if: t > 0 | {pi: r} ; {pi: 1 - r} | {pi: 1 + r} ; {pi: 2 - r}}
- wrong: {if: t > 0 | {pi: r} | {pi: 1 + r}}
- wrong: {pi: r} ; {pi: 2 - r}
- wrong: {if: t > 0 | {pi: 1 + r} ; {pi: 2 - r} | {pi: r} ; {pi: 1 - r}}
- hint: Deux points du cercle ont cette ordonnée. Ils sont symétriques par rapport à l’axe vertical.
- solution: On sait que $sin({pi: r}) = {sin: r}$. {if: t > 0 | C’est une solution. | On cherche donc les points à la hauteur opposée.}
- solution: circle: {if: t > 0 | {pi: r} ; {pi: 1 - r} | {pi: 1 + r} ; {pi: 2 - r}} | y: {if: t > 0 | {sin: r} | {sin: -r}}
- solution: {if: t > 0 | L’autre point est son symétrique par rapport à l’axe vertical : $π - {pi: r} = {pi: 1 - r}$. | Ce sont $π + {pi: r} = {pi: 1 + r}$ et $2π - {pi: r} = {pi: 2 - r}$.}
- solution: {if: t > 0 | $x = {pi: r}$ ou $x = {pi: 1 - r}$ | $x = {pi: 1 + r}$ ou $x = {pi: 2 - r}$}

## tr-equ-03

- level: bases
- draw: f = 0 | 1 ; k = -15..15
- where: k ≠ 0
- let: n = sign(10 - abs(k)) + 1
- question: Combien de solutions l’équation ${if: f = 0 | cos | sin}(x) = {dec: k/10}$ a-t-elle dans $[0 ; 2π[$ ?
- expect: number
- answer: {n}
- wrong: {if: n = 0 | 1 | 0}
- wrong: {if: n = 2 | 1 | 2}
- wrong: 4
- hint: Tracez la droite des points {if: f = 0 | d’abscisse | d’ordonnée} ${dec: k/10}$. Combien de fois coupe-t-elle le cercle ?
- solution: {if: n = 2 | ${dec: k/10}$ est strictement entre $-1$ et $1$ : deux points du cercle conviennent. | {if: n = 1 | ${dec: k/10}$ est la plus {if: k > 0 | grande | petite} valeur possible : un seul point du cercle convient. | ${dec: k/10}$ n’est pas entre $-1$ et $1$ : aucun point du cercle ne convient.}}
- solution: Il y a {n} solution{if: n = 2 | s}.

## tr-equ-04

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6 ; i = 0 | 1
- let: v = round(4*cos(π*a)^2)
- question: Résolvez $2cos(x) {if: a < 1/2 | - | +} {root: v} = 0$ dans {if: i = 0 | $]-π ; π]$ | $[0 ; 2π[$}.
- expect: set
- answer: {if: i = 0 | {pi: -a} ; {pi: a} | {pi: a} ; {pi: 2 - a}}
- wrong: {if: i = 0 | {pi: a - 1} ; {pi: 1 - a} | {pi: 1 - a} ; {pi: 1 + a}}
- wrong: {pi: a}
- wrong: {if: i = 0 | {pi: a} ; {pi: 1 - a} | {pi: -a} ; {pi: a}}
- hint: Isolez d’abord $cos(x)$.
- solution: On isole $cos(x)$ :
- solution: $2cos(x) = {if: a < 1/2 | | -}{root: v}$
- solution: $cos(x) = {cos: a}$
- solution: Les points du cercle sont ceux de ${pi: a}$ et de ${pi: -a}$ :
- solution: circle: {pi: a} ; {pi: -a} | x: {cos: a}
- solution: {if: i = 0 | Ces deux réels sont dans $]-π ; π]$ : | ${pi: -a}$ n’est pas dans $[0 ; 2π[$ : on ajoute un tour, $2π - {pi: a} = {pi: 2 - a}$.}
- solution: $x = {if: i = 0 | {pi: -a} | {pi: a}}$ ou $x = {if: i = 0 | {pi: a} | {pi: 2 - a}}$

## tr-equ-05

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6 ; t = 0 | 1
- question: Résolvez $cos(x) {if: t = 0 | ≥ | ≤} {cos: a}$ dans $]-π ; π]$.
- expect: interval
- answer: {if: t = 0 | [{pi: -a} ; {pi: a}] | ]-π ; {pi: -a}] ∪ [{pi: a} ; π]}
- wrong: {if: t = 0 | ]-π ; {pi: -a}] ∪ [{pi: a} ; π] | [{pi: -a} ; {pi: a}]}
- wrong: {if: t = 0 | [0 ; {pi: a}] | [{pi: a} ; π]}
- wrong: {if: t = 0 | ]{pi: -a} ; {pi: a}[ | ]-π ; {pi: -a}[ ∪ ]{pi: a} ; π]}
- hint: Résolvez d’abord $cos(x) = {cos: a}$. Puis gardez les points du cercle qui sont {if: t = 0 | plus à droite | plus à gauche}.
- solution: $cos(x) = {cos: a}$ pour $x = {pi: -a}$ ou $x = {pi: a}$.
- solution: On garde les points du cercle {if: t = 0 | à droite | à gauche} du trait vertical :
- solution: circle: {pi: a} ; {pi: -a} | x: {cos: a} | zone: {if: t = 0 | {pi: -a} ; {pi: a} | {pi: a} ; {pi: 2 - a}}
- solution: $S = {if: t = 0 | [{pi: -a} ; {pi: a}] | ]-π ; {pi: -a}] ∪ [{pi: a} ; π]}$

## tr-equ-06

- level: methodes
- draw: r = 1/6 | 1/4 | 1/3 ; t = 0 | 1
- question: Résolvez $sin(x) {if: t = 0 | > | <} {sin: r}$ dans $[0 ; 2π[$.
- expect: interval
- answer: {if: t = 0 | ]{pi: r} ; {pi: 1 - r}[ | [0 ; {pi: r}[ ∪ ]{pi: 1 - r} ; 2π[}
- wrong: {if: t = 0 | [0 ; {pi: r}[ ∪ ]{pi: 1 - r} ; 2π[ | ]{pi: r} ; {pi: 1 - r}[}
- wrong: {if: t = 0 | ]{pi: r} ; π[ | [0 ; {pi: r}[}
- wrong: {if: t = 0 | [{pi: r} ; {pi: 1 - r}] | [0 ; {pi: r}] ∪ [{pi: 1 - r} ; 2π[}
- hint: Résolvez d’abord $sin(x) = {sin: r}$. Puis gardez les points du cercle qui sont {if: t = 0 | plus hauts | plus bas}.
- solution: $sin(x) = {sin: r}$ pour $x = {pi: r}$ ou $x = π - {pi: r} = {pi: 1 - r}$.
- solution: On garde les points du cercle {if: t = 0 | au-dessus | en dessous} du trait horizontal :
- solution: circle: {pi: r} ; {pi: 1 - r} | y: {sin: r} | zone: {if: t = 0 | {pi: r} ; {pi: 1 - r} | {pi: 1 - r} ; {pi: 2 + r}}
- solution: L’inégalité est stricte : on retire ${pi: r}$ et ${pi: 1 - r}$.
- solution: $S = {if: t = 0 | ]{pi: r} ; {pi: 1 - r}[ | [0 ; {pi: r}[ ∪ ]{pi: 1 - r} ; 2π[}$

## tr-equ-07

- level: defis
- draw: r = 1/6 | 1/4 | 1/3 ; f = 0 | 1
- let: v = round(4*((1 - f)*cos(π*r)^2 + f*sin(π*r)^2))
- question: Résolvez $4{if: f = 0 | cos | sin}^2(x) = {v}$ dans $[0 ; 2π[$.
- expect: set
- answer: {pi: r} ; {pi: 1 - r} ; {pi: 1 + r} ; {pi: 2 - r}
- wrong: {pi: r} ; {pi: 2 - r}
- wrong: {pi: r} ; {pi: 1 - r}
- wrong: {pi: r}
- hint: Un carré donne deux valeurs opposées pour ${if: f = 0 | cos | sin}(x)$.
- solution: On divise par 4 : ${if: f = 0 | cos | sin}^2(x) = {v/4}$.
- solution: ${if: f = 0 | cos(x) = {cos: r} | sin(x) = {sin: r}}$ ou ${if: f = 0 | cos(x) = -{cos: r} | sin(x) = -{sin: r}}$
- solution: Chaque équation a deux solutions sur un tour :
- solution: circle: {pi: r} ; {pi: 1 - r} ; {pi: 1 + r} ; {pi: 2 - r}
- solution: Il y en a donc quatre : ${pi: r}$, ${pi: 1 - r}$, ${pi: 1 + r}$ et ${pi: 2 - r}$.

## tr-equ-08

- level: defis
- draw: e = -1 | 1 ; g = -1 | 1
- let: b = -2*g - e ; c = e*g ; a = 1/2 - e/6
- question: Résolvez $2cos^2(x) + {b}cos(x) + {c} = 0$ dans $]-π ; π]$.
- expect: set
- answer: {pi: -a} ; {pi: a} ; {if: g > 0 | 0 | π}
- wrong: {pi: -a} ; {pi: a}
- wrong: {pi: a} ; {if: g > 0 | 0 | π}
- wrong: {e/2} ; {g}
- hint: Posez $X = cos(x)$ : vous obtenez une équation du second degré.
- solution: On pose $X = cos(x)$ : $2X^2 + {b}X + {c} = 0$.
- solution: $Δ = ({b})^2 - 4 × 2 × ({c}) = {b^2 - 8*c}$
- solution: Les solutions sont $({-b} - {√(b^2 - 8*c)})/4 = {(-b - √(b^2 - 8*c))/4}$ et $({-b} + {√(b^2 - 8*c)})/4 = {(-b + √(b^2 - 8*c))/4}$.
- solution: $cos(x) = {g}$ donne $x = {if: g > 0 | 0 | π}$.
- solution: $cos(x) = {e/2}$ donne $x = {pi: -a}$ ou $x = {pi: a}$.
- solution: Il y a trois solutions : ${pi: -a}$, ${pi: a}$ et ${if: g > 0 | 0 | π}$.

## tr-equ-09

- level: defis
- draw: a = 1/6 | 1/4 | 1/3 | 1/2 | 2/3 | 3/4 | 5/6
- question: Résolvez $cos(2x) = {cos: a}$ dans $[0 ; π]$.
- expect: set
- answer: {pi: a/2} ; {pi: 1 - a/2}
- wrong: {pi: a/2}
- wrong: {pi: a} ; {pi: 2 - a}
- wrong: {pi: -a/2} ; {pi: a/2}
- hint: Si $x$ est dans $[0 ; π]$, où est $2x$ ?
- solution: Si $x$ est dans $[0 ; π]$, alors $2x$ est dans $[0 ; 2π]$.
- solution: Dans cet intervalle, le cosinus vaut ${cos: a}$ en ${pi: a}$, et en $2π - {pi: a} = {pi: 2 - a}$.
- solution: $2x = {pi: a}$ ou $2x = {pi: 2 - a}$
- solution: On divise par 2 :
- solution: $x = {pi: a/2}$ ou $x = {pi: 1 - a/2}$
