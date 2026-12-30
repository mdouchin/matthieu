---
level: bases
---

# Bilan de départ

## bi-sd-01

- about: Développer un produit
- draw: a = 2..6 ; b = -6..-2
- where: a + b ≠ 0
- question: Développez et réduisez $(x + {a})(x + {b})$.
- expect: expanded
- answer: x^2 + {a+b}x + {a*b}
- wrong: x^2 + {a*b}
- wrong: x^2 + {a*b}x + {a+b}
- wrong: 2x + {a+b}
- solution: On multiplie chaque terme du premier facteur par chaque terme du second :
- solution: $(x + {a})(x + {b}) = x^2 + {b}x + {a}x + {a*b} = x^2 + {a+b}x + {a*b}$

## bi-sd-02

- about: Développer un carré
- sheet: identites
- draw: a = 2..9
- question: Développez $(x + {a})^2$.
- expect: expanded
- answer: x^2 + {2*a}x + {a^2}
- wrong: x^2 + {a^2}
- wrong: x^2 + {a}x + {a^2}
- wrong: 2x + {2*a}
- solution: On utilise l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$, avec $a = x$ et $b = {a}$ :
- solution: $(x + {a})^2 = x^2 + 2 × x × {a} + {a}^2 = x^2 + {2*a}x + {a^2}$

## bi-sd-03

- about: Résoudre une équation du premier degré
- draw: a = 2..7 ; r = -6..6 ; b = -9..9
- where: r ≠ 0 ; b ≠ 0
- question: Résolvez ${a}x + {b} = {a*r + b}$.
- expect: number
- answer: {r}
- wrong: {-r}
- wrong: {a*r}
- wrong: {r + 1}
- solution: On isole le terme en $x$, puis on divise :
- solution: ${a}x = {a*r}$
- solution: $x = {a*r}/{a} = {r}$

## bi-sd-04

- about: Résoudre une inéquation
- draw: a = 2..6 ; r = -5..5
- where: r ≠ 0
- question: Résolvez $-{a}x > {-a*r}$.
- expect: interval
- answer: ]-∞ ; {r}[
- wrong: ]{r} ; +∞[
- wrong: ]-∞ ; {-r}[
- wrong: ]-∞ ; {r}]
- hint: Que devient le sens quand on divise par un nombre négatif ?
- solution: On divise par $-{a}$, qui est négatif : le sens change.
- solution: $x < {r}$
- solution: $S = ]-∞ ; {r}[$

## bi-sd-05

- about: Calculer une image
- draw: a = 2..4 ; x = -4..-1 ; c = 1..9
- question: Soit $f(x) = {a}x^2 + {c}$. Calculez $f({x})$.
- expect: number
- answer: {a*x^2 + c}
- wrong: {-a*x^2 + c}
- wrong: {2*a*x + c}
- wrong: {(a*x)^2 + c}
- solution: On remplace $x$, avec des parenthèses. Le carré porte seulement sur $x$ :
- solution: $f({x}) = {a} × ({x})^2 + {c} = {a} × {x^2} + {c} = {a*x^2 + c}$

## bi-sd-06

- about: Factoriser avec un facteur commun
- sheet: produit-nul
- draw: a = 2..7 ; b = 2..9
- where: gcd(a;b) = 1
- question: Factorisez ${a}x^2 + {b}x$.
- expect: factored
- answer: x({a}x + {b})
- wrong: x({a} + {b})
- wrong: {a}x(x + {b})
- wrong: {a+b}x^3
- solution: $x$ est dans les deux termes :
- solution: ${a}x^2 + {b}x = x × {a}x + x × {b} = x({a}x + {b})$
