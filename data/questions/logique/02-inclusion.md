---
skill: lo-inc
sheet: lo-inclusion
---

# Inclusion

## lo-inc-01

- level: bases
- draw: a = 1..3 ; b = 4..6 ; c = 7..9 ; d = 10..12 ; e = 13..19
- question: Soit $A = \{{a} ; {b} ; {c} ; {d}\}$. Quelle affirmation est vraie ?
- expect: choice
- answer: $\{{b} ; {d}\} ⊂ A$
- wrong: ${b} ⊂ A$
- wrong: $\{{b} ; {e}\} ⊂ A$
- wrong: $\{{b} ; {d}\} ∈ A$
- hint: $⊂$ relie deux ensembles.
- solution: {b} et {d} sont deux éléments de $A$ : l’ensemble $\{{b} ; {d}\}$ est inclus dans $A$.
- solution: Entre un élément et un ensemble, on écrit $∈$ : ${b} ∈ A$.
- solution: {e} n’est pas dans $A$, donc $\{{b} ; {e}\} ⊄ A$.

## lo-inc-02

- level: bases
- draw: t = 0..3 ; a = 1..9 ; b = 3 | 6 | 7 | 9 ; c = 2 | 3 | 5 | 7
- question: Parmi $ℕ$, $ℤ$, $𝔻$, $ℚ$ et $ℝ$, quel est le plus petit ensemble qui contient ${if: t = 0 | {-a} | {if: t = 1 | {dec: a/10} | {if: t = 2 | 1/{b} | √{c}}}}$ ?
- expect: choice
- answer: ${if: t = 0 | ℤ | {if: t = 1 | 𝔻 | {if: t = 2 | ℚ | ℝ}}}$
- wrong: ${if: t = 0 | ℕ | {if: t = 1 | ℤ | {if: t = 2 | 𝔻 | ℚ}}}$
- wrong: ${if: t = 0 | 𝔻 | {if: t = 1 | ℚ | {if: t = 2 | ℝ | 𝔻}}}$
- wrong: ${if: t = 0 | ℝ | {if: t = 1 | ℝ | {if: t = 2 | ℤ | ℤ}}}$
- hint: Est-ce un entier ? Sinon, a-t-il une écriture décimale qui s’arrête ? Est-ce un quotient d’entiers ?
- solution: {if: t = 0 | ${-a}$ est un entier négatif : il est dans $ℤ$, mais pas dans $ℕ$. | {if: t = 1 | ${dec: a/10} = {a}/10$ est décimal, mais ce n’est pas un entier. | {if: t = 2 | $1/{b}$ est un quotient d’entiers, mais son écriture décimale ne s’arrête jamais. | $√{c}$ n’est pas un quotient d’entiers.}}}
- solution: Le plus petit ensemble est ${if: t = 0 | ℤ | {if: t = 1 | 𝔻 | {if: t = 2 | ℚ | ℝ}}}$.

## lo-inc-03

- level: bases
- draw: a = -4..3 ; l = 3..6
- let: b = a + l
- question: Dans quel ensemble l’intervalle $[{a} ; {b}]$ est-il inclus ?
- expect: choice
- answer: $[{a - 1} ; {b + 2}]$
- wrong: $[{a + 1} ; {b + 2}]$
- wrong: $[{a - 1} ; {b - 1}]$
- wrong: $]{a} ; {b}[$
- hint: *Tous* les nombres de $[{a} ; {b}]$ doivent y être, même ${a}$ et ${b}$.
- solution: $[{a - 1} ; {b + 2}]$ commence avant ${a}$ et finit après ${b}$ : il contient tout l’intervalle.
- solution: $[{a + 1} ; {b + 2}]$ ne contient pas ${a}$, $[{a - 1} ; {b - 1}]$ ne contient pas ${b}$, et $]{a} ; {b}[$ ne contient aucun des deux.

## lo-inc-04

- level: methodes
- draw: n = 3 | 5 | 6 | 7
- question: Un ensemble a {n} éléments. Combien a-t-il de sous-ensembles ?
- expect: number
- answer: {2^n}
- wrong: {2*n}
- wrong: {n^2}
- wrong: {2^n - 1}
- hint: Pour chaque élément, on a deux choix : le prendre, ou non.
- solution: Un ensemble de $n$ éléments a $2^n$ sous-ensembles, avec $∅$ et lui-même.
- solution: $2^{n} = {2^n}$

## lo-inc-05

- level: methodes
- draw: k = 2..5 ; p = 2 | 3 ; t = 0..2
- question: $A$ est l’ensemble des multiples de {if: t = 0 | {k*p} | {k}}, et $B$ celui des multiples de {if: t = 0 | {k} | {if: t = 1 | {k*p} | {k + 1}}}. Que peut-on dire ?
- expect: choice
- answer: {if: t = 0 | $A ⊂ B$ | {if: t = 1 | $B ⊂ A$ | aucune inclusion}}
- wrong: {if: t = 0 | $B ⊂ A$ | {if: t = 1 | $A ⊂ B$ | $B ⊂ A$}}
- wrong: {if: t = 2 | $A ⊂ B$ | aucune inclusion}
- wrong: $A = B$
- hint: Essayez avec le plus petit multiple positif de chacun.
- solution: {if: t = 2 | {k} est dans $A$, mais pas dans $B$ : $A ⊄ B$. | ${k*p} = {k} × {p}$, donc tout multiple de {k*p} est un multiple de {k}.}
- solution: {if: t = 2 | {k + 1} est dans $B$, mais pas dans $A$ : $B ⊄ A$. | En revanche, {k} n’est pas un multiple de {k*p}.}
- solution: {if: t = 0 | Donc $A ⊂ B$, et pas l’inverse. | {if: t = 1 | Donc $B ⊂ A$, et pas l’inverse. | Il n’y a aucune inclusion.}}

## lo-inc-06

- level: methodes
- draw: k = 3..9
- question: $A$ est l’ensemble des multiples de {k}, et $B$ celui des multiples de {2*k}. Quel nombre prouve que $A ⊄ B$ ?
- expect: choice
- answer: {3*k}
- wrong: {4*k}
- wrong: {3*k + 1}
- wrong: {2*k}
- hint: Il doit être dans $A$, mais pas dans $B$.
- solution: On cherche un élément de $A$ qui n’est pas dans $B$.
- solution: ${3*k} = 3 × {k}$ : il est dans $A$.
- solution: {3*k} est entre {2*k} et {4*k}, deux multiples de {2*k} qui se suivent : il n’est pas dans $B$.
- solution: {4*k} et {2*k} sont dans les deux ensembles, et {3*k + 1} n’est pas dans $A$.

## lo-inc-07

- level: defis
- draw: a = -5..3 ; l = 1..4 ; g = 2..6
- let: b = a + l + g
- question: Pour quelles valeurs de $m$ a-t-on $[m ; m + {l}] ⊂ [{a} ; {b}]$ ?
- expect: interval
- answer: [{a} ; {b - l}]
- wrong: [{a} ; {b}]
- wrong: [{a - l} ; {b}]
- wrong: ]{a} ; {b - l}[
- hint: Il faut que $m$ et $m + {l}$ soient tous les deux dans $[{a} ; {b}]$.
- solution: Le début doit être après ${a}$ : $m ≥ {a}$.
- solution: La fin doit être avant ${b}$ : $m + {l} ≤ {b}$, donc $m ≤ {b - l}$.
- solution: L’ensemble cherché est $[{a} ; {b - l}]$. Les bornes conviennent.

## lo-inc-08

- level: defis
- draw: n = 4..8
- question: $A = \{1 ; 2 ; ⋯ ; {n}\}$. Combien de sous-ensembles de $A$ contiennent le nombre 1 ?
- expect: number
- answer: {2^(n - 1)}
- wrong: {2^n}
- wrong: {n - 1}
- wrong: {2^(n - 1) - 1}
- hint: Le nombre 1 est pris. Il reste un choix à faire pour chacun des autres.
- solution: Le nombre 1 est pris : il n’y a pas de choix.
- solution: Pour chacun des {n - 1} autres éléments, on a deux choix : le prendre, ou non.
- solution: $2^{n - 1} = {2^(n - 1)}$

## lo-inc-09

- level: defis
- draw: n = 5..8 ; p = 2 | 3
- question: Combien d’ensembles $X$ vérifient $\{1 ; {p}\} ⊂ X ⊂ \{1 ; 2 ; ⋯ ; {n}\}$ ?
- expect: number
- answer: {2^(n - 2)}
- wrong: {2^n}
- wrong: {n - 2}
- wrong: {2^(n - 1)}
- hint: Deux éléments sont obligatoires. Combien en reste-t-il à choisir ?
- solution: $X$ contient forcément 1 et {p}.
- solution: Pour chacun des ${n} - 2 = {n - 2}$ autres éléments, on a deux choix : le prendre, ou non.
- solution: $2^{n - 2} = {2^(n - 2)}$
