---
id: tr-prb-7
level: methodes
skill: tr-prb
sheet: equations-cercle
draw: a = 2 | 4 | 6 ; b = 7..12 ; t = -1 | 1
---

# Entrer dans le port

La hauteur d’eau dans un port, en mètres, $x$ heures après minuit est donnée par $f(x) = {a}cos(πx/6) + {b}$, pour $x$ dans $[0 ; 12]$.

## Question

- sheet: cosinus-sinus
- question: Quelle est la hauteur d’eau à minuit ?
- expect: number
- answer: {a + b}
- wrong: {b}
- wrong: {a}
- wrong: {b - a}
- hint: $cos(0) = 1$.
- solution: À minuit, $x = 0$, et $cos(0) = 1$ :
- solution: ${a} × 1 + {b} = {a + b}$

## Question

- sheet: cosinus-sinus
- question: Un cosinus est toujours compris entre $-1$ et 1. Quelle est la plus petite hauteur d’eau ?
- expect: number
- answer: {b - a}
- wrong: {b}
- wrong: {a + b}
- wrong: 0
- hint: Remplacez le cosinus par sa plus petite valeur.
- solution: La plus petite valeur du cosinus est $-1$ :
- solution: ${a} × (-1) + {b} = {b - a}$

## Question

- question: Le cosinus vaut $-1$ pour un demi-tour. À quelle heure la mer est-elle la plus basse ?
- expect: number
- answer: 6
- wrong: 3
- wrong: 12
- wrong: π
- hint: Résolvez $πx/6 = π$.
- solution: On cherche $x$ tel que $πx/6 = π$.
- solution: On divise par $π$, puis on multiplie par 6 : $x = 6$.
- solution: La mer est la plus basse à 6 heures.

## Question

- question: Un bateau a besoin d’au moins {b + t*a/2} m d’eau. Écrivez l’inéquation $f(x) ≥ {b + t*a/2}$, puis isolez le cosinus. Quelle condition trouve-t-on ?
- expect: choice
- answer: $cos(πx/6) ≥ {t/2}$
- wrong: $cos(πx/6) ≤ {t/2}$
- wrong: $cos(πx/6) ≥ {-t/2}$
- wrong: $cos(πx/6) ≥ {t*a/2}$
- hint: Retirez {b}, puis divisez par {a}.
- solution: ${a}cos(πx/6) + {b} ≥ {b + t*a/2}$
- solution: On retire {b} :
- solution: ${a}cos(πx/6) ≥ {t*a/2}$
- solution: On divise par {a}, qui est positif :
- solution: $cos(πx/6) ≥ {t/2}$

## Question

- question: On pose $X = πx/6$. Quand $x$ va de 0 à 12, $X$ va de $0$ à $2π$. Résolvez $cos(X) ≥ {t/2}$ dans $[0 ; 2π]$.
- expect: interval
- answer: {if: t > 0 | [0 ; π/3] ∪ [5π/3 ; 2π] | [0 ; 2π/3] ∪ [4π/3 ; 2π]}
- wrong: {if: t > 0 | [π/3 ; 5π/3] | [2π/3 ; 4π/3]}
- wrong: {if: t > 0 | [0 ; π/3] | [0 ; 2π/3]}
- wrong: {if: t > 0 | [0 ; π/6] ∪ [11π/6 ; 2π] | [0 ; 5π/6] ∪ [7π/6 ; 2π]}
- hint: Gardez les points du cercle dont l’abscisse est au moins ${t/2}$.
- solution: $cos(X) = {t/2}$ pour $X = {if: t > 0 | π/3 | 2π/3}$ ou $X = {if: t > 0 | 5π/3 | 4π/3}$.
- solution: circle: {if: t > 0 | π/3 ; 5π/3 | 2π/3 ; 4π/3} | x: {if: t > 0 | 1/2 | -1/2} | zone: {if: t > 0 | -π/3 ; π/3 | -2π/3 ; 2π/3}
- solution: On garde les points à droite du trait vertical :
- solution: $S = {if: t > 0 | [0 ; π/3] ∪ [5π/3 ; 2π] | [0 ; 2π/3] ∪ [4π/3 ; 2π]}$

## Question

- question: Revenez à $x$, avec $x = 6X/π$. Quand le bateau peut-il entrer, entre minuit et midi ? Donnez les valeurs de $x$.
- expect: interval
- answer: {if: t > 0 | [0 ; 2] ∪ [10 ; 12] | [0 ; 4] ∪ [8 ; 12]}
- wrong: {if: t > 0 | [2 ; 10] | [4 ; 8]}
- wrong: {if: t > 0 | [0 ; 2] | [0 ; 4]}
- wrong: {if: t > 0 | [0 ; 1] ∪ [11 ; 12] | [0 ; 5] ∪ [7 ; 12]}
- hint: Multipliez chaque borne par $6/π$.
- solution: On multiplie chaque borne par $6/π$ :
- solution: ${if: t > 0 | π/3 × 6/π = 2 | 2π/3 × 6/π = 4}$
- solution: ${if: t > 0 | 5π/3 × 6/π = 10 | 4π/3 × 6/π = 8}$
- solution: $S = {if: t > 0 | [0 ; 2] ∪ [10 ; 12] | [0 ; 4] ∪ [8 ; 12]}$
- solution: Le bateau peut entrer jusqu’à {if: t > 0 | 2 | 4} heures, puis à partir de {if: t > 0 | 10 | 8} heures.
