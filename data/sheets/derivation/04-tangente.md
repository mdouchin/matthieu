---
id: tangente
level: bases
skills: de-tan
preview: $y = f(a) + f'(a)(x - a)$
---

# L’équation de la tangente

> Une droite est connue dès que l’on a sa pente et un de ses points. Pour une tangente, on a les deux : le nombre dérivé et le point de contact. On peut donc écrire son équation.

La tangente à la courbe de $f$ au point d’abscisse $a$ a pour équation $y = f(a) + f'(a)(x - a)$. Elle passe par le point $(a ; f(a))$, et sa pente est $f'(a)$.

curve: x^2 & 2x - 1 | x: -3..3 | y: -2..5 | points: (1 ; 1)

## La méthode

- On calcule l’image $f(a)$.
- On dérive, puis on calcule $f'(a)$.
- On remplace dans la formule, on développe et on réduit.

Exemple avec $f(x) = x^2$ et $a = 1$, comme sur le dessin : $f(1) = 1$ et $f'(1) = 2$. Donc $y = 1 + 2(x - 1) = 2x - 1$.

- Tangente horizontale : on résout $f'(x) = 0$.
- Tangente parallèle à une droite de pente $m$ : on résout $f'(x) = m$.

## Examples

| Exemple | Explication |
|---|---|
| $f(1) = 2$ et $f'(1) = -3$ | $y = 2 - 3(x - 1) = -3x + 5$ |
| $f(x) = x^3$ en 1 | $y = 1 + 3(x - 1) = 3x - 2$ |
| tangente $y = 4x - 1$ en 2 | $f'(2) = 4$ et $f(2) = 7$ |

## Trap

Le nombre $f(a)$ n’est pas l’ordonnée à l’origine : il faut développer $f'(a)(x - a)$ avant de lire l’équation réduite.
