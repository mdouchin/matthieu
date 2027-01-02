---
id: tr-prb-4
level: methodes
skill: tr-prb
sheet: valeurs-remarquables
draw: n = 3 | 4 | 6 ; r = 2..9
---

# Approcher π avec des polygones

La méthode d’Archimède encadre $π$ avec des polygones. On place {n} points à égale distance sur un cercle de centre $O$ et de rayon {r}. On obtient {if: n = 3 | un triangle équilatéral | {if: n = 4 | un carré | un hexagone régulier}}. Soit $A$ et $B$ deux points voisins, et $H$ le milieu du côté $AB$.

## Question

- sheet: cercle-trigonometrique
- question: Les {n} angles au centre sont égaux. Combien mesure l’angle $AOB$, en radians ?
- expect: number
- answer: {pi: 2/n}
- wrong: {pi: 1/n}
- wrong: {pi: 2*n}
- wrong: {2/n}
- hint: Ensemble, ces angles font un tour.
- solution: Ces {n} angles égaux font un tour complet, $2π$ :
- solution: $2π/{n} = {pi: 2/n}$

## Question

- question: Le triangle $AOB$ est isocèle en $O$ : la droite $OH$ partage son angle en deux, et le triangle $OHA$ est rectangle en $H$. Calculez la longueur exacte $AB$.
- expect: number
- answer: {if: n = 3 | {r}√3 | {if: n = 4 | {r}√2 | {r}}}
- wrong: {if: n = 3 | {r/2}√3 | {if: n = 4 | {r/2}√2 | {r/2}}}
- wrong: {if: n = 3 | {r} | {if: n = 4 | {2*r} | {r}√3}}
- wrong: {if: n = 3 | {2*r}√3 | {if: n = 4 | {2*r}√2 | {2*r}}}
- hint: Dans le triangle $OHA$, $AH$ est le côté opposé à l’angle en $O$, et $OA$ est l’hypoténuse.
- solution: L’angle en $O$ du triangle $OHA$ est la moitié du précédent : ${pi: 1/n}$.
- solution: $AH$ est le côté opposé, et l’hypoténuse $OA$ mesure {r} :
- solution: $AH = {r} × sin({pi: 1/n}) = {if: n = 3 | {r/2}√3 | {if: n = 4 | {r/2}√2 | {r/2}}}$
- solution: $H$ est le milieu du côté, donc on double :
- solution: $AB = 2 × AH = {if: n = 3 | {r}√3 | {if: n = 4 | {r}√2 | {r}}}$

## Question

- question: Calculez le périmètre exact du polygone.
- expect: number
- answer: {if: n = 3 | {3*r}√3 | {if: n = 4 | {4*r}√2 | {6*r}}}
- wrong: {if: n = 3 | {r}√3 | {if: n = 4 | {r}√2 | {r}}}
- wrong: {if: n = 3 | {6*r}√3 | {if: n = 4 | {8*r}√2 | {12*r}}}
- wrong: {pi: 2*r}
- hint: Le polygone a {n} côtés de même longueur.
- solution: Le polygone a {n} côtés égaux :
- solution: ${n} × {if: n = 3 | {r}√3 | {if: n = 4 | {r}√2 | {r}}} = {if: n = 3 | {3*r}√3 | {if: n = 4 | {4*r}√2 | {6*r}}}$

## Question

- question: On recommence avec $n$ points, sur un cercle de rayon $R$. Le calcul est le même, avec $n$ à la place de {n}. Quel est le périmètre du polygone ?
- expect: choice
- answer: $2nR × sin(π/n)$
- wrong: $nR × sin(π/n)$
- wrong: $2nR × sin(2π/n)$
- wrong: $2nR × cos(π/n)$
- hint: Reprenez les trois calculs, avec des lettres.
- solution: L’angle au centre est $2π/n$, et sa moitié est $π/n$.
- solution: Un demi-côté mesure $R × sin(π/n)$, donc un côté mesure $2R × sin(π/n)$.
- solution: Il y a $n$ côtés : le périmètre est $2nR × sin(π/n)$.

## Question

- question: On divise ce périmètre par le diamètre $2R$ : on trouve $n × sin(π/n)$. Un ordinateur donne 3 pour $n = 6$, puis environ 3,1058 pour 12, 3,1326 pour 24 et 3,1410 pour 96. De quel nombre se rapproche-t-on ?
- expect: choice
- answer: $π$
- wrong: $2π$
- wrong: 3
- wrong: $√10$
- hint: Le polygone se rapproche du cercle. Que vaut le périmètre d’un cercle, divisé par son diamètre ?
- solution: Quand $n$ augmente, le polygone se rapproche du cercle, et son périmètre de $2πR$.
- solution: Divisé par $2R$, on trouve $π ≈ 3,1416$.
- solution: Le côté est plus court que l’arc : ces valeurs sont toujours plus petites que $π$.
