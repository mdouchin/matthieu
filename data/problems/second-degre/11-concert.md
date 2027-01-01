---
id: sd-pro-11
level: methodes
skill: sd-pro
sheet: variations
draw: c = 10 | 20 ; p = 6..12 ; m = 2..5
let: s = p + 2*m ; k = c*(p + m)^2 ; r = c*p*s
---

# Le prix du concert

Une salle vend ${c*s}$ places quand le prix est de ${p}$ euros. Chaque euro de plus fait perdre ${c}$ spectateurs. On note $x$ l’augmentation du prix, en euros. On cherche le prix qui rapporte le plus.

## Question

- question: Le prix augmente de $x$ euros. Quel est le nouveau nombre de spectateurs ?
- expect: choice
- answer: ${c*s} - {c}x$
- wrong: ${c*s} - x$
- wrong: ${c*s} + {c}x$
- wrong: ${c*s}({p} + x)$
- solution: Pour 1 euro de plus, on perd ${c}$ spectateurs. Pour $x$ euros de plus, on en perd ${c}x$.
- solution: Il en reste ${c*s} - {c}x$.

## Question

- question: Le nouveau prix est ${p} + x$ euros. La recette $f(x)$ est le produit du prix par le nombre de spectateurs. Donnez la forme développée de $f(x)$, en euros.
- expect: expanded
- answer: -{c}x^2 + {2*c*m}x + {r}
- wrong: {c}x^2 + {2*c*m}x + {r}
- wrong: -{c}x^2 + {c*s}x + {r}
- wrong: -{c}x^2 - {2*c*m}x + {r}
- hint: Développez $({p} + x)({c*s} - {c}x)$.
- solution: Le prix est ${p} + x$, et le nombre de spectateurs ${c*s} - {c}x$. On développe :
- solution: $({p} + x)({c*s} - {c}x) = {r} - {c*p}x + {c*s}x - {c}x^2 = -{c}x^2 + {2*c*m}x + {r}$

## Question

- question: Calculez $α$, la valeur de $x$ où $f$ change de sens de variation.
- expect: number
- answer: {m}
- wrong: {2*m}
- wrong: {-m}
- wrong: {m/2}
- hint: $α = -b/(2a)$.
- solution: $α = -b/(2a) = -{2*c*m}/(2 × (-{c})) = {m}$

## Question

- question: Avec ${s}$ euros de plus, il n’y a plus aucun spectateur. Dressez le tableau de variations de $f$ sur $[0 ; {s}]$.
- expect: table
- answer: table: 0 ; {m} ; {s} | {r} ↗ {k} ↘ 0
- wrong: table: 0 ; {m} ; {s} | {r} ↘ {k} ↗ 0
- wrong: table: 0 ; {2*m} ; {s} | {r} ↗ {k} ↘ 0
- wrong: table: 0 ; {s} | {r} ↘ 0
- hint: Le signe de $a$ donne le sens des flèches.
- solution: $a = -{c}$ est négatif : $f$ est croissante, puis décroissante.
- solution: $α = {m}$ est bien dans l’intervalle $[0 ; {s}]$. On calcule les trois images :
- solution: $f(0) = {r}$
- solution: $f({m}) = -{c} × {m}^2 + {2*c*m} × {m} + {r} = -{c*m^2} + {2*c*m^2} + {r} = {k}$
- solution: $f({s}) = -{c} × {s}^2 + {2*c*m} × {s} + {r} = -{c*s^2} + {2*c*m*s} + {r} = 0$
- solution: table: 0 ; {m} ; {s} | {r} ↗ {k} ↘ 0

## Question

- question: Le tableau donne l’augmentation $x$ qui rapporte le plus. Quel est alors le *prix* d’une place, en euros ?
- expect: number
- answer: {p + m}
- wrong: {m}
- wrong: {p}
- wrong: {p + 2*m}
- hint: Ajoutez l’augmentation au prix de départ.
- solution: D’après le tableau de variations, $f$ est maximale pour $x = {m}$.
- solution: $x$ est l’augmentation. On l’ajoute au prix de départ :
- solution: ${p} + {m} = {p+m}$
- solution: Le prix est de ${p+m}$ euros, et la recette de ${k}$ euros.

## Question

- question: Pour quelles augmentations $x$ la recette est-elle la même qu’au départ, c’est-à-dire $f(x) = f(0)$ ?
- expect: set
- answer: 0 ; {2*m}
- wrong: 0 ; {m}
- wrong: {-2*m} ; 0
- wrong: {m} ; {s}
- hint: Les termes sans $x$ s’éliminent. Il reste à factoriser.
- solution: La recette de départ est $f(0) = {r}$. On résout :
- solution: $-{c}x^2 + {2*c*m}x + {r} = {r}$
- solution: $-{c}x^2 + {2*c*m}x = 0$
- solution: $-{c}x(x - {2*m}) = 0$
- solution: $x = 0$ ou $x = {2*m}$
- solution: Avec ${2*m}$ euros de plus, il y a moins de spectateurs, mais la recette est la même.
