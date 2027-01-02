---
id: lo-operations
level: bases
skills: lo-ope, lo-dia
preview: $A ∩ B$, $A ∪ B$, $~A$
---

# Réunion, intersection, complémentaire

> Dans une classe, qui fait du sport *et* de la musique ? Qui ne fait ni l’un ni l’autre ? Pour répondre, il faut combiner deux groupes.

Avec deux ensembles $A$ et $B$, on en construit d’autres : ce qui est dans les deux, dans l’un au moins, ou en dehors.

group: sets: inter => $A ∩ B$ : dans $A$ *et* dans $B$ // sets: union => $A ∪ B$ : dans $A$ *ou* dans $B$ // sets: not => $~A$ : pas dans $A$ // sets: minus => $A ∖ B$ : dans $A$, mais pas dans $B$

| Ensemble | Se lit | Ses éléments |
|---|---|---|
| $A ∩ B$ | « $A$ inter $B$ » | dans les deux à la fois |
| $A ∪ B$ | « $A$ union $B$ » | dans l’un au moins, peut-être les deux |
| $~A$ ou $E ∖ A$ | complémentaire de $A$ dans $E$ | dans $E$, mais pas dans $A$ |
| $A ∖ B$ | « $A$ privé de $B$ » | dans $A$, mais pas dans $B$ |

Le complémentaire dépend de l’ensemble $E$ où l’on se place. Deux ensembles sont *disjoints* si $A ∩ B = ∅$.

## Compter une réunion

venn: 5 ; 3 ; 4 ; 6

Ici, $Card(A) = 5 + 3 = 8$ et $Card(B) = 3 + 4 = 7$. Si l’on ajoute 8 et 7, les 3 éléments communs sont comptés deux fois. On les retire une fois :

$Card(A ∪ B) = Card(A) + Card(B) - Card(A ∩ B) = 8 + 7 - 3 = 12$

Et $Card(E ∖ A) = Card(E) - Card(A)$.

## Avec des intervalles

plan: 14 5.6 | zone: 5,0.6 8,0.6 8,4 5,4 | line: 0,4 14,4 | line: 2,1 8,1 | line: 5,2.4 10,2.4 | point: 2,1 w | point: 8,1 e | point: 5,2.4 w | point: 10,2.4 e | label: 2,5 c -2 | label: 5,5 c 1 | label: 8,5 c 4 | label: 10,5 c 6

On dessine les deux intervalles au-dessus d’une même droite. La bande colorée est leur partie commune. $[-2 ; 4] ∩ [1 ; 6] = [1 ; 4]$ : la partie commune. $[-2 ; 4] ∪ [1 ; 6] = [-2 ; 6]$ : tout ce qui est couvert.

Le complémentaire de $[1 ; 4]$ dans $ℝ$ est $]-∞ ; 1[ ∪ ]4 ; +∞[$ : les crochets se retournent.

## Examples

| Exemple | Explication |
|---|---|
| $\{1 ; 2 ; 3\} ∩ \{2 ; 3 ; 4\}$ | $\{2 ; 3\}$ |
| $\{1 ; 2 ; 3\} ∪ \{2 ; 3 ; 4\}$ | $\{1 ; 2 ; 3 ; 4\}$ |
| $\{1 ; 2 ; 3\} ∖ \{2 ; 3 ; 4\}$ | $\{1\}$ |
| $Card(A) = 10$, $Card(B) = 6$, $A$ et $B$ disjoints | $Card(A ∪ B) = 10 + 6 = 16$ |

## Trap

On n’additionne deux cardinaux que si les ensembles sont disjoints. Et $A ∖ B$ n’est pas $B ∖ A$ : l’ordre compte.
