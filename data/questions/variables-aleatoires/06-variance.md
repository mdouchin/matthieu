---
skill: al-var
sheet: al-variance
---

# Variance, écart type

## al-var-01

- level: bases
- draw: m = 2..8 ; d = 1..5 ; p = 1..4
- where: m ≠ d
- figure: grid: $x_i$ ; {m - d} ; {m} ; {m + d} | $P(X = x_i)$ ; {dec: p/10} ; {dec: 1 - p/5} ; {dec: p/10}
- question: On sait que $E(X) = {m}$. Calculez la variance $V(X)$.
- expect: number
- answer: {dec: p*d^2/5}
- wrong: {dec: p*d/5}
- wrong: {2*d^2}
- wrong: {dec: p*d^2/10}
- hint: Calculez le carré de l’écart entre chaque valeur et {m}.
- solution: Les écarts à l’espérance sont ${-d}$, 0 et {d}. Leurs carrés sont {d^2}, 0 et {d^2}.
- solution: $V(X) = {d^2} × {dec: p/10} + 0 × {dec: 1 - p/5} + {d^2} × {dec: p/10} = {dec: p*d^2/5}$

## al-var-02

- level: bases
- draw: k = 2..60
- where: k ≠ 4
- question: On donne $V(X) = {k}$. Calculez la valeur exacte de l’écart type $σ(X)$.
- expect: number
- answer: {root: k}
- wrong: {k^2}
- wrong: {k/2}
- wrong: {2*k}
- hint: L’écart type est la racine carrée de la variance.
- solution: $σ(X) = √(V(X)) = √{k}{if: isSquare(k) = 1 | = {root: k} | }$

## al-var-03

- level: bases
- draw: a = 1..2 ; b = 3..4 ; t = 0 | 1
- figure: group: law: {5 - a} 1/4 ; 5 1/2 ; {5 + a} 1/4 | x: 0..10 | small => Loi de $X$ // law: {5 - b} 1/4 ; 5 1/2 ; {5 + b} 1/4 | x: 0..10 | small => Loi de $Y$
- question: Ces deux lois ont la même espérance. Laquelle a {if: t = 0 | le plus grand | le plus petit} écart type ?
- expect: choice
- answer: {if: t = 0 | celle de $Y$ | celle de $X$}
- wrong: {if: t = 0 | celle de $X$ | celle de $Y$}
- wrong: elles ont le même écart type
- hint: L’écart type mesure l’étalement des valeurs.
- solution: Les deux lois ont pour espérance 5, et les mêmes probabilités.
- solution: Les valeurs de $Y$ sont plus loin de 5 que celles de $X$ : son écart type est plus grand. {if: t = 0 | C’est donc $Y$. | C’est donc $X$ qui a le plus petit.}

## al-var-04

- level: methodes
- draw: x = -4..3 ; d = 2..8 ; p = 1..4
- where: x ≠ 0 ; x + d ≠ 0
- let: y = x + d ; e = x + p*d/10
- question: $X$ vaut {y} avec la probabilité {dec: p/10}, et ${x}$ avec la probabilité {dec: 1 - p/10}. Calculez la variance $V(X)$.
- expect: number
- answer: {dec: d^2*p*(10 - p)/100}
- wrong: {dec: d*p*(10 - p)/100}
- wrong: {dec: d^2*p/10}
- wrong: {dec: e}
- hint: Calculez d’abord l’espérance.
- solution: $E(X) = {y} × {dec: p/10} + ({x}) × {dec: 1 - p/10} = {dec: e}$
- solution: $V(X) = ({y} - ({dec: e}))^2 × {dec: p/10} + ({x} - ({dec: e}))^2 × {dec: 1 - p/10}$
- solution: $V(X) = {dec: (d - p*d/10)^2} × {dec: p/10} + {dec: (p*d/10)^2} × {dec: 1 - p/10} = {dec: d^2*p*(10 - p)/100}$

## al-var-05

- level: methodes
- draw: m = -3..6 ; d = 1..6
- where: m ≠ 0 ; m ≠ d ; m + d ≠ 0
- figure: grid: $x_i$ ; {m - d} ; {m} ; {m + d} | $P(X = x_i)$ ; $1/4$ ; $1/2$ ; $1/4$
- question: Calculez la valeur exacte de l’écart type $σ(X)$.
- expect: number
- answer: {root: d^2/2}
- wrong: {d^2/2}
- wrong: {d}
- wrong: {d/2}
- hint: La loi est symétrique : son espérance est au centre.
- solution: La loi est symétrique : $E(X) = {m}$.
- solution: $V(X) = {d^2} × 1/4 + 0 × 1/2 + {d^2} × 1/4 = {d^2/2}$
- solution: $σ(X) = √({d^2/2}) = {root: d^2/2}$

## al-var-06

- level: methodes
- draw: v = 1..9 ; a = -5..5 ; b = 1..9
- where: abs(a) > 1 ; a*v + b ≠ a^2*v
- question: On donne $V(X) = {v}$. Calculez $V({a}X + {b})$.
- expect: number
- answer: {a^2*v}
- wrong: {a*v}
- wrong: {a^2*v + b}
- wrong: {a*v + b}
- hint: Ajouter un nombre ne change pas la variance.
- solution: $V(aX + b) = a^2V(X)$ : ajouter {b} décale la loi sans l’étaler.
- solution: $V({a}X + {b}) = ({a})^2 × {v} = {a^2*v}$

## al-var-07

- level: defis
- draw: p = 1..4 ; s = 1..9
- let: v = 2*p*s^2
- figure: grid: $x_i$ ; $-a$ ; 0 ; $a$ | $P(X = x_i)$ ; {dec: p/10} ; {dec: 1 - p/5} ; {dec: p/10}
- question: $a$ est un nombre positif. On sait que $V(X) = {dec: v/10}$. Que vaut $a$ ?
- expect: number
- answer: {s}
- wrong: {s^2}
- wrong: {2*s}
- wrong: {dec: v/10}
- hint: L’espérance est nulle, par symétrie. Écrivez $V(X)$ en fonction de $a$.
- solution: La loi est symétrique : $E(X) = 0$.
- solution: $V(X) = a^2 × {dec: p/10} + 0 + a^2 × {dec: p/10} = {dec: p/5}a^2$
- solution: ${dec: p/5}a^2 = {dec: v/10}$, donc $a^2 = {s^2}$.
- solution: $a$ est positif : $a = {s}$.

## al-var-08

- level: defis
- draw: n = 3..7
- where: n ≠ 4
- question: On tire au hasard un entier de 1 à {n}, et $X$ est cet entier. Calculez la valeur exacte de la variance $V(X)$.
- expect: number
- answer: {(n^2 - 1)/12}
- wrong: {(n + 1)/2}
- wrong: {(n^2 - 1)/6}
- wrong: {n^2/12}
- hint: L’espérance est au centre : {(n + 1)/2}.
- solution: Par symétrie, $E(X) = {(n + 1)/2}$.
- solution: La somme des carrés des écarts, de $(1 - {(n + 1)/2})^2$ à $({n} - {(n + 1)/2})^2$, vaut {n*(n^2 - 1)/12}.
- solution: Chaque entier a la probabilité $1/{n}$ : $V(X) = {n*(n^2 - 1)/12} × 1/{n} = {(n^2 - 1)/12}$.

## al-var-09

- level: defis
- draw: s = 2..6 ; a = 2..5 ; b = 1..20
- question: Les notes d’une classe ont pour écart type {s}. On multiplie toutes les notes par {a}, puis on ajoute {b}. Quel est le nouvel écart type ?
- expect: number
- answer: {a*s}
- wrong: {a*s + b}
- wrong: {a^2*s}
- wrong: {s}
- hint: $V(aX + b) = a^2V(X)$. Prenez la racine carrée.
- solution: $V({a}X + {b}) = {a^2}V(X) = {a^2} × {s^2} = {a^2*s^2}$
- solution: $σ({a}X + {b}) = √{a^2*s^2} = {a*s}$
