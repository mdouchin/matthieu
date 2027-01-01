---
skill: au-afi
method: Une fonction affine s’écrit $f(x) = ax + b$. Elle est linéaire si $b = 0$. Sa représentation graphique est une droite.
---

# Reconnaitre une fonction affine

## au-afi-01

- draw: a = 2..7 ; b = 1..9
- question: Laquelle de ces fonctions est affine ?
- expect: choice
- answer: $f(x) = {b} - {a}x$
- wrong: $f(x) = {a}x^2 + {b}$
- wrong: $f(x) = {a}/x + {b}$
- wrong: $f(x) = √x + {b}$
- solution: $f(x) = {-a}x + {b}$ est de la forme $ax + b$.

## au-afi-02

- draw: a = 2..7 ; b = 1..9
- question: Laquelle de ces fonctions est linéaire ?
- expect: choice
- answer: $f(x) = {-a}x$
- wrong: $f(x) = {a}x + {b}$
- wrong: $f(x) = {a}x^2$
- wrong: $f(x) = {a}/x$
- solution: Une fonction linéaire s’écrit $f(x) = ax$ : sa droite passe par l’origine.

## au-afi-03

- draw: a = 2..9 ; b = 1..9
- where: a ≠ b
- question: On donne $f(x) = {b} - {a}x$. Quel est le coefficient directeur de sa droite ?
- expect: number
- answer: {-a}
- wrong: {a}
- wrong: {b}
- wrong: {-b}
- solution: C’est le nombre qui multiplie $x$ : $f(x) = {-a}x + {b}$.

## au-afi-04

- draw: a = 2..7 ; b = 1..9 ; d = 2..9
- where: gcd(a;d) = 1 ; gcd(b;d) = 1
- question: On donne $f(x) = ({a}x + {b})/{d}$. Quelle phrase est vraie ?
- expect: choice
- answer: $f$ est affine, de coefficient directeur ${a/d}$
- wrong: $f$ est affine, de coefficient directeur ${a}$
- wrong: $f$ est linéaire
- wrong: $f$ n’est pas affine, à cause de la fraction
- solution: On sépare la fraction : $f(x) = {a}/{d} x + {b}/{d}$.
- solution: C’est bien la forme $ax + b$, avec $b ≠ 0$.

## au-afi-05

- draw: d = 2..9
- question: On donne $f(x) = x/{d}$. Quelle phrase est vraie ?
- expect: choice
- answer: $f$ est linéaire, de coefficient directeur $1/{d}$
- wrong: $f$ est linéaire, de coefficient directeur ${d}$
- wrong: $f$ est affine, mais pas linéaire
- wrong: $f$ n’est ni linéaire, ni affine
- solution: $x/{d} = 1/{d} × x$ : c’est la forme $ax$. Une fonction linéaire est aussi affine, avec $b = 0$.
