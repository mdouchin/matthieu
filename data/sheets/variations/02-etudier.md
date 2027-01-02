---
id: etudier
level: bases
skills: va-tab
preview: ↗ 4 ↘ 0 ↗
---

# Étudier une fonction

> Quand une fonction augmente-t-elle, et quand diminue-t-elle ? On veut une réponse complète, lisible d’un coup d’œil, sans tracer la courbe.

Pour étudier les variations d’une fonction, on dérive, on cherche le signe de la dérivée, puis on dresse un tableau : une ligne pour $x$, une pour $f'(x)$, une pour $f(x)$.

## La méthode

- On calcule $f'(x)$.
- On cherche où $f'(x)$ s’annule, puis son signe : on factorise, avec $a^2 - b^2 = (a - b)(a + b)$ si c’est possible, sinon on calcule $Δ$.
- On en déduit les flèches : $↗$ sous un plus, $↘$ sous un moins.
- On calcule les images aux bornes et là où $f'(x)$ s’annule.

Exemple : $f(x) = x^3 - 6x^2 + 9x$ sur $[0 ; 5]$.

On trouve $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, négatif entre 1 et 3.

table: 0 ; 1 ; 3 ; 5 | + - + | 0 ↗ 4 ↘ 0 ↗ 20

## Une valeur interdite

Si la fonction n’est pas définie en une valeur, on trace un trait double. Pour $f(x) = x + 4/x$ sur $]0 ; +∞[$ :

table: 0 ; 2 ; +∞ | - + | ↘ 4 ↗

On calcule $f'(x) = 1 - 4/x^2 = (x^2 - 4)/x^2$, puis $x^2 - 4 = (x - 2)(x + 2)$ : le signe change en 2.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 - 6x$ | $f'(x) = 2x - 6$ : décroissante avant 3, croissante après |
| $x^3 - 3x$ | $f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1)$ : deux changements de sens |
| $x^3 + x$ | $f'(x) = 3x^2 + 1$ : toujours croissante |

## Trap

Dans le tableau, on met les images sur la ligne de $f(x)$, pas les valeurs de $f'(x)$. Et on n’oublie pas les bornes.
