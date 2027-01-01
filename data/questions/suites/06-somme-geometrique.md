---
skill: su-sge
sheet: somme-geometrique
---

# Somme géométrique

## su-sge-01

- level: bases
- draw: q = 2 | 3 ; n = 4..9
- where: q^n < 3000
- question: Calculez $1 + {q} + {q}^2 + ⋯ + {q}^{n}$.
- expect: number
- answer: {(q^(n+1) - 1)/(q-1)}
- wrong: {(q^n - 1)/(q-1)}
- wrong: {q^(n+1)}
- wrong: {q^n + 1}
- hint: $1 + q + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$.
- solution: On utilise la formule, avec $q = {q}$ et $n = {n}$ :
- solution: $(1 - {q}^{n+1})/(1 - {q}) = ({q}^{n+1} - 1)/({q} - 1) = {q^(n+1) - 1}/{q-1} = {(q^(n+1) - 1)/(q-1)}$

## su-sge-02

- level: bases
- draw: q = 3..9 ; n = 8..30
- question: Quelle formule donne $1 + {q} + {q}^2 + ⋯ + {q}^{n}$ ?
- expect: choice
- answer: $({q}^{n+1} - 1)/{q-1}$
- wrong: $({q}^{n} - 1)/{q-1}$
- wrong: $({q}^{n+1} - 1)/{q}$
- wrong: $({n+1} × {q}^{n})/2$
- hint: L’exposant est le nombre de termes.
- solution: De ${q}^0$ à ${q}^{n}$, il y a {n+1} termes : l’exposant est {n+1}.
- solution: La formule est $({q}^{n+1} - 1)/({q} - 1) = ({q}^{n+1} - 1)/{q-1}$.

## su-sge-03

- level: bases
- draw: a = 2..9 ; q = 2 | 3 ; n = 3..5
- let: s = (q^(n+1) - 1)/(q-1)
- question: Soit $u$ la suite géométrique avec $u_0 = {a}$ et $q = {q}$. Calculez $u_0 + u_1 + ⋯ + u_{n}$.
- expect: number
- answer: {a*s}
- wrong: {s}
- wrong: {a*q^n}
- wrong: {a*(q^n - 1)/(q-1)}
- hint: Mettez $u_0$ en facteur.
- solution: De $u_0$ à $u_{n}$, il y a {n+1} termes. On met $u_0 = {a}$ en facteur :
- solution: ${a} × ({q}^{n+1} - 1)/({q} - 1) = {a} × {s} = {a*s}$

## su-sge-04

- level: methodes
- draw: q = 2 | 3 | 4 | 5 ; n = 3..6
- where: q^n < 140
- let: s = (q - 1/q^n)/(q-1)
- question: Calculez $1 + 1/{q} + ⋯ + (1/{q})^{n}$. Donnez une fraction.
- expect: number
- answer: {s}
- wrong: {(q - q/q^n)/(q-1)}
- wrong: {1 - 1/q^(n+1)}
- wrong: {1 + n/q}
- hint: La raison est $1/{q}$. Diviser par $1 - 1/{q}$, c’est multiplier par son inverse.
- solution: La raison est $1/{q}$, et il y a {n+1} termes :
- solution: $S = (1 - (1/{q})^{n+1})/(1 - 1/{q})$
- solution: En bas, $1 - 1/{q} = {q-1}/{q}$. Diviser par ce nombre, c’est multiplier par ${q/(q-1)}$ :
- solution: $S = (1 - 1/{q^(n+1)}) × {q/(q-1)} = {q^(n+1) - 1}/{q^(n+1)} × {q/(q-1)} = {s}$

## su-sge-05

- level: methodes
- draw: q = 2 | 3 ; p = 2..4 ; n = 5..8
- where: q^n < 2500
- let: k = n - p + 1 ; s = (q^k - 1)/(q-1)
- question: Calculez ${q}^{p} + {q}^{p+1} + ⋯ + {q}^{n}$.
- expect: number
- answer: {q^p * s}
- wrong: {s}
- wrong: {(q^(n+1) - 1)/(q-1)}
- wrong: {q^p * (q^(k-1) - 1)/(q-1)}
- hint: Quel est le premier terme ? Combien y a-t-il de termes ?
- solution: Le premier terme est ${q}^{p} = {q^p}$. Il y a ${n} - {p} + 1 = {k}$ termes :
- solution: ${q^p} × ({q}^{k} - 1)/({q} - 1) = {q^p} × {s} = {q^p * s}$

## su-sge-06

- level: methodes
- draw: a = 2..9 ; q = 2 | 3 ; n = 4..6
- let: s = (q^n - 1)/(q-1)
- question: Soit $u$ la suite géométrique avec $u_1 = {a}$ et $q = {q}$. Calculez $u_1 + u_2 + ⋯ + u_{n}$.
- expect: number
- answer: {a*s}
- wrong: {a*(q^(n+1) - 1)/(q-1)}
- wrong: {a*q^(n-1)}
- wrong: {s}
- hint: La somme commence à $u_1$ : comptez les termes.
- solution: De $u_1$ à $u_{n}$, il y a {n} termes. Le premier est {a} :
- solution: ${a} × ({q}^{n} - 1)/({q} - 1) = {a} × {s} = {a*s}$

## su-sge-07

- level: defis
- draw: a = 2..9
- question: Soit $u_n = {a} × 2^n$. Exprimez $S_n = u_0 + u_1 + ⋯ + u_n$ en fonction de $n$.
- expect: sequence
- answer: {a}(2^(n+1) - 1)
- wrong: {a}(2^n - 1)
- wrong: {a} × 2^(n+1) - 1
- wrong: {a}(1 - 2^(n+1))
- hint: Il y a $n + 1$ termes, et le premier est {a}.
- solution: C’est une suite géométrique de raison 2. Il y a $n + 1$ termes, et le premier est $u_0 = {a}$ :
- solution: $S_n = {a} × (2^(n+1) - 1)/(2 - 1) = {a}(2^(n+1) - 1)$

## su-sge-08

- level: defis
- draw: a = 1..5 ; n = 8..12
- question: Le 1er jour, on met {a} centime{if: a > 1 | s} dans une boîte. Chaque jour, on en met deux fois plus que la veille. Combien de centimes y a-t-il en tout après le {n}e jour ?
- expect: number
- answer: {a*(2^n - 1)}
- wrong: {a*2^(n-1)}
- wrong: {a*(2^(n+1) - 1)}
- wrong: {2*a*n}
- hint: On cherche une somme de {n} termes.
- solution: Les sommes mises chaque jour forment une suite géométrique de raison 2. Le premier terme est {a}, et il y a {n} termes :
- solution: ${a} × (2^{n} - 1)/(2 - 1) = {a} × {2^n - 1} = {a*(2^n - 1)}$
