---
id: gr-cartesienne
level: bases
skills: gr-dir, gr-lec
preview: $ax + by + c = 0$
---

# L’équation cartésienne d’une droite

> Une droite s’écrit souvent $y = mx + p$. Mais une droite verticale n’a pas d’équation de cette forme. Quelle écriture convient à *toutes* les droites ?

Une droite est l’ensemble des points dont les coordonnées vérifient une équation $ax + by + c = 0$. Elle a pour *vecteur directeur* $vec(u)(-b ; a)$ : il donne sa direction.

frame: -3..6 -1..5 | line: -3,-1/2 6,4 | arrow: 0,1 2,2 | label: 1,3/2 n vec u | label: 5,7/2 n d | point: 0,1 nw A

Ici, la droite $d$ a pour équation $x - 2y + 2 = 0$. Elle passe par $A(0 ; 1)$, car $0 - 2 × 1 + 2 = 0$. Son vecteur directeur est $vec(u)(2 ; 1)$ : deux carreaux à droite, un vers le haut.

## Un point est-il sur la droite ?

On remplace $x$ et $y$ par les coordonnées du point.

- Si on trouve 0, le point est sur la droite.
- Sinon, il n’y est pas.

Avec $x - 2y + 2 = 0$ : pour $B(4 ; 3)$, $4 - 2 × 3 + 2 = 0$, donc $B$ est sur $d$. Pour $C(1 ; 1)$, $1 - 2 × 1 + 2 = 1$, donc $C$ n’y est pas.

## Trouver un point, ou une coordonnée

On choisit $x$, puis on calcule $y$. Le plus simple est souvent $x = 0$, qui donne le point de l’axe vertical. De même, $y = 0$ donne le point de l’axe horizontal.

Pour $3x + 2y - 12 = 0$ : si $y = 0$, alors $3x = 12$ et $x = 4$. La droite coupe l’axe des abscisses en $(4 ; 0)$.

## Vecteur directeur

- On lit $a$ et $b$, les nombres devant $x$ et $y$, puis on écrit $vec(u)(-b ; a)$.
- Tout vecteur colinéaire à $vec(u)$ convient aussi, comme $(b ; -a)$ ou $(-2b ; 2a)$.
- Deux vecteurs $vec(u)(x ; y)$ et $vec(v)(x' ; y')$ sont *colinéaires* si $xy' - yx' = 0$.

## De l’équation cartésienne à l’équation réduite

Si $b ≠ 0$, on isole $y$. Pour $2x - y + 5 = 0$, on trouve $y = 2x + 5$ : la pente est 2. En général, la pente vaut $-a/b$.

Si $b = 0$, la droite est verticale : $x = k$.

## Plusieurs équations pour une même droite

On peut multiplier toute l’équation par un nombre non nul : $x - 2y + 2 = 0$ et $3x - 6y + 6 = 0$ sont deux équations de la même droite.

## Examples

| Exemple | Explication |
|---|---|
| $3x + 5y - 1 = 0$ | $a = 3$ et $b = 5$, donc $vec(u)(-5 ; 3)$ |
| $4x - y + 7 = 0$ | $a = 4$ et $b = -1$, donc $vec(u)(1 ; 4)$ |
| $A(2 ; 1)$ et $3x - 5y - 1 = 0$ | $3 × 2 - 5 × 1 - 1 = 0$ : $A$ est sur la droite |
| $y = 3x - 4$ | $3x - y - 4 = 0$ |

## Trap

Le vecteur directeur est $(-b ; a)$, pas $(a ; b)$ : on échange les deux nombres, et on change le signe de $b$. Le signe fait partie du nombre : dans $2x - 3y + 1 = 0$, $b = -3$, donc $-b = 3$.
