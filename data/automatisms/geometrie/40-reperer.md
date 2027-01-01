---
skill: au-rep
method: On cherche d’abord combien vaut une graduation. Dans un repère, l’abscisse se lit en premier, sur l’axe horizontal.
---

# Se repérer

## au-rep-01

- draw: n = 2 | 4 | 5 | 10 ; k = -19..19
- where: abs(k) < 2*n ; gcd(k;n) = 1
- figure: axis: -2..2 | parts: {n} | point: {k/n}
- question: Quelle est l’abscisse du point $M$ ?
- expect: number
- answer: {dec: k/n}
- wrong: {dec: -k/n}
- wrong: {dec: (k + 1)/n}
- wrong: {dec: k/n + 1}
- solution: Une unité est partagée en ${n}$ : chaque graduation vaut ${dec: 1/n}$.
- solution: ${k} × {dec: 1/n} = {dec: k/n}$

## au-rep-02

- draw: a = -4..4 ; b = -4..4
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- figure: curve: 99 | x: -5..5 | y: -5..5 | points: ({a} ; {b})
- question: Quelles sont les coordonnées du point marqué ?
- expect: choice
- answer: $({a} ; {b})$
- wrong: $({b} ; {a})$
- wrong: $({-a} ; {b})$
- wrong: $({a} ; {-b})$
- solution: L’abscisse se lit sur l’axe horizontal : ${a}$. L’ordonnée se lit sur l’axe vertical : ${b}$.
