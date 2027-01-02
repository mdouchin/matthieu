---
id: al-determiner
level: methodes
skills: al-mod
preview: 'tree: R 3/5 [R 3/5 ; B 2/5] ; B 2/5 [R 3/5 ; B 2/5]'
---

# Déterminer une loi

> Avec deux dés, la somme 7 sort plus souvent que la somme 2. Pourquoi ? Plusieurs résultats donnent 7, et un seul donne 2.

Pour trouver une loi, on cherche d’abord les valeurs possibles de $X$. Puis, pour chaque valeur, on rassemble les résultats qui la donnent, et on calcule leur probabilité.

tree: R 3/5 [R 3/5 ; B 2/5] ; B 2/5 [R 3/5 ; B 2/5]

Une urne a 3 boules rouges et 2 bleues. On tire deux boules *avec remise*, et $X$ est le nombre de rouges. L’arbre montre tous les résultats : RR donne 2, RB et BR donnent 1, BB donne 0.

- $P(X = 2) = 3/5 × 3/5 = 9/25$
- $P(X = 1) = 3/5 × 2/5 + 2/5 × 3/5 = 12/25$ : deux chemins donnent une seule rouge.
- $P(X = 0) = 2/5 × 2/5 = 4/25$

La somme vaut $25/25 = 1$ : c’est la vérification à toujours faire.

law: 0 4/25 ; 1 12/25 ; 2 9/25

## Quand tous les résultats ont la même chance

On compte : le nombre de résultats favorables, divisé par le nombre total. Avec un dé équilibré, si $X$ vaut 10 pour un 6, et 0 sinon, alors $P(X = 10) = 1/6$ et $P(X = 0) = 5/6$.

## Avec deux dés

On dresse un tableau de 36 cases. Pour $X$, le plus grand des deux dés, voici les cases où $X = 3$ : $(1 ; 3)$, $(2 ; 3)$, $(3 ; 3)$, $(3 ; 2)$ et $(3 ; 1)$. Donc $P(X = 3) = 5/36$.

## Sans remise

La seconde probabilité change, car il y a une boule de moins. Avec 3 rouges et 2 bleues, sans remise : $P(X = 2) = 3/5 × 2/4 = 3/10$.

## Jusqu’au premier succès

On répète une épreuve, et $X$ est le rang du premier succès. Pour $X = 3$, il faut échouer deux fois, puis réussir. Avec une probabilité de succès de $1/4$ : $P(X = 3) = 3/4 × 3/4 × 1/4 = 9/64$.

## Examples

| Exemple | Explication |
|---|---|
| 5 tickets : trois à 0 €, deux à 10 € | $P(X = 0) = 3/5$ et $P(X = 10) = 2/5$ |
| somme de deux dés égale à 3 | $(1 ; 2)$ et $(2 ; 1)$ : $2/36 = 1/18$ |
| trois lancers de pièce, 2 « pile » | PPF, PFP, FPP : $3/8$ |

## Trap

RB et BR sont *deux* chemins différents : pour une seule rouge, on ajoute les deux. Et on termine toujours en vérifiant que la somme vaut 1.
