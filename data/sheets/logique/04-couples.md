---
id: lo-couples
level: methodes
skills: lo-cou
preview: $(x ; y) ∈ A × B$
---

# Couples et produit cartésien

> Pour repérer une case sur un plateau, on donne sa colonne, puis sa ligne. Une seule information ne suffit pas, et l’ordre compte.

Un *couple* $(x ; y)$ est formé de deux éléments, *dans un ordre*. L’ensemble des couples $(x ; y)$ avec $x ∈ A$ et $y ∈ B$ est le *produit cartésien* de $A$ et $B$, noté $A × B$, et lu « $A$ croix $B$ ».

frame: -1..4 -1..3 | point: 1,1 ne | point: 2,1 ne | point: 3,1 ne | point: 1,2 ne | point: 2,2 ne | point: 3,2 ne (3 ; 2)

Ici, $A = \{1 ; 2 ; 3\}$ et $B = \{1 ; 2\}$. Chaque point est un couple : 3 choix pour $x$, et pour chacun 2 choix pour $y$.

## Compter les couples

$Card(A × B) = Card(A) × Card(B)$. Ici, $3 × 2 = 6$ couples.

On fait ce calcul dès que l’on choisit une chose *puis* une autre : une entrée et un plat, le résultat de deux dés.

## Le carré d’un ensemble

- $A × A$ se note aussi $A^2$ : les deux éléments viennent du même ensemble.
- $ℝ^2$ est l’ensemble des couples de réels : ce sont les coordonnées des points du plan.
- Avec trois éléments, $(x ; y ; z)$ est un *triplet*.

## Choisir des couples

Parmi les $n^2$ couples d’un ensemble à $n$ éléments, $n$ ont leurs deux éléments égaux. Il en reste $n^2 - n = n(n - 1)$ où ils sont différents.

Si l’ordre ne compte pas, comme pour former une équipe de deux, $(x ; y)$ et $(y ; x)$ donnent la même équipe : on divise par 2.

## Examples

| Exemple | Explication |
|---|---|
| $A × B$, avec $A = \{1 ; 2\}$ et $B = \{5 ; 6\}$ | $(1 ; 5)$, $(1 ; 6)$, $(2 ; 5)$ et $(2 ; 6)$ |
| deux dés à 6 faces | $6 × 6 = 36$ couples |
| un délégué et un suppléant parmi 30 élèves | $30 × 29 = 870$ couples |
| une équipe de 2 parmi 10 | $(10 × 9)/2 = 45$ équipes |

## Trap

$(2 ; 5)$ et $(5 ; 2)$ sont deux couples différents, alors que $\{2 ; 5\}$ et $\{5 ; 2\}$ sont le même ensemble.
