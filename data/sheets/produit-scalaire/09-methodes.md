---
id: ps-methodes
level: methodes
skills: ps-met
preview: 'plan: 8 5 | shape: 0,0 8,0 8,5 0,5 | line: 0,5 8,0'
---

# Choisir la bonne méthode

> Un angle, un projeté, des coordonnées, trois longueurs : chaque énoncé donne des informations différentes. Par où commencer ?

Il y a *quatre* façons de calculer un produit scalaire. Elles donnent toutes le même nombre : on choisit selon ce que l’on connaît.

plan: 8 5 | shape: 0,5 8,5 8,0 0,0 | arrow: 0,5 8,5 | force: 0,5 8,0 | right: 8,5 0,5 8,0 | label: 0,5 sw A | label: 8,5 se B | label: 8,0 ne C | label: 0,0 nw D | label: 4,5 s 8 | label: 0,5/2 w 5

| On connaît… | On utilise… |
|---|---|
| deux longueurs et l’angle | $norm(vec(u)) × norm(vec(v)) × cos(θ)$ |
| une figure avec des angles droits | un projeté : $AB × AH$ |
| des coordonnées | $xx' + yy'$ |
| trois longueurs | $1/2(AB^2 + AC^2 - BC^2)$ |

Dans ce rectangle, la réponse est immédiate avec un projeté : $vec(AB) • vec(AC) = AB^2 = 64$. Avec l’angle, il faudrait d’abord calculer $AC$ et le cosinus.

## Décomposer

Si aucune méthode ne va, on coupe les vecteurs avec la relation de Chasles, le long de directions *perpendiculaires*. Beaucoup de termes deviennent nuls.

Dans un rectangle $ABCD$ : $vec(AC) • vec(BD) = (vec(AB) + vec(AD)) • (vec(AD) - vec(AB)) = AD^2 - AB^2$.

## Poser un repère

Dans un carré ou un rectangle, on place l’origine sur un sommet et les axes sur les côtés. Carré de côté 4, avec $A(0 ; 0)$, $B(4 ; 0)$, $C(4 ; 4)$, $D(0 ; 4)$ et $I(4 ; 2)$, milieu de $[BC]$ : $vec(AI)(4 ; 2)$ et $vec(BD)(-4 ; 4)$, donc $vec(AI) • vec(BD) = -16 + 8 = -8$.

## Calculer de deux façons

C’est l’astuce la plus utile pour trouver une longueur. Dans le rectangle ci-dessus, soit $H$ le projeté de $B$ sur $(AC)$ :

- avec le projeté de $C$ sur $(AB)$, $vec(AB) • vec(AC) = AB^2$ ;
- avec le projeté de $B$ sur $(AC)$, $vec(AB) • vec(AC) = AC × AH$.

Donc $AH = AB^2/(AC)$.

## Une médiane

Si $M$ est le milieu de $[BC]$, alors $vec(AM) = 1/2(vec(AB) + vec(AC))$. En développant, et avec les trois côtés : $AM^2 = (2AB^2 + 2AC^2 - BC^2)/4$.

## Examples

| Exemple | Explication |
|---|---|
| carré de côté 3 | $vec(AB) • vec(AC) = 9$, avec le projeté |
| rectangle 5 sur 2 | $vec(AC) • vec(BD) = 4 - 25 = -21$ |
| rectangle 4 sur 3, $AC = 5$ | $AH = 16/5$ |
| triangle de côtés $AB = 5$, $AC = 7$, $BC = 8$ | $AM^2 = (50 + 98 - 64)/4 = 21$ |

## Trap

Une figure à main levée n’est pas une preuve : on utilise un projeté seulement si la perpendiculaire est donnée, ou démontrée.
