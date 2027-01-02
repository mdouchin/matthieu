---
id: exp-definition
level: bases
skills: ex-def
preview: $f' = f$
---

# La fonction égale à sa dérivée

> Des bactéries qui se multiplient, une dette avec des intérêts : plus la quantité est grande, plus elle augmente vite. Existe-t-il une fonction dont la vitesse de croissance est toujours égale à sa propre valeur ?

Il existe une seule fonction $f$ dérivable sur $ℝ$ telle que $f' = f$ et $f(0) = 1$. On l’appelle la *fonction exponentielle*, et on la note exp. On admet ce résultat.

curve: e^x & x + 1 | x: -4..3 | y: -2..6 | points: (0 ; 1) | numbers

- $exp(0) = 1$ : la courbe passe par le point $(0 ; 1)$.
- Avec $f(x) = exp(x)$, on a $f'(x) = exp(x)$ : en chaque point, la pente de la tangente est égale à l’ordonnée.

## La tangente en un point

- En 0, $f(0) = 1$ et $f'(0) = 1$ : la tangente a pour équation $y = x + 1$.
- Près de 0, la courbe est proche de cette droite : $exp(h) ≈ 1 + h$ quand $h$ est petit.
- En $a$, l’équation est $y = exp(a) + exp(a)(x - a)$. On met en facteur : $y = exp(a)(x - a + 1)$.

## Multiplier par un nombre

Soit $f(x) = k × exp(x)$. Alors $f'(x) = k × exp(x) = f(x)$, et $f(0) = k$.

- Toutes les fonctions telles que $f' = f$ sont de cette forme.
- Si l’on ajoute un nombre, ce n’est plus vrai : la dérivée de $exp(x) + 2$ est $exp(x)$.

## Examples

| Exemple | Explication |
|---|---|
| $exp(2) ≈ 7,39$ | la pente de la tangente en 2 est aussi environ 7,39 |
| $exp(0,03)$ | environ $1 + 0,03 = 1,03$ |
| $f' = f$ et $f(0) = 5$ | $f(x) = 5exp(x)$ |
| $5exp(x)$ en 0 | $y = 5 + 5x$ |

## Trap

$exp(0) = 1$, et non 0. Et la dérivée de $exp(x)$ n’est pas $x × exp(x - 1)$ : ce n’est pas une puissance de $x$.
