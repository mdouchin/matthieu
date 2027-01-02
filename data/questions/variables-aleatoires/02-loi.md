---
skill: al-loi
sheet: al-loi
---

# Loi et tableau

## al-loi-01

- level: bases
- draw: x = -3..1 ; y = 2..4 ; z = 5..9 ; a = 1..6 ; b = 1..6
- where: a + b < 10 ; a ≠ b ; a + b ≠ 5
- figure: grid: $x_i$ ; {x} ; {y} ; {z} | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; ?
- question: Voici la loi de $X$. Calculez $P(X = {z})$.
- expect: number
- answer: {dec: 1 - (a + b)/10}
- wrong: {dec: (a + b)/10}
- wrong: {dec: abs(a - b)/10}
- wrong: {dec: 1 - a/10}
- hint: La somme des probabilités vaut 1.
- solution: La somme des probabilités vaut 1.
- solution: $P(X = {z}) = 1 - {dec: a/10} - {dec: b/10} = {dec: 1 - (a + b)/10}$

## al-loi-02

- level: bases
- draw: a = 1..6 ; b = 1..6 ; c = 1..6 ; d = 1..6 ; t = 0 | 1
- where: a + b + c + d = 10 ; a + b ≠ c + d ; a ≠ b ; c ≠ d
- figure: grid: $x_i$ ; 0 ; 1 ; 2 ; 3 | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10} ; {dec: d/10}
- question: Calculez ${if: t = 0 | P(X ≤ 1) | P(X ≥ 2)}$.
- expect: number
- answer: {if: t = 0 | {dec: (a + b)/10} | {dec: (c + d)/10}}
- wrong: {if: t = 0 | {dec: b/10} | {dec: c/10}}
- wrong: {if: t = 0 | {dec: a/10} | {dec: d/10}}
- wrong: {if: t = 0 | {dec: (c + d)/10} | {dec: (a + b)/10}}
- hint: Quelles valeurs de $X$ conviennent ?
- solution: Les valeurs qui conviennent sont {if: t = 0 | 0 et 1 | 2 et 3}.
- solution: {if: t = 0 | $P(X ≤ 1) = {dec: a/10} + {dec: b/10} = {dec: (a + b)/10}$ | $P(X ≥ 2) = {dec: c/10} + {dec: d/10} = {dec: (c + d)/10}$}

## al-loi-03

- level: bases
- draw: a = 1..6 ; b = 1..6 ; c = 1..6 ; t = 0 | 1
- where: a + b + c + t ≠ 10 ; (1 - t)*(a + b + c - 10) = 0 ; abs(a + b + c - 10) ≤ 2
- figure: grid: $x_i$ ; 1 ; 4 ; 9 | $p_i$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10}
- question: Ce tableau peut-il être la loi d’une variable aléatoire ?
- expect: choice
- answer: {if: a + b + c = 10 | oui | non, car la somme des probabilités n’est pas 1}
- wrong: {if: a + b + c = 10 | non, car la somme des probabilités n’est pas 1 | oui}
- wrong: non, car 9 est plus grand que 1
- hint: Ajoutez les probabilités.
- solution: ${dec: a/10} + {dec: b/10} + {dec: c/10} = {dec: (a + b + c)/10}$
- solution: {if: a + b + c = 10 | La somme vaut 1, et chaque probabilité est entre 0 et 1 : c’est une loi. | La somme n’est pas 1 : ce n’est pas une loi.} Les valeurs de $X$, elles, peuvent dépasser 1.

## al-loi-04

- level: methodes
- draw: a = 1..4 ; b = 1..4 ; c = 1..4
- where: a ≠ b ; b ≠ c ; a + b + c > 4
- figure: grid: $x_i$ ; 1 ; 2 ; 3 | $P(X = x_i)$ ; ${a}p$ ; ${b}p$ ; ${c}p$
- question: Voici la loi de $X$. Trouvez la valeur exacte de $p$.
- expect: number
- answer: {1/(a + b + c)}
- wrong: {a + b + c}
- wrong: {1/3}
- wrong: {1/(a*b*c + 2)}
- hint: La somme des probabilités vaut 1.
- solution: La somme des probabilités vaut 1 : ${a}p + {b}p + {c}p = 1$.
- solution: ${a + b + c}p = 1$
- solution: $p = {1/(a + b + c)}$

## al-loi-05

- level: methodes
- draw: a = 5..40 ; b = 5..30 ; c = 5..30
- where: a + b + c < 95 ; a ≠ b
- figure: grid: $x_i$ ; 0 ; 1 ; 2 ; 3 | $P(X = x_i)$ ; {dec: a/100} ; {dec: b/100} ; {dec: c/100} ; {dec: 1 - (a + b + c)/100}
- question: $X$ est le nombre de pannes d’une machine en un mois. Calculez la probabilité qu’il y ait au moins une panne.
- expect: number
- answer: {dec: 1 - a/100}
- wrong: {dec: b/100}
- wrong: {dec: a/100}
- wrong: {dec: 1 - (a + b)/100}
- hint: Passez par le contraire : aucune panne.
- solution: Le contraire de « au moins une panne » est « aucune panne ».
- solution: $P(X ≥ 1) = 1 - P(X = 0) = 1 - {dec: a/100} = {dec: 1 - a/100}$

## al-loi-06

- level: methodes
- draw: a = 1..8
- where: a ≠ 5
- figure: grid: $x_i$ ; 0 ; 5 ; 10 | $P(X = x_i)$ ; {dec: a/10} ; ? ; ?
- question: $P(X = 5)$ et $P(X = 10)$ sont égales. Calculez $P(X = 10)$.
- expect: number
- answer: {dec: (10 - a)/20}
- wrong: {dec: 1 - a/10}
- wrong: {dec: a/20}
- wrong: {dec: a/10}
- hint: On partage en deux ce qui reste.
- solution: Les deux probabilités inconnues font ensemble $1 - {dec: a/10} = {dec: 1 - a/10}$.
- solution: Elles sont égales : $P(X = 10) = {dec: 1 - a/10}/2 = {dec: (10 - a)/20}$.

## al-loi-07

- level: defis
- draw: m = 2..6 ; b = 1..5
- where: b < m
- let: a = m^2 - b*m
- figure: grid: $x_i$ ; 0 ; 1 | $P(X = x_i)$ ; ${a}p^2$ ; ${b}p$
- question: Voici la loi de $X$. Trouvez la valeur exacte de $p$.
- expect: number
- answer: {1/m}
- wrong: {1/(a + b)}
- wrong: {m}
- wrong: {-1/(m - b)}
- hint: Écrivez que la somme vaut 1, puis résolvez l’équation du second degré.
- solution: ${a}p^2 + {b}p = 1$, soit ${a}p^2 + {b}p - 1 = 0$.
- solution: $Δ = {b}^2 - 4 × {a} × (-1) = {b^2 + 4*a}$
- solution: $p = ({-b} + {2*m - b})/{2*a} = {1/m}$ ou $p = ({-b} - {2*m - b})/{2*a} = {-1/(m - b)}$.
- solution: Une probabilité est positive : $p = {1/m}$.

## al-loi-08

- level: defis
- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a + b + c = 10 ; b ≠ c ; a ≠ b
- figure: grid: $x_i$ ; 0 ; 1 ; 2 | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10}
- question: Sachant que $X ≥ 1$, quelle est la probabilité que $X = 2$ ? Donnez la valeur exacte.
- expect: number
- answer: {c/(b + c)}
- wrong: {dec: c/10}
- wrong: {b/(b + c)}
- wrong: {c/(a + c)}
- hint: Divisez $P(X = 2)$ par $P(X ≥ 1)$.
- solution: $P(X ≥ 1) = {dec: b/10} + {dec: c/10} = {dec: (b + c)/10}$
- solution: La probabilité cherchée est $P(X = 2)$ divisée par $P(X ≥ 1)$ : ${dec: c/10}/{dec: (b + c)/10} = {c/(b + c)}$.

## al-loi-09

- level: defis
- draw: n = 3..9
- question: $X$ prend les valeurs entières de 1 à {n}, et $P(X = i) = ci$, où $c$ est un nombre fixe. Calculez la valeur exacte de $P(X = {n})$.
- expect: number
- answer: {2/(n + 1)}
- wrong: {1/n}
- wrong: {2/(n*(n + 1))}
- wrong: {n/(n + 1)}
- hint: $1 + 2 + ⋯ + {n} = {n*(n + 1)/2}$. Trouvez d’abord $c$.
- solution: La somme des probabilités vaut 1 : $c(1 + 2 + ⋯ + {n}) = 1$.
- solution: $1 + 2 + ⋯ + {n} = ({n} × {n + 1})/2 = {n*(n + 1)/2}$, donc $c = {2/(n*(n + 1))}$.
- solution: $P(X = {n}) = {n} × {2/(n*(n + 1))} = {2/(n + 1)}$
