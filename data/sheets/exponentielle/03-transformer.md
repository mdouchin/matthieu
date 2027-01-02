---
id: exp-transformer
level: methodes
skills: ex-tra
preview: $(e^x + 1)^2$
---

# Développer, factoriser

> Pour résoudre une équation ou étudier un signe, il faut souvent changer l’écriture d’une expression. Avec des exponentielles, les règles habituelles marchent-elles encore ?

On traite $e^x$ comme une lettre : on développe et on factorise comme d’habitude. À la fin, on réunit les exponentielles avec $e^x × e^x = e^(2x)$.

## Développer

- $e^x(e^x + 3) = e^(2x) + 3e^x$.
- Identités remarquables : $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ et $(a + b)(a - b) = a^2 - b^2$.

Exemple avec $a = e^x$ et $b = 4$ : $(e^x + 4)^2 = (e^x)^2 + 2 × e^x × 4 + 4^2 = e^(2x) + 8e^x + 16$.

- Simplification utile : $e^x × e^(-x) = e^0 = 1$.

## Factoriser

- Facteur commun : $3xe^x + 2e^x = (3x + 2)e^x$.
- Différence de deux carrés : $e^(2x) - 9 = (e^x)^2 - 3^2 = (e^x - 3)(e^x + 3)$.

## Simplifier un quotient

On divise chaque terme du haut : $(e^(3x) + 2e^x)/e^x = e^(3x - x) + 2 = e^(2x) + 2$.

## Examples

| Exemple | Explication |
|---|---|
| $4e^x + 3e^x$ | $7e^x$, comme $4a + 3a = 7a$ |
| $(e^x - 2)(e^x + 5)$ | $e^(2x) + 5e^x - 2e^x - 10 = e^(2x) + 3e^x - 10$ |
| $(e^x + e^(-x))^2$ | $e^(2x) + 2 × 1 + e^(-2x) = e^(2x) + e^(-2x) + 2$ |
| $x^2e^x - 5e^x$ | $(x^2 - 5)e^x$ |

## Trap

$(e^x + 4)^2$ n’est pas $e^(2x) + 16$ : n’oubliez pas le double produit.
