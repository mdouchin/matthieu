---
id: operations
level: bases
skills: de-som
preview: $(u + v)' = u' + v'$
---

# Dériver une somme

> On connaît la dérivée de $x^2$ et celle de $x$. Pour dériver $5x^2 + 3x$, faut-il repartir de zéro ?

On dérive une somme terme par terme, et une constante qui multiplie reste devant : $(u + v)' = u' + v'$ et $(ku)' = ku'$.

| Fonction | Dérivée |
|---|---|
| $5x^2$ | $5 × 2x = 10x$ |
| $-2x^3$ | $-2 × 3x^2 = -6x^2$ |
| $4/x$ | $4 × (-1/x^2) = -4/x^2$ |
| $x^2/3$ | $(2x)/3$ |

## La méthode

- On repère chaque terme et sa constante.
- On dérive chaque terme avec le tableau des dérivées.
- La dérivée d’une constante seule est 0 : elle disparaît.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = 3x^2 - 5x + 7$ | $f'(x) = 6x - 5$ |
| $f(x) = 2x^3 + x^2 - 4$ | $f'(x) = 6x^2 + 2x$ |
| $f(x) = x^2 + 1/x$ | $f'(x) = 2x - 1/x^2$ |

## Trap

Une constante *seule* disparaît, mais une constante qui *multiplie* reste. Deux fonctions qui diffèrent d’une constante ont la même dérivée.
