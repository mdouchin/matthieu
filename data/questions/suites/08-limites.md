---
skill: su-lim
sheet: limite
---

# Limites

## su-lim-01

- level: bases
- draw: a = -6..6 ; b = -9..9
- where: abs(a) > 1 ; b ≠ 0
- question: Quelle est la limite de la suite $u_n = {b} + {a}n$ ?
- expect: choice
- answer: {if: a > 0 | $+∞$ | $-∞$}
- wrong: {if: a > 0 | $-∞$ | $+∞$}
- wrong: ${b}$
- wrong: 0
- hint: Que devient ${a}n$ quand $n$ vaut 1000 ? 1 000 000 ?
- solution: {if: a > 0 | On ajoute {a} à chaque étape : les termes dépassent tout nombre. | On retire {-a} à chaque étape : les termes descendent sous tout nombre.}
- solution: La limite est {if: a > 0 | $+∞$ | $-∞$}.

## su-lim-02

- level: bases
- draw: a = 2..9 ; b = -9..9
- where: b ≠ 0
- question: Quelle est la limite de la suite $u_n = {b} + {a}/n$, définie pour $n ≥ 1$ ?
- expect: number
- answer: {b}
- wrong: {a+b}
- wrong: 0
- wrong: {a}
- hint: Que devient ${a}/n$ quand $n$ est très grand ?
- solution: Quand $n$ est très grand, ${a}/n$ se rapproche de 0.
- solution: Donc $u_n$ se rapproche de ${b}$.

## su-lim-03

- level: bases
- draw: a = 2..9 ; q = 1..9 ; b = -9..9
- where: b ≠ 0
- question: Quelle est la limite de la suite $u_n = {b} + {a} × {dec: q/10}^n$ ?
- expect: number
- answer: {b}
- wrong: {a+b}
- wrong: 0
- wrong: {a}
- hint: Que devient ${dec: q/10}^n$ quand $n$ est très grand ?
- solution: {dec: q/10} est entre 0 et 1, donc ${dec: q/10}^n$ se rapproche de 0.
- solution: ${a} × {dec: q/10}^n$ se rapproche aussi de 0. Donc $u_n$ se rapproche de ${b}$.

## su-lim-04

- level: methodes
- draw: a = -9..9 ; q = 2 | 3 | 4 | 5
- where: abs(a) > 1
- question: Quelle est la limite de la suite $u_n = {a} × {q}^n$ ?
- expect: choice
- answer: {if: a > 0 | $+∞$ | $-∞$}
- wrong: {if: a > 0 | $-∞$ | $+∞$}
- wrong: 0
- wrong: ${a}$
- hint: Trouvez la limite de ${q}^n$, puis regardez le signe de ${a}$.
- solution: ${q}^n$ a pour limite $+∞$, car {q} est plus grand que 1.
- solution: {if: a > 0 | On multiplie par {a}, un nombre positif : la limite est $+∞$. | On multiplie par $-{-a}$, un nombre négatif : la limite est $-∞$.}

## su-lim-05

- level: methodes
- draw: b = 2..9 ; a = 1..9 ; s = 1 | -1
- question: On a calculé $u_10 = {dec: b + s*a/10}$, $u_100 = {dec: b + s*a/100}$ et $u_1000 = {dec: b + s*a/1000}$. Quelle limite peut-on conjecturer ?
- expect: number
- answer: {b}
- wrong: 0
- wrong: {dec: b + s*a/1000}
- wrong: {b + s}
- hint: De quel nombre entier ces termes se rapprochent-ils ?
- solution: L’écart avec {b} est {dec: a/10}, puis {dec: a/100}, puis {dec: a/1000} : il se rapproche de 0.
- solution: On conjecture que la limite est {b}.

## su-lim-06

- level: methodes
- draw: a = 2..9 ; b = 1..9
- question: Quelle est la limite de la suite $u_n = ({a}n + {b})/n$, définie pour $n ≥ 1$ ?
- expect: number
- answer: {a}
- wrong: {a+b}
- wrong: {b}
- wrong: 0
- hint: Séparez en deux fractions.
- solution: On divise chaque terme du haut par $n$ :
- solution: $u_n = ({a}n)/n + {b}/n = {a} + {b}/n$
- solution: ${b}/n$ se rapproche de 0, donc la limite est {a}.

## su-lim-07

- level: defis
- draw: a = 2..9 ; b = 1..9
- where: b ≠ a
- question: Quelle est la limite de la suite $u_n = {b} + {a} × (-1)^n$ ?
- expect: choice
- answer: elle n’a pas de limite
- wrong: ${b}$
- wrong: $+∞$
- wrong: ${b+a}$
- hint: Calculez $u_0$, $u_1$, $u_2$ et $u_3$.
- solution: $(-1)^n$ vaut 1 si $n$ est pair, et $-1$ si $n$ est impair.
- solution: Les termes valent ${b+a}$, ${b-a}$, ${b+a}$, ${b-a}$… Ils ne se rapprochent pas d’un seul nombre : la suite n’a pas de limite.

## su-lim-08

- level: defis
- draw: q = 2..5 ; a = 1..6
- where: a*q/(q-1) = round(a*q/(q-1))
- question: On pose $S_n = {a}(1 + 1/{q} + ⋯ + (1/{q})^n)$. Quelle est la limite de $S_n$ ?
- expect: number
- answer: {a*q/(q-1)}
- wrong: {a}
- wrong: 0
- wrong: {a*q}
- hint: Écrivez la somme avec la formule, puis trouvez la limite de $(1/{q})^(n+1)$.
- solution: C’est une somme géométrique, de raison $1/{q}$ :
- solution: $S_n = {a} × (1 - (1/{q})^(n+1))/(1 - 1/{q})$
- solution: Comme $1/{q}$ est entre 0 et 1, $(1/{q})^(n+1)$ se rapproche de 0. La limite est :
- solution: ${a} × 1/(1 - 1/{q}) = {a} × {q/(q-1)} = {a*q/(q-1)}$
