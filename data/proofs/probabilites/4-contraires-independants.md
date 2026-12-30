---
id: pb-dem-4
level: methodes
skill: pb-dem
sheet: independance
---

# Indépendance et contraire

## Statement

Soit $A$ et $B$ deux événements indépendants. Montrer que $~A$ et $B$ sont aussi indépendants.

## Steps

1. D’après la formule des probabilités totales, $P(B) = P(A ∩ B) + P(~A ∩ B)$.
2. Donc $P(~A ∩ B) = P(B) - P(A ∩ B)$.
3. $A$ et $B$ sont indépendants : $P(~A ∩ B) = P(B) - P(A) × P(B)$.
4. On met $P(B)$ en facteur : $P(~A ∩ B) = P(B) × (1 - P(A))$.
5. Or $1 - P(A) = P(~A)$, donc $P(~A ∩ B) = P(~A) × P(B)$.
6. $~A$ et $B$ sont donc indépendants.

## Extra

- $~A$ est le contraire de $A$, donc $P(~A ∩ B) = 1 - P(A ∩ B)$.

## Comment

L’étape en trop est fausse : le contraire de $A ∩ B$ n’est pas $~A ∩ B$. Cette démonstration est un grand classique.
