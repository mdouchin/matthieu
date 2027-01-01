---
skill: au-gin
method: Pour $f(x) < k$, on garde les abscisses des points de la courbe situés sous la droite $y = k$. Pour $f(x) > k$, ceux du dessus.
---

# Inéquation sur un graphique

## au-gin-01

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2 ; c = -4..4
- where: abs(k) ≤ 4 ; m ≠ 0
- let: k = c + s*d^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du second degré. Résolvez $f(x) {if: s > 0 | < | >} {k}$.
- expect: interval
- answer: ]{m - d} ; {m + d}[
- wrong: ]-∞ ; {m - d}[ ∪ ]{m + d} ; +∞[
- wrong: ]{-m - d} ; {-m + d}[
- wrong: [{m - d} ; {m + d}]
- solution: La courbe est {if: s > 0 | sous | au-dessus de} la droite $y = {k}$ entre ${m - d}$ et ${m + d}$.
- solution: L’inégalité est stricte : on exclut les bornes.

## au-gin-02

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2 ; c = -4..4
- where: abs(k) ≤ 4 ; m ≠ 0
- let: k = c + s*d^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du second degré, définie pour tout réel. Résolvez $f(x) {if: s > 0 | ≥ | ≤} {k}$.
- expect: interval
- answer: ]-∞ ; {m - d}] ∪ [{m + d} ; +∞[
- wrong: [{m - d} ; {m + d}]
- wrong: ]-∞ ; {-m - d}] ∪ [{-m + d} ; +∞[
- wrong: [{m + d} ; +∞[
- solution: La courbe est {if: s > 0 | au-dessus de | sous} la droite $y = {k}$ avant ${m - d}$ et après ${m + d}$.
- solution: L’inégalité est large : on garde les bornes.

## au-gin-03

- draw: s = -1 | 1 ; p = -4..0 ; g = 2 | 3 ; h = 2 | 3
- where: b ≤ 5
- let: q = p + g ; r = q + h ; a = p - 1 ; b = r + 1
- figure: curve: {s}(x - ({p}))(x - ({q}))(x - ({r}))/6 | x: -5..5 | y: -5..5 | on: {a}..{b} | numbers
- question: Voici la courbe d’une fonction $f$ définie sur $[{a} ; {b}]$. Résolvez $f(x) ≥ 0$.
- expect: interval
- answer: {if: s > 0 | [{p} ; {q}] ∪ [{r} ; {b}] | [{a} ; {p}] ∪ [{q} ; {r}]}
- wrong: {if: s > 0 | [{a} ; {p}] ∪ [{q} ; {r}] | [{p} ; {q}] ∪ [{r} ; {b}]}
- wrong: {if: s > 0 | ]{p} ; {q}[ ∪ ]{r} ; {b}[ | ]{a} ; {p}[ ∪ ]{q} ; {r}[}
- wrong: {if: s > 0 | [{p} ; {q}] ∪ [{r} ; +∞[ | ]-∞ ; {p}] ∪ [{q} ; {r}]}
- solution: On garde les abscisses où la courbe est au-dessus de l’axe horizontal, ou sur lui.
- solution: L’inégalité est large : on garde les bornes. On ne sort pas de $[{a} ; {b}]$, où la fonction est définie.
