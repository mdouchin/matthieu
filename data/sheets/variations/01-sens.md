---
id: sens-derivee
level: bases
skills: va-sig
preview: $f'(x) > 0$ ↗
---

# Signe de la dérivée et sens de variation

> Une courbe monte ou descend, mais un dessin n’en montre qu’une partie. La pente d’une tangente, elle, se calcule. Peut-elle dire dans quel sens va la courbe ?

La dérivée donne la pente des tangentes. Là où $f'(x)$ est positif, la courbe monte ; là où il est négatif, elle descend.

curve: 1/2x^2 - 1 | dashed: -2x - 3 & 2x - 3 | x: -4..4 | y: -3..5 | points: (-2 ; 1) (2 ; 1) | names: w pente −2 ; e pente 2

À gauche, les tangentes descendent, et la courbe aussi. À droite, elles montent, et la courbe monte.

| Signe de $f'(x)$ sur un intervalle | Sens de variation de $f$ |
|---|---|
| $f'(x) > 0$ | strictement croissante |
| $f'(x) < 0$ | strictement décroissante |
| $f'(x) = 0$ partout | constante |

- Si $f'(x)$ s’annule seulement en quelques points, sans changer de signe, $f$ garde le même sens.
- Le signe de $f(x)$, lui, n’a rien à voir.

## Trouver le signe de la dérivée

- Premier degré : on résout $f'(x) > 0$. Si l’on divise par un nombre négatif, l’inégalité change de sens.
- Second degré : on cherche les racines, puis le signe de $a$.
- Une identité remarquable évite le discriminant : $3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$.
- Un carré est positif ou nul : $3(x - 1)^2$ s’annule en 1, sans changer de signe.
- Quotient : on réduit au même dénominateur. Souvent, le dénominateur est un carré, et seul le numérateur compte.

## Examples

| Exemple | Explication |
|---|---|
| $f'(x) = 2x - 6$ | négatif avant 3, positif après |
| $f'(x) = 3x^2 + 1$ | toujours positif : $f$ est croissante sur $ℝ$ |
| $f'(x) = 3(x - 1)(x - 4)$ | négatif entre 1 et 4 |
| $f'(x) = 1 - 9/x^2$, pour $x > 0$ | $(x^2 - 9)/x^2 = ((x - 3)(x + 3))/x^2$ : négatif avant 3, positif après |

## Trap

Le signe de $f'(x)$ donne le sens de variation sur un *intervalle*. Pour $-1/x$, la dérivée est positive partout, mais la fonction n’est pas croissante de part et d’autre de 0.
