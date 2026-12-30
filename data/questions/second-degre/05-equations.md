---
skill: sd-equ
sheet: delta
---

# Équations et discriminant

## sd-equ-01

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; b = -7..7 ; c = -6..6
- where: b ≠ 0 ; c ≠ 0
- let: D = b^2 - 4*a*c
- question: Calculez le discriminant de ${a}x^2 + {b}x + {c}$.
- expect: number
- answer: {D}
- wrong: {b^2 + 4*a*c}
- wrong: {-b^2 - 4*a*c}
- wrong: {b - 4*a*c}
- hint: $Δ = b^2 - 4ac$.
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - ({4*a*c}) = {D}$.

## sd-equ-02

- level: bases
- draw: n = 1 | 2 | 3 ; d = 1..40
- let: D = d*(n-2)
- question: Le discriminant d’une équation du second degré vaut ${D}$. Combien a-t-elle de solutions réelles ?
- expect: choice
- answer: {if: D > 0 | deux solutions | {if: D = 0 | une seule solution | aucune solution}}
- wrong: {if: D > 0 | une seule solution | {if: D = 0 | aucune solution | une seule solution}}
- wrong: {if: D > 0 | aucune solution | deux solutions}
- wrong: on ne peut pas savoir
- solution: $Δ > 0$ : deux solutions. $Δ = 0$ : une seule. $Δ < 0$ : aucune. Ici, $Δ = {D}$.

## sd-equ-03

- level: bases
- draw: a = 1 | 2 | -1 ; r = -5..5 ; s = -5..5
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- let: b = -a*(r+s) ; c = a*r*s ; D = b^2 - 4*a*c
- question: Le discriminant de ${a}x^2 + {b}x + {c}$ vaut ${D}$. Quelles sont les solutions de ${a}x^2 + {b}x + {c} = 0$ ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {2*r} ; {2*s}
- wrong: {s}
- hint: $x = (-b ± √Δ)/(2a)$, avec $√{D} = {abs(a)*(s-r)}$.
- solution: $√{D} = {abs(a)*(s-r)}$. Les solutions sont $({-b} - {abs(a)*(s-r)})/({2*a}) = {(-b-abs(a)*(s-r))/(2*a)}$ et $({-b} + {abs(a)*(s-r)})/({2*a}) = {(-b+abs(a)*(s-r))/(2*a)}$.

## sd-equ-04

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; r = -6..6 ; s = -6..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- let: b = -a*(r+s) ; c = a*r*s ; D = b^2 - 4*a*c
- question: Résolvez l’équation ${a}x^2 + {b}x + {c} = 0$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {2*r} ; {2*s}
- wrong: ∅
- hint: Calculez $Δ = b^2 - 4ac$.
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = {D}$ et $√Δ = {abs(a)*(s-r)}$. Les solutions sont $({-b} ± {abs(a)*(s-r)})/({2*a})$, c’est-à-dire ${r}$ et ${s}$.

## sd-equ-05

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -6..6
- where: m ≠ 0
- let: b = -2*a*m ; c = a*m^2
- question: Résolvez l’équation ${a}x^2 + {b}x + {c} = 0$.
- expect: set
- answer: {m}
- wrong: {-m}
- wrong: {-m} ; {m}
- wrong: ∅
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = 0$. Il y a une seule solution : $x = -b/(2a) = {m}$. On reconnaît aussi ${a}(x - {m})^2$.

## sd-equ-06

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; b = -4..4 ; c = -7..7
- where: b ≠ 0 ; b^2 < 4*a*c
- let: D = b^2 - 4*a*c
- question: Résolvez l’équation ${a}x^2 + {b}x + {c} = 0$.
- expect: set
- answer: ∅
- wrong: {-b/(2*a)}
- wrong: {-c} ; {c}
- wrong: {b} ; {c}
- hint: Calculez le discriminant. S’il n’y a pas de solution, tapez ∅ ou « aucune ».
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = {D}$. Le discriminant est négatif : l’équation n’a aucune solution réelle.

## sd-equ-07

- level: methodes
- draw: p = 2 | 3 | 4 ; q = -5..5 ; s = -4..4
- where: q ≠ 0 ; s ≠ 0 ; gcd(p;q) = 1 ; p * s + q ≠ 0 ; p * s ≠ q
- let: b = -(p*s + q) ; c = q*s ; D = b^2 - 4*p*c
- question: Résolvez l’équation ${p}x^2 + {b}x + {c} = 0$.
- expect: set
- answer: {q/p} ; {s}
- wrong: {-q/p} ; {-s}
- wrong: {q} ; {s}
- wrong: {2*q/p} ; {2*s}
- hint: Une des solutions n’est pas un entier. Gardez la fraction.
- solution: $Δ = ({b})^2 - 4 × {p} × ({c}) = {D}$ et $√Δ = {abs(p*s-q)}$. Les solutions sont $({-b} ± {abs(p*s-q)})/{2*p}$, c’est-à-dire ${q/p}$ et ${s}$.

## sd-equ-08

- level: defis
- draw: a = 1 | 2 | -1 ; b = -6..6 ; c = -5..5
- where: b ≠ 0 ; c ≠ 0 ; b^2 - 4*a*c > 0 ; isSquare(b^2 - 4*a*c) = 0
- let: D = b^2 - 4*a*c
- question: Résolvez l’équation ${a}x^2 + {b}x + {c} = 0$. Donnez les valeurs exactes.
- expect: set
- answer: {quad: -b ; -1 ; D ; 2*a} ; {quad: -b ; 1 ; D ; 2*a}
- wrong: {quad: b ; -1 ; D ; 2*a} ; {quad: b ; 1 ; D ; 2*a}
- wrong: {quad: -b ; 1 ; D ; 2*a}
- wrong: {(-b-D)/(2*a)} ; {(-b+D)/(2*a)}
- hint: $√Δ$ ne tombe pas juste : gardez la racine carrée.
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = {D}$, donc $x = ({-b} ± √{D})/({2*a})$. Les solutions sont ${quad: -b ; -1 ; D ; 2*a}$ et ${quad: -b ; 1 ; D ; 2*a}$.

## sd-equ-09

- level: defis
- draw: k = 2..9
- question: Pour quelles valeurs de $m$ l’équation $x^2 + mx + {k^2} = 0$ a-t-elle une seule solution ?
- expect: set
- answer: {-2*k} ; {2*k}
- wrong: {2*k}
- wrong: {-k} ; {k}
- wrong: {4*k^2}
- hint: Il faut $Δ = 0$.
- solution: $Δ = m^2 - 4 × {k^2} = m^2 - {4*k^2}$. Il est nul quand $m^2 = {4*k^2}$, donc pour $m = {2*k}$ ou $m = {-2*k}$.

## sd-equ-10

- level: defis
- draw: r = -5..5 ; s = -5..5 ; d = -4..4 ; e = -6..6
- where: r < s ; r * s ≠ 0 ; d ≠ 0 ; e ≠ 0 ; r + s ≠ 0 ; d ≠ r + s ; r * s + e ≠ 0
- let: b = d - (r+s) ; c = r*s + e
- question: Résolvez l’équation $x^2 + {b}x + {c} = {d}x + {e}$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: ∅
- wrong: {d} ; {e}
- hint: Regroupez tout dans le même membre avant de calculer $Δ$.
- solution: L’équation devient $x^2 + {b-d}x + {c-e} = 0$. $Δ = ({b-d})^2 - 4 × ({c-e}) = {(s-r)^2}$, et les solutions sont ${r}$ et ${s}$.
