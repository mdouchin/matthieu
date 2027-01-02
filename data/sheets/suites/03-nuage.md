---
id: nuage
level: bases
skills: su-lec
preview: 'cloud: 1 ; 2 ; 4 ; 3 | y: 0..5'
---

# Représenter une suite

> Une longue liste de nombres se lit mal. Un dessin montre tout de suite si elle monte, si elle descend, ou si elle se stabilise.

On place les points de coordonnées $(n ; u_n)$. On obtient un *nuage de points* : on ne les relie pas, car il n’y a pas de terme entre $u_1$ et $u_2$.

cloud: 1 ; 3 ; 4 ; 2 ; 5 | y: 0..6

- Le rang $n$ se lit sur l’axe horizontal.
- Le terme $u_n$ se lit sur l’axe vertical.

Ici, $u_0 = 1$, $u_1 = 3$ et $u_4 = 5$.

## Reconnaître une formule

On lit deux ou trois termes, puis on cherche la formule qui les donne tous. Un seul point ne suffit pas.

## Examples

| Exemple | Explication |
|---|---|
| $u_n = 2n + 1$ | le point de rang 3 est $(3 ; 7)$ |
| terme égal à 2 sur le nuage | le point de hauteur 2 a l’abscisse 3 : c’est $u_3$ |
| points $(0 ; 1)$, $(1 ; 3)$, $(2 ; 5)$ | $u_n = 2n + 1$ convient ; $u_n = 3^n$ non, car $3^2 = 9$ |

## Trap

Le premier point à gauche est souvent $u_0$, sur l’axe vertical. Le deuxième point est alors $u_1$, pas $u_2$.
