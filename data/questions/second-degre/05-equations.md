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
- solution: On repère les coefficients : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - ({4*a*c}) = {D}$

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
- solution: On regarde le signe du discriminant :
- solution: si $Δ > 0$, il y a deux solutions ;
- solution: si $Δ = 0$, il y a une seule solution ;
- solution: si $Δ < 0$, il n’y a aucune solution réelle.
- solution: Ici, $Δ = {D}$, donc l’équation a {if: D > 0 | deux solutions | {if: D = 0 | une seule solution | aucune solution réelle}}.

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
- solution: $Δ = {D}$ est strictement positif : il y a deux solutions.
- solution: $√Δ = √{D} = {abs(a)*(s-r)}$
- solution: On applique la formule avec $a = {a}$ et $b = {b}$ :
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {abs(a)*(s-r)})/(2 × ({a})) = {-b-abs(a)*(s-r)}/{2*a} = {(-b-abs(a)*(s-r))/(2*a)}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {abs(a)*(s-r)})/(2 × ({a})) = {-b+abs(a)*(s-r)}/{2*a} = {(-b+abs(a)*(s-r))/(2*a)}$
- solution: Les solutions sont ${r}$ et ${s}$.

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
- solution: On repère les coefficients : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - ({4*a*c}) = {D}$
- solution: $Δ > 0$, donc il y a deux solutions.
- solution: $√Δ = √{D} = {abs(a)*(s-r)}$
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {abs(a)*(s-r)})/(2 × ({a})) = {-b-abs(a)*(s-r)}/{2*a} = {(-b-abs(a)*(s-r))/(2*a)}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {abs(a)*(s-r)})/(2 × ({a})) = {-b+abs(a)*(s-r)}/{2*a} = {(-b+abs(a)*(s-r))/(2*a)}$
- solution: Les solutions sont ${r}$ et ${s}$.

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
- solution: On repère les coefficients : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - {4*a*c} = 0$
- solution: $Δ = 0$, donc il y a une seule solution :
- solution: $x_0 = -b/(2a) = {-b}/(2 × ({a})) = {-b}/{2*a} = {m}$
- solution: La solution est ${m}$.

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
- solution: On repère les coefficients : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - {4*a*c} = {D}$
- solution: $Δ < 0$, donc l’équation n’a aucune solution réelle.
- solution: L’ensemble des solutions est $S = ∅$.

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
- solution: On repère les coefficients : $a = {p}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × {p} × ({c}) = {b^2} - ({4*p*c}) = {D}$
- solution: $Δ > 0$, donc il y a deux solutions.
- solution: $√Δ = √{D} = {abs(p*s-q)}$
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {abs(p*s-q)})/(2 × {p}) = {-b-abs(p*s-q)}/{2*p} = {(-b-abs(p*s-q))/(2*p)}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {abs(p*s-q)})/(2 × {p}) = {-b+abs(p*s-q)}/{2*p} = {(-b+abs(p*s-q))/(2*p)}$
- solution: Les solutions sont ${q/p}$ et ${s}$.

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
- solution: On repère les coefficients : $a = {a}$, $b = {b}$ et $c = {c}$.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - ({4*a*c}) = {D}$
- solution: $Δ > 0$, donc il y a deux solutions. ${D}$ n’est pas un carré parfait : on garde la racine.
- solution: $√Δ = √{D} = {root: D}$
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {root: D})/(2 × ({a})) = {quad: -b ; -1 ; D ; 2*a}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {root: D})/(2 × ({a})) = {quad: -b ; 1 ; D ; 2*a}$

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
- solution: L’équation a une seule solution si et seulement si $Δ = 0$.
- solution: On calcule $Δ$, avec $a = 1$, $b = m$ et $c = {k^2}$ :
- solution: $Δ = b^2 - 4ac = m^2 - 4 × 1 × {k^2} = m^2 - {4*k^2}$
- solution: On résout $Δ = 0$ :
- solution: $m^2 - {4*k^2} = 0$
- solution: $(m - {2*k})(m + {2*k}) = 0$
- solution: $m = {2*k}$ ou $m = {-2*k}$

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
- solution: On ramène tout dans le même membre :
- solution: $x^2 + {b}x + {c} = {d}x + {e}$
- solution: $x^2 + {b}x + {c} - ({d})x - ({e}) = 0$
- solution: $x^2 + {b-d}x + {c-e} = 0$
- solution: On calcule le discriminant :
- solution: $Δ = b^2 - 4ac = ({b-d})^2 - 4 × 1 × ({c-e}) = {(b-d)^2} - ({4*(c-e)}) = {(s-r)^2}$
- solution: $√Δ = √{(s-r)^2} = {s-r}$
- solution: $x_1 = (-b - √Δ)/(2a) = ({r+s} - {s-r})/2 = {2*r}/2 = {r}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({r+s} + {s-r})/2 = {2*s}/2 = {s}$
- solution: Les solutions sont ${r}$ et ${s}$.
