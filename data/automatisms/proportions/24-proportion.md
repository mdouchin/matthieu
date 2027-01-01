---
skill: au-prc
method: Prendre 20 % d’un nombre, c’est le multiplier par $0,2$. Pour 10 %, on divise par $10$ ; pour 25 %, par $4$.
---

# Calculer une proportion

## au-prc-01

- draw: t = 5 | 10 | 15 | 20 | 25 | 30 | 40 | 60 | 75 ; n = 40 | 60 | 80 | 120 | 200 | 300 | 600
- where: v = round(v) ; t < n
- let: v = n*t/100
- question: Combien font {t} % de {n} ?
- expect: number
- answer: {v}
- wrong: {n - v}
- wrong: {10*v}
- wrong: {n - t}
- solution: ${dec: t/100} × {n} = {v}$

## au-prc-02

- draw: t = 5 | 10 | 20 | 25 | 30 | 40 | 60 | 75 ; n = 20 | 40 | 60 | 80 | 120 | 200 | 300
- where: v = round(v)
- let: v = n*t/100
- question: {v} élèves sur {n} sont demi-pensionnaires. Quel pourcentage cela fait-il ?
- expect: percent
- answer: {t} %
- wrong: {v} %
- wrong: {100 - t} %
- wrong: {round(100*v/(n - v))} %
- solution: ${v}/{n} = {dec: t/100}$
- solution: Cela fait ${t} %$.

## au-prc-03

- draw: d = 3 | 4 | 5 | 6 | 7 | 8 ; n = 2..7 ; k = 2..12
- where: n < d ; gcd(n;d) = 1 ; k ≠ n
- question: Calculez les ${n}/{d}$ de ${d*k}$.
- expect: number
- answer: {n*k}
- wrong: {k}
- wrong: {d*k - n}
- wrong: {n*d*k}
- solution: On divise par ${d}$, puis on multiplie par ${n}$ :
- solution: ${n}/{d} × {d*k} = {n} × {k} = {n*k}$

## au-prc-04

- draw: a = 10 | 20 | 30 | 40 | 50 | 60 | 80 ; b = 10 | 20 | 30 | 40 | 50 | 70
- where: a ≠ b
- question: {b} % des élèves sont externes, et {a} % des externes viennent à vélo. Quel pourcentage des élèves sont externes et viennent à vélo ?
- expect: percent
- answer: {a*b/100} %
- wrong: {a + b} %
- wrong: {dec: a*b/1000} %
- wrong: {abs(a - b)} %
- solution: On multiplie les proportions :
- solution: ${dec: a/100} × {dec: b/100} = {dec: a*b/10000}$
- solution: Cela fait {a*b/100} %.

## au-prc-05

- draw: a = 1..7 ; b = 3..12 ; k = 5 | 10 | 12 | 20
- where: a < b ; gcd(a;b) = 1 ; 2*a ≠ b
- question: Un club compte {b*k} adhérents, dont {a*k} mineurs. Quelle est la proportion de mineurs ? Donnez une fraction.
- expect: number
- answer: {a/b}
- wrong: {a/(b - a)}
- wrong: {(b - a)/b}
- wrong: {b/a}
- solution: On divise la partie par le tout, puis on simplifie :
- solution: ${a*k}/{b*k} = {a/b}$

## au-prc-06

- draw: n = 100 | 200 | 300 ; m = 100 | 200 | 300 ; a = 10 | 20 | 30 | 40 ; b = 10 | 20 | 30 | 40
- where: n ≠ m ; a ≠ b ; t = round(t)
- let: t = (n*a + m*b)/(n + m)
- question: Une salle reçoit {n} adultes et {m} enfants. {a} % des adultes et {b} % des enfants ont un abonnement. Quel pourcentage du public est abonné ?
- expect: percent
- answer: {t} %
- wrong: {(a + b)/2} %
- wrong: {a + b} %
- wrong: {dec: a*b/100} %
- solution: On compte les abonnés : {n*a/100} adultes et {m*b/100} enfants, soit {(n*a + m*b)/100} personnes sur {n + m}.
- solution: ${(n*a + m*b)/100}/{n + m} = {dec: t/100}$
- solution: On ne fait pas la moyenne des deux pourcentages : les groupes n’ont pas le même effectif.

## au-prc-07

- draw: a = 20 | 25 | 30 | 40 | 60 ; b = 20 | 25 | 30 | 40 | 60 ; n = 20 | 40 | 60 ; m = 100 | 200
- where: p = round(p) ; q = round(q) ; a ≠ b
- let: p = n*a/100 ; q = m*b/100
- question: Dans l’équipe A, {p} tirs sur {n} sont réussis. Dans l’équipe B, {q} tirs sur {m} sont réussis. Quelle équipe a la meilleure réussite ?
- expect: choice
- answer: {if: a > b | L’équipe A, avec {a} % | L’équipe B, avec {b} %}
- wrong: {if: a > b | L’équipe B, avec {b} % | L’équipe A, avec {a} %}
- wrong: {if: p > q | L’équipe A, car elle réussit plus de tirs | L’équipe B, car elle réussit plus de tirs}
- wrong: Les deux sont à égalité
- solution: ${p}/{n} = {dec: a/100}$ et ${q}/{m} = {dec: b/100}$.
- solution: On compare des proportions, pas des nombres de tirs.
