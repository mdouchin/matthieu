---
skill: au-ine
method: Quand on multiplie ou divise par un nombre négatif, l’inégalité change de sens.
---

# Inéquation du premier degré

## au-ine-01

- draw: a = -6..6 ; r = -6..6 ; b = -9..9
- where: abs(a) > 1 ; b ≠ 0 ; r ≠ 0
- question: Résolvez l’inéquation ${a}x + {b} < {a*r + b}$.
- expect: interval
- answer: {if: a > 0 | ]-∞ ; {r}[ | ]{r} ; +∞[}
- wrong: {if: a > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}
- wrong: {if: a > 0 | ]-∞ ; {-r}[ | ]{-r} ; +∞[}
- wrong: {if: a > 0 | ]{-r} ; +∞[ | ]-∞ ; {-r}[}
- solution: ${a}x < {a*r}$
- solution: On divise par ${a}$, qui est {if: a > 0 | positif : l’inégalité garde son sens, $x < {r}$ | négatif : l’inégalité change de sens, $x > {r}$}.

## au-ine-02

- draw: a = 2..9 ; r = -6..6
- where: r ≠ 0
- question: Résolvez l’inéquation ${-a}x ≥ {-a*r}$.
- expect: interval
- answer: ]-∞ ; {r}]
- wrong: [{r} ; +∞[
- wrong: ]-∞ ; {r}[
- wrong: ]-∞ ; {-r}]
- solution: On divise par ${-a}$, qui est négatif : l’inégalité change de sens.
- solution: $x ≤ {r}$

## au-ine-03

- draw: a = 2..7 ; b = -9..9
- where: b ≠ 0 ; gcd(a;b) = 1
- question: Résolvez l’inéquation ${a}x + {b} ≤ 0$.
- expect: interval
- answer: ]-∞ ; {-b/a}]
- wrong: ]-∞ ; {b/a}]
- wrong: [{-b/a} ; +∞[
- wrong: ]-∞ ; {-a/b}]
- solution: ${a}x ≤ {-b}$
- solution: On divise par ${a}$, qui est positif : $x ≤ {-b/a}$.

## au-ine-04

- draw: a = 1..6 ; c = 2..8 ; r = -5..5 ; b = -9..9
- where: a < c ; r ≠ 0 ; b ≠ 0 ; d ≠ 0
- let: d = (a - c)*r + b
- question: Résolvez l’inéquation ${a}x + {b} > {c}x + {d}$.
- expect: interval
- answer: ]-∞ ; {r}[
- wrong: ]{r} ; +∞[
- wrong: ]-∞ ; {-r}[
- wrong: ]-∞ ; {r}]
- solution: On regroupe les $x$ : ${a - c}x > {d - b}$.
- solution: On divise par ${a - c}$, qui est négatif : l’inégalité change de sens, et $x < {r}$.
