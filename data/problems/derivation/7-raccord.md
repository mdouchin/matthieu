---
id: de-prb-7
level: defis
skill: de-prb
sheet: nombre-derive
draw: n = 2 | 4 | 6 | 8 ; s = 1 | 2 | 3 ; t = -3..0
let: a = (t - s)/(2*n) ; z = a*n^2 + s*n
---

# Le raccord de deux routes

Deux routes droites doivent être reliées par un virage en pente, sans cassure. Vu de côté, le raccord est la courbe de $f(x) = ax^2 + bx + c$ sur $[0 ; {n}]$. Il commence au point $(0 ; 0)$, avec la pente ${s}$. Il finit à l’abscisse ${n}$, avec la pente ${t}$.

## Question

- question: Pour éviter une cassure au départ, quelles conditions faut-il ?
- expect: choice
- answer: $f(0) = 0$ et $f'(0) = {s}$
- wrong: $f(0) = {s}$ et $f'(0) = 0$
- wrong: $f(0) = 0$ et $f({s}) = 0$
- wrong: $f'(0) = 0$ et $f'({s}) = 0$
- solution: La courbe doit partir du point $(0 ; 0)$ : $f(0) = 0$.
- solution: Sa tangente doit avoir la même pente que la route : $f'(0) = {s}$.

## Question

- question: Calculez $f'(x)$ en fonction de $a$ et $b$, puis utilisez la pente au départ. Que vaut $b$ ?
- expect: number
- answer: {s}
- wrong: 0
- wrong: {t}
- wrong: {-s}
- hint: $f'(x) = 2ax + b$.
- solution: On dérive en gardant les lettres $a$, $b$ et $c$ :
- solution: $f'(x) = 2ax + b$
- solution: Pour $x = 0$, il reste $f'(0) = b$. Donc $b = {s}$.
- solution: De même, $f(0) = c$, donc $c = 0$.

## Question

- question: Utilisez maintenant la pente à l’arrivée. Que vaut $a$ ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {2*a}
- wrong: {t}
- hint: Résolvez $f'({n}) = {t}$.
- solution: À l’arrivée, $f'({n}) = {t}$ :
- solution: $2a × {n} + {s} = {t}$
- solution: ${2*n}a = {t - s}$
- solution: $a = {t - s}/{2*n} = {a}$

## Question

- question: À quelle hauteur le raccord finit-il, pour $x = {n}$ ?
- expect: number
- answer: {z}
- wrong: {-z - 1}
- wrong: {s*n}
- wrong: {z + 2}
- solution: On remplace $a$, $b$ et $c$ :
- solution: $f({n}) = ({a}) × {n}^2 + {s} × {n} + 0 = {a*n^2} + {s*n} = {z}$
