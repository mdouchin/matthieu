---
id: va-prb-2
level: bases
skill: va-prb
sheet: extremums
draw: r = 1..3 ; d = 2 | 4 ; c = 5..20
where: r + d ≤ 6 ; z ≥ 2 ; y ≤ 42
let: s = r + d ; b = -3*(r + s)/2 ; m = 3*r*s ; q = s + 1 ; y = r^3 + b*r^2 + m*r + c ; z = s^3 + b*s^2 + m*s + c ; v = q^3 + b*q^2 + m*q + c
---

# La température de la serre

La température d’une serre, en °C, $x$ heures après minuit est $f(x) = x^3 + {b}x^2 + {m}x + {c}$, pour $x$ dans $[0 ; {q}]$. On admet que $f'(x) = 3(x - {r})(x - {s})$.

## Question

- question: Résolvez $f'(x) ≤ 0$.
- expect: interval
- answer: [{r} ; {s}]
- wrong: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: ]{r} ; {s}[
- wrong: [0 ; {r}]
- solution: Les racines du trinôme sont ${r}$ et ${s}$. Le coefficient 3 est positif : il est négatif entre les racines.
- solution: $S = [{r} ; {s}]$

## Question

- question: Quel est le sens de variation de la température entre ${r}$ h et ${s}$ h ?
- expect: choice
- answer: décroissante
- wrong: croissante
- wrong: constante
- solution: Sur $[{r} ; {s}]$, $f'(x)$ est négatif ou nul : la température baisse.

## Question

- question: Dressez le tableau de variations de $f$ sur $[0 ; {q}]$.
- expect: table
- answer: table: 0 ; {r} ; {s} ; {q} | + 0 - 0 + | {c} ↗ {y} ↘ {z} ↗ {v}
- wrong: table: 0 ; {r} ; {s} ; {q} | - 0 + 0 - | {c} ↘ {z - 5} ↗ {y} ↘ {v - 5}
- wrong: table: 0 ; {s} ; {q} | - 0 + | {c + 1} ↘ {z} ↗ {v}
- hint: Il faut quatre colonnes : les deux bornes et les deux racines.
- solution: On calcule les quatre images :
- solution: $f(0) = {c}$
- solution: $f({r}) = {r}^3 + ({b}) × {r}^2 + {m} × {r} + {c} = {y}$
- solution: $f({s}) = {s}^3 + ({b}) × {s}^2 + {m} × {s} + {c} = {z}$
- solution: $f({q}) = {q}^3 + ({b}) × {q}^2 + {m} × {q} + {c} = {v}$
- solution: table: 0 ; {r} ; {s} ; {q} | + 0 - 0 + | {c} ↗ {y} ↘ {z} ↗ {v}

## Question

- question: Comparez le minimum local et les valeurs aux bornes. Quelle est la température la plus basse, en °C ?
- expect: number
- answer: {min(c;z)}
- wrong: {max(c;z) + 1}
- wrong: {s + 30}
- wrong: {y + 2}
- hint: Lisez ces trois valeurs dans le tableau.
- solution: On compare $f(0) = {c}$ et $f({s}) = {z}$.
- solution: La plus petite valeur est ${min(c;z)}$ : c’est la température la plus basse.
