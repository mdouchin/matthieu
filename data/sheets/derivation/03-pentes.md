---
id: pentes-secantes
level: methodes
skills: de-alg
preview: 'code: d = f(a + h) - f(a) | L.append(d/h)'
---

# Les pentes des sécantes, en Python

> Pour deviner de quel nombre se rapprochent les pentes des sécantes, il faut en calculer beaucoup. C’est long et répétitif : un travail pour un programme.

La sécante entre les points d’abscisses $a$ et $a + h$ a pour pente $(f(a + h) - f(a))/h$. Un programme calcule toute une *liste* de pentes, pour des écarts $h$ de plus en plus petits : on voit de quel nombre elles se rapprochent.

curve: x^2 & 2x - 1 | dashed: 4x - 3 & 3x - 2 | x: -1..3 | y: -2..9 | stretch: 2 | points: (1 ; 1) (2 ; 4) (3 ; 9)

Ici, $f(x) = x^2$ et $a = 1$. En pointillés, la sécante a pour pente 4 si $h = 2$, et 3 si $h = 1$. La tangente, en orange, a pour pente 2.

## Écrire la fonction

`def` définit une fonction, et `return` donne son résultat. Ensuite, `f(3)` calcule l’image de 3.

code: def f(x): | → return x**2 | a = 1 | L = [] | for h in [2, 1, 0.5, 0.25]: | → d = f(a + h) - f(a) | → L.append(d/h) | print(L)

Ce programme affiche `[4.0, 3.0, 2.5, 2.25]`. À chaque tour, `d` est la différence des images, et `L.append(d/h)` ajoute la pente à la fin de la liste.

## Diviser h par 2 à chaque tour

code: def f(x): | → return x**2 | a = 1 | h = 1 | L = [] | for k in range(5): | → d = f(a + h) - f(a) | → L.append(d/h) | → h = h/2 | print(L)

| $h$ | 1 | 0,5 | 0,25 | 0,125 | 0,0625 |
|---|---|---|---|---|---|
| pente | 3 | 2,5 | 2,25 | 2,125 | 2,0625 |

Les pentes se rapprochent de 2 : on conjecture que $f'(1) = 2$. Le calcul le prouve : la pente est $((1 + h)^2 - 1)/h = 2 + h$.

## Le long de la courbe

On peut aussi garder le même pas, et avancer sur la courbe. Chaque segment a sa pente.

curve: x^2 | x: -3..3 | y: -1..5 | path: (-2 ; 4) (-1 ; 1) (0 ; 0) (1 ; 1) (2 ; 4) | points: (-2 ; 4) (-1 ; 1) (0 ; 0) (1 ; 1) (2 ; 4)

code: def f(x): | → return x**2 | L = [] | for x in range(-2, 2): | → d = f(x + 1) - f(x) | → L.append(d) | print(L)

Ce programme affiche `[-3, -1, 1, 3]` : ici $h = 1$, donc on n’a pas besoin de diviser. Les pentes sont négatives quand la courbe descend, positives quand elle monte.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = x^2$, $a = 3$ et $h = 0,5$ | pente $(3,5^2 - 3^2)/0,5 = 6,5$ |
| pentes 6,1, puis 6,01, puis 6,001 | elles se rapprochent de 6 : $f'(3) = 6$ |
| $f(x) = x^3$, $a = 1$ et $h = 1$ | pente $(2^3 - 1^3)/1 = 7$, encore loin de $f'(1) = 3$ |

## Trap

On n’écrit jamais `h = 0` : ce serait une division par 0. Et si $h$ est vraiment trop petit, comme $10^(-16)$, l’ordinateur arrondit $1 + h$ à 1, et il trouve une pente nulle.
