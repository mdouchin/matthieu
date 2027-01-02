---
id: exp-signe
level: bases
skills: ex-sig
preview: $e^x > 0$
---

# Signe et sens de variation

> Une puissance de 2 reste positive, même avec un exposant négatif : $2^(-3) = 1/8$. Et $e^x$ ? Son signe donne aussi le sens de variation de la fonction, puisqu’elle est sa propre dérivée.

Pour tout réel $x$, $e^x > 0$ : une exponentielle n’est *jamais* nulle ni négative. Comme sa dérivée est elle-même, la fonction exponentielle est strictement *croissante* sur $ℝ$.

curve: e^x | x: -4..3 | y: -1..6 | points: (0 ; 1) (1 ; 2.718) | numbers

- À gauche, la courbe se rapproche de l’axe des abscisses sans le toucher. À droite, elle monte de plus en plus vite.
- Si $x < 0$, alors $0 < e^x < 1$. Si $x > 0$, alors $e^x > 1$.

## Comparer, encadrer

- L’exponentielle garde l’ordre : $a < b$ équivaut à $e^a < e^b$.
- Si $2 ≤ x ≤ 5$, alors $e^2 ≤ e^x ≤ e^5$.
- On multiplie ensuite par un nombre, puis on ajoute. Multiplier par un nombre *négatif* change l’ordre.

Exemple : si $0 ≤ x ≤ 1$, alors $1 ≤ e^x ≤ e$, donc $-2e ≤ -2e^x ≤ -2$, et $5 - 2e ≤ 5 - 2e^x ≤ 3$.

- Quand $x$ décrit $ℝ$, $e^x$ prend toutes les valeurs de $]0 ; +∞[$.

## Le signe d’un produit

$e^x$ est positif : le signe de $(2x - 6)e^x$ est celui de $2x - 6$. Avec un trinôme, c’est le signe du trinôme : pour $(x - 1)(x - 4)e^x$, positif à l’extérieur des racines 1 et 4.

## Examples

| Exemple | Explication |
|---|---|
| $-3e^x$ | toujours négatif |
| $e^(-5)$ | positif : $1/e^5$, entre 0 et 1 |
| $e^(1,2)$ et $e^(1,5)$ | $1,2 < 1,5$, donc $e^(1,2) < e^(1,5)$ |
| $(x - 3)e^x > 0$ | $x - 3 > 0$, donc $S = ]3 ; +∞[$ |
| $e^x + 4$ sur $ℝ$ | toutes les valeurs de $]4 ; +∞[$ |

## Trap

Un exposant négatif ne donne pas un nombre négatif : $e^(-5)$ est petit, mais *positif*.
