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
- solution: L’arche touche l’eau à ses deux pieds : à gauche pour $x = 0$, et à droite pour $x = {L}$.

## Question

- question: On écrit $h(x) = ax(x - {L})$. Que vaut $a$ ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {a/2}
- wrong: {H}
- hint: Utilisez le point le plus haut de l’arche.
- solution: Le sommet est au milieu, en $x = {d}$, et $h({d}) = {H}$. Or $h({d}) = a × {d} × (-{d}) = -{d^2}a$. Donc $a = -{H}/{d^2} = {a}$.

## Question

- question: Quelle est la hauteur de l’arche à ${w}$ m du pied gauche, en mètres ?
- expect: number
- answer: {v}
- wrong: {H/2}
- wrong: {H}
- wrong: {v/2}
- solution: $h({w}) = {a} × {w} × ({w} - {L}) = {v}$ m.

## Question

- question: Un bateau rectangulaire de ${d}$ m de large passe au milieu de l’arche. Quelle hauteur ne doit-il pas dépasser, en mètres ?
- expect: number
- answer: {v}
- wrong: {H}
- wrong: {H/2}
- wrong: {v + 1}
- hint: À quelle distance du pied gauche est le bord gauche du bateau ?
- solution: Le bateau occupe l’espace de $x = {w}$ à $x = {3*w}$. L’arche est la plus basse à ses bords, où elle mesure ${v}$ m : il ne doit pas dépasser cette hauteur.
