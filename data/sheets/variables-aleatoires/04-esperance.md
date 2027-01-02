---
id: al-esperance
level: bases
skills: al-esp, al-lec
preview: 'law: 0 1/2 ; 1 1/4 ; 5 1/4 | mean'
---

# L’espérance

> Un jeu vaut-il la peine d’être joué ? Une seule partie ne dit rien, car le hasard décide. Mais on peut calculer ce que l’on gagne *en moyenne*.

L’*espérance* $E(X)$ est la moyenne des valeurs de $X$, chacune comptée avec sa probabilité. C’est le résultat moyen que l’on obtient si l’on répète l’expérience un très grand nombre de fois.

law: 0 1/2 ; 2 1/4 ; 6 1/4 | mean

L’espérance est le *point d’équilibre* de la loi. Si chaque barre avait un poids égal à sa probabilité, l’axe tiendrait en équilibre sur ce pivot. Ici, $E(X) = 2$ : la barre en 6, plus loin, compense la grande barre en 0.

## La formule

On multiplie chaque valeur par sa probabilité, puis on ajoute : $E(X) = p_1x_1 + p_2x_2 + ⋯ + p_nx_n$.

Pour la loi du dessin : $E(X) = 0 × 1/2 + 2 × 1/4 + 6 × 1/4 = 0 + 1/2 + 3/2 = 2$.

## Ce que dit l’espérance

Si $X$ est un gain et si $E(X) = 2$, on gagne *en moyenne* 2 € par partie, sur un grand nombre de parties. Sur 100 parties, on peut s’attendre à gagner environ 200 €.

L’espérance n’est pas forcément une valeur de $X$. Pour un dé équilibré, $E(X) = 3,5$ : aucune face ne porte ce nombre.

## Des cas simples

- Si toutes les valeurs ont la même probabilité, l’espérance est leur moyenne.
- Si la loi est symétrique, l’espérance est au centre.
- L’espérance est toujours comprise entre la plus petite et la plus grande valeur.

## Trouver une valeur inconnue

On écrit la formule, puis on résout l’équation. Si $X$ vaut 1 avec la probabilité 0,6 et $a$ avec la probabilité 0,4, et si $E(X) = 3$ : $0,6 + 0,4a = 3$, donc $0,4a = 2,4$ et $a = 6$.

## Examples

| Exemple | Explication |
|---|---|
| valeurs 0 et 10, probabilités 0,8 et 0,2 | $0 × 0,8 + 10 × 0,2 = 2$ |
| un dé équilibré | $(1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3,5$ |
| gains $-1$ et 4, probabilités 0,7 et 0,3 | $-1 × 0,7 + 4 × 0,3 = 0,5$ |

## Trap

On ne fait pas la moyenne simple des valeurs, sauf si elles ont toutes la même probabilité. Et pour une perte, la valeur est *négative*.
