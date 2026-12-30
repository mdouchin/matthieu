---
id: pb-dem-6
level: defis
skill: pb-dem
sheet: bernoulli
---

# Au moins un succès

## Statement

On répète $n$ fois, de façon indépendante, une épreuve dont la probabilité de succès est $p$. Montrer que la probabilité d’obtenir au moins un succès est $1 - (1 - p)^n$.

## Steps

1. Le contraire de « au moins un succès » est « aucun succès », c’est-à-dire $n$ échecs.
2. La probabilité d’un échec est $1 - p$.
3. Les épreuves sont indépendantes : on multiplie les probabilités le long du chemin.
4. La probabilité de $n$ échecs est donc $(1 - p)^n$.
5. On revient à l’événement de départ : sa probabilité est $1 - (1 - p)^n$.

## Extra

- On additionne les $n$ probabilités de succès : $np$.

## Order

- 1 2 3 4 5
- 2 1 3 4 5

## Comment

Avec $p = 0,5$ et $n = 3$, l’étape en trop donnerait 1,5 : ce n’est pas une probabilité.
