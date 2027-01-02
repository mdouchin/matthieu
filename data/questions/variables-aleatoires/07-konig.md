---
skill: al-kon
sheet: al-konig
---

# König-Huygens

## al-kon-01

- level: bases
- draw: e = -6..8 ; v = 1..20
- where: e ≠ 0 ; abs(e) ≠ 1
- question: On donne $E(X) = {e}$ et $E(X^2) = {e^2 + v}$. Calculez la variance $V(X)$.
- expect: number
- answer: {v}
- wrong: {e^2 + v - e}
- wrong: {-v}
- wrong: {2*e^2 + v}
- hint: La moyenne des carrés, moins le carré de la moyenne.
- solution: $V(X) = E(X^2) - (E(X))^2 = {e^2 + v} - ({e})^2 = {e^2 + v} - {e^2} = {v}$

## al-kon-02

- level: bases
- draw: x = -4..-1 ; y = 1..3 ; z = 4..6 ; a = 1..8 ; b = 1..8
- where: a + b < 10
- let: c = 10 - a - b
- figure: grid: $x_i$ ; {x} ; {y} ; {z} | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10}
- question: Calculez $E(X^2)$.
- expect: number
- answer: {dec: (x^2*a + y^2*b + z^2*c)/10}
- wrong: {dec: (x*a + y*b + z*c)/10}
- wrong: {dec: (x*a + y*b + z*c)^2/100}
- wrong: {dec: (y^2*b + z^2*c - x^2*a)/10}
- hint: On met les valeurs au carré, pas les probabilités.
- solution: Les carrés des valeurs sont {x^2}, {y^2} et {z^2}.
- solution: $E(X^2) = {x^2} × {dec: a/10} + {y^2} × {dec: b/10} + {z^2} × {dec: c/10} = {dec: (x^2*a + y^2*b + z^2*c)/10}$

## al-kon-03

- level: bases
- draw: e = -6..8 ; v = 1..12
- where: e ≠ 0 ; abs(e) ≠ 1 ; e^2 ≠ v
- question: On donne $E(X) = {e}$ et $V(X) = {v}$. Calculez $E(X^2)$.
- expect: number
- answer: {e^2 + v}
- wrong: {e^2}
- wrong: {v - e^2}
- wrong: {e + v}
- hint: $E(X^2) = V(X) + (E(X))^2$.
- solution: $V(X) = E(X^2) - (E(X))^2$, donc $E(X^2) = V(X) + (E(X))^2$.
- solution: $E(X^2) = {v} + ({e})^2 = {v} + {e^2} = {e^2 + v}$

## al-kon-04

- level: methodes
- draw: y = 1..3 ; z = 4..6 ; a = 1..8 ; b = 1..8
- where: a + b < 10
- let: c = 10 - a - b ; e = y*b + z*c ; f = y^2*b + z^2*c
- figure: grid: $x_i$ ; 0 ; {y} ; {z} | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10}
- question: Calculez la variance $V(X)$.
- expect: number
- answer: {dec: f/10 - e^2/100}
- wrong: {dec: f/10}
- wrong: {dec: f/10 - e/10}
- wrong: {dec: e^2/100}
- hint: Calculez $E(X)$, puis $E(X^2)$.
- solution: $E(X) = {y} × {dec: b/10} + {z} × {dec: c/10} = {dec: e/10}$
- solution: $E(X^2) = {y^2} × {dec: b/10} + {z^2} × {dec: c/10} = {dec: f/10}$
- solution: $V(X) = {dec: f/10} - {dec: e/10}^2 = {dec: f/10} - {dec: e^2/100} = {dec: f/10 - e^2/100}$

## al-kon-05

- level: methodes
- draw: e = -6..8 ; s = 2..7
- where: e ≠ 0 ; abs(e) ≠ 1
- question: On donne $E(X) = {e}$ et $E(X^2) = {e^2 + s^2}$. Calculez l’écart type $σ(X)$.
- expect: number
- answer: {s}
- wrong: {s^2}
- wrong: {root: e^2 + s^2}
- wrong: {e^2 + s^2 - abs(e)}
- hint: Calculez la variance, puis sa racine carrée.
- solution: $V(X) = {e^2 + s^2} - ({e})^2 = {s^2}$
- solution: $σ(X) = √{s^2} = {s}$

## al-kon-06

- level: methodes
- draw: e = 2..9 ; v = 1..12
- where: v ≠ e
- question: $X$ ne prend que des valeurs positives. On donne $V(X) = {v}$ et $E(X^2) = {e^2 + v}$. Calculez $E(X)$.
- expect: number
- answer: {e}
- wrong: {e^2}
- wrong: {-e}
- wrong: {e^2 + 2*v}
- hint: Calculez d’abord $(E(X))^2$.
- solution: $(E(X))^2 = E(X^2) - V(X) = {e^2 + v} - {v} = {e^2}$
- solution: $X$ est positive, donc $E(X)$ aussi : $E(X) = √{e^2} = {e}$.

## al-kon-07

- level: defis
- draw: a = 1..9
- where: a ≠ 5
- question: $X$ vaut 1 avec la probabilité $p$, et 0 sinon. On sait que $V(X) = {dec: a*(10 - a)/100}$. Quelles sont les valeurs possibles de $p$ ?
- expect: set
- answer: {dec: a/10} ; {dec: 1 - a/10}
- wrong: {dec: a/10}
- wrong: {dec: a*(10 - a)/100}
- wrong: 0 ; 1
- hint: $E(X) = p$ et $E(X^2) = p$.
- solution: $E(X) = p$ et $E(X^2) = p$, donc $V(X) = p - p^2$.
- solution: $p - p^2 = {dec: a*(10 - a)/100}$, soit $p^2 - p + {dec: a*(10 - a)/100} = 0$.
- solution: $Δ = 1 - 4 × {dec: a*(10 - a)/100} = {dec: (10 - 2*a)^2/100}$
- solution: $p = {dec: min(a;10 - a)/10}$ ou $p = {dec: max(a;10 - a)/10}$

## al-kon-08

- level: defis
- draw: e = 2..8 ; v = 1..9 ; c = 1..9
- where: c ≠ e
- question: On donne $E(X) = {e}$ et $V(X) = {v}$. Calculez $E((X - {c})^2)$.
- expect: number
- answer: {v + (e - c)^2}
- wrong: {(e - c)^2}
- wrong: {v}
- wrong: {v + e^2 - c^2}
- hint: Développez $(X - {c})^2$, puis utilisez la linéarité.
- solution: $E(X^2) = {v} + {e}^2 = {v + e^2}$
- solution: $(X - {c})^2 = X^2 - {2*c}X + {c^2}$
- solution: $E((X - {c})^2) = {v + e^2} - {2*c} × {e} + {c^2} = {v + (e - c)^2}$

## al-kon-09

- level: defis
- draw: a = 2..9 ; k = 2..5
- question: $X$ vaut ${a*k}$ avec la probabilité $1/{k}$, et 0 sinon. Calculez la variance $V(X)$.
- expect: number
- answer: {a^2*(k - 1)}
- wrong: {a^2*k}
- wrong: {a}
- wrong: {a*k - a^2}
- hint: Calculez $E(X)$ et $E(X^2)$.
- solution: $E(X) = {a*k} × 1/{k} = {a}$
- solution: $E(X^2) = {a*k}^2 × 1/{k} = {a^2*k}$
- solution: $V(X) = {a^2*k} - {a}^2 = {a^2*(k - 1)}$
