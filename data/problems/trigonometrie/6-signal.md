---
id: tr-prb-6
level: methodes
skill: tr-prb
sheet: periode-et-parite
draw: n = 50 | 100 | 200 | 220 | 250 | 400 | 440 | 500 ; a = 2..9 ; d = 2..5
---

# Le son d’un haut-parleur

Un haut-parleur joue un son pur. Après $x$ secondes, sa membrane est décalée de $f(x) = {a}sin({2*n}πx)$ dixièmes de millimètre par rapport à sa position de repos.

## Question

- question: Un sinus est toujours compris entre $-1$ et 1. Quel est le plus grand décalage de la membrane, en dixièmes de millimètre ?
- expect: number
- answer: {a}
- wrong: 1
- wrong: {2*n}
- wrong: {2*a}
- hint: Le contenu de la parenthèse ne change pas le maximum du sinus.
- solution: $sin({2*n}πx)$ prend toutes les valeurs de $-1$ à $1$ : son maximum est 1.
- solution: On multiplie par {a} :
- solution: ${a} × 1 = {a}$

## Question

- question: Calculez $f(-x)$. Que peut-on dire de la fonction $f$ ?
- expect: choice
- answer: elle est impaire
- wrong: elle est paire
- wrong: elle n’est ni paire ni impaire
- hint: $sin(-X) = -sin(X)$.
- solution: $f(-x) = {a}sin(-{2*n}πx) = -{a}sin({2*n}πx)$
- solution: $f(-x) = -f(x)$ : la fonction est impaire.

## Question

- question: La plus petite période de $sin(ax)$ est $2π/a$. Quelle est celle de $f$, en secondes ?
- expect: number
- answer: 1/{n}
- wrong: 1/{2*n}
- wrong: {n}
- wrong: 2/{n}
- hint: Ici, $a = {2*n}π$.
- solution: Ici, $a = {2*n}π$, et $π$ se simplifie :
- solution: $2π/({2*n}π) = 2/{2*n} = 1/{n}$

## Question

- question: La fréquence est le nombre de périodes en une seconde, en hertz. Quelle est la fréquence de ce son ?
- expect: number
- answer: {n}
- wrong: {2*n}
- wrong: {n/2}
- wrong: {a*n}
- hint: Combien de fois la période tient-elle dans une seconde ?
- solution: Une période dure $1/{n}$ de seconde : il y en a {n} dans une seconde.
- solution: La fréquence est de {n} hertz.

## Question

- question: Un autre son a une fréquence {d} fois plus grande et la même amplitude. Quelle fonction le décrit ?
- expect: choice
- answer: ${a}sin({2*n*d}πx)$
- wrong: ${a*d}sin({2*n}πx)$
- wrong: ${a}sin({2*n}πx + {d})$
- wrong: ${a}sin({n*d}πx)$
- hint: Vérifiez la période de chaque proposition.
- solution: L’amplitude reste {a} : seul le nombre dans la parenthèse change.
- solution: Une fréquence {d} fois plus grande donne une période {d} fois plus petite. On multiplie donc ${2*n}π$ par {d} :
- solution: ${2*n}π × {d} = {2*n*d}π$
- solution: Plus la fréquence est grande, plus le son est aigu.
