---
id: al-echantillon
level: methodes
skills: al-ech
preview: 'curve: 3.5 | x: 0..10 | y: 1..6'
---

# La moyenne d’un échantillon

> On ne connaît pas toujours les probabilités d’une expérience. On peut alors la répéter, et observer. Peut-on se fier à la moyenne obtenue ?

On répète l’expérience $n$ fois, et on note les résultats : c’est un *échantillon de taille* $n$. Plus $n$ est grand, plus la moyenne de l’échantillon est proche de l’espérance, en général.

curve: 3.5 | x: -1..12 | y: -1..6 | path: (1 ; 6) (2 ; 4) (3 ; 4.67) (4 ; 3.75) (5 ; 3.2) (6 ; 3.67) (7 ; 4) (8 ; 3.63) (9 ; 3.33) (10 ; 3.6) (11 ; 3.45) (12 ; 3.58)

On a lancé un dé 12 fois. La ligne brisée montre la moyenne après chaque lancer : elle bouge beaucoup au début, puis se rapproche de la droite $y = 3,5$, l’espérance.

## Simuler avec Python

- `random()` donne un nombre au hasard entre 0 et 1. Le test `random() < 0.3` est vrai avec la probabilité 0,3.
- `randint(1, 6)` donne un entier au hasard de 1 à 6, comme un dé.

Cette fonction renvoie la moyenne d’un échantillon de taille `n`, pour un dé.

code: from random import randint | def moyenne(n): | → s = 0 | → for k in range(n): | → → x = randint(1, 6) | → → s = s + x | → return s/n

`moyenne(10)` donne un résultat différent à chaque appel. `moyenne(10000)` est presque toujours très proche de 3,5.

## Estimer une espérance inconnue

Quand on ne connaît pas la loi, on observe un grand échantillon. Sa moyenne est une *estimation* de l’espérance. C’est le principe d’un sondage.

## À quelle distance de l’espérance ?

Soit $μ$ l’espérance de $X$, $σ$ son écart type, et $m$ la moyenne d’un échantillon de taille $n$. L’écart entre $m$ et $μ$ est le plus souvent inférieur à $2σ/√n$.

Exemple : avec $σ = 5$ et $n = 100$, on a $2σ/√n = 10/10 = 1$. La moyenne est donc, le plus souvent, à moins de 1 de l’espérance.

Pour le vérifier, on simule beaucoup d’échantillons, et on compte ceux qui conviennent. On trouve en général une proportion proche de 95 %.

## Diviser l’écart par deux

À cause de la racine carrée, il faut *quatre fois* plus d’observations pour diviser cette distance par 2.

## Examples

| Exemple | Explication |
|---|---|
| échantillon 2, 5, 5, 4 | moyenne $16/4 = 4$ |
| $σ = 3$ et $n = 36$ | $2σ/√n = 6/6 = 1$ |
| $σ = 3$ et $n = 144$ | $6/12 = 0,5$ : deux fois moins, avec quatre fois plus d’observations |

## Trap

La moyenne d’un échantillon n’est pas l’espérance : elle change à chaque fois. L’espérance, elle, ne change pas. Et « le plus souvent » ne veut pas dire « toujours ».
