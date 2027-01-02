---
id: extremums
level: bases
skills: va-ext, va-log
preview: $f'(a) = 0$
---

# Minimum et maximum

> Au sommet d’une colline, le sol est plat : on ne monte plus, et on ne descend pas encore. Pour trouver un sommet, on cherche donc où la pente est nulle.

Si $f$ est dérivable et a un extremum local en $a$, à l’intérieur de l’intervalle, alors $f'(a) = 0$ : la tangente est horizontale. La réciproque est fausse : il faut en plus que $f'(x)$ change de signe en $a$.

curve: x^3 - 3x | dashed: 2 & -2 | x: -4..4 | y: -4..4 | points: (-1 ; 2) (1 ; -2) | names: nw maximum ; se minimum

| $f'(x)$ en $a$ | Ce que l’on en déduit |
|---|---|
| passe du négatif au positif | minimum local |
| passe du positif au négatif | maximum local |
| s’annule sans changer de signe | pas d’extremum |

curve: x^3 | x: -3..3 | y: -3..3 | points: (0 ; 0)

Pour $f(x) = x^3$, $f'(0) = 0$, mais $f$ est croissante : 0 n’est pas un extremum.

## Sur un intervalle fermé

- On dresse le tableau de variations.
- On compare les extremums locaux et les images aux bornes.
- Le plus grand de ces nombres est le maximum, le plus petit est le minimum.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 - 4x$ | $f'(2) = 0$, minimum $f(2) = -4$ |
| $x^3 - 3x$ | maximum local 2 en $-1$, minimum local $-2$ en 1 |
| $2x$ sur $[0 ; 3]$ | maximum 6, atteint à la borne |

## Trap

Le minimum est une valeur de $f(x)$. Il est *atteint en* une valeur de $x$ : ne confondez pas les deux.
