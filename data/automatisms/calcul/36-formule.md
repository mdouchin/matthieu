---
skill: au-for
method: On remplace chaque lettre par sa valeur, entre parenthèses si elle est négative : $(-3)^2 = 9$.
---

# Calculer avec une formule

## au-for-01

- draw: a = -2 | -1 | 1 | 2 | 3 ; b = -5..5 ; c = -6..6 ; v = -4..-1
- where: b ≠ 0 ; c ≠ 0
- question: On donne $f(x) = {a}x^2 + {b}x + {c}$. Calculez $f({v})$.
- expect: number
- answer: {a*v^2 + b*v + c}
- wrong: {-a*v^2 + b*v + c}
- wrong: {a*v^2 - b*v + c}
- wrong: {2*a*v + b*v + c}
- solution: ${a} × ({v})^2 + ({b}) × ({v}) + ({c}) = {a*v^2 + b*v + c}$

## au-for-02

- draw: m = 2 | 4 | 6 | 10 | 20 ; v = 2..10
- question: L’énergie cinétique est $E = 1/2 m v^2$. Calculez $E$, en joules, pour $m = {m}$ kg et $v = {v}$ m/s.
- expect: number
- answer: {m*v^2/2}
- wrong: {m*v^2}
- wrong: {m*v}
- wrong: {(m*v)^2/2}
- solution: Seule la vitesse est au carré :
- solution: $1/2 × {m} × {v}^2 = {m*v^2/2}$

## au-for-03

- draw: c = -10 | 5 | 10 | 15 | 20 | 25 | 30 | 40 | 100
- question: La formule $F = 1,8 × C + 32$ donne la température en degrés Fahrenheit. Combien valent {c} °C ?
- expect: number
- answer: {dec: 18/10*c + 32}
- wrong: {dec: 18/10*(c + 32)}
- wrong: {c + 32}
- wrong: {dec: 18/10*c}
- solution: $1,8 × ({c}) + 32 = {dec: 18/10*c + 32}$

## au-for-04

- draw: a = -5..5 ; b = -5..5 ; v = -4..4
- where: a ≠ b ; a + v ≠ 0 ; b + v ≠ 0 ; a ≠ 0 ; b ≠ 0 ; v ≠ 0
- question: On donne $f(x) = (x + {a})/(x + {b})$. Calculez $f({v})$.
- expect: number
- answer: {(a + v)/(b + v)}
- wrong: {(b + v)/(a + v)}
- wrong: {a/b}
- wrong: {(a - v)/(b + v)}
- solution: Le numérateur vaut ${v} + ({a}) = {a + v}$, et le dénominateur ${v} + ({b}) = {b + v}$.
- solution: $f({v}) = {(a + v)/(b + v)}$

## au-for-05

- draw: n = 2..9
- question: On donne $f(x) = 1/x$. Quelle phrase est vraie ?
- expect: choice
- answer: ${n}$ est l’antécédent de $1/{n}$
- wrong: L’image de ${n}$ est ${-n}$
- wrong: ${-n}$ est l’antécédent de ${n}$
- wrong: L’image de $1/{n}$ est $-1/{n}$
- solution: $f({n}) = 1/{n}$ : l’image de ${n}$ est $1/{n}$, donc ${n}$ est l’antécédent de $1/{n}$.
