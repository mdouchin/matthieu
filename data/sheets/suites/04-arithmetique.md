---
id: arithmetique
level: bases
skills: su-ari su-lec
preview: $u_(n+1) = u_n + r$
---

# Suite arithmétique

> On met 20 euros de côté chaque mois : l’épargne augmente toujours de la même quantité. Beaucoup de situations suivent cette règle simple.

Une suite est *arithmétique* si on passe d’un terme au suivant en ajoutant toujours le même nombre $r$, appelé la raison : $u_(n+1) = u_n + r$.

- La raison est la différence de deux termes qui se suivent : $r = u_(n+1) - u_n$.
- Elle peut être négative : 10, 7, 4, 1… a pour raison $-3$.

## Sur un graphique

Les points sont alignés. C’est l’équivalent, pour les entiers, d’une fonction affine : la raison est la pente de la droite.

cloud: 1 ; 3 ; 5 ; 7 | y: 0..8

## Prouver qu’une suite est arithmétique ou non

- On calcule $u_(n+1) - u_n$, pour tout $n$. Si le résultat ne dépend pas de $n$, elle est arithmétique.
- Pour montrer qu’elle ne l’est pas, trois termes suffisent : on trouve deux différences qui ne sont pas égales.

## Examples

| Exemple | Explication |
|---|---|
| $u_0 = 4$, $u_1 = 11$ | $r = 11 - 4 = 7$ |
| $u_n = 5n - 2$ | $u_(n+1) - u_n = 5(n + 1) - 2 - (5n - 2) = 5$ : arithmétique de raison 5 |
| $u_n = n^2$ | $u_1 - u_0 = 1$ et $u_2 - u_1 = 3$ : pas arithmétique |

## Trap

Trois termes ne suffisent pas pour prouver qu’une suite est arithmétique : la différence doit être la même pour *tous* les rangs.
