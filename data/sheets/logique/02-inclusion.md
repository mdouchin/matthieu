---
id: lo-inclusion
level: bases
skills: lo-inc
preview: $A ⊂ B$
---

# Sous-ensembles et inclusion

> Tous les carrés sont des rectangles ; tous les nombres entiers sont des nombres réels. Comment écrire qu’un groupe est entièrement contenu dans un autre ?

$A$ est *inclus* dans $B$, noté $A ⊂ B$, si tous les éléments de $A$ sont aussi dans $B$. On dit que $A$ est un *sous-ensemble*, ou une *partie*, de $B$.

plan: 12 7 | round: 6,3.5 3.5 | round: 5.6,4.3 1.9 | label: 8.9,0.5 c B | label: 3.3,3.2 c A | label: 5,3.7 c 2 | label: 6.4,4.6 c 4 | label: 6.3,1.3 c 1 | label: 8.4,3.4 c 5

Ici, $A = \{2 ; 4\}$ et $B = \{1 ; 2 ; 4 ; 5\}$. Le disque de $A$ est tout entier dans celui de $B$ : $A ⊂ B$.

## Inclus ou pas

- Pour montrer que $A ⊂ B$, on prend un élément *quelconque* de $A$, et on montre qu’il est dans $B$.
- Pour montrer que $A$ n’est pas inclus dans $B$, noté $A ⊄ B$, *un seul* élément de $A$ qui n’est pas dans $B$ suffit.
- $A = B$ veut dire : $A ⊂ B$ et $B ⊂ A$.
- Pour tout ensemble $A$, $∅ ⊂ A$ et $A ⊂ A$.

## Les ensembles de nombres sont emboités

plan: 12 8 | round: 6,4 4 | round: 6,4.7 3.2 | round: 6,5.4 2.4 | round: 6,6.1 1.6 | round: 6,6.8 0.8 | label: 5.3,0.75 c ℝ | label: 6.7,0.75 c √2 | label: 5.3,2.25 c ℚ | label: 6.7,2.25 c 1/3 | label: 5.3,3.75 c 𝔻 | label: 6.7,3.75 c 0,5 | label: 5.5,5.25 c ℤ | label: 6.5,5.25 c -3 | label: 5.7,6.8 c ℕ | label: 6.3,6.8 c 2

$ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ$ : tout entier est décimal, tout décimal est un quotient, et ainsi de suite. L’inverse est faux : $1/3$ est rationnel, mais pas décimal.

## Compter les sous-ensembles

$\{1 ; 2\}$ a quatre sous-ensembles : $∅$, $\{1\}$, $\{2\}$ et $\{1 ; 2\}$. Pour chaque élément, on a deux choix : le prendre, ou non. Un ensemble de $n$ éléments a donc $2^n$ sous-ensembles.

## Examples

| Exemple | Explication |
|---|---|
| $[2 ; 3] ⊂ [1 ; 5]$ | tout nombre entre 2 et 3 est entre 1 et 5 |
| multiples de 6 et multiples de 3 | les premiers sont inclus dans les seconds |
| $\{1 ; 7\} ⊄ \{1 ; 2 ; 3\}$ | 7 n’est pas dans le second ensemble |
| parties d’un ensemble à 3 éléments | il y en a $2^3 = 8$ |

## Trap

$∈$ va d’un *élément* à un ensemble, $⊂$ d’un *ensemble* à un autre. On écrit $2 ∈ A$, mais $\{2\} ⊂ A$.
