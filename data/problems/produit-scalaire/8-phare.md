---
id: ps-prb-8
level: defis
skill: ps-prb
sheet: ps-cercle
draw: r = 3..6 ; d = 1..2 ; k = 1..3
let: h = r + d
---

# Voir la plage sous un angle droit

Une plage est un segment $[AB]$ de longueur {2*r}, en centaines de mètres. Un nageur $M$ est en mer. On note $I$ le milieu de $[AB]$. On se place dans le repère orthonormé d’origine $I$, avec $A({-r} ; 0)$ et $B({r} ; 0)$.

## Question

- question: Le nageur est à la distance $MI = {h}$ du point $I$. Calculez $vec(MA) • vec(MB)$.
- expect: number
- answer: {h^2 - r^2}
- wrong: {h^2 - 4*r^2}
- wrong: {h^2 + r^2}
- wrong: {r^2 - h^2}
- hint: $vec(MA) • vec(MB) = MI^2 - AB^2/4$.
- solution: $vec(MA) • vec(MB) = {h}^2 - {2*r}^2/4 = {h^2} - {r^2} = {h^2 - r^2}$

## Question

- question: Il voit la plage sous un angle droit quand $angle(AMB) = 90°$. À quelle distance de $I$ doit-il se trouver ?
- expect: number
- answer: {r}
- wrong: {2*r}
- wrong: {r^2}
- wrong: {h}
- hint: Le produit scalaire doit être nul.
- solution: $MI^2 - {r^2} = 0$, donc $MI = {r}$ : il est sur le cercle de diamètre $[AB]$.

## Question

- sheet: ps-coordonnees
- question: Il nage maintenant face au milieu de la plage : $M(0 ; {h})$. Calculez $vec(MA) • vec(MB)$ avec les coordonnées.
- expect: number
- answer: {h^2 - r^2}
- wrong: {h^2 + r^2}
- wrong: {-h^2 - r^2}
- wrong: {h - r}
- hint: $vec(MA)({-r} ; {-h})$ et $vec(MB)({r} ; {-h})$.
- solution: $vec(MA)({-r} ; {-h})$ et $vec(MB)({r} ; {-h})$.
- solution: ${-r} × {r} + ({-h}) × ({-h}) = {-r^2} + {h^2} = {h^2 - r^2}$. On retrouve le premier résultat, car $MI = {h}$.

## Question

- sheet: ps-angle
- question: Toujours pour $M(0 ; {h})$, calculez la valeur exacte de $cos(angle(AMB))$.
- expect: number
- answer: {(h^2 - r^2)/(h^2 + r^2)}
- wrong: {(r^2 - h^2)/(h^2 + r^2)}
- wrong: {(h^2 - r^2)/(2*r*h)}
- wrong: {r/h}
- hint: $MA = MB$, donc $MA × MB = MA^2$.
- solution: $MA = MB$, donc $MA × MB = MA^2 = {r^2} + {h^2} = {r^2 + h^2}$.
- solution: $cos(angle(AMB)) = {(h^2 - r^2)/(h^2 + r^2)}$

## Question

- question: Un bateau $N$ vérifie $vec(NA) • vec(NB) = {(r + k)^2 - r^2}$. À quelle distance de $I$ se trouve-t-il ?
- expect: number
- answer: {r + k}
- wrong: {(r + k)^2}
- wrong: {k}
- wrong: {r}
- hint: Écrivez $NI^2$ en fonction du produit scalaire.
- solution: $NI^2 = {(r + k)^2 - r^2} + {r^2} = {(r + k)^2}$
- solution: $NI = {r + k}$
