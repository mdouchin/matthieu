---
id: tr-prb-1
level: bases
skill: tr-prb
sheet: valeurs-remarquables
draw: r = 10 | 12 | 20 | 30 | 40 ; k = 1 | 2 | 3 ; e = 2..5
let: p = 12*k ; h = r + e
---

# La grande roue

Le centre d’une grande roue est à {h} m du sol, et son rayon est de {r} m. Elle fait un tour en {p} minutes, dans le sens direct. On monte dans une nacelle quand elle est tout à droite, à la hauteur du centre.

## Question

- sheet: radian
- question: De quel angle, en radians, la roue tourne-t-elle en une minute ?
- expect: number
- answer: {pi: 2/p}
- wrong: {pi: 1/p}
- wrong: {2/p}
- wrong: {pi: 2*p}
- hint: Un tour complet mesure $2π$ radians.
- solution: Un tour mesure $2π$ radians, et dure {p} minutes :
- solution: $2π/{p} = {pi: 2/p}$

## Question

- question: On place un repère au centre de la roue. Quand la roue a tourné d’un angle $x$, quelle est la hauteur de la nacelle au-dessus du sol, en mètres ?
- expect: choice
- answer: ${h} + {r}sin(x)$
- wrong: ${h} + {r}cos(x)$
- wrong: ${h} + sin(x)$
- wrong: ${r} + {h}sin(x)$
- hint: Par rapport au centre, la hauteur est une ordonnée.
- solution: Sur un cercle de rayon {r}, l’ordonnée du point est ${r}sin(x)$ : c’est la hauteur par rapport au centre.
- solution: Le centre est à {h} m du sol : la hauteur est ${h} + {r}sin(x)$.

## Question

- question: Utilisez la vitesse trouvée à la première question : de quel angle la roue a-t-elle tourné après {if: k = 1 | une minute | {k} minutes} ? Déduisez-en la hauteur de la nacelle à ce moment, en mètres.
- expect: number
- answer: {h + r/2}
- wrong: {h + r}
- wrong: {h}
- wrong: {r/2}
- hint: L’angle trouvé est une valeur remarquable.
- solution: La roue a tourné de :
- solution: ${k} × {pi: 2/p} = π/6$
- solution: On remplace $x$ par $π/6$, avec $sin(π/6) = 1/2$ :
- solution: ${h} + {r} × 1/2 = {h + r/2}$

## Question

- sheet: cosinus-sinus
- question: Le sinus est toujours compris entre $-1$ et 1. Quelle est la plus grande hauteur atteinte par la nacelle, en mètres ?
- expect: number
- answer: {h + r}
- wrong: {h + r/2}
- wrong: {h + 1}
- wrong: {2*r}
- hint: Remplacez le sinus par sa plus grande valeur.
- solution: La plus grande valeur de $sin(x)$ est 1, tout en haut du cercle :
- solution: ${h} + {r} × 1 = {h + r}$
