---
id: lo-quantificateurs
level: bases
skills: lo-qua
preview: pour tout $x$, il existe $x$
---

# « Pour tout », « il existe »

> $x^2 = 2x$ : est-ce vrai ? Oui pour 0 et pour 2, non pour 1. On ne peut pas répondre tant que l’on ne sait pas de quels $x$ on parle.

« *Pour tout* réel $x$ » annonce une propriété toujours vraie, sans exception. « *Il existe* un réel $x$ tel que » annonce qu’un réel au moins convient.

group: curve: 1/2x^2 + 1 | x: -2..2 | y: -2..3 => pour tout réel $x$, $f(x) > 0$ // curve: 1/2x^2 - 1 | x: -2..2 | y: -2..3 | points: (0 ; -1) => il existe $x$ tel que $f(x) < 0$

À gauche, toute la courbe est au-dessus de l’axe. À droite, un seul point en dessous suffit pour dire « il existe ».

Ces mots s’appellent des *quantificateurs*. On les écrit parfois avec des signes : ∀ pour « pour tout », ∃ pour « il existe ».

## Prouver

| | Montrer que c’est vrai | Montrer que c’est faux |
|---|---|---|
| pour tout $x$, … | une preuve avec $x$ *quelconque* | un seul *contre-exemple* |
| il existe $x$ tel que … | un seul exemple | une preuve avec $x$ quelconque |

## Nier

- La négation de « pour tout $x$, $P$ » est « il existe $x$ tel que non $P$ ».
- La négation de « il existe $x$ tel que $P$ » est « pour tout $x$, non $P$ ».

## L’ordre compte

« Pour tout entier $n$, il existe un entier $m$ tel que $m > n$ » : vrai, $m = n + 1$ convient. « Il existe un entier $m$ tel que, pour tout entier $n$, $m > n$ » : faux, aucun entier ne dépasse tous les autres.

## Quand ils sont sous-entendus

- « Le carré d’un réel est positif » veut dire : *pour tout* réel $x$, $x^2 ≥ 0$.
- « L’équation a une solution » veut dire : *il existe* un réel qui la vérifie.
- « Si $x > 2$, alors $x^2 > 4$ » veut dire : *pour tout* réel $x$, si $x > 2$, alors $x^2 > 4$.

## Examples

| Exemple | Explication |
|---|---|
| pour tout réel $x$, $x^2 ≥ x$ | fausse : contre-exemple $x = 0,5$, car $0,25 < 0,5$ |
| il existe un entier $n$ tel que $n^2 = 2n$ | vraie : $n = 2$ convient |
| négation de « tous les élèves sont là » | « au moins un élève est absent » |

## Trap

La négation de « tous » n’est pas « aucun » : c’est « au moins un ne… pas ». Et cent exemples ne prouvent pas un « pour tout ».
