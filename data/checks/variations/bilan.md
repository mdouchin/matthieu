---
level: bases
---

# Bilan de départ

## bi-va-01

- about: Signe d’une expression du premier degré
- draw: a = 2..5 ; r = -5..5
- where: r ≠ 0
- question: Résolvez ${a}x + {-a*r} > 0$.
- expect: interval
- answer: ]{r} ; +∞[
- wrong: ]-∞ ; {r}[
- wrong: ]{-r} ; +∞[
- wrong: [{r} ; +∞[
- solution: ${a}x > {a*r}$
- solution: $x > {r}$
- solution: $S = ]{r} ; +∞[$

## bi-va-02

- about: Signe d’un trinôme
- sheet: signe
- draw: r = -5..2 ; d = 2..5
- where: r ≠ 0 ; r + d ≠ 0
- let: s = r + d
- question: Résolvez $(x - {r})(x - {s}) < 0$.
- expect: interval
- answer: ]{r} ; {s}[
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [{r} ; {s}]
- wrong: ]{-s} ; {-r}[
- solution: Les racines sont ${r}$ et ${s}$, et le coefficient de $x^2$ est positif.
- solution: Le trinôme est négatif entre les racines : $S = ]{r} ; {s}[$.

## bi-va-03

- about: Racines d’un trinôme
- sheet: delta
- draw: r = -5..2 ; d = 1..5
- where: r ≠ 0 ; r + d ≠ 0 ; 2*r + d ≠ 0
- let: s = r + d
- question: Résolvez $x^2 + {-(r+s)}x + {r*s} = 0$.
- expect: set
- answer: {r} ; {s}
- wrong: {-r} ; {-s}
- wrong: {r}
- wrong: {r + s} ; {r*s}
- solution: $Δ = b^2 - 4ac = ({-(r+s)})^2 - 4 × 1 × ({r*s}) = {d^2}$
- solution: $x_1 = ({r+s} - {d})/2 = {r}$
- solution: $x_2 = ({r+s} + {d})/2 = {s}$

## bi-va-04

- about: Dériver un polynôme
- sheet: operations
- draw: a = 1..4 ; b = -5..5 ; c = -9..9
- where: b ≠ 0 ; c ≠ 0
- question: Soit $f(x) = {a}x^3 + {b}x^2 + {c}$. Donnez $f'(x)$.
- expect: function
- answer: {3*a}x^2 + {2*b}x
- wrong: {3*a}x^2 + {2*b}x + {c}
- wrong: {a}x^2 + {b}x
- wrong: {3*a}x^3 + {2*b}x^2
- solution: On dérive terme par terme, et la constante disparaît :
- solution: $f'(x) = {a} × 3x^2 + ({b}) × 2x = {3*a}x^2 + {2*b}x$

## bi-va-05

- about: Dériver un inverse
- sheet: derivees
- draw: k = 2..9
- question: Soit $f(x) = x + {k}/x$. Donnez $f'(x)$ pour $x ≠ 0$.
- expect: function
- answer: 1 - {k}/x^2
- wrong: 1 + {k}/x^2
- wrong: x - {k}/x^2
- wrong: 1 - {k}/x
- solution: La dérivée de $1/x$ est $-1/x^2$ :
- solution: $f'(x) = 1 - {k}/x^2$

## bi-va-06

- about: Lire une pente
- sheet: lire-derivee
- draw: a = 1..5 ; m = -6..6
- where: m ≠ 0 ; m ≠ a
- question: On sait que $f'({a}) = {m}$. Que peut-on dire de la tangente à la courbe au point d’abscisse ${a}$ ?
- expect: choice
- answer: {if: m > 0 | elle monte | elle descend}
- wrong: {if: m > 0 | elle descend | elle monte}
- wrong: elle est horizontale
- solution: Sa pente est ${m}$, qui est {if: m > 0 | positif : elle monte | négatif : elle descend}.
