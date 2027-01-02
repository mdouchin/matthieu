---
id: bernoulli
level: methodes
skills: pb-rep, pb-lec
preview: 'tree: S p [S p ; E] ; E [S p ; E]'
---

# Répéter une épreuve de Bernoulli

> Un tir réussi ou raté, une pièce bonne ou défectueuse : souvent, il n’y a que deux résultats possibles. Que se passe-t-il quand on recommence plusieurs fois ?

Une épreuve de Bernoulli a deux issues : *succès* S, de probabilité $p$, et *échec* E, de probabilité $1 - p$. Quand on la répète de façon indépendante, l’arbre a les mêmes probabilités à chaque niveau.

tree: S p [S p [S p ; E] ; E [S p ; E]] ; E [S p [S p ; E] ; E [S p ; E]]

## La méthode

- On compte les chemins qui conviennent.
- On calcule la probabilité d’un seul de ces chemins : ils ont tous la même.
- On multiplie ces deux nombres.

| Pour 3 répétitions | Chemins | Probabilité |
|---|---|---|
| 3 succès | SSS | $p^3$ |
| 2 succès | SSE, SES, ESS | $3p^2(1 - p)$ |
| 1 succès | SEE, ESE, EES | $3p(1 - p)^2$ |
| aucun succès | EEE | $(1 - p)^3$ |

- Pour « au moins un succès », on passe par le contraire : $1 - (1 - p)^n$.

## Examples

| Exemple | Explication |
|---|---|
| $p = 0,2$, trois fois, un seul succès | $3 × 0,2 × 0,8^2 = 0,384$ |
| $p = 0,2$, trois fois, au moins un succès | $1 - 0,8^3 = 0,488$ |

## Trap

N’oubliez pas de compter les chemins. $p(1 - p)^2$ est la probabilité d’un succès *à une place précise*, pas de « un succès » en général.
