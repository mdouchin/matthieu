---
id: termes
level: bases
skills: su-ter
preview: $u_(n+1) = 2u_n + 3$
---

# Calculer les termes d’une suite

> Une épargne mois après mois, une population année après année : on note des valeurs l’une après l’autre. Pour parler de la cinquième ou de la suivante, il faut les *numéroter*.

Une suite est une liste de nombres numérotés. Le nombre de rang $n$ se note $u_n$, ou $u(n)$. Le suivant est $u_(n+1)$, le précédent $u_(n-1)$.

chain: 1 ; 5 ; 13 ; 29 | × 2 + 3

Ici, chaque terme donne le suivant : on multiplie par 2, puis on ajoute 3. On note $u_0 = 1$, $u_1 = 5$, $u_2 = 13$ et $u_3 = 29$.

| Suite définie par… | Exemple | Pour calculer $u_10$ |
|---|---|---|
| une *formule explicite* | $u_n = 3n + 2$ | on remplace $n$ par 10 |
| une *relation de récurrence* | $u_0 = 1$ et $u_(n+1) = 2u_n + 3$ | on calcule tous les termes, un par un |

## Deux écritures à distinguer

- $u_(n+1)$ est le terme suivant : on remplace $n$ par $n + 1$ *partout* dans la formule.
- $u_n + 1$ est le terme $u_n$, augmenté de 1.

## Le premier terme

Une suite commence souvent à $u_0$, parfois à $u_1$. Si elle commence à $u_0$, le 4e terme est $u_3$. Si elle commence à $u_1$, c’est $u_4$.

## Trouver le rang d’un terme

On résout une équation : pour $u_n = 3n + 2$, le terme 50 vérifie $3n + 2 = 50$. La solution ne convient que si c’est un entier positif ou nul.

## Examples

| Exemple | Explication |
|---|---|
| $u_n = n^2 - 3n$ | $u_5 = 5^2 - 3 × 5 = 10$ |
| $u_0 = 1$, $u_(n+1) = 2u_n + 3$ | $u_1 = 2 × 1 + 3 = 5$, puis $u_2 = 2 × 5 + 3 = 13$ |
| $u_1 = 2$, $u_(n+1) = u_n + n$ | $u_2 = u_1 + 1 = 3$, puis $u_3 = u_2 + 2 = 5$ |
| $u_n = 3n + 2$ | $u_(n+1) = 3(n + 1) + 2 = 3n + 5$ |
| $u_0 = 1$, $u_1 = 2$, $u_(n+2) = u_(n+1) + u_n$ | $u_2 = 2 + 1 = 3$, puis $u_3 = 3 + 2 = 5$ |
| $3n + 2 = 50$ | $n = 48/3 = 16$ : le terme 50 est $u_16$ |

## Trap

Dans $u_(n+1) = u_n + n$, le nombre ajouté est l’ancien rang. Pour calculer $u_3$, on prend $n = 2$.
