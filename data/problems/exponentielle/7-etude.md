---
id: ex-prb-7
level: defis
skill: ex-prb
sheet: exp-etudier
draw: k = 1..9
let: q = 4*k
---

# Une étude complète

Soit $f(x) = {k}x^2e^(-x)$, définie sur $ℝ$.

## Question

- sheet: exp-deriver
- question: Dérivez ce produit, et mettez $e^(-x)$ en facteur. Quelle est l’expression de $f'(x)$ ?
- expect: function
- answer: {k}x(2 - x)e^(-x)
- wrong: {2*k}xe^(-x)
- wrong: {k}x(2 + x)e^(-x)
- wrong: {-2*k}xe^(-x)
- hint: La dérivée de $e^(-x)$ est $-e^(-x)$.
- solution: $f'(x) = {2*k}xe^(-x) - {k}x^2e^(-x) = ({2*k}x - {k}x^2)e^(-x) = {k}x(2 - x)e^(-x)$

## Question

- sheet: exp-signe
- question: $f'(x)$ a le signe de ${k}x(2 - x)$. Résolvez $f'(x) ≥ 0$.
- expect: interval
- answer: [0 ; 2]
- wrong: ]-∞ ; 0] ∪ [2 ; +∞[
- wrong: [-2 ; 0]
- wrong: [0 ; +∞[
- hint: C’est un trinôme. Quel est le coefficient de $x^2$ ?
- solution: $e^(-x)$ est positif : il reste le trinôme ${k}x(2 - x) = -{k}x^2 + {2*k}x$.
- solution: Ses racines sont 0 et 2, et le coefficient de $x^2$ est négatif : il est positif entre les racines.
- solution: $S = [0 ; 2]$

## Question

- question: Calculez la valeur exacte du maximum local de $f$.
- expect: number
- answer: {q}e^(-2)
- wrong: {q}e^2
- wrong: {2*k}e^(-2)
- wrong: 0
- hint: $f$ est croissante sur $[0 ; 2]$, puis décroissante.
- solution: $f$ est croissante sur $[0 ; 2]$, puis décroissante : le maximum local est atteint en 2.
- solution: $f(2) = {k} × 2^2 × e^(-2) = {q}e^(-2)$
- solution: On peut aussi l’écrire ${q}/e^2$, environ {dec: round(q*exp(-2);2)}.

## Question

- question: Quel est le minimum de $f$ sur $ℝ$ ?
- expect: number
- answer: 0
- wrong: {q}e^(-2)
- wrong: {-k}
- wrong: 2
- hint: $x^2$ et l’exponentielle ne sont jamais négatifs.
- solution: ${k}x^2 ≥ 0$ et $e^(-x) > 0$, donc $f(x) ≥ 0$ pour tout $x$.
- solution: $f(0) = 0$ : le minimum est 0, atteint en 0.

## Question

- sheet: exp-equations
- question: Résolvez $f(x) = {k}e^(-x)$ : en quelles abscisses les deux courbes se coupent-elles ?
- expect: set
- answer: -1 ; 1
- wrong: 1
- wrong: 0 ; 1
- wrong: ∅
- hint: Passez tout à gauche, et mettez ${k}e^(-x)$ en facteur.
- solution: ${k}x^2e^(-x) - {k}e^(-x) = 0$
- solution: ${k}(x^2 - 1)e^(-x) = 0$
- solution: L’exponentielle n’est jamais nulle, donc $x^2 - 1 = 0$.
- solution: $x = -1$ ou $x = 1$
