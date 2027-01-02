---
skill: lo-ens
sheet: lo-ensembles
---

# Éléments et ensembles

## lo-ens-01

- level: bases
- draw: a = 1..4 ; b = 5..8 ; c = 9..12 ; d = 13..19
- question: Soit $A = \{{a} ; {b} ; {c}\}$. Quelle affirmation est vraie ?
- expect: choice
- answer: ${b} ∈ A$
- wrong: ${d} ∈ A$
- wrong: ${b} ∉ A$
- wrong: $A ∈ {b}$
- hint: $∈$ se lit « appartient à ».
- solution: {b} est écrit entre les accolades : c’est un élément de $A$.
- solution: On écrit ${b} ∈ A$. L’élément est à gauche, l’ensemble à droite.

## lo-ens-02

- level: bases
- draw: m = 3..30 ; l = 4..15
- let: n = m + l
- question: $A$ est l’ensemble des entiers de {m} à {n}, bornes comprises. Calculez $Card(A)$.
- expect: number
- answer: {l + 1}
- wrong: {l}
- wrong: {l - 1}
- wrong: {n}
- hint: Comptez d’abord les entiers de 3 à 5.
- solution: $Card(A)$ est le nombre d’éléments de $A$.
- solution: Les deux bornes comptent, donc on ajoute 1 à la différence :
- solution: ${n} - {m} + 1 = {l + 1}$

## lo-ens-03

- level: bases
- draw: k = 3..9 ; r = 1..2
- question: $A$ est l’ensemble des multiples de {k} compris entre {k + 1} et {4*k + r}. Donnez tous ses éléments.
- expect: elements
- answer: {2*k} ; {3*k} ; {4*k}
- wrong: {k} ; {2*k} ; {3*k}
- wrong: {2*k} ; {3*k}
- wrong: {k} ; {2*k} ; {3*k} ; {4*k}
- hint: Récitez la table de {k}.
- solution: La table de {k} donne {k}, {2*k}, {3*k}, {4*k}, {5*k}…
- solution: {k} est trop petit, et {5*k} trop grand.
- solution: $A = \{{2*k} ; {3*k} ; {4*k}\}$

## lo-ens-04

- level: methodes
- draw: k = 3..9 ; p = 3 | 7 | 9
- question: Quelle affirmation est vraie ?
- expect: choice
- answer: $√{k^2} ∈ ℕ$
- wrong: $√{k^2 + 1} ∈ ℕ$
- wrong: ${-k} ∈ ℕ$
- wrong: $1/{p} ∈ ℤ$
- hint: Calculez chaque nombre, si c’est possible.
- solution: $√{k^2} = {k}$, et {k} est un entier naturel.
- solution: $√{k^2 + 1}$ n’est pas un entier : ${k}^2 = {k^2}$ et ${k + 1}^2 = {(k+1)^2}$.
- solution: ${-k}$ est négatif, et $1/{p}$ est entre 0 et 1 : les autres affirmations sont fausses.

## lo-ens-05

- level: methodes
- draw: p = 2 | 3 | 5 ; q = 7 | 11 | 13
- question: $D$ est l’ensemble des diviseurs positifs de {p*q}. Donnez tous ses éléments.
- expect: elements
- answer: 1 ; {p} ; {q} ; {p*q}
- wrong: {p} ; {q}
- wrong: 1 ; {p} ; {q}
- wrong: {p} ; {q} ; {p*q}
- hint: Tout nombre est divisible par 1 et par lui-même.
- solution: ${p*q} = 1 × {p*q}$
- solution: ${p*q} = {p} × {q}$
- solution: $D = \{1 ; {p} ; {q} ; {p*q}\}$

## lo-ens-06

- level: methodes
- draw: a = 2..8 ; b = 2..9 ; t = 0 | 1
- question: Combien d’entiers relatifs appartiennent à l’intervalle ${if: t = 0 | ]{-a} ; {b}] | ]{-a} ; {b}[}$ ?
- expect: number
- answer: {a + b - t}
- wrong: {a + b + 1}
- wrong: {a + b - 1 + t}
- wrong: {if: a = b | 0 | {abs(b - a)}}
- hint: Regardez si chaque borne est comprise, et n’oubliez pas 0.
- solution: La borne ${-a}$ n’est pas comprise{if: t = 0 |, mais {b} l’est |, et {b} non plus}.
- solution: Les entiers vont de ${-a + 1}$ à ${b - t}$.
- solution: ${b - t} - ({-a + 1}) + 1 = {a + b - t}$

## lo-ens-07

- level: defis
- draw: k = 2..9 ; d = 1..6
- where: d ≤ 2*k
- question: $A$ est l’ensemble des entiers relatifs $n$ tels que $n^2 ≤ {k^2 + d}$. Calculez $Card(A)$.
- expect: number
- answer: {2*k + 1}
- wrong: {k}
- wrong: {k + 1}
- wrong: {2*k}
- hint: Un entier négatif a aussi un carré positif.
- solution: ${k}^2 = {k^2}$ convient, mais ${k + 1}^2 = {(k + 1)^2}$ dépasse {k^2 + d}.
- solution: Les éléments de $A$ sont les entiers de ${-k}$ à {k}.
- solution: Il y en a {k} négatifs, {k} positifs, et 0 :
- solution: $2 × {k} + 1 = {2*k + 1}$

## lo-ens-08

- level: defis
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b
- question: $A$ est l’ensemble des *entiers naturels* $n$ tels que $(n - {a})(n + {b}) = 0$. Donnez ses éléments.
- expect: elements
- answer: {a}
- wrong: {-b} ; {a}
- wrong: {-b}
- wrong: ∅
- hint: Un entier naturel n’est jamais négatif.
- solution: Un produit est nul si l’un de ses facteurs est nul : $n = {a}$ ou $n = {-b}$.
- solution: ${-b}$ n’est pas un entier naturel : il n’est pas dans $A$.
- solution: $A = \{{a}\}$

## lo-ens-09

- level: defis
- draw: k = 3 | 4 | 6 | 7 | 8 | 9 ; m = 5..12 ; r = 1..3
- where: r < k
- let: n = k*m + r
- question: $A$ est l’ensemble des multiples de {k} compris entre 1 et {n}. Calculez $Card(A)$.
- expect: number
- answer: {m}
- wrong: {m + 1}
- wrong: {n - k}
- wrong: {m - 1}
- hint: Quel est le plus grand multiple de {k} qui ne dépasse pas {n} ?
- solution: ${k} × {m} = {k*m}$ et ${k} × {m + 1} = {k*(m + 1)}$.
- solution: Le plus grand multiple est {k*m}, car {k*(m + 1)} dépasse {n}.
- solution: $A$ contient les {m} nombres ${k} × 1$, ${k} × 2$, et ainsi de suite jusqu’à ${k} × {m}$ : $Card(A) = {m}$.
