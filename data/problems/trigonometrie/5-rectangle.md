---
id: tr-prb-5
level: defis
skill: tr-prb
sheet: relation-trigonometrique
draw: r = 2..9
---

# Le plus grand rectangle dans un disque

On découpe un rectangle dans un disque de rayon {r} dm. Ses quatre sommets sont sur le cercle, et son centre est celui du disque. Dans un repère de même centre, aux axes parallèles aux côtés, le sommet en haut à droite est $M({r}cos(x) ; {r}sin(x))$, avec $x$ entre $0$ et $π/2$.

## Question

- sheet: cosinus-sinus
- question: Quelle est la largeur du rectangle, parallèlement à l’axe horizontal, en dm ?
- expect: trigo
- answer: {2*r}cos(x)
- wrong: {r}cos(x)
- wrong: {2*r}sin(x)
- wrong: {4*r}cos(x)
- hint: Le sommet en haut à gauche a une abscisse opposée à celle de $M$.
- solution: Le rectangle va de l’abscisse $-{r}cos(x)$ à l’abscisse ${r}cos(x)$.
- solution: Sa largeur est donc ${2*r}cos(x)$.

## Question

- question: De la même façon, sa hauteur est ${2*r}sin(x)$. Quelle est son aire, en dm² ?
- expect: trigo
- answer: {4*r^2}cos(x)sin(x)
- wrong: {2*r}cos(x)sin(x)
- wrong: {4*r}cos(x)sin(x)
- wrong: {2*r^2}cos(x)sin(x)
- hint: Multipliez la largeur par la hauteur.
- solution: On multiplie la largeur par la hauteur :
- solution: ${2*r}cos(x) × {2*r}sin(x) = {4*r^2}cos(x)sin(x)$

## Question

- question: On oublie le rectangle un instant. Développez $(cos(x) - sin(x))^2$, puis simplifiez avec $cos^2(x) + sin^2(x) = 1$.
- expect: choice
- answer: $1 - 2cos(x)sin(x)$
- wrong: $1 + 2cos(x)sin(x)$
- wrong: $1$
- wrong: $cos^2(x) - sin^2(x)$
- hint: Identité remarquable : $(a - b)^2 = a^2 - 2ab + b^2$.
- solution: Identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$ :
- solution: $(cos(x) - sin(x))^2 = cos^2(x) - 2cos(x)sin(x) + sin^2(x) = 1 - 2cos(x)sin(x)$

## Question

- question: Un carré est toujours positif ou nul, donc $1 - 2cos(x)sin(x) ≥ 0$. Quelle est la plus grande valeur possible de $cos(x)sin(x)$ ?
- expect: number
- answer: 1/2
- wrong: 1
- wrong: 2
- wrong: 0
- hint: Isolez $cos(x)sin(x)$ dans cette inégalité.
- solution: $1 ≥ 2cos(x)sin(x)$, donc $cos(x)sin(x) ≤ 1/2$.
- solution: Cette valeur est atteinte quand le carré est nul, donc quand $cos(x) = sin(x)$.

## Question

- sheet: valeurs-remarquables
- question: Le maximum est atteint quand $cos(x) = sin(x)$. Pour quel angle $x$, entre $0$ et $π/2$ ?
- expect: number
- answer: π/4
- wrong: π/3
- wrong: π/6
- wrong: π/2
- hint: Cherchez dans les valeurs remarquables.
- solution: $cos(π/4) = sin(π/4) = √2/2$, donc $x = π/4$.
- solution: La largeur et la hauteur sont alors égales : le rectangle est un carré.

## Question

- question: L’aire est ${4*r^2}cos(x)sin(x)$, et $cos(x)sin(x)$ vaut au plus $1/2$. Quelle est la plus grande aire possible, en dm² ?
- expect: number
- answer: {2*r^2}
- wrong: {4*r^2}
- wrong: {r^2}
- wrong: {pi: r^2}
- hint: Remplacez $cos(x)sin(x)$ par sa plus grande valeur.
- solution: On remplace $cos(x)sin(x)$ par sa plus grande valeur :
- solution: ${4*r^2} × 1/2 = {2*r^2}$
