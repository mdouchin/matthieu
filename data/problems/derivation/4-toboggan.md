---
id: de-prb-4
level: methodes
skill: de-prb
sheet: tangente
draw: k = 1/4 | 1/2 | 1 ; n = 2 | 4 | 6
where: k*n^2 ≤ 9 ; k*n^2 ≥ 2
let: H = k*n^2 ; b = 2*k*n
figure: 'curve: {k}(x - {n})^2 | x: -1..{n + 1} | y: -1..{H + 1} | points: (0 ; {H}) ({n} ; 0)'
---

# Le toboggan

Le profil d’un toboggan est la courbe de $f(x) = {k}(x - {n})^2$ sur $[0 ; {n}]$, où $x$ et $f(x)$ sont en mètres.

## Question

- question: Quelle est la hauteur du départ, pour $x = 0$, en mètres ?
- expect: number
- answer: {H}
- wrong: {k*n}
- wrong: {n}
- wrong: {H + 1}
- solution: $f(0) = {k} × (0 - {n})^2 = {k} × {n^2} = {H}$
- solution: Le départ est à ${H}$ m de haut.

## Question

- question: Développez $f(x)$, puis donnez $f'(x)$.
- expect: function
- answer: {2*k}x - {b}
- wrong: {2*k}x + {b}
- wrong: {k}x - {b}
- wrong: {2*k}x
- hint: $(x - m)^2 = x^2 - 2mx + m^2$.
- solution: On développe :
- solution: $f(x) = {k}(x^2 - {2*n}x + {n^2}) = {k}x^2 - {b}x + {H}$
- solution: On dérive terme par terme :
- solution: $f'(x) = {k} × 2x - {b} = {2*k}x - {b}$

## Question

- question: Donnez l’équation réduite de la tangente au point de départ, d’abscisse 0.
- expect: line
- answer: -{b}x + {H}
- wrong: {b}x + {H}
- wrong: -{b}x
- wrong: {H}x - {b}
- solution: $f(0) = {H}$ et $f'(0) = -{b}$.
- solution: On remplace dans $y = f(a) + f'(a)(x - a)$, avec $a = 0$ :
- solution: $y = {H} - {b}(x - 0) = -{b}x + {H}$

## Question

- question: Quelle est la pente du toboggan à l’arrivée, pour $x = {n}$ ?
- expect: number
- answer: 0
- wrong: {-b}
- wrong: {b}
- wrong: 1
- solution: $f'({n}) = {2*k} × {n} - {b} = {b} - {b} = 0$
- solution: La tangente est horizontale : on arrive au sol en douceur.
