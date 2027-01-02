---
skill: tr-rad
sheet: radian
---

# Radians et longueurs d’arc

## tr-rad-01

- level: bases
- draw: d = 30 | 45 | 60 | 120 | 135 | 150 | 210 | 240 | 270 | 300 | 15 | 20 | 36 | 72
- question: Convertissez {d} degrés en radians.
- expect: number
- answer: {pi: d/180}
- wrong: {pi: d/360}
- wrong: {pi: d/90}
- wrong: {pi: 180/d}
- hint: 180 degrés valent $π$ radians.
- solution: 180 degrés valent $π$ radians : on multiplie par $π/180$.
- solution: ${d} × π/180 = {pi: d/180}$

## tr-rad-02

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6 | 7/6 | 5/4 | 3/2 | 1/5 | 2/5 | 1/9 | 1/12
- question: Convertissez ${pi: a}$ radians en degrés.
- expect: number
- answer: {180*a}
- wrong: {360*a}
- wrong: {90*a}
- wrong: {abs(180 - 180*a)}
- hint: Remplacez $π$ par 180.
- solution: $π$ radians valent 180 degrés : on remplace $π$ par 180.
- solution: ${a} × 180 = {180*a}$
- solution: L’angle mesure {180*a} degrés.

## tr-rad-03

- level: bases
- draw: r = 2..9 ; a = 1/6 | 1/4 | 1/3 | 1/2 | 2/3 | 3/4 | 5/6
- question: Un arc de cercle a pour rayon {r} cm et pour angle ${pi: a}$ radians. Quelle est sa longueur exacte, en cm ?
- expect: number
- answer: {pi: r*a}
- wrong: {pi: a/r}
- wrong: {pi: 2*r*a}
- wrong: {pi: a}
- hint: La longueur est le produit du rayon et de l’angle en radians.
- solution: $L = R × x$, avec un angle en radians :
- solution: ${r} × {pi: a} = {pi: r*a}$
- solution: L’arc mesure ${pi: r*a}$ cm.

## tr-rad-04

- level: methodes
- draw: r = 2..9 ; l = 2..15
- where: l ≠ r ; l < 6*r
- question: Un arc de cercle de rayon {r} cm mesure {l} cm de long. Quel est son angle, en radians ?
- expect: number
- answer: {l/r}
- wrong: {r/l}
- wrong: {l*r}
- wrong: {pi: l/r}
- hint: Partez de $L = R × x$.
- solution: $L = R × x$, donc $x = L/R$.
- solution: $x = {l}/{r}{if: gcd(l;r) > 1 | = {l/r}}$
- solution: Il n’y a pas de $π$ ici : un angle en radians est un nombre comme les autres.

## tr-rad-05

- level: methodes
- draw: d = 20 | 30 | 36 | 40 | 45 | 60 | 72 | 120 | 135 | 150 ; r = 2..12
- question: Un arc de cercle a pour rayon {r} cm et pour angle {d} degrés. Quelle est sa longueur exacte, en cm ?
- expect: number
- answer: {pi: r*d/180}
- wrong: {r*d}
- wrong: {pi: r*d/360}
- wrong: {pi: d/180}
- hint: Convertissez d’abord l’angle en radians.
- solution: On convertit l’angle en radians :
- solution: ${d} × π/180 = {pi: d/180}$
- solution: Puis on multiplie par le rayon :
- solution: ${r} × {pi: d/180} = {pi: r*d/180}$

## tr-rad-06

- level: methodes
- draw: r = 4..15 ; m = 5 | 10 | 12 | 15 | 20 | 25 | 40 | 45
- question: L’aiguille des minutes d’une horloge mesure {r} cm. Quelle distance exacte, en cm, parcourt sa pointe en {m} minutes ?
- expect: number
- answer: {pi: r*m/30}
- wrong: {pi: r*m/60}
- wrong: {pi: m/30}
- wrong: {r*m}
- hint: En 60 minutes, l’aiguille tourne de $2π$ radians.
- solution: En 60 minutes, l’aiguille tourne de $2π$. En {m} minutes, elle tourne de :
- solution: ${m}/60 × 2π = {pi: m/30}$
- solution: La pointe parcourt un arc de rayon {r} cm :
- solution: ${r} × {pi: m/30} = {pi: r*m/30}$

## tr-rad-07

- level: defis
- draw: r = 3..15 ; d = 30 | 40 | 45 | 60 | 120 | 135 | 150
- let: l = r*d/180
- question: Un arc d’angle {d} degrés mesure ${pi: l}$ cm de long. Quel est son rayon, en cm ?
- expect: number
- answer: {r}
- wrong: {2*r}
- wrong: {r/2}
- wrong: {l}
- hint: Convertissez l’angle, puis isolez le rayon.
- solution: On convertit l’angle en radians :
- solution: ${d} × π/180 = {pi: d/180}$
- solution: $L = R × x$, donc $R = L/x$. On divise la longueur par l’angle, et $π$ se simplifie :
- solution: $R = ({pi: l})/({pi: d/180}) = {r}$

## tr-rad-08

- level: defis
- draw: r = 20 | 25 | 30 | 35 | 40 | 50 ; l = 2..9
- where: 100*l/r > 13
- question: Une roue de {r} cm de rayon avance de {l} m sans glisser : elle fait plusieurs tours. De quel angle a-t-elle tourné en tout, en radians ?
- expect: number
- answer: {100*l/r}
- wrong: {l/r}
- wrong: {50*l/r}
- wrong: {pi: 100*l/r}
- hint: On ajoute tous les tours : l’angle dépasse $2π$. Mettez d’abord les deux longueurs dans la même unité.
- solution: Quand la roue avance, l’arc qui touche le sol a la même longueur que le trajet : {l} m, soit {100*l} cm.
- solution: $x = L/R$
- solution: $x = {100*l}/{r} = {100*l/r}$
- solution: Un tour mesure $2π$ radians, environ 6,28 : la roue a fait environ {dec: round(100*l/r/(2*π);1)} tours.

## tr-rad-09

- level: defis
- draw: r = 6 | 8 | 10 | 12 | 15 ; a = 1/6 | 1/5 | 1/4 | 1/3
- question: Une part de pizza a la forme d’une part de disque, de rayon {r} cm et d’angle ${pi: a}$ radians. Quelle est la longueur exacte de son contour, en cm ?
- expect: number
- answer: {2*r} + {pi: r*a}
- wrong: {pi: r*a}
- wrong: {r} + {pi: r*a}
- wrong: {2*r} + {pi: 2*r*a}
- hint: Le contour est fait d’un arc et de deux côtés droits.
- solution: L’arc mesure :
- solution: ${r} × {pi: a} = {pi: r*a}$
- solution: Les deux côtés droits sont des rayons : $2 × {r} = {2*r}$.
- solution: Le contour mesure ${2*r} + {pi: r*a}$ cm.

## tr-rad-10

- level: bases
- question: Combien vaut un angle de 1 radian ?
- expect: choice
- answer: environ 57 degrés
- wrong: 1 degré
- wrong: 180 degrés
- wrong: environ 3,14 degrés
- hint: $π$ radians valent 180 degrés.
- solution: $π$ radians valent 180 degrés, donc 1 radian vaut $180/π$ degrés.
- solution: $180/π ≈ 57,3$ : environ 57 degrés.
