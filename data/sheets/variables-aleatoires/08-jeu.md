---
id: al-jeu
level: methodes
skills: al-jeu
preview: $E(X) = 0$
---

# Jeu équitable, et décisions

> On mise 2 euros, pour en gagner peut-être 10. Le jeu favorise-t-il le joueur, ou l’organisateur ?

Un jeu est *équitable* si l’espérance du gain est nulle : en moyenne, le joueur ne gagne ni ne perd. Le gain compté ici est le *gain net* : ce que l’on reçoit, moins la mise.

law: -2 3/4 ; 6 1/4 | mean | x: -3..7

On mise 2 €. Avec une chance sur quatre, on reçoit 8 €, donc on gagne 6 € ; sinon, on perd sa mise. Le pivot est en 0 : $-2 × 3/4 + 6 × 1/4 = 0$. Ce jeu est équitable.

| Espérance du gain net | Le jeu est… |
|---|---|
| $E(X) > 0$ | favorable au joueur |
| $E(X) = 0$ | équitable |
| $E(X) < 0$ | défavorable au joueur |

## Trouver la bonne mise

Soit $G$ la somme reçue, et $m$ la mise. Le gain net est $G - m$, et $E(G - m) = E(G) - m$. Le jeu est équitable quand $m = E(G)$.

Exemple : on reçoit 10 € avec la probabilité 0,3, et rien sinon. $E(G) = 3$, donc la mise équitable est 3 €. Avec une mise de 4 €, le joueur perd en moyenne 1 € par partie.

## Comparer deux choix

- On compare d’abord les *espérances* : laquelle rapporte le plus en moyenne ?
- À espérances égales, on compare les *écarts types* : plus l’écart type est grand, plus le risque est grand.

## Une assurance

Une assurance fonctionne comme un jeu : le client paie une prime, et reçoit une grosse somme si un accident arrive. La prime doit dépasser l’espérance du remboursement, sinon l’assureur perd de l’argent.

Si un accident coûte 5 000 € et arrive avec la probabilité 0,02, le remboursement moyen est $5000 × 0,02 = 100$. Une prime de 130 € rapporte en moyenne 30 € par client.

## Examples

| Exemple | Explication |
|---|---|
| gains nets $-1$ et 5, probabilités $5/6$ et $1/6$ | $-5/6 + 5/6 = 0$ : équitable |
| mise 2 €, $E(G) = 1,5$ | $1,5 - 2 = -0,5$ : défavorable |
| 200 parties avec $E(X) = -0,5$ | perte moyenne totale : 100 € |

## Trap

N’oubliez pas la mise, même quand on gagne : si l’on mise 2 € et que l’on reçoit 8 €, le gain net est 6 €. Et « équitable » ne veut pas dire que l’on a une chance sur deux de gagner.
