---
level: bases
---

# Bilan de départ

## bi-ex-01

- about: Produit et quotient de puissances
- draw: a = 2..9 ; b = 2..7 ; t = 0 | 1
- where: a > b
- question: Écrivez ${if: t = 0 | 2^{a} × 2^{b} | 2^{a}/2^{b}}$ sous la forme $2^n$. Que vaut $n$ ?
- expect: number
- answer: {if: t = 0 | {a + b} | {a - b}}
- wrong: {if: t = 0 | {a*b} | {a/b}}
- wrong: {if: t = 0 | {a - b} | {a + b}}
- wrong: {a + b + 1}
- solution: {if: t = 0 | Dans un produit de puissances, on ajoute les exposants : | Dans un quotient de puissances, on soustrait les exposants :}
- solution: ${if: t = 0 | {a} + {b} = {a + b} | {a} - {b} = {a - b}}$

## bi-ex-02

- about: Exposants négatifs
- draw: a = 2..5 ; n = 1..2
- question: Écrivez ${a}^(-{n})$ sous forme de fraction.
- expect: number
- answer: {1/a^n}
- wrong: {-a^n}
- wrong: {-1/a^n}
- wrong: {a^n}
- solution: Un exposant négatif donne un inverse :
- solution: ${a}^(-{n}) = 1/{a}^{n} = {1/a^n}$

## bi-ex-03

- about: Dériver un produit
- sheet: produit-derivee
- draw: a = 2..5 ; b = 1..6
- question: Soit $f(x) = x^2({a}x + {b})$. Donnez $f'(x)$.
- expect: function
- answer: {3*a}x^2 + {2*b}x
- wrong: {2*a}x
- wrong: {3*a}x^2 + {b}x
- wrong: {a}x^2 + {2*b}x
- solution: On utilise $(uv)' = u'v + uv'$ :
- solution: $f'(x) = 2x({a}x + {b}) + x^2 × {a} = {3*a}x^2 + {2*b}x$

## bi-ex-04

- about: Équation d’une tangente
- sheet: tangente
- draw: a = 1..4 ; y = -5..5 ; m = -4..5
- where: m ≠ 0 ; y ≠ 0 ; y - m*a ≠ 0
- question: $f({a}) = {y}$ et $f'({a}) = {m}$. Quelle est l’équation réduite de la tangente au point d’abscisse ${a}$ ?
- expect: line
- answer: {m}x + {y - m*a}
- wrong: {m}x + {y}
- wrong: {y}x + {m}
- wrong: {m}x + {y + m*a}
- solution: $y = f({a}) + f'({a})(x - {a})$
- solution: $y = {y} + ({m})(x - {a}) = {m}x + {y - m*a}$

## bi-ex-05

- about: Signe d’une expression du premier degré
- draw: a = -5..5 ; r = -5..5
- where: a ≠ 0 ; r ≠ 0 ; abs(a) > 1
- question: Résolvez ${a}x + {-a*r} > 0$.
- expect: interval
- answer: {if: a > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}
- wrong: {if: a > 0 | ]-∞ ; {r}[ | ]{r} ; +∞[}
- wrong: {if: a > 0 | ]{-r} ; +∞[ | ]-∞ ; {-r}[}
- wrong: {if: a > 0 | [{r} ; +∞[ | ]-∞ ; {r}]}
- solution: ${a}x > {a*r}$
- solution: On divise par ${a}$, qui est {if: a > 0 | positif : l’ordre ne change pas. | négatif : l’ordre change.}
- solution: $x {if: a > 0 | > | <} {r}$
- solution: $S = {if: a > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}$

## bi-ex-06

- about: Terme général d’une suite géométrique
- sheet: geometrique-terme
- draw: a = 2..9 ; q = 2..5
- where: a ≠ q
- question: $u_n$ est une suite géométrique de premier terme $u_0 = {a}$ et de raison {q}. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {a} × {q}^n
- wrong: {a} + {q}n
- wrong: {q} × {a}^n
- wrong: {a} × {q}n
- solution: $u_n = u_0 × q^n$
- solution: $u_n = {a} × {q}^n$
