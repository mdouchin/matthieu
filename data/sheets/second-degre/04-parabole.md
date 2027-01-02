---
id: parabole
level: bases
skills: sd-cou, sd-exp
preview: 'curve: x^2 - 1 | x: -3..3 | y: -2..3'
---

# La parabole

> Un jet d’eau monte, atteint un sommet, puis redescend. Une droite ne peut pas décrire ce trajet : il faut une autre courbe.

La courbe d’une fonction du second degré est une parabole. Le signe de $a$ donne son sens, et son sommet est sur son axe de symétrie.

curve: (x - 1)^2 - 4 | x: -3..5 | y: -5..4 | points: (1 ; -4) (-1 ; 0) (3 ; 0) (0 ; -3) | numbers

- Cette courbe est celle de $f(x) = (x - 1)^2 - 4 = x^2 - 2x - 3$.
- Sommet : $(1 ; -4)$. L’axe de symétrie est la droite verticale $x = 1$.
- Racines : $-1$ et $3$, là où la courbe coupe l’axe horizontal.
- $f(0) = c = -3$, là où la courbe coupe l’axe vertical.

## Ce que dit chaque nombre

| on regarde | on en déduit |
|---|---|
| tournée vers le haut | $a > 0$ |
| tournée vers le bas | $a < 0$ |
| deux points sur l’axe horizontal | $Δ > 0$ |
| un seul point | $Δ = 0$ |
| aucun point | $Δ < 0$ |

- Plus $a$ est loin de 0, plus la parabole est étroite.
- La courbe de $a(x - α)^2 + β$ est celle de $ax^2$, déplacée de $α$ horizontalement et de $β$ verticalement.

## Résoudre avec la courbe

- $f(x) = 2$ : on trace la droite horizontale $y = 2$, et on lit les abscisses des points communs.
- $f(x) > 0$ : on lit où la courbe est au-dessus de l’axe horizontal.
- $f(x) ≥ g(x)$ : on lit où la courbe de $f$ est au-dessus de celle de $g$.

## Déplacer une courbe

Quand on remplace $x$ par $x - m$, toute la courbe glisse de $m$ vers la droite si $m > 0$, vers la gauche si $m < 0$. C’est vrai pour toute fonction $f$.

curve: 1/2x^2 - 2 & 1/2(x - 3)^2 - 2 | x: -3..6 | y: -3..3 | points: (0 ; -2) (3 ; -2) | numbers

Ici, $f(x) = 1/2x^2 - 2$, et la courbe en orange est celle de $x ↦ f(x - 3)$. Pour retrouver une même hauteur, il faut aller 3 plus loin : $f(3 - 3) = f(0)$.

- La courbe de $x ↦ f(x - 3)$ est celle de $f$, déplacée de 3 vers la *droite*.
- La courbe de $x ↦ f(x + 3)$ est celle de $f$, déplacée de 3 vers la *gauche* : $x + 3 = x - (-3)$.
- La courbe de $x ↦ f(x) + 3$ est celle de $f$, déplacée de 3 vers le *haut*.

## Trouver l’expression

- Avec le sommet, on part de $a(x - α)^2 + β$ ; avec les racines, de $a(x - x_1)(x - x_2)$.
- On remplace $x$ et $f(x)$ par les coordonnées d’un autre point, pour trouver $a$.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = (x - 3)^2 + 1$ | sommet $(3 ; 1)$, tournée vers le haut |
| $g(x) = -(x + 2)^2 + 4$ | sommet $(-2 ; 4)$, tournée vers le bas |
| $h(x) = -2x^2$ | sommet à l’origine, plus étroite que celle de $-x^2$ |

## Trap

La courbe de $(x - 3)^2$ est déplacée de 3 vers la *droite*, malgré le signe moins : elle s’annule pour $x = 3$.
