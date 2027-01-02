---
id: lo-prb-3
level: bases
skill: lo-prb
sheet: lo-operations
draw: g = 2 | 3 | 4 ; u = 2 | 3 ; n = 3..6
let: a = g*u ; b = g*(u + 1) ; m = g*u*(u + 1)
---

# Deux phares

Un phare rouge s’allume toutes les {a} secondes, un phare vert toutes les {b} secondes. Ils s’allument ensemble à l’instant 0. On note $R$ l’ensemble des instants, en secondes, où le rouge s’allume, et $V$ celui des instants où le vert s’allume, de 1 à {m*n}.

## Question

- question: À quel instant, après 0, s’allument-ils ensemble pour la première fois ?
- expect: number
- answer: {m}
- wrong: {a*b}
- wrong: {a + b}
- wrong: {b}
- hint: Cherchez le plus petit nombre qui est dans les deux tables.
- solution: On cherche le plus petit multiple commun à {a} et {b}.
- solution: ${m} = {a} × {m/a}$ et ${m} = {b} × {m/b}$. Aucun multiple de {b} plus petit que {m} n’est un multiple de {a}.

## Question

- question: Les instants de $R ∩ V$ sont les multiples du nombre trouvé à la question précédente. Calculez $Card(R ∩ V)$.
- expect: number
- answer: {n}
- wrong: {n + 1}
- wrong: {m*n/b}
- wrong: {m}
- hint: Combien de fois {m} dans {m*n} ?
- solution: Ce sont les multiples de {m}, de 1 à {m*n} :
- solution: ${m*n}/{m} = {n}$

## Question

- question: Combien d’instants y a-t-il dans $R$ ?
- expect: number
- answer: {m*n/a}
- wrong: {m*n/b}
- wrong: {m*n/a + 1}
- wrong: {m*n - a}
- hint: $R$ contient les multiples de {a}, de 1 à {m*n}.
- solution: ${m*n}/{a} = {m*n/a}$

## Question

- question: À combien d’instants voit-on *au moins* un phare s’allumer ?
- expect: number
- answer: {m*n/a + m*n/b - n}
- wrong: {m*n/a + m*n/b}
- wrong: {m*n/a + m*n/b - 2*n}
- wrong: {n}
- hint: Calculez d’abord $Card(V)$, puis le cardinal de la réunion.
- solution: $Card(V)$ se calcule de la même façon : ${m*n}/{b} = {m*n/b}$.
- solution: $Card(R ∪ V) = Card(R) + Card(V) - Card(R ∩ V)$
- solution: ${m*n/a} + {m*n/b} - {n} = {m*n/a + m*n/b - n}$
