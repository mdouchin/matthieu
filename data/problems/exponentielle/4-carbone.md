---
id: ex-prb-4
level: methodes
skill: ex-prb
sheet: exp-modeliser
draw: n = 2..5 ; m = 2..9
---

# Dater un os avec le carbone 14

Un être vivant contient du carbone 14. À sa mort, cette quantité diminue : elle est divisée par 2 tous les 5 700 ans environ. On la modélise par $f(x) = Ae^(-kx)$, où $x$ est le temps en années depuis la mort, et $k > 0$.

## Question

- question: Que représente le nombre $A$ ?
- expect: choice
- answer: la quantité au moment de la mort
- wrong: la quantité perdue chaque année
- wrong: la quantité après 5 700 ans
- wrong: la durée totale
- hint: Calculez $f(0)$.
- solution: $f(0) = A × e^0 = A$ : c’est la quantité au moment de la mort.

## Question

- sheet: exp-regles
- question: Après 5 700 ans, la quantité est divisée par 2 : $f(5700) = A/2$. Que vaut $e^(-5700k)$ ?
- expect: number
- answer: 1/2
- wrong: 2
- wrong: -1/2
- wrong: 0
- hint: Divisez l’égalité par $A$.
- solution: $Ae^(-5700k) = A/2$
- solution: On divise par $A$, qui n’est pas nul : $e^(-5700k) = 1/2$.

## Question

- question: Utilisez ce résultat. Quelle fraction de $A$ reste-t-il après {5700*n} ans ?
- expect: number
- answer: {1/2^n}
- wrong: {1/(2*n)}
- wrong: {1/n}
- wrong: {1/2^(n + 1)}
- hint: ${5700*n} = {n} × 5700$, et $e^(-{n} × 5700k) = (e^(-5700k))^{n}$.
- solution: ${5700*n} = {n} × 5700$, donc $e^(-{5700*n}k) = (e^(-5700k))^{n}$.
- solution: $(1/2)^{n} = {1/2^n}$

## Question

- question: Dans un os, il reste un seizième de la quantité de départ. Quel est son âge, en années ?
- expect: number
- answer: 22800
- wrong: 91200
- wrong: 17100
- wrong: 28500
- hint: Écrivez $1/16$ comme une puissance de $1/2$.
- solution: $1/16 = (1/2)^4$ : la quantité a été divisée 4 fois par 2.
- solution: $4 × 5700 = 22800$
- solution: L’os a environ 22 800 ans.

## Question

- sheet: exp-deriver
- question: La vitesse de disparition est proportionnelle à la quantité présente : $f'(x) = c × f(x)$. Exprimez $c$ avec $k$.
- expect: choice
- answer: $c = -k$
- wrong: $c = k$
- wrong: $c = -Ak$
- wrong: $c = 1/k$
- hint: La dérivée de $e^(ax)$ est $ae^(ax)$.
- solution: $f'(x) = A × (-k)e^(-kx) = -k × f(x)$
- solution: Donc $c = -k$. Plus il reste de carbone 14, plus il en disparaît vite.
