---
id: exp-regles
level: bases
skills: ex-reg
preview: $e^(x + y) = e^x × e^y$
---

# Le nombre e et les règles de calcul

> Avec les puissances, $2^3 × 2^4 = 2^(3 + 4)$ : on ajoute les exposants. La fonction exponentielle suit la même règle. C’est pourquoi on la note comme une puissance.

L’exponentielle transforme les sommes en produits : $exp(x + y) = exp(x) × exp(y)$ pour tous réels $x$ et $y$. Elle se calcule donc comme une *puissance*. On note $e = exp(1) ≈ 2,718$, et $e^x = exp(x)$.

chain: $e^0$ ; $e^1$ ; $e^2$ ; $e^3$ | × e

Quand l’exposant augmente de 1, le nombre est multiplié par $e$.

| Règle | Exemple |
|---|---|
| $e^0 = 1$ et $e^1 = e$ | $e^0 + 2 = 3$ |
| $e^(x + y) = e^x × e^y$ | $e^3 × e^5 = e^8$ |
| $e^(-x) = 1/e^x$ | $e^(-2) = 1/e^2$ |
| $e^(x - y) = e^x/e^y$ | $e^7/e^3 = e^4$ |
| $(e^x)^n = e^(nx)$ | $(e^x)^3 = e^(3x)$ |

## Réunir des exponentielles

- Produit : on ajoute les exposants.
- Quotient : on soustrait l’exposant du bas, *en entier*, entre parenthèses.
- Puissance : on multiplie l’exposant.

Exemple : $e^(5x + 1)/e^(2x - 3) = e^(5x + 1 - (2x - 3)) = e^(3x + 4)$.

## Écrire un exposant

Au clavier, on entoure l’exposant de parenthèses : `e^(2x)`. Sans elles, `e^2x` veut dire $(e^2) × x$.

## Examples

| Exemple | Explication |
|---|---|
| $e^(2x) × e^(3x - 1)$ | $e^(2x + 3x - 1) = e^(5x - 1)$ |
| $(e^(2x))^3/e^x$ | $e^(6x - x) = e^(5x)$ |
| $1/(e^x × e^(-4))$ | $e^(-(x - 4)) = e^(-x + 4)$ |
| $exp(a) = 3$ et $exp(b) = 5$ | $exp(2a - b) = 3^2/5 = 9/5$ |

## Trap

Il n’y a pas de règle pour une *somme* d’exponentielles : $e^2 + e^3$ n’est pas $e^5$. Et $(e^x)^2 = e^(2x)$, pas $e^(x^2)$.
