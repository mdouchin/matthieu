---
id: lo-egalites
level: bases
skills: lo-ega
preview: identité ou équation
---

# Égalités et lettres : qui fait quoi ?

> Le signe « égal » sert à affirmer, à poser une question, ou à donner un nom. Comment savoir ce que l’on attend de vous ?

Une *identité* est une égalité vraie pour *toutes* les valeurs. Une *équation* est une question : pour *quelles* valeurs l’égalité est-elle vraie ?

group: curve: (x - 1)^2 | x: -2..4 | y: -1..5 => $(x - 1)^2 = x^2 - 2x + 1$ : une seule courbe // curve: 1/2x^2 & x | x: -2..4 | y: -1..5 | points: (0 ; 0) (2 ; 2) => $1/2x^2 = x$ : vraie en 0 et en 2

À gauche, les deux membres ont la même courbe : c’est une identité. À droite, deux courbes différentes se croisent : l’égalité n’est vraie qu’aux points communs.

## Une égalité peut dire trois choses

| Sorte | Exemple | Ce qu’elle dit |
|---|---|---|
| identité | $(a + b)^2 = a^2 + 2ab + b^2$ | vraie pour tous les réels $a$ et $b$ |
| équation | $x^2 = 3x$ | on cherche $x$ |
| définition | « on pose $f(x) = x^2 + 1$ » | on donne un nom |

## Le rôle d’une lettre

- *Inconnue* : on la cherche, comme $x$ dans $2x + 1 = 7$.
- *Variable* : elle prend toutes les valeurs, comme $x$ dans $f(x) = 2x + 1$.
- *Paramètre* : elle est fixée, mais on ne dit pas à combien, comme $m$ et $p$ dans $f(x) = mx + p$.

Une solution peut dépendre d’un paramètre : si $m ≠ 0$, l’équation $mx = 6$ d’inconnue $x$ a pour solution $6/m$.

## Vérifier

- Pour montrer qu’une égalité n’est *pas* une identité, une seule valeur qui ne marche pas suffit.
- Pour montrer qu’elle en est une, on développe ou on factorise : quelques valeurs ne suffisent pas.

## Examples

| Exemple | Explication |
|---|---|
| $2(x + 3) = 2x + 6$ | identité : on développe |
| $2(x + 3) = 10$ | équation, vraie seulement pour $x = 2$ |
| $(x + 1)^2 = x^2 + 1$ | pas une identité : pour $x = 1$, $4 ≠ 2$ |
| $x^2 + kx + 1 = 0$, d’inconnue $x$ | $k$ est un paramètre |

## Trap

La même lettre peut changer de rôle. Dans « pour quelles valeurs de $m$ l’équation $x^2 + mx + 1 = 0$ a-t-elle une seule solution ? », c’est $m$ que l’on cherche.
