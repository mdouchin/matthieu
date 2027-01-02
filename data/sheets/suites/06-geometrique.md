---
id: geometrique
level: bases
skills: su-geo
preview: $u_(n+1) = q × u_n$
---

# Suite géométrique

> Un prix augmente de 5 % par an. La hausse grandit chaque année, car elle porte sur un prix de plus en plus élevé. Mais on multiplie toujours par le même nombre : 1,05.

Une suite est *géométrique* si on passe d’un terme au suivant en multipliant toujours par le même nombre $q$, appelé la raison : $u_(n+1) = q × u_n$.

chain: 3 ; 6 ; 12 ; 24 | × 2

- Si les termes ne sont pas nuls, la raison est le quotient de deux termes qui se suivent : $q = u_(n+1)/u_n$.
- Une évolution de $t$ % à chaque étape donne une suite géométrique de raison $1 + t/100$ pour une hausse, $1 - t/100$ pour une baisse.

## Prouver qu’une suite est géométrique ou non

- On écrit $u_(n+1)$, et on cherche à faire apparaître un nombre fixe multiplié par $u_n$.
- Pour montrer qu’elle ne l’est pas, trois termes suffisent : on trouve deux quotients qui ne sont pas égaux.

Rappel : $q^(n+1) = q^n × q$.

## Une suite auxiliaire

Si $u_(n+1) = 2u_n + 3$, la suite $u$ n’est ni arithmétique, ni géométrique. On pose $v_n = u_n + 3$ :

$v_(n+1) = u_(n+1) + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n$

La suite $v$ est géométrique, de raison 2. L’énoncé donne toujours la suite $v$ à étudier.

## Examples

| Exemple | Explication |
|---|---|
| $u_0 = 6$, $u_1 = 15$ | $q = 15/6 = 5/2$ |
| $u_n = 4 × 3^n$ | $u_(n+1) = 4 × 3^n × 3 = 3u_n$ : géométrique de raison 3 |
| baisse de 12 % par an | $q = 1 - 0,12 = 0,88$ |
| 2, 6, 12 | $6/2 = 3$ et $12/6 = 2$ : pas géométrique |

## Trap

On divise le terme *suivant* par le précédent. Pour 6 puis 15, la raison est $15/6$, pas $6/15$.
