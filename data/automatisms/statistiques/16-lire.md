---
skill: au-lec
method: On regarde d’abord l’échelle de l’axe : une graduation ne vaut pas toujours $1$.
---

# Lire un diagramme

## au-lec-01

- draw: k = 2 | 5 | 10 ; a = 1..6 ; b = 2..6 ; c = 1..6 ; d = 1..6
- where: a ≠ b ; b ≠ c ; c ≠ d ; b ≠ d ; a ≠ c
- figure: bars: Lun. {k*a} ; Mar. {k*b} ; Mer. {k*c} ; Jeu. {k*d} | step: {k}
- question: Voici le nombre de livres prêtés chaque jour. Combien de livres ont été prêtés le mardi ?
- expect: number
- answer: {k*b}
- wrong: {b}
- wrong: {k*b + k}
- wrong: {k*c}
- solution: Une graduation vaut ${k}$. La barre du mardi monte jusqu’à ${k*b}$.

## au-lec-02

- draw: k = 2 | 5 | 10 ; a = 1..5 ; b = 1..5 ; c = 1..5 ; d = 1..5
- where: a ≠ b ; b ≠ c ; c ≠ d
- let: n = a + b + c + d
- figure: bars: Lun. {k*a} ; Mar. {k*b} ; Mer. {k*c} ; Jeu. {k*d} | step: {k}
- question: Voici le nombre de livres prêtés chaque jour. Combien de livres ont été prêtés en tout ?
- expect: number
- answer: {k*n}
- wrong: {n}
- wrong: {k*n + k}
- wrong: {k*n - k}
- solution: On additionne les hauteurs des barres :
- solution: ${k*a} + {k*b} + {k*c} + {k*d} = {k*n}$

## au-lec-03

- draw: a = 1..7 ; b = 1..7 ; c = 1..7 ; d = 1..5
- where: c ≠ d ; b ≠ c
- figure: histo: 0 ; 10 ; 20 ; 30 ; 40 | {a} ; {b} ; {c} ; {d}
- question: Voici le temps de trajet des élèves d’une classe, en minutes. Combien d’élèves mettent au moins 20 minutes ?
- expect: number
- answer: {c + d}
- wrong: {c}
- wrong: {a + b}
- wrong: {b + c + d}
- solution: Au moins 20 minutes : on prend les deux dernières colonnes.
- solution: ${c} + {d} = {c + d}$

## au-lec-04

- draw: p = 10 | 20 | 30 | 40 | 60 ; q = 10 | 20 | 25 | 30 ; n = 50 | 200 | 300 | 500
- where: p + q < 100 ; p ≠ q ; n*p/100 = round(n*p/100)
- figure: pie: Bus {p} ; Vélo {q} ; À pied {100 - p - q}
- question: Voici comment viennent les {n} élèves d’un collège. Combien viennent en bus ?
- expect: number
- answer: {n*p/100}
- wrong: {p}
- wrong: {dec: n*q/100}
- wrong: {n - p}
- solution: {p} % des élèves viennent en bus :
- solution: ${dec: p/100} × {n} = {n*p/100}$

## au-lec-05

- draw: a = 1..5 ; b = 1..5 ; c = 1..5 ; d = 1..5 ; g = 1..5
- where: c ≠ 3 ; a ≠ c ; b ≠ c ; c ≠ d
- figure: cloud: {a} ; {b} ; {c} ; {d} ; {g} | y: 0..6 | from: 1
- question: Dans ce nuage de points, quelle est l’ordonnée du point d’abscisse $3$ ?
- expect: number
- answer: {c}
- wrong: {b}
- wrong: {d}
- wrong: 3
- solution: On part de $3$ sur l’axe horizontal, on monte jusqu’au point, puis on lit la hauteur sur l’axe vertical : ${c}$.

## au-lec-06

- draw: p = 21..68 ; q = 8..29
- where: p + q < 92 ; p + q > 50
- figure: pie: Pour {p} ; Contre {q} ; Sans avis {100 - p - q}?
- question: Voici le résultat d’un vote. Quel pourcentage des votants est sans avis ?
- expect: percent
- answer: {100 - p - q} %
- wrong: {p - q} %
- wrong: {100 - p} %
- wrong: {110 - p - q} %
- solution: Le total fait 100 % :
- solution: $100 - {p} - {q} = {100 - p - q}$

## au-lec-07

- draw: a = 1..6 ; b = 1..6 ; c = 1..6 ; d = 1..6 ; g = 1..6 ; h = 1..6 ; i = 1..6 ; k = 3..5
- where: n > 1 ; n < 6
- let: n = (sign(a - k + 1/2) + sign(b - k + 1/2) + sign(c - k + 1/2) + sign(d - k + 1/2) + sign(g - k + 1/2) + sign(h - k + 1/2) + sign(i - k + 1/2) + 7)/2
- figure: cloud: {a} ; {b} ; {c} ; {d} ; {g} ; {h} ; {i} | y: 0..7 | from: 1
- question: Ce nuage de points donne le nombre de pannes d’une machine, de la semaine 1 à la semaine 7. Combien de semaines ont eu au moins {k} pannes ?
- expect: number
- answer: {n}
- wrong: {n + 1}
- wrong: {n - 1}
- wrong: {7 - n}
- solution: On compte les points à la hauteur ${k}$ ou plus haut. Ceux qui sont juste à la hauteur ${k}$ comptent aussi.

## au-lec-08

- draw: a = 2..7 ; b = 2..7 ; c = 2..7 ; d = 1..3 ; u = 2..5
- where: a ≠ b ; b ≠ c ; a + b ≠ 2*c
- figure: histo: 0 ; 20 ; 40 ; 60 ; 80 | {a} ; {b} ; {c} ; {d} | blank
- question: Voici l’âge des habitants d’un village. On sait que {d*u} habitants ont plus de 60 ans. Combien ont moins de 40 ans ?
- expect: number
- answer: {u*(a + b)}
- wrong: {a + b}
- wrong: {u*a}
- wrong: {u*(a + b + c)}
- solution: La dernière colonne a une hauteur de {d} {if: d = 1 | carreau | carreaux} pour {d*u} habitants : un carreau vaut {u} habitants.
- solution: Les deux premières colonnes font ${a} + {b} = {a + b}$ carreaux :
- solution: ${a + b} × {u} = {u*(a + b)}$
