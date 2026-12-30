---
id: sd-pro-9
level: methodes
skill: sd-pro
sheet: variations
draw: m = 2..4 ; q = 3..7
where: m < q ; q < 2*m
let: p = 4*m - q ; k = p*q - 2*m^2 ; u = 3*q/10
figure: plan: {p} {q} | shape: 0,0 {p},0 {p},{q} 0,{q} | zone: {u},0 {p},{u} {p-u},{q} 0,{q-u} | label: 0,0 nw A | label: {p},0 ne B | label: {p},{q} se C | label: 0,{q} sw D | label: {u},0 n M | label: {p},{u} e N | label: {p-u},{q} s P | label: 0,{q-u} w Q | label: {u/2},0 n x | label: {p},{u/2} e x | label: {p-u/2},{q} s x | label: 0,{q-u/2} w x
---

# Le vitrail

Un vitrail rectangulaire ABCD mesure ${p}$ dm sur ${q}$ dm. On y dessine un quadrilatère de verre coloré MNPQ, avec $AM = BN = CP = DQ = x$. On cherche l’aire minimale du verre coloré. Pour cela, on étudie d’abord la fonction $f$ définie sur $[0 ; {q}]$ par $f(x) = 2x^2 - {p+q}x + {p*q}$.

## Question

- question: *Étude de la fonction.* Dressez le tableau de variations de $f$ sur $[0 ; {q}]$.
- expect: table
- answer: table: 0 ; {m} ; {q} | {p*q} ↘ {k} ↗ {q^2}
- wrong: table: 0 ; {m} ; {q} | {k} ↗ {p*q} ↘ {q^2 - 2*m^2}
- wrong: table: 0 ; {2*m} ; {q} | {p*q} ↘ {k} ↗ {q^2}
- wrong: table: 0 ; {q} | {p*q} ↘ {q^2}
- hint: Le changement de sens a lieu en $α = -b/(2a)$. Calculez ensuite $f(0)$, $f(α)$ et $f({q})$.
- solution: $a = 2$ est positif : $f$ est décroissante, puis croissante. Elle change de sens en $α$ :
- solution: $α = -b/(2a) = {p+q}/(2 × 2) = {m}$
- solution: ${m}$ est bien dans l’intervalle $[0 ; {q}]$. On calcule les trois images :
- solution: $f(0) = {p*q}$
- solution: $f({m}) = 2 × {m}^2 - {p+q} × {m} + {p*q} = {2*m^2} - {4*m^2} + {p*q} = {k}$
- solution: $f({q}) = 2 × {q}^2 - {p+q} × {q} + {p*q} = {2*q^2} - {(p+q)*q} + {p*q} = {q^2}$
- solution: table: 0 ; {m} ; {q} | {p*q} ↘ {k} ↗ {q^2}

## Question

- question: *Le vitrail.* Quelle est l’aire du triangle AMQ, en dm² ?
- expect: choice
- answer: $(x({q} - x))/2$
- wrong: $x({q} - x)$
- wrong: $(x({p} - x))/2$
- wrong: $x^2/2$
- hint: Le triangle AMQ est rectangle en A. Combien mesure AQ ?
- solution: Le triangle AMQ est rectangle en A, et $AM = x$.
- solution: $AQ = AD - DQ = {q} - x$
- solution: Son aire est la moitié du produit des deux côtés de l’angle droit : $(x({q} - x))/2$.

## Question

- question: Donnez la forme développée de l’aire totale des quatre triangles blancs, en dm².
- expect: expanded
- answer: -2x^2 + {p+q}x
- wrong: 2x^2 - {p+q}x
- wrong: -x^2 + {p+q}x
- wrong: -2x^2 + {p*q}x
- hint: Les triangles AMQ et CPN ont la même aire. Les triangles BNM et DQP aussi.
- solution: AMQ et CPN ont chacun pour aire $(x({q} - x))/2$. Ensemble, ils font $x({q} - x)$.
- solution: BNM et DQP ont chacun pour aire $(x({p} - x))/2$. Ensemble, ils font $x({p} - x)$.
- solution: On ajoute, on développe, puis on réduit :
- solution: $x({q} - x) + x({p} - x) = {q}x - x^2 + {p}x - x^2 = -2x^2 + {p+q}x$

## Question

- question: Montrez que l’aire de MNPQ est égale à $f(x)$. Pour quelle valeur de $x$ est-elle minimale ?
- expect: number
- answer: {m}
- wrong: {2*m}
- wrong: {q}
- wrong: {k}
- hint: Retirez l’aire des triangles à celle du rectangle, puis lisez le tableau de variations.
- solution: L’aire du rectangle est ${p} × {q} = {p*q}$. On retire celle des triangles :
- solution: ${p*q} - (-2x^2 + {p+q}x) = {p*q} + 2x^2 - {p+q}x = 2x^2 - {p+q}x + {p*q}$
- solution: C’est bien $f(x)$. D’après le tableau de variations, $f$ est minimale en ${m}$.
- solution: L’aire est minimale pour $x = {m}$ dm.

## Question

- question: Quelle est cette aire minimale, en dm² ?
- expect: number
- answer: {k}
- wrong: {p*q}
- wrong: {q^2}
- wrong: {2*m^2}
- solution: On lit le minimum dans le tableau de variations : $f({m}) = {k}$.
- solution: Le verre coloré a une aire d’au moins ${k}$ dm².
