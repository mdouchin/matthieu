---
id: ps-cercle
level: methodes
skills: ps-mab
preview: $vec(MA) • vec(MB) = MI^2 - AB^2/4$
---

# Ensembles de points : le cercle de diamètre [AB]

> D’où voit-on un segment sous un angle droit ? Beaucoup de points conviennent : quelle figure dessinent-ils ?

Soit $I$ le milieu de $[AB]$. Pour tout point $M$, on a $vec(MA) • vec(MB) = MI^2 - AB^2/4$. Il suffit donc de connaître la distance de $M$ à $I$.

plan: 10 6 | round: 5,3 3 | line: 2,3 8,3 | dash: 5,3 6.5,0.4 | line: 2,3 6.5,0.4 8,3 | right: 6.5,0.4 2,3 8,3 | label: 2,3 w A | label: 8,3 e B | point: 5,3 s I | point: 6.5,0.4 ne M

Ici, $M$ est sur le cercle : $MI$ est égal au rayon $AB/2$, donc $vec(MA) • vec(MB) = 0$, et le triangle $AMB$ est rectangle en $M$.

## L’ensemble des points tels que le produit est nul

$vec(MA) • vec(MB) = 0$ équivaut à $MI^2 = AB^2/4$, soit $MI = AB/2$. L’ensemble cherché est le *cercle de diamètre* $[AB]$.

| Position de $M$ | $vec(MA) • vec(MB)$ | Angle $angle(AMB)$ |
|---|---|---|
| à l’extérieur du cercle | positif | aigu |
| sur le cercle | 0 | droit |
| à l’intérieur | négatif | obtus |

## Avec un autre nombre

Pour $vec(MA) • vec(MB) = k$, on écrit $MI^2 = k + AB^2/4$.

- Si $k + AB^2/4 > 0$ : c’est le cercle de centre $I$ et de rayon $√(k + AB^2/4)$.
- Si $k + AB^2/4 = 0$ : c’est le point $I$ seul.
- Si $k + AB^2/4 < 0$ : aucun point ne convient, car $MI^2$ n’est jamais négatif.

La plus petite valeur possible est donc $-AB^2/4$, atteinte quand $M$ est en $I$.

## D’où vient la formule

$vec(MA) • vec(MB) = (vec(MI) + vec(IA)) • (vec(MI) + vec(IB))$, avec $vec(IB) = -vec(IA)$. C’est une identité remarquable : $MI^2 - IA^2$, et $IA = AB/2$.

## Un autre ensemble

$vec(AM) • vec(AB) = k$ se lit avec un projeté : $M$ se projette toujours au même point $H$ de $(AB)$, avec $AB × AH = k$ si $k > 0$. L’ensemble est la droite perpendiculaire à $(AB)$ en $H$.

## Dans un repère

Avec des coordonnées, on écrit $vec(MA) • vec(MB)$ en fonction de $x$, puis on résout. Si $M(x ; 0)$, $A(0 ; 2)$ et $B(5 ; 3)$ : $vec(MA)(-x ; 2)$ et $vec(MB)(5 - x ; 3)$. Le produit est $-x(5 - x) + 6 = x^2 - 5x + 6$, nul pour $x = 2$ ou $x = 3$.

## Examples

| Exemple | Explication |
|---|---|
| $AB = 6$ et $MI = 5$ | $vec(MA) • vec(MB) = 25 - 9 = 16$ |
| $AB = 6$ et $vec(MA) • vec(MB) = 7$ | $MI^2 = 7 + 9 = 16$ : cercle de centre $I$ et de rayon 4 |
| $AB = 6$ et $vec(MA) • vec(MB) = -10$ | $MI^2 = -1$ : aucun point |
| $AB = 4$ et $vec(AM) • vec(AB) = 12$ | $AH = 12/4 = 3$ |

## Trap

Dans la formule, on soustrait $AB^2/4$, pas $AB^2$ : c’est le carré du *rayon*. Et $MI$ part du milieu $I$, pas de $A$.
