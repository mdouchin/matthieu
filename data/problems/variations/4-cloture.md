---
id: va-prb-4
level: methodes
skill: va-prb
sheet: optimiser
draw: a = 3..12
let: m = a^2 ; k = 4*a
---

# Le potager le moins cher à clôturer

On veut un potager rectangulaire de ${m}$ m², avec le moins de clôture possible. On note $x$ la longueur d’un côté, en mètres.

## Question

- question: Quelle est la longueur de l’autre côté, en mètres ?
- expect: choice
- answer: ${m}/x$
- wrong: ${m} - x$
- wrong: ${m}x$
- wrong: ${m/2} - x$
- solution: Le produit des deux côtés est l’aire, ${m}$. L’autre côté mesure donc ${m}/x$.

## Question

- question: Le périmètre est $P(x) = 2x + {2*m}/x$. Donnez $P'(x)$.
- expect: function
- answer: 2 - {2*m}/x^2
- wrong: 2 + {2*m}/x^2
- wrong: 2x - {2*m}/x^2
- wrong: 2 - {2*m}/x
- solution: La dérivée de $1/x$ est $-1/x^2$ :
- solution: $P'(x) = 2 - {2*m}/x^2$

## Question

- question: On peut écrire $P'(x) = (2x^2 - {2*m})/x^2$, qui a le signe de son numérateur. Pour quelle valeur de $x$ le périmètre est-il minimal ?
- expect: number
- answer: {a}
- wrong: {m}
- wrong: {2*a}
- wrong: {a + 1}
- hint: Résolvez $2x^2 - {2*m} = 0$, avec $x > 0$.
- solution: $P'(x) = (2x^2 - {2*m})/x^2$ a le signe de $2x^2 - {2*m}$.
- solution: $2x^2 - {2*m} = 0$
- solution: $x^2 = {m}$
- solution: Comme $x > 0$, $x = {a}$. $P'(x)$ est négatif avant, positif après : c’est un minimum.

## Question

- question: Quelle longueur de clôture faut-il alors, en mètres ?
- expect: number
- answer: {k}
- wrong: {2*a}
- wrong: {m}
- wrong: {k + 2}
- solution: $P({a}) = 2 × {a} + {2*m}/{a} = {2*a} + {2*a} = {k}$
- solution: Il faut ${k}$ m de clôture. L’autre côté mesure ${m}/{a} = {a}$ m : le potager est carré.
