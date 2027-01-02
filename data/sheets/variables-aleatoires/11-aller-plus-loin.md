---
id: al-aller-plus-loin
level: defis
extra: oui
skills: al-dem
preview: $E((X - x)^2)$
---

# Pour aller plus loin : le nombre le plus proche de X

> Par quel nombre unique résumer une variable aléatoire ? L’espérance semble un bon choix. Est-ce le meilleur ?

On veut remplacer $X$ par un seul nombre $x$, en se trompant le moins possible. On mesure l’erreur par $f(x) = E((X - x)^2)$, la moyenne des carrés des écarts. C’est un approfondissement, il n’est pas exigible.

curve: x^2 - 4x + 6 | x: -1..5 | y: -1..7 | points: (2 ; 2) | axis: 2

Voici la courbe de $f$ pour une variable $X$ d’espérance 2 et de variance 2. C’est une parabole : son sommet est atteint en $x = 2$, et sa hauteur vaut 2.

## Le résultat

La fonction $f$ est minimale en $x = E(X)$, et son minimum est $V(X)$. L’espérance est donc le nombre le *plus proche* de $X$, au sens des carrés. Et la variance est l’erreur qui reste.

## Pourquoi

- On développe : $(X - x)^2 = X^2 - 2xX + x^2$.
- Linéarité de l’espérance : $f(x) = E(X^2) - 2xE(X) + x^2$.
- C’est un trinôme en $x$, avec $a = 1$ et $b = -2E(X)$. Son sommet est en $-b/(2a) = E(X)$.
- Le minimum vaut $f(E(X)) = E((X - E(X))^2) = V(X)$.

## Une autre écriture

La forme canonique de ce trinôme est $f(x) = (x - E(X))^2 + V(X)$. Avec $x = 0$, on retrouve la formule de König-Huygens : $E(X^2) = (E(X))^2 + V(X)$.

## Examples

| Exemple | Explication |
|---|---|
| $E(X) = 3$ et $V(X) = 4$ | $f(x) = (x - 3)^2 + 4$ |
| même variable, $x = 5$ | $f(5) = 4 + 4 = 8$ |
| $f(x) = x^2 - 10x + 27$ | $E(X) = 5$ et $V(X) = 27 - 25 = 2$ |

## Trap

Ne confondez pas $X$ et $x$ : la majuscule est la variable aléatoire, la minuscule est le nombre que l’on choisit.
