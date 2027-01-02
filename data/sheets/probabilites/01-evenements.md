---
id: evenements
level: bases
skills: pb-eve
preview: $P(~A) = 1 - P(A)$
---

# Événements : contraire, « et », « ou »

> « Il pleut et il y a du vent », « il ne pleut pas » : on combine souvent plusieurs événements. Avant de calculer une probabilité, il faut les décrire sans ambiguïté.

L’événement contraire $~A$ se réalise quand $A$ ne se réalise pas. $A ∩ B$ veut dire « $A$ *et* $B$ » ; $A ∪ B$ veut dire « $A$ *ou* $B$, ou les deux ».

group: sets: not => $~A$ : tout, sauf $A$ // sets: inter => $A ∩ B$ : la partie commune // sets: union => $A ∪ B$ : les deux réunis

| Événement | Se lit | Probabilité |
|---|---|---|
| $~A$ | « $A$ barre », ou « non $A$ » | $1 - P(A)$ |
| $A ∩ B$ | « $A$ inter $B$ » | dépend du lien entre $A$ et $B$ |
| $A ∪ B$ | « $A$ union $B$ » | $P(A) + P(B) - P(A ∩ B)$ |

- Une probabilité est toujours entre 0 et 1.
- Quand toutes les issues ont la même probabilité, on divise le nombre de cas favorables par le nombre de cas possibles.
- Deux événements sont *incompatibles* s’ils ne peuvent pas se réaliser ensemble : $P(A ∩ B) = 0$.
- « Ni $A$ ni $B$ » est le contraire de « $A$ ou $B$ » : $P(~A ∩ ~B) = 1 - P(A ∪ B)$.
- Le contraire de « au moins un » est « aucun ».
- Pour écrire $~A$ dans vos réponses, tapez « non A » ou touchez la touche $~A$. Pour $A ∪ B$, tapez un U majuscule ; pour $A ∩ B$, tapez « A inter B ».

## Examples

| Exemple | Explication |
|---|---|
| $P(A) = 0,35$ | $P(~A) = 1 - 0,35 = 0,65$ |
| $P(A) = 0,5$, $P(B) = 0,4$, $P(A ∩ B) = 0,2$ | $P(A ∪ B) = 0,5 + 0,4 - 0,2 = 0,7$ |
| « ni $A$ ni $B$ », avec $P(A ∪ B) = 0,7$ | $P(~A ∩ ~B) = 1 - 0,7 = 0,3$ |

## Trap

On n’additionne $P(A)$ et $P(B)$ que si les événements sont incompatibles. Sinon, l’intersection est comptée deux fois.
