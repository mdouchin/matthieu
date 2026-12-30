---
id: pb-dem-2
level: bases
skill: pb-dem
sheet: totales
---

# La formule des probabilités totales

## Statement

Soit $A$ et $B$ deux événements, avec $P(A)$ différent de 0 et de 1. Montrer que $P(B) = P(A) × P_A(B) + P(~A) × P_~A(B)$.

## Steps

1. $B$ se réalise soit avec $A$, soit avec $~A$.
2. Ces deux cas sont incompatibles, car $A$ et $~A$ ne se réalisent pas ensemble.
3. On peut donc additionner : $P(B) = P(A ∩ B) + P(~A ∩ B)$.
4. Par définition d’une probabilité conditionnelle, $P(A ∩ B) = P(A) × P_A(B)$ et $P(~A ∩ B) = P(~A) × P_~A(B)$.
5. On remplace : $P(B) = P(A) × P_A(B) + P(~A) × P_~A(B)$.

## Extra

- On multiplie les deux cas : $P(B) = P(A ∩ B) × P(~A ∩ B)$.

## Comment

On multiplie le long d’un chemin, et on additionne des chemins différents.
