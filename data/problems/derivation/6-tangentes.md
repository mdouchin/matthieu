---
id: de-prb-6
level: defis
skill: de-prb
sheet: tangente
draw: r = -4..2 ; d = 2 | 4 | 6
where: r ≠ 0 ; r + d ≠ 0 ; r + d ≤ 5 ; 2*r + d ≠ 0
let: s = r + d ; p = (r + s)/2 ; q = r*s
---

# Deux tangentes par un point

On cherche les tangentes à la courbe de $f(x) = x^2$ qui passent par le point $A({p} ; {q})$. On note $a$ l’abscisse du point de contact.

## Question

- question: Quelle est l’équation de la tangente au point d’abscisse $a$ ?
- expect: choice
- answer: $y = 2ax - a^2$
- wrong: $y = 2ax + a^2$
- wrong: $y = ax - a^2$
- wrong: $y = 2xa^2 - a$
- hint: $f(a) = a^2$ et $f'(a) = 2a$.
- solution: $f(a) = a^2$ et $f'(a) = 2a$.
- solution: On remplace dans la formule, puis on développe :
- solution: $y = a^2 + 2a(x - a) = a^2 + 2ax - 2a^2 = 2ax - a^2$

## Question

- question: La tangente passe par $A({p} ; {q})$ : ses coordonnées vérifient l’équation de la tangente. Quelle équation $a$ vérifie-t-il ?
- expect: choice
- answer: $a^2 - {2*p}a + {q} = 0$
- wrong: $a^2 + {2*p}a + {q} = 0$
- wrong: $a^2 - {2*p}a - {q} = 0$
- wrong: $a^2 - {p}a + {q} = 0$
- solution: On remplace $x$ par ${p}$ et $y$ par ${q}$ :
- solution: ${q} = 2a × ({p}) - a^2$
- solution: On ramène tout dans le même membre :
- solution: $a^2 - {2*p}a + {q} = 0$

## Question

- question: Résolvez cette équation.
- expect: set
- answer: {r} ; {s}
- wrong: {-r} ; {-s}
- wrong: {p}
- wrong: {r - 1} ; {s + 1}
- solution: $Δ = b^2 - 4ac = ({-2*p})^2 - 4 × 1 × ({q}) = {4*p^2 - 4*q}$
- solution: $√Δ = √{4*p^2 - 4*q} = {d}$
- solution: $x_1 = ({2*p} - {d})/2 = {r}$
- solution: $x_2 = ({2*p} + {d})/2 = {s}$
- solution: Il y a deux tangentes, aux abscisses ${r}$ et ${s}$.

## Question

- question: Donnez l’équation réduite de la tangente au point d’abscisse ${s}$.
- expect: line
- answer: {2*s}x - {s^2}
- wrong: {2*s}x + {s^2}
- wrong: {s}x - {s^2}
- wrong: {2*r}x - {r^2}
- solution: On remplace $a$ par ${s}$ dans $y = 2ax - a^2$ :
- solution: $y = {2*s}x - {s^2}$
- solution: On vérifie qu’elle passe par A :
- solution: ${2*s} × ({p}) - {s^2} = {q}$
