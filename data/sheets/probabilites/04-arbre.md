---
id: arbre
level: bases
skills: pb-arb, pb-lec
preview: 'tree: A 0,3 [B 0,8 ; ~B 0,2] ; ~A 0,7 [B 0,1 ; ~B 0,9]'
---

# Construire un arbre pondéré

> Il pleut ou non, puis le bus est en retard ou non : la seconde probabilité dépend de ce qui s’est passé avant. Un dessin évite de s’y perdre.

Un arbre montre des événements qui se suivent. Sur chaque branche, on écrit une probabilité ; à partir du deuxième niveau, c’est une probabilité *conditionnelle*.

tree: A 0,3 [B 0,8 ; ~B 0,2] ; ~A 0,7 [B 0,1 ; ~B 0,9]

| Branche | Probabilité | Ici |
|---|---|---|
| vers $A$ | $P(A)$ | 0,3 |
| de $A$ vers $B$ | $P_A(B)$ | 0,8 |
| de $~A$ vers $B$ | $P_~A(B)$ | 0,1 |

- La somme des branches qui partent d’un même point vaut 1.

## La méthode

- On nomme les événements avec des lettres.
- On met en premier ce dont on connaît la probabilité « tout court », $P(A)$.
- On place les probabilités de l’énoncé, puis on complète avec des sommes égales à 1.

## Examples

| Exemple | Explication |
|---|---|
| $P(A) = 0,3$ | on complète $P(~A) = 1 - 0,3 = 0,7$ |
| $P_A(B) = 0,8$ | on complète $P_A(~B) = 1 - 0,8 = 0,2$ |

## Trap

Sur une branche du deuxième niveau, on n’écrit jamais $P(A ∩ B)$ ni $P(B)$. L’intersection se calcule, elle ne s’écrit pas sur l’arbre.
