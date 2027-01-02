---
id: al-prb-6
level: defis
skill: al-prb
sheet: al-esperance
draw: m = 10 | 20 | 30 | 40 ; c = 2..10 ; k = 2..6 ; u = 1..4
where: round((m + c)/2) = (m + c)/2 ; c < m/2 ; (m + c)/2 ≠ m/2 + u ; c ≠ m/2 - u
let: x = m/2 + u ; n = k*m ; o = (m + c)/2
---

# Le bon prix

Un artisan propose une lampe à {n} visiteurs d’un marché. Si le prix est $x$ euros, avec $x$ entre {c} et {m}, chaque visiteur achète la lampe avec la probabilité $({m} - x)/{m}$. Fabriquer une lampe coûte {c} €. On cherche le prix qui rapporte le plus.

## Question

- question: L’artisan fixe le prix à {x} €. Quel nombre moyen de lampes peut-il espérer vendre ?
- expect: number
- answer: {k*(m - x)}
- wrong: {k*x}
- wrong: {n}
- wrong: {m - x}
- hint: Multipliez la probabilité d’achat par le nombre de visiteurs.
- solution: Chaque visiteur achète avec la probabilité $({m} - {x})/{m} = {(m - x)/m}$.
- solution: En moyenne, il vend ${n} × {(m - x)/m} = {k*(m - x)}$ lampes.

## Question

- question: Pour un prix $x$, son bénéfice moyen est $f(x) = {k}(x - {c})({m} - x)$. Développez $f(x)$.
- expect: expanded
- answer: {-k}x^2 + {k*(m + c)}x - {k*m*c}
- wrong: {k}x^2 + {k*(m + c)}x - {k*m*c}
- wrong: {-k}x^2 + {k*(m - c)}x - {k*m*c}
- wrong: {-k}x^2 + {k*(m + c)}x + {k*m*c}
- hint: Développez d’abord $(x - {c})({m} - x)$.
- solution: $(x - {c})({m} - x) = {m}x - x^2 - {m*c} + {c}x = -x^2 + {m + c}x - {m*c}$
- solution: $f(x) = {-k}x^2 + {k*(m + c)}x - {k*m*c}$

## Question

- sheet: parabole
- question: $f$ est un trinôme du second degré. Pour quel prix $x$ le bénéfice moyen est-il le plus grand ?
- expect: number
- answer: {o}
- wrong: {m/2}
- wrong: {m + c}
- wrong: {m}
- hint: Le sommet est à égale distance des deux racines.
- solution: $f(x) = {k}(x - {c})({m} - x)$ s’annule en {c} et en {m}, et le coefficient de $x^2$ est négatif.
- solution: Le maximum est atteint au milieu des racines : $({c} + {m})/2 = {o}$.

## Question

- question: Quel est alors son bénéfice moyen, en euros ?
- expect: number
- answer: {k*(o - c)*(m - o)}
- wrong: {k*o*(m - o)}
- wrong: {(o - c)*(m - o)}
- wrong: {n*(o - c)}
- hint: Calculez $f({o})$.
- solution: $f({o}) = {k} × ({o} - {c}) × ({m} - {o}) = {k} × {o - c} × {m - o} = {k*(o - c)*(m - o)}$
