---
id: sd-pro-5
level: methodes
skill: sd-pro
sheet: canonique
draw: h = 2..6 ; w = 1..7
let: b = 2*h ; c = w^2 + 2*h*w ; n = h + w
---

# Compléter un carré avec des aires

On résout l’équation $x^2 + {b}x = {c}$ avec des aires. On dessine un carré de côté $x$, et on colle sur deux de ses côtés un rectangle de dimensions $x$ et ${h}$. L’aire de cette figure est $x^2 + {b}x$, donc ${c}$. Il manque un petit carré dans un coin pour former un grand carré.

## Question

- question: Quelle est l’aire du petit carré manquant ?
- expect: number
- answer: {h^2}
- wrong: {2*h}
- wrong: {h}
- wrong: {b^2}
- hint: Son côté est la largeur des rectangles.
- solution: Le côté du petit carré est la largeur des rectangles : ${h}$.
- solution: ${h}^2 = {h^2}$

## Question

- question: Quel est le côté du grand carré, en fonction de $x$ ?
- expect: choice
- answer: $x + {h}$
- wrong: $x + {b}$
- wrong: $x^2 + {h}$
- wrong: ${h}x$
- solution: Le côté du grand carré est formé du côté $x$, puis de la largeur ${h}$ d’un rectangle.
- solution: Il mesure donc $x + {h}$.
- solution: On le vérifie avec les aires :
- solution: $(x + {h})^2 = x^2 + {2*h}x + {h^2}$

## Question

- question: Quelle est l’aire du grand carré ?
- expect: number
- answer: {n^2}
- wrong: {c}
- wrong: {c + b}
- wrong: {c - h^2}
- hint: Ajoutez l’aire du petit carré à l’aire de la figure.
- solution: On ajoute l’aire du petit carré à celle de la figure :
- solution: ${c} + {h^2} = {n^2}$

## Question

- question: On connaît maintenant le côté du grand carré et son aire. Quelle solution positive trouve-t-on ?
- expect: number
- answer: {w}
- wrong: {n}
- wrong: {-n - h}
- wrong: {w + 1}
- solution: L’aire du grand carré est ${n^2}$, et son côté est positif :
- solution: $(x + {h})^2 = {n^2}$
- solution: $x + {h} = {n}$
- solution: $x = {n} - {h} = {w}$

## Question

- question: Une longueur n’est jamais négative. Pourtant, deux nombres ont pour carré l’aire du grand carré. Quelle solution ne se voit pas sur le dessin ?
- expect: number
- answer: {-n - h}
- wrong: {-w}
- wrong: {-n}
- wrong: {n + h}
- hint: $x + {h}$ peut aussi être égal à ${-n}$.
- solution: Un second nombre a pour carré ${n^2}$ : c’est ${-n}$.
- solution: $x + {h} = {-n}$
- solution: $x = {-n} - {h} = {-n-h}$
- solution: Une longueur négative n’avait pas de sens pour lui.
