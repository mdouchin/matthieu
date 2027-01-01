---
id: sd-pro-2
level: bases
skill: sd-pro
sheet: variations
draw: q = 5..12
let: L = 4*q ; k = 2*q^2
---

# L’enclos contre le mur

Avec ${L}$ mètres de grillage, on construit un enclos rectangulaire contre un mur. Le mur forme un côté : il n’a pas besoin de grillage. On note $x$ la longueur, en mètres, des deux côtés perpendiculaires au mur.

## Question

- question: Quelle est la longueur du troisième côté, parallèle au mur ?
- expect: choice
- answer: ${L} - 2x$
- wrong: ${L} - x$
- wrong: ${L/2} - x$
- wrong: $2x - {L}$
- solution: Les deux côtés perpendiculaires au mur utilisent $2x$ mètres de grillage.
- solution: Il y a ${L}$ mètres en tout. Il reste donc ${L} - 2x$ mètres pour le troisième côté.

## Question

- question: Donnez la forme développée de l’aire $A(x)$ de l’enclos, en m².
- expect: expanded
- answer: -2x^2 + {L}x
- wrong: 2x^2 - {L}x
- wrong: -x^2 + {L}x
- wrong: -2x + {L}
- hint: Aire d’un rectangle : longueur × largeur.
- solution: On multiplie la longueur par la largeur :
- solution: $A(x) = x({L} - 2x) = {L}x - 2x^2 = -2x^2 + {L}x$

## Question

- question: L’aire est maximale au sommet de la courbe, en $α$. Calculez cette valeur de $x$.
- expect: number
- answer: {q}
- wrong: {2*q}
- wrong: {4*q}
- wrong: {q + 1}
- hint: $α = -b/(2a)$.
- solution: $a = -2$ est négatif : $A$ a un maximum, atteint en $α$.
- solution: $α = -b/(2a) = -{L}/(2 × (-2)) = {-L}/(-4) = {q}$
- solution: L’aire est maximale pour $x = {q}$ mètres.

## Question

- question: Quelle est cette aire maximale, en m² ?
- expect: number
- answer: {k}
- wrong: {q^2}
- wrong: {4*q^2}
- wrong: {L}
- solution: On calcule l’aire pour $x = {q}$ :
- solution: $A({q}) = {q} × ({L} - 2 × {q}) = {q} × ({L} - {2*q}) = {q} × {2*q} = {k}$
- solution: L’aire maximale est de ${k}$ m². L’enclos mesure ${q}$ m sur ${2*q}$ m.
