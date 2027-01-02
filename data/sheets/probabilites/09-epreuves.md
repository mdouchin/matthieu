---
id: epreuves
level: methodes
skills: pb-rep
preview: $1/2 × 1/6 = 1/12$
---

# Deux épreuves indépendantes

> On lance deux dés, ou on tire deux fois une carte en la remettant. Le premier résultat ne change rien au second : le calcul devient plus simple.

Deux épreuves sont indépendantes si le résultat de l’une ne change pas l’autre : deux dés, ou deux tirages *avec remise*. On multiplie alors les probabilités.

## Avec un tableau

Pour deux dés, on fait un tableau de 6 lignes et 6 colonnes : 36 cases de même probabilité. Pour la somme, voici le nombre de cases :

| Somme | 2 ou 12 | 3 ou 11 | 4 ou 10 | 5 ou 9 | 6 ou 8 | 7 |
|---|---|---|---|---|---|---|
| cases, pour chacune | 1 | 2 | 3 | 4 | 5 | 6 |

## Avec un arbre

Une urne a 3 boules rouges et 2 bleues. On tire deux boules avec remise : au deuxième niveau, les probabilités ne changent pas.

tree: R 3/5 [R 3/5 ; B 2/5] ; B 2/5 [R 3/5 ; B 2/5]

- Avec remise, les tirages sont indépendants. Sans remise, ils ne le sont pas.
- « Une seule rouge » réunit deux chemins : RB et BR.

## Examples

| Exemple | Explication |
|---|---|
| pile, puis 6 au dé | $1/2 × 1/6 = 1/12$ |
| somme de deux dés égale à 7 | $6/36 = 1/6$ |
| deux rouges, avec remise | $3/5 × 3/5 = 9/25$ |

## Trap

Une pièce n’a pas de mémoire. Après cinq « pile », la probabilité de « face » est toujours $1/2$.
