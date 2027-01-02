---
id: modeliser
level: bases
skills: su-mod
preview: $0,8u_n + 50$
---

# Traduire une situation

> « Chaque année, 10 % des abonnés partent, et 200 arrivent. » Combien y en aura-t-il dans cinq ans ? Il faut d’abord traduire la phrase en calcul.

On choisit ce que compte $u_n$, puis on se demande : comment passe-t-on d’une étape à la suivante ?

| À chaque étape… | Relation |
|---|---|
| on ajoute 5 | $u_(n+1) = u_n + 5$ |
| on multiplie par 3 | $u_(n+1) = 3u_n$ |
| on augmente de 4 % | $u_(n+1) = 1,04u_n$ |
| on diminue de 20 % | $u_(n+1) = 0,8u_n$ |
| on perd 20 %, puis on ajoute 50 | $u_(n+1) = 0,8u_n + 50$ |

## Les pourcentages

- Augmenter de $t$ %, c’est multiplier par $1 + t/100$.
- Diminuer de $t$ %, c’est multiplier par $1 - t/100$.

## Les motifs

On compte ce qui s’ajoute à chaque étape. Ici, chaque carré de plus demande 3 allumettes.

plan: 3 1 | shape: 0,0 1,0 1,1 0,1 | shape: 1,0 2,0 2,1 1,1 | shape: 2,0 3,0 3,1 2,1

Le premier carré en demande 4, et les $n - 1$ suivants en demandent 3 chacun : $4 + 3(n - 1) = 3n + 1$ allumettes pour $n$ carrés.

Quand on ajoute une rangée qui grandit, le nombre ajouté dépend du rang. Avec 1 case, puis 2 de plus, puis 3 de plus : $u_(n+1) = u_n + n + 1$.

## Examples

| Exemple | Explication |
|---|---|
| 300 poissons, +10 % par an | $u_0 = 300$ et $u_(n+1) = 1,1u_n$ |
| 200 €, 3 % d’intérêts, puis 50 € versés, chaque année | $u_(n+1) = 1,03u_n + 50$ |
| 80 abonnés, 25 % partent, puis 30 arrivent | $u_1 = 0,75 × 80 + 30 = 90$ |

## Trap

Diminuer de 20 %, ce n’est pas multiplier par 0,2 : il *reste* 80 %, donc on multiplie par 0,8.
