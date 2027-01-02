---
id: al-variance
level: methodes
skills: al-var, al-lec
preview: 'law: 0 1/4 ; 2 1/2 ; 4 1/4 | mean | spread'
---

# Variance et écart type

> Deux jeux rapportent 10 euros en moyenne. Le premier donne entre 9 et 11 euros ; le second, 0 ou 20 euros. La moyenne ne dit pas tout : il faut aussi mesurer la *dispersion*.

L’espérance donne le centre de la loi. La *variance* $V(X)$ et l’*écart type* $σ(X)$ disent si les valeurs sont serrées autour de ce centre, ou étalées.

law: 3 1/4 ; 4 1/2 ; 5 1/4 | mean | spread | x: 0..8

law: 0 1/4 ; 4 1/2 ; 8 1/4 | mean | spread | x: 0..8

Ces deux lois ont la même espérance, 4. En haut, les valeurs restent près de 4 : l’écart type est petit. En bas, elles s’en éloignent : l’écart type est quatre fois plus grand.

## La formule

La variance est la moyenne des *carrés* des écarts à l’espérance : $V(X) = p_1(x_1 - E(X))^2 + ⋯ + p_n(x_n - E(X))^2$.

L’écart type est sa racine carrée : $σ(X) = √(V(X))$. Il a la même unité que $X$.

## La méthode

Pour la seconde loi, avec les valeurs 0, 4 et 8 :

- On calcule l’espérance : $E(X) = 0 × 1/4 + 4 × 1/2 + 8 × 1/4 = 4$.
- On calcule chaque écart au carré : $(0 - 4)^2 = 16$, $(4 - 4)^2 = 0$ et $(8 - 4)^2 = 16$.
- On multiplie par les probabilités et on ajoute : $V(X) = 16 × 1/4 + 0 × 1/2 + 16 × 1/4 = 8$.
- On prend la racine : $σ(X) = √8 = 2√2$, soit environ 2,8.

## Pourquoi des carrés ?

Les écarts $x_i - E(X)$ sont tantôt positifs, tantôt négatifs : leur moyenne est toujours nulle. Les carrés sont positifs, et ne s’annulent pas entre eux.

Donc $V(X)$ n’est jamais négative. Elle est nulle seulement si $X$ prend toujours la même valeur.

## Changer X

- *Ajouter un nombre* décale toute la loi, sans l’étaler : $V(X + b) = V(X)$.
- *Multiplier par a* étire les écarts : $V(aX) = a^2V(X)$.

En résumé, $V(aX + b) = a^2V(X)$. Pour $a > 0$, l’écart type est multiplié par $a$.

## Examples

| Exemple | Explication |
|---|---|
| valeurs $-1$ et 1, probabilité $1/2$ chacune | $E(X) = 0$ et $V(X) = 1 × 1/2 + 1 × 1/2 = 1$ |
| $V(X) = 9$ | $σ(X) = √9 = 3$ |
| $V(X) = 4$ | $V(3X + 5) = 9 × 4 = 36$ et $σ(3X + 5) = 6$ |

## Trap

On élève au carré l’*écart*, pas la probabilité. Et on n’oublie pas la racine carrée à la fin pour l’écart type.
