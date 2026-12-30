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
- solution: Les deux côtés de longueur $x$ utilisent $2x$ mètres. Il reste ${L} - 2x$ mètres.

## Question

- question: Donnez la forme développée de l’aire $A(x)$ de l’enclos, en m².
- expect: expanded
- answer: -2x^2 + {L}x
- wrong: 2x^2 - {L}x
- wrong: -x^2 + {L}x
- wrong: -2x + {L}
- hint: Aire d’un rectangle : longueur × largeur.
- solution: $A(x) = x({L} - 2x) = -2x^2 + {L}x$.

## Question

- question: Pour quelle valeur de $x$ l’aire est-elle maximale ?
- expect: number
- answer: {q}
- wrong: {2*q}
- wrong: {4*q}
- wrong: {q + 1}
- hint: $α = -b/(2a)$.
- solution: $a = -2 < 0$ : $A$ a un maximum. Il est atteint en $α = -{L}/(2 × (-2)) = {q}$.

## Question

- question: Quelle est cette aire maximale, en m² ?
- expect: number
- answer: {k}
- wrong: {q^2}
- wrong: {4*q^2}
- wrong: {L}
- solution: $A({q}) = {q} × ({L} - {2*q}) = {q} × {2*q} = {k}$ m². L’enclos mesure ${q}$ m sur ${2*q}$ m.
