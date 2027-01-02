---
id: conditionnelle
level: bases
skills: pb-con
preview: $P_A(B) = P(A ∩ B)/P(A)$
---

# Probabilité conditionnelle

> Un test de dépistage est positif : quelle est la probabilité d’être malade ? Une information nouvelle change la probabilité. Il faut donc un calcul qui en tient compte.

$P_A(B)$ est la probabilité de $B$ *sachant que* $A$ est réalisé. Si $P(A) ≠ 0$, $P_A(B) = P(A ∩ B)/P(A)$.

group: sets: inter => $P(A ∩ B)$ : on compare à tout l’univers // sets: given => $P_A(B)$ : on compare à $A$ seulement

## Une idée simple

On sait que $A$ est réalisé : on ne regarde plus que les cas où $A$ se produit. $A$ devient le nouvel univers.

- $P_A(~B) = 1 - P_A(B)$ : sachant $A$, soit $B$ se réalise, soit non.
- Si l’on connaît $P(A)$ et $P_A(B)$, on multiplie pour trouver l’intersection : $P(A ∩ B) = P(A) × P_A(B)$.
- $P_A(B)$ et $P_B(A)$ sont deux nombres différents, en général.

## Reconnaître les mots

| Phrase | Probabilité |
|---|---|
| « 60 % des filles font du sport » | $P_F(S) = 0,6$ |
| « Parmi les sportifs, 45 % sont des filles » | $P_S(F) = 0,45$ |
| « 30 % des élèves sont des filles qui font du sport » | $P(F ∩ S) = 0,3$ |

## Examples

| Exemple | Explication |
|---|---|
| $P(A) = 0,4$ et $P(A ∩ B) = 0,1$ | $P_A(B) = 0,1/0,4 = 0,25$ |
| $P(A) = 0,5$ et $P_A(B) = 0,6$ | $P(A ∩ B) = 0,5 × 0,6 = 0,3$ |
| un dé donne un résultat pair ; est-ce un 6 ? | $1/3$ : il reste 2, 4 et 6 |
| une rouge tirée parmi 5 rouges et 3 bleues, sans remise | la suivante est rouge avec la probabilité $4/7$ |

## Trap

« 60 % des filles font du sport » ne donne pas $P(F ∩ S)$. Demandez-vous toujours : ce pourcentage est calculé parmi qui ?
