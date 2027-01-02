---
id: lo-connecteurs
level: bases
skills: lo-con
preview: non ($P$ et $Q$)
---

# « Et », « ou », négation

> « Fromage ou dessert » : au restaurant, c’est souvent l’un des deux seulement. En mathématiques, « ou » permet les deux. Pour raisonner sans se tromper, il faut fixer le sens de ces petits mots.

Une *proposition* est une phrase qui est soit vraie, soit fausse. « $P$ et $Q$ » est vraie si les deux le sont. « $P$ ou $Q$ » est vraie si l’une *au moins* l’est.

group: sets: inter => « $P$ et $Q$ » // sets: union => « $P$ ou $Q$ », peut-être les deux // sets: not => « non $P$ »

Chaque disque contient les cas où une proposition est vraie : $P$ dans celui de gauche, $Q$ dans celui de droite. « Et » est une intersection, « ou » une réunion, et la *négation* « non $P$ » le complémentaire.

| $P$ | $Q$ | $P$ et $Q$ | $P$ ou $Q$ |
|---|---|---|---|
| vraie | vraie | vraie | vraie |
| vraie | fausse | fausse | vraie |
| fausse | vraie | fausse | vraie |
| fausse | fausse | fausse | fausse |

## Nier « et », nier « ou »

La négation est vraie quand la phrase est fausse, et fausse quand elle est vraie.

group: sets: neither => non ($P$ ou $Q$) : ni l’une, ni l’autre // sets: notboth => non ($P$ et $Q$) : l’une au moins est fausse

- La négation de « $P$ *ou* $Q$ » est « non $P$ *et* non $Q$ ».
- La négation de « $P$ *et* $Q$ » est « non $P$ *ou* non $Q$ ».

Avec des ensembles : le complémentaire de $A ∪ B$ est $~A ∩ ~B$, et celui de $A ∩ B$ est $~A ∪ ~B$.

## Nier une comparaison

| Proposition | Négation |
|---|---|
| $x > 3$ | $x ≤ 3$ |
| $x ≥ 3$ | $x < 3$ |
| $x = 3$ | $x ≠ 3$ |
| $1 ≤ x ≤ 3$ | $x < 1$ ou $x > 3$ |

## Examples

| Exemple | Explication |
|---|---|
| « 6 est pair ou 6 est multiple de 3 » | vraie : les deux le sont |
| « 9 est impair et 9 est premier » | fausse : $9 = 3 × 3$ |
| $(x - 2)(x - 5) = 0$ | $x = 2$ *ou* $x = 5$ |
| $(x - 2)(x - 5) ≠ 0$ | $x ≠ 2$ *et* $x ≠ 5$ |

## Trap

En maths, « ou » n’exclut pas « les deux ». Et quand on nie, « et » devient « ou », « ou » devient « et ».
