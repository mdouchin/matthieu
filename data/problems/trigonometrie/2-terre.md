---
id: tr-prb-2
level: bases
skill: tr-prb
sheet: radian
draw: l = 780 | 785 | 790 | 800 | 810 ; d = 3..12
---

# Mesurer la Terre

Il y a plus de 2 200 ans, Ératosthène a mesuré la Terre avec un bâton et son ombre. Deux villes d’Égypte, Syène et Alexandrie, sont sur un même méridien : un cercle de même centre que la Terre. L’arc qui les joint mesure environ {l} km, et correspond à un angle de 7,2 degrés au centre de la Terre.

## Question

- question: Convertissez 7,2 degrés en radians.
- expect: number
- answer: π/25
- wrong: π/50
- wrong: 2π/25
- wrong: 7,2
- hint: Multipliez par $π/180$.
- solution: 180 degrés valent $π$ radians :
- solution: $7,2 × π/180 = 7,2π/180 = π/25$

## Question

- question: La longueur d’un arc est le produit du rayon par l’angle en radians. Quel est le rayon de la Terre selon cette mesure, en km ? Donnez la valeur exacte.
- expect: number
- answer: {25*l}/π
- wrong: {l}π/25
- wrong: {50*l}/π
- wrong: {25*l}
- hint: $L = R × x$, donc $R = L/x$.
- solution: $L = R × x$, donc $R = L/x$ :
- solution: $R = {l}/(π/25) = {l} × 25/π = {25*l}/π$
- solution: C’est environ {round(25*l/π)} km. La valeur actuelle est 6 371 km.

## Question

- question: Avec ce rayon, calculez la longueur du tour de la Terre, en km.
- expect: number
- answer: {50*l}
- wrong: {25*l}
- wrong: {50*l}π
- wrong: {7.2*l}
- hint: Le périmètre d’un cercle est $2πR$.
- solution: Le périmètre d’un cercle est $2πR$, et $π$ se simplifie :
- solution: $2π × {25*l}/π = 2 × {25*l} = {50*l}$

## Question

- question: Deux autres villes de ce méridien sont séparées par un angle de {d} degrés. Utilisez la longueur du tour complet pour calculer la longueur de l’arc qui les joint, en km.
- expect: number
- answer: {50*l*d/360}
- wrong: {50*l*d/180}
- wrong: {l*d}
- wrong: {50*l/d}
- hint: Le tour complet correspond à 360 degrés.
- solution: La longueur de l’arc est proportionnelle à l’angle, et le tour complet mesure 360 degrés :
- solution: ${50*l} × {d}/360 = {50*l*d/360}$
- solution: Donc environ {round(50*l*d/360)} km.
