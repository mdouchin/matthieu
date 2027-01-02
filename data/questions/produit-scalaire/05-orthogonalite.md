---
skill: ps-ort
sheet: ps-orthogonalite
---

# Vecteurs orthogonaux

## ps-ort-01

- level: bases
- draw: a = -6..6 ; b = -6..6 ; c = -6..6 ; d = -6..6 ; t = 0 | 1
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; d ≠ 0 ; (1 - t)*(a*c + b*d) = 0 ; abs(a*c + b*d) < 5 ; abs(a*c + b*d) ≥ t
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$. Ces vecteurs sont-ils orthogonaux ?
- expect: choice
- answer: {if: a*c + b*d = 0 | oui | non}
- wrong: {if: a*c + b*d = 0 | non | oui}
- hint: Calculez leur produit scalaire.
- solution: ${a} × ({c}) + ({b}) × ({d}) = {a*c + b*d}$
- solution: Le produit scalaire {if: a*c + b*d = 0 | est nul : les vecteurs sont orthogonaux | n’est pas nul : les vecteurs ne sont pas orthogonaux}.

## ps-ort-02

- level: bases
- draw: a = -7..7 ; b = -7..7
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: Dans un repère orthonormé, quel vecteur est orthogonal à $vec(u)({a} ; {b})$ ?
- expect: choice
- answer: $vec(v)({-b} ; {a})$
- wrong: $vec(v)({b} ; {a})$
- wrong: $vec(v)({-a} ; {-b})$
- wrong: $vec(v)({a} ; {-b})$
- hint: On échange les coordonnées, et on change un seul signe.
- solution: On échange les coordonnées et on change un signe : $vec(v)({-b} ; {a})$.
- solution: Vérification : ${a} × ({-b}) + ({b}) × ({a}) = {-a*b} + {a*b} = 0$.

## ps-ort-03

- level: bases
- draw: t = 0 | 1 | 2
- question: Dans un triangle $ABC$, on trouve ${if: t = 0 | vec(AB) • vec(AC) | {if: t = 1 | vec(BA) • vec(BC) | vec(CA) • vec(CB)}} = 0$. Que peut-on en déduire ?
- expect: choice
- answer: le triangle est rectangle en {if: t = 0 | $A$ | {if: t = 1 | $B$ | $C$}}
- wrong: le triangle est rectangle en {if: t = 0 | $B$ | {if: t = 1 | $C$ | $A$}}
- wrong: le triangle est isocèle en {if: t = 0 | $A$ | {if: t = 1 | $B$ | $C$}}
- wrong: les points sont alignés
- hint: De quel point les deux vecteurs partent-ils ?
- solution: Le produit scalaire est nul : les deux vecteurs sont orthogonaux.
- solution: Ils partent de {if: t = 0 | $A$ | {if: t = 1 | $B$ | $C$}} : c’est là qu’est l’angle droit.

## ps-ort-04

- level: methodes
- draw: x = -6..6 ; b = 2..5 ; c = -5..5 ; k = 1..3
- where: x ≠ 0 ; c ≠ 0 ; abs(x) ≠ abs(c*k)
- question: Dans un repère orthonormé, $vec(u)(x ; {b*k})$ et $vec(v)({c*b} ; {-x*c/k})$. Pour quelle valeur de $x$ ces vecteurs sont-ils orthogonaux ?
- expect: number
- answer: {x}
- wrong: {-x}
- wrong: 0
- wrong: {b*k}
- hint: Écrivez que le produit scalaire est nul.
- solution: ${c*b}x + {b*k} × ({-x*c/k}) = 0$
- solution: ${c*b}x = {x*b*c}$
- solution: $x = {x}$

## ps-ort-05

- level: methodes
- draw: p = -3..3 ; q = -3..3 ; a = 1..4 ; b = 1..4 ; k = 1 | 2 ; r = 0 | 1
- where: a ≠ b ; p ≠ 0 ; q ≠ 0
- let: c = -b*k ; d = a*k + r
- question: Dans un repère orthonormé, $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C({p + c} ; {q + d})$. Le triangle $ABC$ est-il rectangle en $A$ ?
- expect: choice
- answer: {if: r = 0 | oui, car $vec(AB) • vec(AC) = 0$ | non, car $vec(AB) • vec(AC) = {b*r}$}
- wrong: {if: r = 0 | non, car $vec(AB) • vec(AC) = {2*b}$ | oui, car $vec(AB) • vec(AC) = 0$}
- wrong: {if: r = 0 | non, car $vec(AB) • vec(AC) = {a + b}$ | oui, car $vec(AB) • vec(AC) = {b*r}$}
- hint: Calculez les coordonnées de $vec(AB)$ et de $vec(AC)$.
- solution: $vec(AB)({a} ; {b})$ et $vec(AC)({c} ; {d})$.
- solution: ${a} × ({c}) + {b} × {d} = {a*c + b*d}$
- solution: Le produit scalaire {if: r = 0 | est nul : le triangle est rectangle en $A$ | n’est pas nul : le triangle n’est pas rectangle en $A$}.

## ps-ort-06

- level: methodes
- draw: p = -3..3 ; q = -3..3 ; a = 2..5 ; b = -4..4 ; k = -2..2
- where: b ≠ 0 ; k ≠ 0 ; p ≠ 0 ; q ≠ 0 ; p - b*k ≠ 0
- question: Dans un repère orthonormé, $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C(x ; {q + a*k})$. Pour quelle valeur de $x$ le triangle $ABC$ est-il rectangle en $A$ ?
- expect: number
- answer: {p - b*k}
- wrong: {-b*k}
- wrong: {p + b*k}
- wrong: {p}
- hint: Écrivez que $vec(AB) • vec(AC) = 0$.
- solution: $vec(AB)({a} ; {b})$ et $vec(AC)(x - {p} ; {a*k})$.
- solution: ${a}(x - {p}) + ({b}) × ({a*k}) = 0$
- solution: ${a}(x - {p}) = {-a*b*k}$
- solution: $x - {p} = {-b*k}$
- solution: $x = {p - b*k}$

## ps-ort-07

- level: defis
- draw: k = 2..8 ; a = 1..8
- where: round(k^2/a) = k^2/a ; a ≠ k ; k^2/a < 40
- question: Dans un repère orthonormé, $vec(u)(x ; {a})$ et $vec(v)(x ; {-k^2/a})$. Pour quelles valeurs de $x$ ces vecteurs sont-ils orthogonaux ?
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2}
- wrong: ∅
- hint: Le produit scalaire est une expression du second degré.
- solution: $x × x + {a} × ({-k^2/a}) = 0$
- solution: $x^2 = {k^2}$
- solution: $x = {-k}$ ou $x = {k}$

## ps-ort-08

- level: defis
- draw: r = -6..6 ; s = -6..6 ; a = 1..3
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0 ; round(r*s/a) = r*s/a
- let: b = r + s ; c = r*s
- question: Dans un repère orthonormé, $vec(u)(x ; {a})$ et $vec(v)(x - {b} ; {c/a})$. Pour quelles valeurs de $x$ ces vecteurs sont-ils orthogonaux ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {b}
- wrong: {c}
- hint: Développez le produit scalaire, puis calculez $Δ$.
- solution: $x(x - {b}) + {a} × ({c/a}) = 0$
- solution: $x^2 - {b}x + {c} = 0$
- solution: $Δ = ({b})^2 - 4 × ({c}) = {(r - s)^2}$
- solution: $x = ({b} - {s - r})/2 = {r}$ ou $x = ({b} + {s - r})/2 = {s}$

## ps-ort-09

- level: defis
- draw: a = 2..6 ; b = 1..5 ; p = -3..3 ; q = -3..3 ; k = 1..3 ; h = -3..3
- where: p ≠ 0 ; q ≠ 0 ; h ≠ 0 ; gcd(a;b) = 1
- question: Dans un repère orthonormé, $A({p} ; {q})$, $B({p + a} ; {q + b})$, $C({h} ; 1)$ et $D({h - b*k} ; y)$. Pour quelle valeur de $y$ les droites $(AB)$ et $(CD)$ sont-elles perpendiculaires ?
- expect: number
- answer: {1 + a*k}
- wrong: {a*k}
- wrong: {1 - a*k}
- wrong: {1 + b*k}
- hint: Écrivez que $vec(AB) • vec(CD) = 0$.
- solution: $vec(AB)({a} ; {b})$ et $vec(CD)({-b*k} ; y - 1)$.
- solution: ${a} × ({-b*k}) + {b}(y - 1) = 0$
- solution: ${b}(y - 1) = {a*b*k}$
- solution: $y - 1 = {a*k}$, donc $y = {1 + a*k}$.
