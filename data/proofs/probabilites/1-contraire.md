---
id: pb-dem-1
level: bases
skill: pb-dem
sheet: conditionnelle
---

# Le contraire, sachant A

## Statement

Soit $A$ et $B$ deux événements, avec $P(A) ≠ 0$. Montrer que $P_A(B) + P_A(~B) = 1$.

## Steps

1. Quand $A$ se réalise, soit $B$ se réalise, soit $~B$ se réalise, jamais les deux.
2. Donc $P(A) = P(A ∩ B) + P(A ∩ ~B)$.
3. On divise les deux membres par $P(A)$, qui n’est pas nul : $1 = P(A ∩ B)/P(A) + P(A ∩ ~B)/P(A)$.
4. On reconnaît deux probabilités conditionnelles : $1 = P_A(B) + P_A(~B)$.

## Extra

- Donc $P(A ∩ B) + P(~A ∩ B) = 1$.

## Comment

C’est pourquoi, sur un arbre, la somme des branches qui partent d’un même point vaut 1. L’étape en trop est fausse : cette somme vaut $P(B)$.
