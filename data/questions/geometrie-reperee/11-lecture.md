---
skill: gr-lec
sheet: gr-cartesienne
---

# Droites et cercles dans un repère

## gr-lec-01

- level: bases
- sheet: gr-normal
- draw: u = 1..3 ; v = -3..3 ; p = -2..1 ; q = -1..1
- where: v ≠ 0 ; abs(v) ≠ u
- let: s = min((5 - abs(p))/u;(4 - abs(q))/abs(v))
- figure: frame: -5..5 -4..4 | line: {p - s*u},{q - s*v} {p + s*u},{q + s*v} | point: {p},{q} {if: v > 0 | nw | ne} A | point: {p + u},{q + v} {if: v > 0 | nw | ne} B
- question: La droite passe par $A$ et $B$. Quel vecteur lui est normal ?
- expect: choice
- answer: $vec(n)({-v} ; {u})$
- wrong: $vec(n)({u} ; {v})$
- wrong: $vec(n)({v} ; {u})$
- wrong: $vec(n)({-u} ; {v})$
- hint: Lisez $vec(AB)$, puis cherchez un vecteur orthogonal.
- solution: On lit $vec(AB)({u} ; {v})$ : il dirige la droite.
- solution: On échange et on change un signe : $vec(n)({-v} ; {u})$.

## gr-lec-02

- level: bases
- draw: m = -2 | -1 | 1 | 2 ; p = -2..2
- where: p ≠ 0 ; p ≠ m ; p ≠ -m
- let: l = max(-5;min((4 - p)/m;(-4 - p)/m)) ; r = min(5;max((4 - p)/m;(-4 - p)/m))
- figure: frame: -5..5 -4..4 | line: {l},{m*l + p} {r},{m*r + p}
- question: Quelle est une équation de la droite tracée ?
- expect: choice
- answer: ${m}x - y + {p} = 0$
- wrong: ${m}x + y + {p} = 0$
- wrong: ${m}x - y + {-p} = 0$
- wrong: $x + {-m}y + {p*m} = 0$
- hint: Lisez la pente et le point de l’axe vertical, puis mettez tout du même côté.
- solution: La droite coupe l’axe vertical en ${p}$, et sa pente est ${m}$ : $y = {m}x + {p}$.
- solution: On met tout du même côté : ${m}x - y + {p} = 0$.

## gr-lec-03

- level: bases
- sheet: gr-cercle
- draw: a = -2..2 ; b = -1..1 ; r = 1..3
- where: a ≠ 0 ; b ≠ 0
- figure: frame: -5..5 -4..4 | round: {a},{b} {r} | point: {a},{b} {if: b > 0 | n | s} Ω
- question: Donnez une équation du cercle de centre $Ω$ tracé dans ce repère.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {r^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {r^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {2*r}
- wrong: (x - {a})^2 + (y - {b})^2 = {4*r^2}
- hint: Lisez les coordonnées de $Ω$, puis comptez les carreaux du rayon.
- solution: On lit $Ω({a} ; {b})$, et le rayon est ${r}$.
- solution: $(x - {a})^2 + (y - {b})^2 = {r^2}$

## gr-lec-04

- level: methodes
- sheet: gr-equation
- draw: a = -2..2 ; b = 1..2 ; p = -2..2 ; q = -1..1
- where: a ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ b ; a*p + b*q ≠ 0
- let: s = min((5 - abs(p))/b;(4 - abs(q))/abs(a))
- figure: frame: -5..5 -4..4 | line: {p - s*b},{q + s*a} {p + s*b},{q - s*a} | force: {p},{q} {p + a},{q + b} | right: {p},{q} {p + a},{q + b} {p + b},{q - a} | point: {p},{q} s A | label: {p + a},{q + b} {if: a > 0 | e | w} vec n
- question: La droite passe par $A$, et $vec(n)$ lui est normal. Lisez la figure, puis donnez une équation de cette droite.
- expect: equation
- answer: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {a}x + {b}y + {a*p + b*q} = 0
- wrong: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y = 0
- hint: Lisez $vec(n)$ : il donne les nombres devant $x$ et $y$.
- solution: On lit $A({p} ; {q})$ et $vec(n)({a} ; {b})$.
- solution: L’équation s’écrit ${a}x + {b}y + c = 0$, avec ${a} × ({p}) + {b} × ({q}) + c = 0$.
- solution: $c = {-a*p - b*q}$
- solution: ${a}x + {b}y + {-a*p - b*q} = 0$

## gr-lec-05

- level: methodes
- sheet: gr-cercle
- draw: a = -2..2 ; b = -1..1 ; p = -3..3 ; q = -2..2
- where: p ≠ 0 ; q ≠ 0 ; a ≠ 0 ; b ≠ 0 ; p^2 + q^2 ≤ 9
- figure: frame: -6..6 -5..5 | round: {a},{b} √{p^2 + q^2} | line: {a},{b} {a + p},{b + q} | point: {a},{b} {if: q > 0 | s | n} Ω | point: {a + p},{b + q} {if: q > 0 | n | s}{if: p > 0 | e | w} A
- question: Donnez une équation du cercle de centre $Ω$ qui passe par $A$.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {p^2 + q^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {p^2 + q^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {(abs(p) + abs(q))^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {abs(p) + abs(q) + 5}
- hint: Lisez $vec(ΩA)$, puis calculez $r^2 = ΩA^2$.
- solution: On lit $Ω({a} ; {b})$ et $vec(ΩA)({p} ; {q})$.
- solution: $r^2 = ({p})^2 + ({q})^2 = {p^2 + q^2}$
- solution: $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$

## gr-lec-06

- level: methodes
- sheet: gr-projete
- draw: m = -2 | -1 | 1 | 2 ; p = -2..2 ; t = -1 | 1 ; k = -1..1
- where: m*k + p > -3 ; m*k + p < 3 ; abs(m*k + p + t) < 5 ; m*k + p ≠ 0 ; k ≠ 0 ; m*k + p ≠ k
- let: q = m*k + p ; l = max(-5;min((4 - p)/m;(-4 - p)/m)) ; r = min(5;max((4 - p)/m;(-4 - p)/m))
- figure: frame: -5..5 -4..4 | line: {l},{m*l + p} {r},{m*r + p} | point: {k - m*t},{q + t} {if: t > 0 | n | s} A
- question: Lisez sur la figure les coordonnées du projeté orthogonal de $A$ sur la droite.
- expect: point
- answer: ({k} ; {q})
- wrong: ({k - m*t} ; {m*(k - m*t) + p})
- wrong: ({q} ; {k})
- wrong: ({k - m*t} ; {q + t})
- hint: La perpendiculaire à la droite est dirigée par un vecteur normal.
- solution: La droite a pour équation $y = {m}x + {p}$, donc $vec(n)({m} ; -1)$ lui est normal.
- solution: On part de $A({k - m*t} ; {q + t})$ et on avance de ${t} × vec(n)$ : on arrive sur la droite, en $H({k} ; {q})$.
- solution: Vérification : ${m} × ({k}) + ({p}) = {q}$.

## gr-lec-07

- level: defis
- sheet: gr-tangente
- draw: a = -1..1 ; b = -1..1 ; p = -2..2 ; q = -2..2
- where: p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q) ; a ≠ 0 ; b ≠ 0 ; p*(a + p) + q*(b + q) ≠ 0 ; a*p + b*q ≠ 0
- let: s = min((5 - abs(a + p))/abs(q);(4 - abs(b + q))/abs(p))
- figure: frame: -5..5 -4..4 | round: {a},{b} √5 | line: {a},{b} {a + p},{b + q} | line: {a + p - s*q},{b + q + s*p} {a + p + s*q},{b + q - s*p} | right: {a + p},{b + q} {a},{b} {a + p - q},{b + q + p} | point: {a},{b} {if: q > 0 | s | n} Ω | point: {a + p},{b + q} {if: q > 0 | n | s}{if: p > 0 | e | w} A
- question: La droite tracée est tangente en $A$ au cercle de centre $Ω$. Donnez son équation.
- expect: equation
- answer: {p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0
- wrong: {p}x + {q}y + {-p*a - q*b} = 0
- wrong: {-q}x + {p}y + {q*(a + p) - p*(b + q)} = 0
- wrong: {p}x + {q}y + {p*(a + p) + q*(b + q)} = 0
- hint: Lisez $vec(ΩA)$ : il est normal à la tangente.
- solution: On lit $A({a + p} ; {b + q})$ et $vec(ΩA)({p} ; {q})$, normal à la tangente.
- solution: L’équation s’écrit ${p}x + {q}y + c = 0$, avec ${p} × ({a + p}) + ({q}) × ({b + q}) + c = 0$.
- solution: $c = {-p*(a + p) - q*(b + q)}$
- solution: ${p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0$

## gr-lec-08

- level: defis
- sheet: gr-tangente
- draw: a = -2..2 ; b = -1..1 ; p = 1..2 ; q = -2..2
- where: q ≠ 0 ; a ≠ 0 ; b ≠ 0 ; a ≠ p
- figure: frame: -5..5 -4..4 | round: {a},{b} √{p^2 + q^2} | line: {a - p},{b - q} {a + p},{b + q} | point: {a - p},{b - q} w A | point: {a + p},{b + q} e B
- question: $[AB]$ est un diamètre du cercle. Donnez une équation de ce cercle.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {p^2 + q^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {4*p^2 + 4*q^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {p^2 + q^2}
- wrong: (x - {2*a})^2 + (y - {2*b})^2 = {p^2 + q^2}
- hint: Le centre est le milieu de $[AB]$.
- solution: On lit $A({a - p} ; {b - q})$ et $B({a + p} ; {b + q})$ : le milieu est $Ω({a} ; {b})$.
- solution: $r^2 = ΩA^2 = ({-p})^2 + ({-q})^2 = {p^2 + q^2}$
- solution: $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$

## gr-lec-09

- level: defis
- sheet: gr-intersection
- draw: m = 1 | 2 ; n = -2 | -1 ; p = -3..1 ; q = 0..3
- where: p ≠ 0 ; q ≠ 0 ; p < q ; round((q - p)/(m - n)) ≠ (q - p)/(m - n)
- let: x = (q - p)/(m - n) ; l = max(-5;(-4 - p)/m) ; r = min(5;(4 - p)/m) ; g = max(-5;(4 - q)/n) ; h = min(5;(-4 - q)/n)
- figure: frame: -5..5 -4..4 | line: {l},{m*l + p} {r},{m*r + p} | line: {g},{n*g + q} {h},{n*h + q}
- question: Le point d’intersection ne se lit pas exactement. Lisez l’équation de chaque droite, puis calculez ses coordonnées exactes.
- expect: point
- answer: ({x} ; {m*x + p})
- wrong: ({m*x + p} ; {x})
- wrong: ({-x} ; {p - m*x})
- wrong: ({x} ; {n*x - q})
- hint: Chaque droite s’écrit $y = mx + p$.
- solution: La droite qui monte a pour équation $y = {m}x + {p}$, et celle qui descend $y = {n}x + {q}$.
- solution: ${m}x + {p} = {n}x + {q}$, donc ${m - n}x = {q - p}$.
- solution: $x = {x}$, puis $y = {m} × ({x}) + ({p}) = {m*x + p}$.
