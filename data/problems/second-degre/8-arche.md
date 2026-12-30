---
id: sd-pro-8
level: defis
skill: sd-pro
sheet: racines
draw: d = 4 | 6 | 8 ; t = 1 | 2
where: d*t ≤ 12
let: L = 2*d ; H = t*d ; a = -t/d ; w = d/2 ; v = 3*t*d/4
---

# L’arche du pont

L’arche d’un pont a la forme d’une parabole. Elle mesure ${L}$ m de large au niveau de l’eau et ${H}$ m de haut en son milieu. On place l’origine du repère au pied gauche de l’arche. La hauteur de l’arche, en mètres, à la distance $x$ de ce pied est $h(x)$.

## Question

- question: Quelles sont les racines de $h$ ?
- expect: set
- answer: 0 ; {L}
- wrong: {-d} ; {d}
- wrong: 0 ; {d}
- wrong: {-L} ; 0
- solution: L’arche touche l’eau à ses deux pieds, là où $h(x) = 0$.
- solution: Le pied gauche est à l’origine : $x = 0$.
- solution: Le pied droit est à ${L}$ m : $x = {L}$.
- solution: Les racines sont 0 et ${L}$.

## Question

- question: On écrit $h(x) = ax(x - {L})$. Que vaut $a$ ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {a/2}
- wrong: {H}
- hint: Utilisez le point le plus haut de l’arche.
- solution: Le sommet est au milieu des deux pieds :
- solution: $α = (0 + {L})/2 = {d}$
- solution: Sa hauteur est de ${H}$ m, donc $h({d}) = {H}$ :
- solution: $a × {d} × ({d} - {L}) = {H}$
- solution: $-{d^2}a = {H}$
- solution: $a = {H}/(-{d^2}) = {a}$

## Question

- question: Quelle est la hauteur de l’arche à ${w}$ m du pied gauche, en mètres ?
- expect: number
- answer: {v}
- wrong: {H/2}
- wrong: {H}
- wrong: {v/2}
- solution: On remplace $x$ par ${w}$ :
- solution: $h({w}) = {a} × {w} × ({w} - {L}) = {a} × {w} × ({w-L}) = {v}$
- solution: L’arche mesure ${v}$ m de haut à cet endroit.

## Question

- question: Un bateau rectangulaire de ${d}$ m de large passe au milieu de l’arche. Quelle hauteur ne doit-il pas dépasser, en mètres ?
- expect: number
- answer: {v}
- wrong: {H}
- wrong: {H/2}
- wrong: {v + 1}
- hint: À quelle distance du pied gauche est le bord gauche du bateau ?
- solution: Le bateau est centré sur $x = {d}$ et mesure ${d}$ m de large.
- solution: Son bord gauche est à ${d} - {d}/2 = {w}$ mètres du pied gauche.
- solution: Son bord droit est à ${d} + {d}/2 = {3*w}$ mètres.
- solution: Sur cette largeur, l’arche est la plus basse aux deux bords :
- solution: $h({w}) = h({3*w}) = {v}$
- solution: Le bateau ne doit pas dépasser ${v}$ m.
