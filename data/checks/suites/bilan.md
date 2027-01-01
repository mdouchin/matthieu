---
level: bases
---

# Bilan de départ

## bi-su-01

- about: Remplacer une lettre par un nombre
- draw: a = 2..4 ; b = 2..9 ; n = 3..6
- question: Calculez ${a}n^2 - {b}$ pour $n = {n}$.
- expect: number
- answer: {a*n^2 - b}
- wrong: {(a*n)^2 - b}
- wrong: {2*a*n - b}
- wrong: {a*n^2 + b}
- solution: La puissance passe avant la multiplication :
- solution: ${a} × {n}^2 - {b} = {a} × {n^2} - {b} = {a*n^2 - b}$

## bi-su-02

- about: Calculer avec des puissances
- draw: a = 2 | 3 | 5 | 7 ; p = 3..7
- question: Quelle écriture est égale à ${a}^{p} × {a}$ ?
- expect: choice
- answer: ${a}^{p+1}$
- wrong: ${a}^{p}$
- wrong: ${a^2}^{p}$
- wrong: ${a}^{2*p}$
- solution: ${a}$ s’écrit aussi ${a}^1$. On ajoute les exposants :
- solution: ${a}^{p} × {a}^1 = {a}^({p} + 1) = {a}^{p+1}$

## bi-su-03

- about: Augmenter d’un pourcentage
- sheet: modeliser
- draw: t = 5 | 10 | 20 | 25 | 30 ; p = 2..9
- let: q = 100*p
- question: Un prix de {q} € augmente de {t} %. Quel est le nouveau prix, en euros ?
- expect: number
- answer: {q + p*t}
- wrong: {q + t}
- wrong: {p*t}
- wrong: {q - p*t}
- solution: On calcule la hausse :
- solution: ${q} × {t}/100 = {p*t}$
- solution: On l’ajoute au prix :
- solution: ${q} + {p*t} = {q + p*t}$
- solution: On peut aussi multiplier directement par {dec: 1 + t/100}.

## bi-su-04

- about: Image par une fonction affine
- draw: a = -5..5 ; b = -9..9 ; k = 2..9
- where: abs(a) > 1 ; b ≠ 0
- question: Soit $f(x) = {a}x + {b}$. Pour quelle valeur de $x$ a-t-on $f(x) = {a*k + b}$ ?
- expect: number
- answer: {k}
- wrong: {-k}
- wrong: {a*(a*k+b) + b}
- wrong: {k + 1}
- solution: On résout l’équation :
- solution: ${a}x + {b} = {a*k + b}$
- solution: ${a}x = {a*k + b} - ({b}) = {a*k}$
- solution: $x = {a*k}/({a}) = {k}$

## bi-su-05

- about: Résoudre une inéquation
- draw: a = 2..6 ; b = 1..9 ; k = 2..8
- let: c = a*k + b
- question: Résolvez ${a}x + {b} > {c}$. Donnez un intervalle.
- expect: interval
- answer: ]{k} ; +∞[
- wrong: ]-∞ ; {k}[
- wrong: [{k} ; +∞[
- wrong: ]{c - b} ; +∞[
- solution: ${a}x > {c} - {b}$
- solution: ${a}x > {a*k}$
- solution: On divise par {a}, un nombre positif : $x > {k}$.
- solution: L’ensemble des solutions est $]{k} ; +∞[$.

## bi-su-06

- about: Remplacer une lettre par une expression
- draw: a = 2..7 ; b = -8..8
- where: b ≠ 0 ; a + b ≠ 0
- question: Développez et réduisez ${a}(n + 1) + {b}$.
- expect: sequence
- answer: {a}n + {a+b}
- wrong: {a}n + {1+b}
- wrong: {a}n + {b}
- wrong: {a+b}n + {a}
- solution: ${a}(n + 1) + {b} = {a}n + {a} + {b} = {a}n + {a+b}$
