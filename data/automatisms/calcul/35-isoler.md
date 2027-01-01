---
skill: au-iso
method: On traite les autres lettres comme des nombres : on fait la même opération des deux côtés, jusqu’à ce que la variable soit seule.
---

# Isoler une variable

## au-iso-01

- question: Le poids vérifie $P = m × g$. Exprimez $m$.
- expect: choice
- answer: $m = P/g$
- wrong: $m = g/P$
- wrong: $m = P - g$
- wrong: $m = P × g$
- solution: On divise les deux côtés par $g$.

## au-iso-02

- question: La vitesse vérifie $v = d/t$. Exprimez $t$.
- expect: choice
- answer: $t = d/v$
- wrong: $t = v/d$
- wrong: $t = v × d$
- wrong: $t = d - v$
- solution: On multiplie par $t$ : $v × t = d$. Puis on divise par $v$.

## au-iso-03

- draw: w = 1 | 2
- question: On sait que $y = ax + b$, avec $a ≠ 0$. Exprimez {if: w = 1 | $x$ | $b$}.
- expect: choice
- answer: {if: w = 1 | $x = (y - b)/a$ | $b = y - ax$}
- wrong: {if: w = 1 | $x = y/a - b$ | $b = y + ax$}
- wrong: {if: w = 1 | $x = (y + b)/a$ | $b = y/(ax)$}
- wrong: {if: w = 1 | $x = a(y - b)$ | $b = ax - y$}
- solution: {if: w = 1 | On soustrait $b$, puis on divise par $a$. | On soustrait $ax$ des deux côtés.}

## au-iso-04

- question: Le périmètre d’un rectangle est $P = 2(a + b)$. Exprimez $a$.
- expect: choice
- answer: $a = P/2 - b$
- wrong: $a = P - 2b$
- wrong: $a = (P - b)/2$
- wrong: $a = P/2 + b$
- solution: On divise par $2$ : $P/2 = a + b$. Puis on soustrait $b$.

## au-iso-05

- question: L’aire d’un disque est $A = πr^2$. Exprimez $r$.
- expect: choice
- answer: $r = √(A/π)$
- wrong: $r = A/(2π)$
- wrong: $r = √A/π$
- wrong: $r = (A/π)^2$
- solution: On divise par $π$ : $r^2 = A/π$. Comme $r$ est positif, on prend la racine carrée.

## au-iso-06

- question: L’énergie cinétique vérifie $E = 1/2 m v^2$. Exprimez la vitesse $v$.
- expect: choice
- answer: $v = √((2E)/m)$
- wrong: $v = (2E)/m$
- wrong: $v = √(E/(2m))$
- wrong: $v = √(m/(2E))$
- solution: On multiplie par $2$, puis on divise par $m$ : $v^2 = (2E)/m$.
- solution: Une vitesse est positive : on prend la racine carrée.

## au-iso-07

- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- question: On sait que $t = ({a}x + {b})/c$, avec $c ≠ 0$. Exprimez $x$.
- expect: choice
- answer: $x = (ct - {b})/{a}$
- wrong: $x = (ct + {b})/{a}$
- wrong: $x = (t - {b})/({a}c)$
- wrong: $x = (ct)/{a} - {b}$
- solution: On multiplie par $c$ : $ct = {a}x + {b}$.
- solution: On soustrait ${b}$, puis on divise tout par ${a}$.
