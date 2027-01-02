---
skill: ps-lec
sheet: ps-coordonnees
---

# Vecteurs dans un repère

## ps-lec-01

- level: bases
- draw: a = -4..5 ; b = -3..4 ; p = -1..1 ; q = -1..1
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; a + p ≤ 5 ; a + p ≥ -4 ; b + q ≤ 4 ; b + q ≥ -3 ; abs(a) > 1 ; p ≠ 0
- figure: frame: -5..6 -4..5 | arrow: {p},{q} {p + a},{q + b}
- question: Lisez les coordonnées du vecteur dessiné.
- expect: choice
- answer: $({a} ; {b})$
- wrong: $({b} ; {a})$
- wrong: $({-a} ; {-b})$
- wrong: $({p + a} ; {q + b})$
- hint: Partez de l’origine de la flèche, et comptez les carreaux jusqu’à la pointe.
- solution: De l’origine à la pointe, on se déplace de {abs(a)} vers la {if: a > 0 | droite | gauche}, et de {abs(b)} vers le {if: b > 0 | haut | bas}.
- solution: Le vecteur a pour coordonnées $({a} ; {b})$.

## ps-lec-02

- level: bases
- draw: a = 1..5 ; b = -3..4 ; c = -4..5 ; d = 1..4
- where: b ≠ 0 ; c ≠ 0 ; a*d ≠ b*c ; a*c + b*d ≠ 0 ; abs(a) + abs(b) > 2 ; abs(c) + abs(d) > 2 ; a ≠ c
- figure: frame: -5..6 -4..5 | arrow: 0,0 {a},{b} | force: 0,0 {c},{d} | label: {a},{b} e vec u | label: {c},{d} {if: c > 0 | n | w} vec v
- question: Lisez les coordonnées des deux vecteurs, puis calculez $vec(u) • vec(v)$.
- expect: number
- answer: {a*c + b*d}
- wrong: {a*d + b*c}
- wrong: {a*c - b*d}
- wrong: {a*d - b*c}
- hint: Les deux vecteurs partent de l’origine : leurs coordonnées sont celles de leur pointe.
- solution: On lit $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$.
- solution: ${a} × ({c}) + ({b}) × {d} = {a*c + b*d}$

## ps-lec-03

- level: bases
- draw: a = 2..4 ; b = 1..3 ; t = -1 | 0 | 1 ; s = 1..2
- let: c = t*(s + 1) - (1 - abs(t))*b ; d = (1 - abs(t))*a + abs(t)*3
- where: t*(a*c + b*d) ≥ 3*abs(t) ; a*d ≠ b*c
- figure: frame: -5..6 -4..5 | arrow: 0,0 {a},{b} | force: 0,0 {c},{d} | label: {a},{b} e vec u | label: {c},{d} w vec v
- question: Quel est le signe de $vec(u) • vec(v)$ ?
- expect: choice
- answer: {if: a*c + b*d > 0 | positif | {if: a*c + b*d = 0 | il est nul | négatif}}
- wrong: {if: a*c + b*d > 0 | négatif | {if: a*c + b*d = 0 | positif | positif}}
- wrong: {if: a*c + b*d = 0 | négatif | il est nul}
- hint: L’angle est-il aigu, droit ou obtus ? Vérifiez avec les coordonnées.
- solution: On lit $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$.
- solution: $vec(u) • vec(v) = {a} × ({c}) + {b} × {d} = {a*c + b*d}$ : l’angle est {if: a*c + b*d > 0 | aigu | {if: a*c + b*d = 0 | droit | obtus}}.

## ps-lec-04

- level: methodes
- draw: p = -3..1 ; q = -3..0 ; a = 2..5 ; b = -1..3 ; c = -2..3 ; d = 2..4
- where: b ≠ 0 ; c ≠ 0 ; a*d ≠ b*c ; p + a ≤ 5 ; q + d ≤ 4 ; q + b ≤ 4 ; q + b ≥ -3 ; p + c ≥ -4 ; p ≠ 0 ; q ≠ 0
- figure: frame: -5..6 -4..5 | arrow: {p},{q} {p + a},{q + b} | force: {p},{q} {p + c},{q + d} | label: {p},{q} sw A | label: {p + a},{q + b} e B | label: {p + c},{q + d} n C
- question: Calculez $vec(AB) • vec(AC)$ à l’aide de la figure.
- expect: number
- answer: {a*c + b*d}
- wrong: {(p + a)*(p + c) + (q + b)*(q + d)}
- wrong: {a*d + b*c}
- wrong: {a*c - b*d}
- hint: Comptez les carreaux de $A$ à $B$, puis de $A$ à $C$.
- solution: On lit $vec(AB)({a} ; {b})$ et $vec(AC)({c} ; {d})$.
- solution: ${a} × ({c}) + ({b}) × {d} = {a*c + b*d}$

## ps-lec-05

- level: methodes
- draw: p = -3..1 ; q = -3..1 ; a = 1..5 ; b = -3..4
- where: b ≠ 0 ; p + a ≤ 5 ; q + b ≤ 4 ; q + b ≥ -3 ; p ≠ 0 ; q ≠ 0 ; isSquare(a^2 + b^2) = 0 ; a + abs(b) > 2
- figure: frame: -5..6 -4..5 | arrow: {p},{q} {p + a},{q + b} | label: {p + a},{q + b} e vec u
- question: Lisez les coordonnées de $vec(u)$, puis calculez la valeur exacte de sa norme.
- expect: number
- answer: √{a^2 + b^2}
- wrong: {a^2 + b^2}
- wrong: {a + abs(b)}
- wrong: √{a + abs(b)}
- hint: $norm(vec(u)) = √(x^2 + y^2)$.
- solution: On lit $vec(u)({a} ; {b})$.
- solution: $norm(vec(u)) = √({a}^2 + ({b})^2) = √{a^2 + b^2}$

## ps-lec-06

- level: methodes
- draw: a = 1..5 ; b = -3..4
- where: b ≠ 0 ; a ≠ abs(b)
- figure: frame: -5..6 -4..5 | arrow: 0,0 {a},{b} | label: {a},{b} e vec u
- question: Quel vecteur est orthogonal à $vec(u)$ ?
- expect: choice
- answer: $vec(v)({2*b} ; {-2*a})$
- wrong: $vec(v)({2*b} ; {2*a})$
- wrong: $vec(v)({-2*a} ; {-2*b})$
- wrong: $vec(v)({2*a} ; {-2*b})$
- hint: Lisez les coordonnées de $vec(u)$, puis cherchez un produit scalaire nul.
- solution: On lit $vec(u)({a} ; {b})$.
- solution: ${a} × ({2*b}) + ({b}) × ({-2*a}) = {2*a*b} + {-2*a*b} = 0$ : $vec(v)({2*b} ; {-2*a})$ convient.

## ps-lec-07

- level: defis
- draw: p = -4..1 ; q = -3..0 ; a = 2..6 ; c = -3..5 ; d = 2..4
- where: c ≠ 0 ; p + a ≤ 5 ; p + c ≥ -4 ; p + c ≤ 5 ; q + d ≤ 4 ; c ≠ a ; p ≠ 0
- figure: frame: -5..6 -4..5 | line: {p},{q} {p + a},{q} {p + c},{q + d} {p},{q} | label: {p},{q} sw A | label: {p + a},{q} se B | label: {p + c},{q + d} n C
- question: $(AB)$ est horizontale. À l’aide d’un projeté, calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a*c}
- wrong: {-a*c}
- wrong: {a*d}
- wrong: {a*c + d}
- hint: Le projeté de $C$ sur $(AB)$ est juste {if: d > 0 | en dessous | au-dessus} de $C$.
- solution: Soit $H$ le projeté de $C$ sur $(AB)$ : $AB = {a}$ et $AH = {abs(c)}$, {if: c > 0 | du même côté que $B$ | de l’autre côté de $A$}.
- solution: $vec(AB) • vec(AC) = {if: c > 0 |  | -}{a} × {abs(c)} = {a*c}$

## ps-lec-08

- level: defis
- draw: p = -3..1 ; q = -3..0 ; a = 2..4 ; b = 1..2 ; k = 1 | 2 ; r = 0 | 1
- where: a ≠ b ; p - b*k ≥ -4 ; p + a ≤ 5 ; q + a*k + r ≤ 4 ; p ≠ 0 ; q ≠ 0
- let: c = -b*k ; d = a*k + r
- figure: frame: -5..6 -4..5 | line: {p},{q} {p + a},{q + b} {p + c},{q + d} {p},{q} | label: {p},{q} s A | label: {p + a},{q + b} e B | label: {p + c},{q + d} n C
- question: Le triangle $ABC$ est-il rectangle en $A$ ?
- expect: choice
- answer: {if: r = 0 | oui | non}
- wrong: {if: r = 0 | non | oui}
- hint: L’œil ne suffit pas : calculez $vec(AB) • vec(AC)$.
- solution: On lit $vec(AB)({a} ; {b})$ et $vec(AC)({c} ; {d})$.
- solution: ${a} × ({c}) + {b} × {d} = {a*c + b*d}$
- solution: Le produit scalaire {if: r = 0 | est nul : l’angle en $A$ est droit | n’est pas nul : l’angle en $A$ n’est pas droit, même s’il en est proche}.

## ps-lec-09

- level: defis
- draw: a = 2..4 ; b = -2..2 ; c = -3..3 ; d = 2..4 ; p = -4..-2 ; q = -3..-1 ; m = 1..2 ; n = -2..0
- where: b ≠ 0 ; c ≠ 0 ; q + b ≥ -3 ; n + d ≤ 4 ; m + c ≤ 5 ; a*d ≠ b*c ; n ≠ 0 ; p + a < m ; a*c + b*d ≠ 0 ; m + c > -3
- figure: frame: -5..6 -4..5 | arrow: {p},{q} {p + a},{q + b} | force: {m},{n} {m + c},{n + d} | label: {p},{q} w A | label: {p + a},{q + b} e B | label: {m},{n} s C | label: {m + c},{n + d} n D
- question: Calculez $vec(AB) • vec(CD)$ à l’aide de la figure.
- expect: number
- answer: {a*c + b*d}
- wrong: {a*d + b*c}
- wrong: {a*c - b*d}
- wrong: {-a*c - b*d}
- hint: Deux vecteurs n’ont pas besoin de partir du même point pour que l’on multiplie leurs coordonnées.
- solution: On lit $vec(AB)({a} ; {b})$ et $vec(CD)({c} ; {d})$.
- solution: ${a} × ({c}) + ({b}) × {d} = {a*c + b*d}$
