---
level: bases
---

# Bilan de départ

## bi-al-01

- about: Probabilité dans un cas simple
- sheet: evenements
- draw: a = 2..7 ; b = 2..7
- where: a ≠ b
- question: Une urne contient {a} boules rouges et {b} boules vertes. On en tire une au hasard. Quelle est la probabilité qu’elle soit rouge ?
- expect: number
- answer: {a/(a + b)}
- wrong: {a/b}
- wrong: {b/(a + b)}
- wrong: {1/a}
- solution: Il y a ${a} + {b} = {a + b}$ boules, dont {a} rouges.
- solution: La probabilité est ${a/(a + b)}$.

## bi-al-02

- about: Événement contraire
- sheet: evenements
- draw: p = 5..95
- where: p ≠ 50
- question: Un événement a la probabilité {dec: p/100}. Quelle est celle de l’événement contraire ?
- expect: number
- answer: {dec: 1 - p/100}
- wrong: {dec: p/100}
- wrong: {dec: p/200}
- wrong: 0
- solution: $1 - {dec: p/100} = {dec: 1 - p/100}$

## bi-al-03

- about: Arbre pondéré
- sheet: arbre
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b ; a ≠ 5 ; b ≠ 5
- figure: tree: A {dec: a/10} [B {dec: b/10} ; ~B {dec: 1 - b/10}] ; ~A {dec: 1 - a/10}
- question: Calculez $P(A ∩ B)$.
- expect: number
- answer: {dec: a*b/100}
- wrong: {dec: b/10}
- wrong: {dec: (a + b)/20}
- wrong: {dec: a/10}
- solution: On multiplie les probabilités le long du chemin.
- solution: $P(A ∩ B) = {dec: a/10} × {dec: b/10} = {dec: a*b/100}$

## bi-al-04

- about: Moyenne pondérée
- draw: x = 5..9 ; y = 12..18 ; a = 1..3 ; b = 1..3
- where: a ≠ b ; round(100*(a*x + b*y)/(a + b)) = 100*(a*x + b*y)/(a + b)
- question: Un élève a eu {x} avec le coefficient {a}, et {y} avec le coefficient {b}. Quelle est sa moyenne ?
- expect: number
- answer: {dec: (a*x + b*y)/(a + b)}
- wrong: {dec: (x + y)/2}
- wrong: {a*x + b*y}
- wrong: {dec: (b*x + a*y)/4 + 20}
- solution: $({x} × {a} + {y} × {b})/({a} + {b}) = {a*x + b*y}/{a + b} = {dec: (a*x + b*y)/(a + b)}$

## bi-al-05

- about: Carré et racine carrée
- draw: a = -9..-2 ; k = 2..9
- where: k ≠ -a
- question: Calculez $({a})^2 + √{k^2}$.
- expect: number
- answer: {a^2 + k}
- wrong: {k - a^2}
- wrong: {a^2 + k^2}
- wrong: {2*a + k}
- solution: $({a})^2 = {a^2}$ et $√{k^2} = {k}$.
- solution: ${a^2} + {k} = {a^2 + k}$

## bi-al-06

- about: Équation du premier degré
- draw: a = 2..9 ; x = 1..9 ; b = 1..20
- where: x ≠ b ; x ≠ a
- question: Résolvez l’équation ${a}x + {b} = {a*x + b}$.
- expect: set
- answer: {x}
- wrong: {-x}
- wrong: {a*x}
- wrong: {x + b}
- solution: ${a}x = {a*x + b} - {b} = {a*x}$
- solution: $x = {x}$
