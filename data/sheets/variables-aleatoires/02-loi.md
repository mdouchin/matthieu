---
id: al-loi
level: bases
skills: al-loi, al-lec
preview: 'grid: $x_i$ ; 0 ; 1 ; 2 | $p_i$ ; 1/4 ; 1/2 ; 1/4'
---

# La loi d’une variable aléatoire

> Savoir que l’on peut gagner 100 euros ne suffit pas : avec quelle probabilité ? Il faut les deux informations ensemble.

Donner la *loi* de $X$, c’est donner toutes ses valeurs, et la probabilité de chacune. On la présente dans un tableau.

law: 0 1/4 ; 1 1/2 ; 2 1/4

Voici la loi du nombre de « pile » en deux lancers. Chaque barre est une valeur de $X$, et sa hauteur est sa probabilité. Le même renseignement tient dans un tableau :

grid: $x_i$ ; 0 ; 1 ; 2 | $P(X = x_i)$ ; $1/4$ ; $1/2$ ; $1/4$

## La somme vaut 1

$X$ prend forcément l’une de ses valeurs : la somme des probabilités est égale à 1. Ici, $1/4 + 1/2 + 1/4 = 1$.

- Chaque probabilité est comprise entre 0 et 1.
- S’il manque une seule probabilité, on soustrait les autres de 1.

## Calculer la probabilité d’un événement

On ajoute les probabilités des valeurs qui conviennent.

- $P(X ≤ 1) = P(X = 0) + P(X = 1) = 1/4 + 1/2 = 3/4$
- $P(X ≥ 1) = P(X = 1) + P(X = 2) = 1/2 + 1/4 = 3/4$

Quand beaucoup de valeurs conviennent, on passe par le contraire : $P(X ≥ 1) = 1 - P(X = 0)$.

## Avec une probabilité inconnue

Si une probabilité s’écrit avec une lettre, on écrit que la somme vaut 1, puis on résout. Avec $p$, $2p$ et $3p$ : $p + 2p + 3p = 1$, donc $6p = 1$ et $p = 1/6$.

## Sachant que

Une probabilité conditionnelle se calcule comme d’habitude. Sachant que $X ≥ 1$, la probabilité que $X = 2$ est $P(X = 2)/(P(X ≥ 1))$, soit $1/4$ divisé par $3/4$ : on trouve $1/3$.

## Examples

| Exemple | Explication |
|---|---|
| 0,2 ; 0,5 ; ? | $1 - 0,2 - 0,5 = 0,3$ |
| 0,4 ; 0,4 ; 0,4 | la somme est 1,2 : ce n’est pas une loi |
| $P(X = 0) = 0,1$ | $P(X ≥ 1) = 1 - 0,1 = 0,9$, si $X$ est un entier positif |

## Trap

$P(X ≤ 1)$ compte aussi la valeur 1, alors que $P(X < 1)$ ne la compte pas. Et on ajoute les *probabilités*, jamais les valeurs.
