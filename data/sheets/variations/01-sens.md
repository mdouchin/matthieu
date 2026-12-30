---
id: sens-derivee
level: bases
skills: va-sig
preview: 'table: 0 ; 2 ; 5 | - + | ↘ 1 ↗'
---

# Signe de la dérivée et sens de variation

La dérivée donne la pente des tangentes. Là où $f'(x)$ est positif, la courbe monte ; là où il est négatif, elle descend.

| Signe de $f'(x)$ sur un intervalle | Sens de variation de $f$ |
|---|---|
| $f'(x) > 0$ | strictement croissante |
| $f'(x) < 0$ | strictement décroissante |
| $f'(x) = 0$ partout | constante |

- Si $f'(x)$ s’annule seulement en quelques points, sans changer de signe, $f$ garde le même sens.
- Le signe de $f(x)$, lui, n’a rien à voir.

## Trouver le signe de la dérivée

- Premier degré : on résout $f'(x) > 0$.
- Second degré : on cherche les racines, puis le signe de $a$.
- Quotient : on réduit au même dénominateur. Souvent, le dénominateur est un carré, et seul le numérateur compte.

## Examples

| Exemple | Explication |
|---|---|
| $f'(x) = 2x - 6$ | négatif avant 3, positif après |
| $f'(x) = 3x^2 + 1$ | toujours positif : $f$ est croissante sur $ℝ$ |
| $f'(x) = 3(x - 1)(x - 4)$ | négatif entre 1 et 4 |

## Trap

Le signe de $f'(x)$ donne le sens de variation sur un *intervalle*. Pour $-1/x$, la dérivée est positive partout, mais la fonction n’est pas croissante de part et d’autre de 0.
