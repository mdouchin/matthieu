---
skill: au-gsv
method: Au-dessus de l’axe des abscisses, la fonction est positive. Quand la courbe monte, la fonction est croissante.
---

# Signe et variations sur un graphique

## au-gsv-01

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2
- where: m ≠ 0
- figure: curve: {s}(x - ({m}))^2 + {-s*d^2} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe de $f$. Sur quel intervalle $f$ est-elle strictement {if: s > 0 | négative | positive} ?
- expect: interval
- answer: ]{m - d} ; {m + d}[
- wrong: ]-∞ ; {m - d}[ ∪ ]{m + d} ; +∞[
- wrong: ]{-m - d} ; {-m + d}[
- wrong: ]-∞ ; {m}[
- solution: La courbe est {if: s > 0 | sous | au-dessus de} l’axe des abscisses entre ${m - d}$ et ${m + d}$.

## au-gsv-02

- draw: s = -1 | 1 ; m = -3..3 ; c = -4..4
- where: m ≠ 0 ; c ≠ m
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du second degré, définie pour tout réel. Sur quel intervalle est-elle croissante ?
- expect: interval
- answer: {if: s > 0 | [{m} ; +∞[ | ]-∞ ; {m}]}
- wrong: {if: s > 0 | ]-∞ ; {m}] | [{m} ; +∞[}
- wrong: {if: s > 0 | [{c} ; +∞[ | ]-∞ ; {c}]}
- wrong: {if: s > 0 | [{-m} ; +∞[ | ]-∞ ; {-m}]}
- solution: La courbe change de sens à l’abscisse ${m}$. Elle monte {if: s > 0 | après | avant}.
- solution: Un intervalle de variation se lit sur l’axe des abscisses.

## au-gsv-03

- draw: s = -1 | 1 ; m = -3..3 ; c = -4..4
- where: m ≠ 0 ; c ≠ m
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction du second degré. Quel est son tableau de variations ?
- expect: choice
- answer: table: -∞ ; {m} ; +∞ | {if: s > 0 | ↘ {c} ↗ | ↗ {c} ↘}
- wrong: table: -∞ ; {m} ; +∞ | {if: s > 0 | ↗ {c} ↘ | ↘ {c} ↗}
- wrong: table: -∞ ; {c} ; +∞ | {if: s > 0 | ↘ {m} ↗ | ↗ {m} ↘}
- solution: Le sommet a pour abscisse ${m}$ et pour ordonnée ${c}$ : ${m}$ va sur la première ligne, ${c}$ sur la seconde.
- solution: La fonction est {if: s > 0 | décroissante, puis croissante | croissante, puis décroissante}.

## au-gsv-04

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2
- where: m ≠ 0
- figure: curve: {s}(x - ({m}))^2 + {-s*d^2} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du second degré. Quel est son tableau de signes ?
- expect: choice
- answer: signs: {m - d} ; {m + d} | f(x): {if: s > 0 | + 0 - 0 + | - 0 + 0 -}
- wrong: signs: {m - d} ; {m + d} | f(x): {if: s > 0 | - 0 + 0 - | + 0 - 0 +}
- wrong: signs: {-m - d} ; {-m + d} | f(x): {if: s > 0 | + 0 - 0 + | - 0 + 0 -}
- wrong: signs: {m - d} ; {m + d} | f(x): {if: s > 0 | - 0 - 0 + | + 0 + 0 -}
- solution: La courbe coupe l’axe horizontal en ${m - d}$ et en ${m + d}$.
- solution: Entre les deux, elle est {if: s > 0 | sous | au-dessus de} l’axe : la fonction y est {if: s > 0 | négative | positive}.
