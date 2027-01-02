---
id: gr-prb-7
level: defis
skill: gr-prb
sheet: gr-tangente
draw: m = -3..4 ; n = -3..4 ; s = 1..5 ; t = -5..5
where: m ≠ 0 ; n ≠ 0 ; t ≠ 0 ; abs(s) ≠ abs(t) ; m ≠ n ; t*(m + t) + s*(n + s) ≠ 0 ; m*t + n*s ≠ 0
---

# Un triangle dans un cercle

Dans un repère orthonormé, on donne $A({m + t} ; {n + s})$, $B({m + s} ; {n + t})$ et $C({m - s} ; {n - t})$. On étudie le triangle $ABC$, puis le cercle qui passe par ses trois sommets.

## Question

- sheet: ps-coordonnees
- question: Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: 0
- wrong: {2*(s^2 - t^2)}
- wrong: {-2*(s^2 - t^2)}
- wrong: {(s - t)*(s + t)}
- hint: Calculez d’abord les coordonnées des deux vecteurs.
- solution: $vec(AB)({s - t} ; {t - s})$ et $vec(AC)({-s - t} ; {-t - s})$.
- solution: ${s - t} × ({-s - t}) + ({t - s}) × ({-t - s}) = {t^2 - s^2} + ({s^2 - t^2}) = 0$
- solution: Le triangle $ABC$ est rectangle en $A$.

## Question

- question: $[BC]$ est un diamètre du cercle qui passe par $A$, $B$ et $C$. Calculez les coordonnées de son centre $Ω$.
- expect: point
- answer: ({m} ; {n})
- wrong: ({2*m} ; {2*n})
- wrong: ({s} ; {t})
- wrong: ({n} ; {m})
- hint: C’est le milieu de $[BC]$.
- solution: Le triangle est rectangle en $A$ : $A$ est bien sur le cercle de diamètre $[BC]$. Le centre est le milieu de $[BC]$.
- solution: $x = ({m + s} + ({m - s}))/2 = {m}$
- solution: $y = ({n + t} + ({n - t}))/2 = {n}$. Le centre est $Ω({m} ; {n})$.

## Question

- sheet: gr-cercle
- question: Donnez une équation de ce cercle.
- expect: equation
- answer: (x - {m})^2 + (y - {n})^2 = {s^2 + t^2}
- wrong: (x - {m})^2 + (y - {n})^2 = {4*s^2 + 4*t^2}
- wrong: (x - {-m})^2 + (y - {-n})^2 = {s^2 + t^2}
- wrong: (x - {m})^2 + (y - {n})^2 = {(s + abs(t))^2}
- hint: $r^2 = ΩA^2$.
- solution: $vec(ΩA)({t} ; {s})$, donc $r^2 = ({t})^2 + {s}^2 = {s^2 + t^2}$.
- solution: $(x - {m})^2 + (y - {n})^2 = {s^2 + t^2}$

## Question

- question: Donnez une équation de la tangente à ce cercle au point $A$.
- expect: equation
- answer: {t}x + {s}y + {-t*(m + t) - s*(n + s)} = 0
- wrong: {t}x + {s}y + {-t*m - s*n} = 0
- wrong: {-s}x + {t}y + {s*(m + t) - t*(n + s)} = 0
- wrong: {t}x + {s}y + {t*(m + t) + s*(n + s)} = 0
- hint: $vec(ΩA)$ est normal à la tangente.
- solution: $vec(ΩA)({t} ; {s})$ est normal à la tangente : ${t}x + {s}y + c = 0$.
- solution: Avec $A$ : ${t} × ({m + t}) + {s} × ({n + s}) + c = 0$, donc $c = {-t*(m + t) - s*(n + s)}$.
- solution: ${t}x + {s}y + {-t*(m + t) - s*(n + s)} = 0$

## Question

- sheet: gr-cartesienne
- question: Cette tangente coupe l’axe des abscisses en un point. Quelle est son abscisse ?
- expect: number
- answer: {(t*(m + t) + s*(n + s))/t}
- wrong: {-(t*(m + t) + s*(n + s))/t}
- wrong: {(t*(m + t) + s*(n + s))/s}
- wrong: {m + t}
- hint: Sur l’axe des abscisses, $y = 0$.
- solution: Avec $y = 0$ : ${t}x + ({-t*(m + t) - s*(n + s)}) = 0$, donc ${t}x = {t*(m + t) + s*(n + s)}$.
- solution: $x = {(t*(m + t) + s*(n + s))/t}$
