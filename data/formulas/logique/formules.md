---
level: bases
---

# Formules à connaître

## fo-lo-01

- sheet: lo-ensembles
- question: Que veut dire $x ∈ A$ ?
- answer: $x$ est un élément de $A$
- wrong: $A$ est inclus dans $x$
- wrong: $x$ est un sous-ensemble de $A$
- wrong: $x$ est égal à $A$
- note: À gauche, un élément ; à droite, un ensemble.

## fo-lo-02

- sheet: lo-ensembles
- question: Que veut dire $Card(A)$ ?
- answer: le nombre d’éléments de $A$
- wrong: la somme des éléments de $A$
- wrong: le plus grand élément de $A$
- wrong: le complémentaire de $A$
- note: $Card(∅) = 0$.

## fo-lo-03

- sheet: lo-inclusion
- question: Que veut dire $A ⊂ B$ ?
- answer: tout élément de $A$ est dans $B$
- wrong: tout élément de $B$ est dans $A$
- wrong: un élément de $A$ au moins est dans $B$
- wrong: $A$ et $B$ ont les mêmes éléments
- note: Un seul élément de $A$ hors de $B$ suffit pour dire non.

## fo-lo-04

- sheet: lo-inclusion
- question: Dans quel ordre les ensembles de nombres sont-ils emboités ?
- answer: $ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ$
- wrong: $ℕ ⊂ ℤ ⊂ ℚ ⊂ 𝔻 ⊂ ℝ$
- wrong: $ℤ ⊂ ℕ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ$
- wrong: $ℝ ⊂ ℚ ⊂ 𝔻 ⊂ ℤ ⊂ ℕ$
- note: $1/3$ est dans $ℚ$, mais pas dans $𝔻$.

## fo-lo-05

- sheet: lo-inclusion
- question: Combien un ensemble de $n$ éléments a-t-il de sous-ensembles ?
- answer: $2^n$
- wrong: $n^2$
- wrong: $2n$
- wrong: $n$
- note: Deux choix pour chaque élément : le prendre, ou non.

## fo-lo-06

- sheet: lo-operations
- question: Que vaut $Card(A ∪ B)$ ?
- answer: $Card(A) + Card(B) - Card(A ∩ B)$
- wrong: $Card(A) + Card(B)$
- wrong: $Card(A) × Card(B)$
- wrong: $Card(A) + Card(B) + Card(A ∩ B)$
- note: Les éléments communs seraient comptés deux fois.

## fo-lo-07

- sheet: lo-operations
- question: Que contient $A ∖ B$ ?
- answer: ce qui est dans $A$, mais pas dans $B$
- wrong: ce qui est dans $B$, mais pas dans $A$
- wrong: ce qui est dans $A$ et dans $B$
- wrong: ce qui n’est ni dans $A$, ni dans $B$
- note: Cela se lit « $A$ privé de $B$ ».

## fo-lo-08

- sheet: lo-couples
- question: Que vaut $Card(A × B)$ ?
- answer: $Card(A) × Card(B)$
- wrong: $Card(A) + Card(B)$
- wrong: $Card(A) + Card(B) - Card(A ∩ B)$
- wrong: $Card(A ∩ B)$
- note: Pour chaque $x$ de $A$, on a tous les $y$ de $B$.

## fo-lo-09

- sheet: lo-connecteurs
- question: Quelle est la négation de « $P$ et $Q$ » ?
- answer: non $P$ ou non $Q$
- wrong: non $P$ et non $Q$
- wrong: $P$ ou $Q$
- wrong: non $P$ et $Q$
- note: « Et » devient « ou ».

## fo-lo-10

- sheet: lo-connecteurs
- question: Quelle est la négation de « $P$ ou $Q$ » ?
- answer: non $P$ et non $Q$
- wrong: non $P$ ou non $Q$
- wrong: $P$ et $Q$
- wrong: $P$ ou non $Q$
- note: C’est « ni $P$, ni $Q$ ».

## fo-lo-11

- sheet: lo-quantificateurs
- question: Quelle est la négation de « pour tout $x$, $P$ » ?
- answer: il existe $x$ tel que non $P$
- wrong: pour tout $x$, non $P$
- wrong: il existe $x$ tel que $P$
- wrong: il n’existe aucun $x$ tel que $P$
- note: Cet $x$ est un contre-exemple.

## fo-lo-12

- sheet: lo-quantificateurs
- question: Quelle est la négation de « il existe $x$ tel que $P$ » ?
- answer: pour tout $x$, non $P$
- wrong: il existe $x$ tel que non $P$
- wrong: pour tout $x$, $P$
- wrong: il existe un seul $x$ tel que $P$
- note: Aucun $x$ ne convient.

## fo-lo-13

- sheet: lo-implication
- question: Quelle est la réciproque de $P ⇒ Q$ ?
- answer: $Q ⇒ P$
- wrong: non $P$ ⇒ non $Q$
- wrong: non $Q$ ⇒ non $P$
- wrong: $P$ et non $Q$
- note: Elle peut être fausse quand $P ⇒ Q$ est vraie.

## fo-lo-14

- sheet: lo-implication
- question: Que veut dire $P ⇔ Q$ ?
- answer: $P ⇒ Q$ et $Q ⇒ P$ sont vraies
- wrong: $P ⇒ Q$ est vraie, et $Q ⇒ P$ est fausse
- wrong: $P$ et $Q$ sont vraies
- wrong: $P$ est le contraire de $Q$
- note: On lit « si et seulement si ».

## fo-lo-15

- sheet: lo-contraposee
- question: Quelle est la contraposée de $P ⇒ Q$ ?
- answer: non $Q$ ⇒ non $P$
- wrong: non $P$ ⇒ non $Q$
- wrong: $Q ⇒ P$
- wrong: $P$ et non $Q$
- note: Elle est vraie exactement quand $P ⇒ Q$ l’est.

## fo-lo-16

- sheet: lo-contraposee
- question: Quelle est la négation de « si $P$, alors $Q$ » ?
- answer: $P$ et non $Q$
- wrong: si $P$, alors non $Q$
- wrong: si non $P$, alors non $Q$
- wrong: non $P$ et non $Q$
- note: C’est un contre-exemple : $P$ est vraie, et $Q$ fausse.

## fo-lo-17

- sheet: lo-conditions
- question: $P ⇒ Q$ est vraie. Que peut-on dire de $P$ ?
- answer: c’est une condition suffisante pour $Q$
- wrong: c’est une condition nécessaire pour $Q$
- wrong: c’est une condition nécessaire et suffisante pour $Q$
- wrong: c’est la réciproque de $Q$
- note: « Il suffit » : au départ de la flèche.

## fo-lo-18

- sheet: lo-conditions
- question: $P ⇒ Q$ est vraie. Que peut-on dire de $Q$ ?
- answer: c’est une condition nécessaire pour $P$
- wrong: c’est une condition suffisante pour $P$
- wrong: c’est une condition nécessaire et suffisante pour $P$
- wrong: c’est la contraposée de $P$
- note: « Il faut » : à l’arrivée de la flèche.

## fo-lo-19

- sheet: lo-raisonnements
- question: Par quoi commence un raisonnement par l’absurde ?
- answer: on suppose le contraire de ce que l’on veut montrer
- wrong: on suppose ce que l’on veut montrer
- wrong: on vérifie sur quelques exemples
- wrong: on sépare tous les cas
- note: On cherche ensuite une contradiction.

## fo-lo-20

- sheet: lo-egalites
- question: Qu’est-ce qu’une identité ?
- answer: une égalité vraie pour toutes les valeurs
- wrong: une égalité vraie pour une seule valeur
- wrong: une égalité dont on cherche les solutions
- wrong: une égalité entre deux nombres connus
- note: Une équation, elle, n’est vraie que pour certaines valeurs.
