---
skill: gr-nor
sheet: gr-normal
---

# Vecteur normal

## gr-nor-01

- level: bases
- draw: a = -8..8 ; b = -8..8 ; c = -9..9
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; abs(a) ≠ abs(b) ; c ≠ b
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Quel vecteur est normal à $d$ ?
- expect: choice
- answer: $vec(n)({a} ; {b})$
- wrong: $vec(n)({-b} ; {a})$
- wrong: $vec(n)({b} ; {a})$
- wrong: $vec(n)({a} ; {c})$
- hint: On lit les nombres devant $x$ et $y$.
- solution: La droite d’équation $ax + by + c = 0$ a pour vecteur normal $vec(n)(a ; b)$.
- solution: Ici, $vec(n)({a} ; {b})$.

## gr-nor-02

- level: bases
- draw: p = -7..7 ; q = -7..7
- where: p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q)
- question: Le vecteur $vec(u)({p} ; {q})$ dirige la droite $d$. Quel vecteur est normal à $d$ ?
- expect: choice
- answer: $vec(n)({-q} ; {p})$
- wrong: $vec(n)({q} ; {p})$
- wrong: $vec(n)({-p} ; {-q})$
- wrong: $vec(n)({p} ; {-q})$
- hint: Le produit scalaire avec $vec(u)$ doit être nul.
- solution: On échange les coordonnées et on change un signe : $vec(n)({-q} ; {p})$.
- solution: Vérification : ${p} × ({-q}) + ({q}) × ({p}) = {-p*q} + {p*q} = 0$.

## gr-nor-03

- level: bases
- draw: a = -7..7 ; b = -7..7 ; k = -3 | -2 | 2 | 3 ; c = 1..9
- where: a ≠ 0 ; b ≠ 0 ; gcd(a;b) = 1 ; abs(a) ≠ abs(b)
- question: La droite $d$ a pour équation ${a*k}x + {b*k}y + {c} = 0$. Quel vecteur est aussi normal à $d$ ?
- expect: choice
- answer: $vec(n)({a} ; {b})$
- wrong: $vec(n)({-b} ; {a})$
- wrong: $vec(n)({a} ; {-b})$
- wrong: $vec(n)({b} ; {a})$
- hint: Tout vecteur colinéaire à un vecteur normal est normal.
- solution: On lit le vecteur normal $({a*k} ; {b*k})$.
- solution: Il est égal à ${k}vec(n)$ avec $vec(n)({a} ; {b})$ : $vec(n)$ est normal aussi.

## gr-nor-04

- level: methodes
- draw: m = -6..6 ; p = -7..7
- where: m ≠ 0 ; p ≠ 0 ; abs(m) ≠ 1 ; p ≠ -1 ; p ≠ m
- question: La droite $d$ a pour équation $y = {m}x + {p}$. Quel vecteur est normal à $d$ ?
- expect: choice
- answer: $vec(n)({m} ; -1)$
- wrong: $vec(n)(1 ; {m})$
- wrong: $vec(n)({m} ; 1)$
- wrong: $vec(n)({m} ; {p})$
- hint: Mettez tout du même côté.
- solution: $y = {m}x + {p}$ s’écrit ${m}x - y + {p} = 0$.
- solution: On lit $a = {m}$ et $b = -1$ : $vec(n)({m} ; -1)$.

## gr-nor-05

- level: methodes
- draw: p = -4..4 ; q = -4..4 ; a = -6..6 ; b = -6..6
- where: p ≠ 0 ; q ≠ 0 ; a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: On donne $A({p} ; {q})$ et $B({p + a} ; {q + b})$. Quel vecteur est normal à la droite $(AB)$ ?
- expect: choice
- answer: $vec(n)({-b} ; {a})$
- wrong: $vec(n)({a} ; {b})$
- wrong: $vec(n)({b} ; {a})$
- wrong: $vec(n)({a} ; {-b})$
- hint: $vec(AB)$ dirige la droite $(AB)$.
- solution: $vec(AB)({a} ; {b})$ dirige la droite.
- solution: On échange et on change un signe : $vec(n)({-b} ; {a})$.

## gr-nor-06

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; k = -4..4 ; c = 1..9
- where: a ≠ b ; k ≠ 0 ; abs(k) ≠ 1
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Le vecteur $vec(n)({a*k} ; t)$ est normal à $d$. Que vaut $t$ ?
- expect: number
- answer: {b*k}
- wrong: {b}
- wrong: {-b*k}
- wrong: {b/k}
- hint: $vec(n)$ doit être colinéaire à $({a} ; {b})$.
- solution: Le vecteur $({a} ; {b})$ est normal à $d$, et $vec(n)$ lui est colinéaire.
- solution: ${a*k} = {k} × {a}$, donc $t = {k} × {b} = {b*k}$.

## gr-nor-07

- level: defis
- draw: a = 1..6 ; b = 2..6 ; k = 1..3 ; c = 1..9
- where: a ≠ b
- question: La droite $d$ a pour équation $mx + {b*k}y + {c} = 0$, et $vec(u)({b} ; {a})$ dirige $d$. Que vaut $m$ ?
- expect: number
- answer: {-a*k}
- wrong: {a*k}
- wrong: {-a}
- wrong: {b*k}
- hint: $(m ; {b*k})$ et $vec(u)$ sont orthogonaux.
- solution: Le vecteur $(m ; {b*k})$ est normal à $d$ : il est orthogonal à $vec(u)$.
- solution: $m × {b} + {b*k} × {a} = 0$
- solution: ${b}m = {-a*b*k}$
- solution: $m = {-a*k}$

## gr-nor-08

- level: defis
- draw: a = 3 | 4 | 5 | 6 | 8 | 12 ; b = 4 | 3 | 12 | 8 | 6 | 5 ; c = 1..9
- where: isSquare(a^2 + b^2) = 1
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Quel vecteur est normal à $d$, avec une norme égale à 1 ?
- expect: choice
- answer: $vec(n)({a/round((a^2 + b^2)^(1/2))} ; {b/round((a^2 + b^2)^(1/2))})$
- wrong: $vec(n)({-b/round((a^2 + b^2)^(1/2))} ; {a/round((a^2 + b^2)^(1/2))})$
- wrong: $vec(n)({a/(a + b)} ; {b/(a + b)})$
- hint: Calculez la norme de $({a} ; {b})$, puis divisez par elle.
- solution: $({a} ; {b})$ est normal à $d$.
- solution: Sa norme est $√({a^2} + {b^2}) = √{a^2 + b^2} = {round((a^2 + b^2)^(1/2))}$.
- solution: On divise chaque coordonnée par ${round((a^2 + b^2)^(1/2))}$ : la norme devient 1.

## gr-nor-09

- level: defis
- draw: r = -6..6 ; s = -6..6 ; c = 1..9
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0
- question: La droite $d_m$ a pour équation $mx + {r*s}y + {c} = 0$. Pour quelles valeurs de $m$ le vecteur $vec(u)(m - {r + s} ; 1)$ dirige-t-il $d_m$ ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {r + s}
- wrong: ∅
- hint: Écrivez que $(m ; {r*s})$ et $vec(u)$ sont orthogonaux.
- solution: $(m ; {r*s})$ est normal à $d_m$, donc orthogonal à $vec(u)$.
- solution: $m(m - {r + s}) + {r*s} = 0$
- solution: $m^2 - {r + s}m + {r*s} = 0$
- solution: $Δ = ({r + s})^2 - 4 × ({r*s}) = {(r - s)^2}$
- solution: $m = {r}$ ou $m = {s}$
