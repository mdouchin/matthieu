---
id: exp-courbes
level: methodes
skills: ex-cou
preview: 'curve: e^(x/2) & e^(-x/2) | x: -3..3 | y: -1..5'
---

# Les courbes de croissance et de décroissance

> Un médicament s’élimine, un placement rapporte : certaines quantités diminuent, d’autres augmentent, de façon exponentielle. À quoi ressemblent leurs courbes ?

Soit $k > 0$. La fonction $e^(kx)$ est strictement *croissante*, et la fonction $e^(-kx)$ est strictement *décroissante*. Leurs courbes passent toutes par le point $(0 ; 1)$.

curve: e^(x/2) & e^(-x/2) | x: -4..4 | y: -1..6 | points: (0 ; 1) | numbers

- En effet, la dérivée de $e^(kx)$ est $ke^(kx)$ : elle a le signe de $k$.
- Les deux courbes sont symétriques par rapport à l’axe vertical.
- Ces courbes restent au-dessus de l’axe des abscisses.

## Comparer deux courbes

- À droite de 0, la courbe monte d’autant plus vite que $k$ est grand : $e^(2x) > e^x$ si $x > 0$.
- À gauche de 0, c’est l’inverse : $e^(2x) < e^x$ si $x < 0$.
- Pour le justifier, on compare les exposants.

## Avec un nombre devant

Soit $f(x) = Ae^(kx)$.

- $f(0) = A$ : on lit $A$ sur l’axe vertical.
- $f'(0) = A × k$ : la pente de la tangente en 0, divisée par $A$, donne $k$.
- Quand $x$ augmente de 1, $f(x)$ est toujours multiplié par le même nombre, $e^k$.

curve: 3e^(-x/2) | x: -2..6 | y: -1..6 | points: (0 ; 3) | numbers

Ici, $A = 3$, et la courbe descend : l’exposant est négatif.

## Examples

| Exemple | Explication |
|---|---|
| $e^(-0,2x)$ | décroissante : le coefficient de $x$ est négatif |
| $f(0) = 4$ et $f'(0) = 2$ | $A = 4$ et $k = 2/4 = 1/2$ : $f(x) = 4e^(x/2)$ |
| $f(1) = 3 × f(0)$ | $f(2) = 3^2 × f(0) = 9f(0)$ |

## Trap

La courbe de $e^(-x)$ n’est pas celle de $-e^x$ : la première est au-dessus de l’axe, la seconde en dessous.
