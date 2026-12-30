---
id: va-prb-1
level: bases
skill: va-prb
sheet: etudier
draw: m = 2 | 3 ; n = 1 | 2
where: n*m ≤ 4
let: b = 2*n*m ; k = n*m^2 ; q = 2*m
figure: 'curve: -{n}x^2 + {b}x | x: -1..{q+1} | y: -1..{k+1}'
---

# Le saut

Une athlète saute au-dessus d’un obstacle. Sa hauteur, en décimètres, à $x$ mètres du départ est $f(x) = -{n}x^2 + {b}x$, pour $x$ dans $[0 ; {q}]$.

## Question

- question: Donnez $f'(x)$.
- expect: function
- answer: -{2*n}x + {b}
- wrong: -{n}x + {b}
- wrong: {2*n}x + {b}
- wrong: -{2*n}x
- solution: On dérive terme par terme :
- solution: $f'(x) = -{n} × 2x + {b} = -{2*n}x + {b}$

## Question

- question: Résolvez $f'(x) > 0$ sur $ℝ$.
- expect: interval
- answer: ]-∞ ; {m}[
- wrong: ]{m} ; +∞[
- wrong: ]-∞ ; {m}]
- wrong: ]-∞ ; {q}[
- hint: On divise par un nombre négatif : le sens change.
- solution: $-{2*n}x + {b} > 0$
- solution: $-{2*n}x > -{b}$
- solution: On divise par $-{2*n}$, négatif : le sens change.
- solution: $x < {m}$
- solution: $S = ]-∞ ; {m}[$

## Question

- question: Dressez le tableau de variations de $f$ sur $[0 ; {q}]$.
- expect: table
- answer: table: 0 ; {m} ; {q} | + 0 - | 0 ↗ {k} ↘ 0
- wrong: table: 0 ; {m} ; {q} | - 0 + | 0 ↘ {-k} ↗ 0
- wrong: table: 0 ; {m} ; {q} | + 0 - | 0 ↗ {m} ↘ 0
- wrong: table: 0 ; {q} | + | 0 ↗ {k}
- solution: $f'(x)$ est positif avant ${m}$, négatif après.
- solution: $f(0) = 0$
- solution: $f({m}) = -{n} × {m}^2 + {b} × {m} = -{n*m^2} + {b*m} = {k}$
- solution: $f({q}) = -{n} × {q}^2 + {b} × {q} = -{n*q^2} + {b*q} = 0$
- solution: table: 0 ; {m} ; {q} | + 0 - | 0 ↗ {k} ↘ 0

## Question

- question: Quelle hauteur maximale atteint-elle, en décimètres ?
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {2*k}
- wrong: {b}
- solution: On lit le maximum dans le tableau : $f({m}) = {k}$.
- solution: Elle monte à ${k}$ dm, à ${m}$ m du départ.
