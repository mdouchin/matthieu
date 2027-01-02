---
id: gr-normal
level: bases
skills: gr-nor, gr-lec
preview: $vec(n)(a ; b)$
---

# Le vecteur normal à une droite

> Deux vecteurs sont orthogonaux quand leur produit scalaire est nul. Avec un vecteur perpendiculaire à une droite, un calcul suffit donc pour reconnaître un angle droit. Où trouver ce vecteur ?

Un vecteur *normal* à une droite est un vecteur non nul, perpendiculaire à cette droite. Pour la droite d’équation $ax + by + c = 0$, il se lit directement : c’est $vec(n)(a ; b)$.

frame: -3..6 -1..5 | line: -3,-1/2 6,4 | arrow: 2,2 4,3 | force: 2,2 1,4 | right: 2,2 4,3 1,4 | label: 4,3 se vec u | label: 1,4 w vec n | label: 5,7/2 n d

Ici, $d$ a pour équation $-x + 2y - 2 = 0$. Le vecteur $vec(n)(-1 ; 2)$ fait un angle droit avec elle, et avec son vecteur directeur $vec(u)(2 ; 1)$.

## Pourquoi c’est vrai

Un vecteur directeur est $vec(u)(-b ; a)$. On calcule le produit scalaire : $vec(n) • vec(u) = a × (-b) + b × a = 0$. Les deux vecteurs sont donc orthogonaux.

Dans tout ce chapitre, le repère est orthonormé : sinon, ce calcul ne prouverait rien.

## Passer de l’un à l’autre

| On connaît | On en tire |
|---|---|
| l’équation $ax + by + c = 0$ | $vec(n)(a ; b)$ et $vec(u)(-b ; a)$ |
| un vecteur normal $vec(n)(a ; b)$ | $vec(u)(-b ; a)$ |
| un vecteur directeur $vec(u)(p ; q)$ | $vec(n)(-q ; p)$ |

Dans les deux sens, on échange les coordonnées et on change *un seul* signe.

## Plusieurs vecteurs normaux

Tout vecteur colinéaire à $vec(n)$, et non nul, est aussi normal à la droite. Pour $4x - 6y + 1 = 0$, on peut prendre $(4 ; -6)$, ou plus simplement $(2 ; -3)$.

## Deux droites particulières

- $y = 3$ s’écrit $0x + 1y - 3 = 0$ : la droite est horizontale, et $vec(n)(0 ; 1)$ est vertical.
- $x = 5$ s’écrit $1x + 0y - 5 = 0$ : la droite est verticale, et $vec(n)(1 ; 0)$ est horizontal.

## Avec une équation réduite

On met d’abord tout du même côté. Pour $y = 2x + 1$, on écrit $2x - y + 1 = 0$, donc $vec(n)(2 ; -1)$.

## Avec deux points

Le vecteur $vec(AB)$ dirige la droite $(AB)$. Si $vec(AB)(p ; q)$, alors $(-q ; p)$ est normal à $(AB)$.

## Examples

| Exemple | Explication |
|---|---|
| $3x + 7y - 2 = 0$ | $vec(n)(3 ; 7)$ |
| $x - 4y = 0$ | $vec(n)(1 ; -4)$ |
| $y = 5x - 2$ | $5x - y - 2 = 0$, donc $vec(n)(5 ; -1)$ |
| $A(1 ; 2)$ et $B(4 ; 3)$ | $vec(AB)(3 ; 1)$, donc $vec(n)(-1 ; 3)$ |

## Trap

Ne confondez pas les deux vecteurs : $(a ; b)$ est *normal*, $(-b ; a)$ est *directeur*. Un produit scalaire le vérifie en une ligne.
