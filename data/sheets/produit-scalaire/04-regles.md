---
id: ps-regles
level: bases
skills: ps-reg
preview: $vec(u) • (vec(v) + vec(w)) = vec(u) • vec(v) + vec(u) • vec(w)$
---

# Les règles de calcul

> On sait développer $3(x + 2)$. Peut-on faire de même avec des vecteurs ? Si oui, un calcul difficile se découpe en calculs simples.

Le produit scalaire se calcule presque comme un produit de nombres : on change l’ordre, on développe, et on sort les nombres. $vec(u) • (vec(v) + vec(w)) = vec(u) • vec(v) + vec(u) • vec(w)$.

plan: 10 5 | arrow: 0,4 10,4 | force: 0,4 3,1 | force: 3,1 8,0 | dash: 3,1 3,4 | dash: 8,0 8,4 | label: 10,4 s vec u | label: 3/2,5/2 nw vec v | label: 11/2,1/2 n vec w

On voit pourquoi sur le dessin : sur la droite de $vec(u)$, l’ombre de $vec(v) + vec(w)$ est formée des deux ombres mises bout à bout.

| Règle | Nom |
|---|---|
| $vec(u) • vec(v) = vec(v) • vec(u)$ | symétrie |
| $vec(u) • (vec(v) + vec(w)) = vec(u) • vec(v) + vec(u) • vec(w)$ | on développe |
| $(k vec(u)) • vec(v) = k × (vec(u) • vec(v))$ | on sort un nombre |
| $vec(u) • vec(u) = norm(vec(u))^2$ | carré scalaire |

## Développer

On développe comme avec des nombres. Avec $vec(u) • vec(v) = 3$, $norm(vec(u)) = 2$ et $norm(vec(v)) = 5$ :

$(vec(u) + 2vec(v)) • (3vec(u) - vec(v)) = 3norm(vec(u))^2 - vec(u) • vec(v) + 6 vec(v) • vec(u) - 2norm(vec(v))^2$

$= 3 × 4 + 5 × 3 - 2 × 25 = -23$

Une identité remarquable reste vraie : $(vec(u) + vec(v)) • (vec(u) - vec(v)) = norm(vec(u))^2 - norm(vec(v))^2$.

## Avec la relation de Chasles

On coupe un vecteur en passant par un point bien choisi : $vec(CD) = vec(CA) + vec(AD) = vec(AD) - vec(AC)$. Donc $vec(AB) • vec(CD) = vec(AB) • vec(AD) - vec(AB) • vec(AC)$.

Dans l’autre sens, on regroupe : $vec(AB) • vec(AC) + vec(AB) • vec(CD) = vec(AB) • (vec(AC) + vec(CD)) = vec(AB) • vec(AD)$.

## Examples

| Exemple | Explication |
|---|---|
| $vec(u) • vec(v) = 5$ | $(2vec(u)) • vec(v) = 10$ et $vec(u) • (-vec(v)) = -5$ |
| $vec(u) • vec(v) = 4$ et $vec(u) • vec(w) = -1$ | $vec(u) • (vec(v) + 3vec(w)) = 4 + 3 × (-1) = 1$ |
| normes 5 et 3 | $(vec(u) + vec(v)) • (vec(u) - vec(v)) = 25 - 9 = 16$ |
| $(vec(u) + k vec(v)) • vec(v) = 0$, avec $vec(u) • vec(v) = 6$ et $norm(vec(v)) = 2$ | $6 + 4k = 0$, donc $k = -3/2$ |

## Trap

On ne simplifie pas par un vecteur : $vec(u) • vec(v) = vec(u) • vec(w)$ ne donne pas $vec(v) = vec(w)$. Et $vec(u) • vec(v) • vec(w)$ n’a pas de sens, car $vec(u) • vec(v)$ est un nombre.
