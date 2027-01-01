---
skill: au-lit
method: Un signe moins devant une parenthèse change tous les signes. Diviser par une fraction, c’est multiplier par son inverse.
---

# Règles du calcul littéral

## au-lit-01

- draw: a = 2..9 ; b = 2..9 ; s = -1 | 1
- question: Écrivez sans parenthèses $-({a}x + {s*b})$.
- expect: expanded
- answer: {-a}x + {-s*b}
- wrong: {-a}x + {s*b}
- wrong: {a}x + {-s*b}
- wrong: {a}x + {s*b}
- solution: Le signe moins change le signe des deux termes.

## au-lit-02

- draw: n = 2 | 4 | 5 | 10
- question: L’expression $x/{n}$ est égale à…
- expect: choice
- answer: ${dec: 1/n}x$
- wrong: ${n}x$
- wrong: ${n}/x$
- wrong: $x - {n}$
- solution: Diviser par ${n}$, c’est multiplier par $1/{n} = {dec: 1/n}$.

## au-lit-03

- draw: w = 1..3
- question: Simplifiez {if: w = 1 | $1/(1/a)$ | {if: w = 2 | $a/(b/c)$ | $(a/b)/c$}}.
- expect: choice
- answer: {if: w = 1 | $a$ | {if: w = 2 | $(a × c)/b$ | $a/(b × c)$}}
- wrong: {if: w = 1 | $1/a$ | {if: w = 2 | $a/(b × c)$ | $(a × c)/b$}}
- wrong: {if: w = 1 | $a^2$ | $(a × b)/c$}
- wrong: {if: w = 1 | $1$ | $c/(a × b)$}
- solution: {if: w = 1 | Diviser par $1/a$, c’est multiplier par $a$. | {if: w = 2 | Diviser par $b/c$, c’est multiplier par $c/b$. | Diviser par $c$, c’est multiplier par $1/c$.}}

## au-lit-04

- draw: a = 2..6 ; b = 2..6
- where: a + b ≠ a*b
- question: Simplifiez ${a}x × {b}x$.
- expect: choice
- answer: ${a*b}x^2$
- wrong: ${a + b}x^2$
- wrong: ${a*b}x$
- wrong: ${a + b}x$
- solution: On multiplie les nombres, et $x × x = x^2$.

## au-lit-05

- draw: a = 2..9 ; b = 2..9
- question: Pour $x ≠ 0$, l’expression ${a}/x + {b}/x^2$ est égale à…
- expect: choice
- answer: $({a}x + {b})/x^2$
- wrong: ${a + b}/x^2$
- wrong: ${a + b}/(x + x^2)$
- wrong: $({a} + {b}x)/x^2$
- solution: On écrit la première fraction avec le dénominateur $x^2$ : ${a}/x = ({a}x)/x^2$.
