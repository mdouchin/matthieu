---
id: gr-equation
level: bases
skills: gr-equ
preview: $a(x - x_A) + b(y - y_A) = 0$
---

# Trouver l’équation d’une droite

> Pour tracer une perpendiculaire, il faut une direction et un point. Pour trouver son équation, c’est pareil : avec ces deux informations, il n’y a qu’une droite possible.

Un point $A$ et un vecteur normal $vec(n)$ suffisent pour trouver l’équation d’une droite. Un point $M$ est sur la droite quand $vec(AM)$ et $vec(n)$ sont orthogonaux.

frame: -1..7 -2..6 | line: -1,10/3 7,-2 | force: 1,2 3,5 | arrow: 1,2 4,0 | right: 1,2 3,5 4,0 | point: 1,2 sw A | point: 4,0 ne M | label: 3,5 e vec n

Ici, $A(1 ; 2)$ et $vec(n)(2 ; 3)$. Où que soit $M$ sur la droite, l’angle en $A$ reste droit : $vec(AM) • vec(n) = 0$.

## La méthode courte

- Le vecteur normal donne $a$ et $b$ : l’équation commence par $2x + 3y + c = 0$.
- Le point $A(1 ; 2)$ est sur la droite : on remplace $x$ et $y$, et on trouve $c$.
- $2 × 1 + 3 × 2 + c = 0$, donc $8 + c = 0$ et $c = -8$.

L’équation est $2x + 3y - 8 = 0$.

## La méthode avec le produit scalaire

$M(x ; y)$ est sur la droite quand $vec(AM) • vec(n) = 0$. Comme $vec(AM)(x - 1 ; y - 2)$, on écrit $2(x - 1) + 3(y - 2) = 0$. On développe : $2x - 2 + 3y - 6 = 0$, soit $2x + 3y - 8 = 0$.

Les deux méthodes donnent toujours le même résultat.

## Avec un vecteur directeur

Si $vec(u)(p ; q)$ dirige la droite, alors $vec(n)(-q ; p)$ lui est normal. On revient à la méthode précédente.

Exemple avec $A(1 ; 2)$ et $vec(u)(3 ; 1)$ : $vec(n)(-1 ; 3)$, donc $-x + 3y + c = 0$. Puis $-1 + 6 + c = 0$ et $c = -5$. L’équation est $-x + 3y - 5 = 0$.

## Avec deux points

On calcule $vec(AB)$ : c’est un vecteur directeur. On continue comme ci-dessus, avec le point $A$ ou le point $B$.

## Une hauteur, une médiatrice

- La *hauteur* issue de $A$, dans un triangle $ABC$, passe par $A$ et est perpendiculaire à $(BC)$ : $vec(BC)$ est un vecteur *normal*.
- La *médiatrice* de $[AB]$ passe par le milieu de $[AB]$ et est perpendiculaire à $(AB)$ : $vec(AB)$ est un vecteur *normal*. Le milieu a pour coordonnées $((x_A + x_B)/2 ; (y_A + y_B)/2)$.

## Examples

| Exemple | Explication |
|---|---|
| $A(3 ; -1)$ et $vec(n)(4 ; 5)$ | $4x + 5y + c = 0$ et $12 - 5 + c = 0$ : $4x + 5y - 7 = 0$ |
| $A(0 ; 2)$ et $vec(u)(1 ; 3)$ | $vec(n)(-3 ; 1)$ et $0 + 2 + c = 0$ : $-3x + y - 2 = 0$ |
| médiatrice de $[AB]$, $A(0 ; 0)$ et $B(4 ; 2)$ | milieu $(2 ; 1)$ et $vec(AB)(4 ; 2)$ : $4x + 2y - 10 = 0$, ou $2x + y - 5 = 0$ |

## Trap

Pour une hauteur, le vecteur du côté est *normal* : il donne $a$ et $b$ sans rien échanger. Et vérifiez toujours : les coordonnées du point doivent donner 0.
