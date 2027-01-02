---
id: optimiser
level: methodes
skills: va-prb
preview: 0 ↗ 32 ↘ 0
---

# Résoudre un problème d’optimisation

> On découpe un carré à chaque coin d’une feuille de carton, puis on plie les bords. Quelle taille de carré donne la plus grande boîte ?

Chercher le plus grand volume, le plus petit coût ou la plus courte distance, c’est chercher un maximum ou un minimum. On traduit la situation par une fonction, puis on l’étudie.

## La méthode

- On choisit l’inconnue $x$, et on dit entre quelles valeurs elle varie.
- On exprime la quantité à optimiser en fonction de $x$ seulement.
- On dérive, et on dresse le tableau de variations.
- On lit l’extremum, puis on répond par une phrase, avec l’unité.

## S’il y a deux inconnues

On utilise la condition de l’énoncé pour en éliminer une. Pour un rectangle d’aire 36, l’autre côté mesure $36/x$. Le périmètre devient $P(x) = 2x + 72/x$.

plan: 9 4 | shape: 0,0 9,0 9,4 0,4 | label: 9/2,2 c aire 36 | label: 0,2 w x | label: 9/2,0 n 36/x

table: 0 ; 6 ; +∞ | - + | ↘ 24 ↗

## Examples

| Exemple | Explication |
|---|---|
| rectangle d’aire 36 | périmètre minimal 24, pour un carré de côté 6 |
| boîte dans une plaque de côté 12 | $V(x) = x(12 - 2x)^2$, maximal pour $x = 2$ |
| coût moyen $x + 5 + 100/x$ | minimal pour $x = 10$ |

## Trap

La question peut porter sur $x$ ou sur $f(x)$. Relisez-la avant de répondre, et vérifiez que $x$ est dans le bon intervalle.
