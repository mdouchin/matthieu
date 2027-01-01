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

- question: Les deux pieds de l’arche sont au niveau de l’eau. Quelles sont les solutions de $h(x) = 0$ ?
- expect: set
- answer: 0 ; {L}
- wrong: {-d} ; {d}
- wrong: 0 ; {d}
- wrong: {-L} ; 0
- solution: L’arche touche l’eau à ses deux pieds, là où $h(x) = 0$.
- solution: Le pied gauche est à l’origine : $x = 0$.
- solution: Le pied droit est à ${L}$ m : $x = {L}$.
- solution: Les solutions sont 0 et ${L}$.

## Question

- question: Le point le plus haut est au milieu des deux pieds. Quelle est son abscisse ?
- expect: number
- answer: {d}
- wrong: {L}
- wrong: {-d}
- wrong: {d/2}
- solution: C’est la moyenne des abscisses des deux pieds :
- solution: $(0 + {L})/2 = {d}$

## Question

- question: On écrit $h(x) = ax(x - {L})$. Calculez $a$, en utilisant le point le plus haut de l’arche.
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {a/2}
- wrong: {H}
- hint: Remplacez $x$ par l’abscisse de ce point, et $h(x)$ par ${H}$.
- solution: Le point le plus haut a pour abscisse ${d}$ et pour hauteur ${H}$, donc $h({d}) = {H}$ :
- solution: $a × {d} × ({d} - {L}) = {H}$
- solution: $-{d^2}a = {H}$
- solution: $a = {H}/(-{d^2}) = {a}$

## Question

- question: Un bateau rectangulaire de ${d}$ m de large passe au milieu de l’arche. À quelle distance du pied gauche est son bord gauche, en mètres ?
- expect: number
- answer: {w}
- wrong: {d}
- wrong: {3*w}
- wrong: {w/2}
- hint: Le milieu du bateau est au milieu de l’arche. Retirez la moitié de sa largeur.
- solution: Le milieu du bateau est à ${d}$ m du pied gauche. On retire la moitié de sa largeur :
- solution: ${d} - {d}/2 = {w}$

## Question

- question: Au-dessus du bateau, l’arche est la plus basse au niveau de ses deux bords. Quelle hauteur le bateau ne doit-il pas dépasser, en mètres ?
- expect: number
- answer: {v}
- wrong: {H}
- wrong: {H/2}
- wrong: {v + 1}
- hint: Calculez la hauteur de l’arche au-dessus du bord gauche.
- solution: Le bord gauche est à ${w}$ m du pied gauche. On remplace $x$ par ${w}$ :
- solution: $h({w}) = {a} × {w} × ({w} - {L}) = {a} × {w} × ({w-L}) = {v}$
- solution: L’arche est symétrique : la hauteur est la même au bord droit.
- solution: Le bateau ne doit pas dépasser ${v}$ m.
