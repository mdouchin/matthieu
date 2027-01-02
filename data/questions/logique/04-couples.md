---
skill: lo-cou
sheet: lo-couples
---

# Couples et produit cartésien

## lo-cou-01

- level: bases
- draw: a = 1..3 ; b = 4..5 ; c = 6..7 ; d = 8..9
- question: Soit $A = \{{a} ; {b}\}$ et $B = \{{c} ; {d}\}$. Lequel est un élément de $A × B$ ?
- expect: choice
- answer: $({a} ; {d})$
- wrong: $({d} ; {a})$
- wrong: $({a} ; {b})$
- wrong: ${a*d}$
- hint: Le premier nombre vient de $A$, le second de $B$.
- solution: Un élément de $A × B$ est un couple $(x ; y)$, avec $x ∈ A$ et $y ∈ B$.
- solution: ${a} ∈ A$ et ${d} ∈ B$ : $({a} ; {d})$ convient.
- solution: $({d} ; {a})$ est dans $B × A$ : l’ordre compte.

## lo-cou-02

- level: bases
- draw: m = 3..8 ; n = 2..7
- where: m ≠ n
- question: Un menu propose {m} plats et {n} desserts. On choisit un plat et un dessert. Combien de menus différents peut-on composer ?
- expect: number
- answer: {m*n}
- wrong: {m + n}
- wrong: {m*(n - 1)}
- wrong: {m^2}
- hint: Pour chaque plat, on a {n} desserts possibles.
- solution: Un menu est un couple (plat ; dessert). On compte les éléments d’un produit cartésien :
- solution: ${m} × {n} = {m*n}$

## lo-cou-03

- level: bases
- draw: m = 4 | 8 | 10 | 12 | 20
- question: On lance deux fois un dé à {m} faces, et on note les résultats dans l’ordre. Combien de couples peut-on obtenir ?
- expect: number
- answer: {m^2}
- wrong: {2*m}
- wrong: {m*(m - 1)}
- wrong: {m}
- hint: Le second lancer peut redonner le même nombre.
- solution: Il y a {m} résultats au premier lancer, et {m} au second :
- solution: ${m} × {m} = {m^2}$

## lo-cou-04

- level: methodes
- draw: n = 12..35
- question: Une classe de {n} élèves élit une déléguée ou un délégué, puis une *autre* personne pour la suppléance. Combien y a-t-il de résultats possibles ?
- expect: number
- answer: {n*(n - 1)}
- wrong: {n^2}
- wrong: {2*n - 1}
- wrong: {n*(n - 1)/2}
- hint: Combien reste-t-il de personnes pour le second choix ?
- solution: Un résultat est un couple : l’ordre compte, et les deux personnes sont différentes.
- solution: {n} choix pour la première, puis {n - 1} pour la seconde :
- solution: ${n} × {n - 1} = {n*(n - 1)}$

## lo-cou-05

- level: methodes
- draw: n = 5..16
- question: {n} personnes se serrent toutes la main, une fois par paire. Combien y a-t-il de poignées de main ?
- expect: number
- answer: {n*(n - 1)/2}
- wrong: {n*(n - 1)}
- wrong: {n^2}
- wrong: {n - 1}
- hint: « A serre la main de B » et « B serre la main de A » sont la même poignée de main.
- solution: Il y a ${n} × {n - 1} = {n*(n - 1)}$ couples de personnes différentes.
- solution: Chaque poignée de main y est comptée deux fois, une par ordre :
- solution: ${n*(n - 1)}/2 = {n*(n - 1)/2}$

## lo-cou-06

- level: methodes
- draw: a = 3..5 ; b = 2..4 ; c = 2..6
- question: Un code est formé d’une lettre parmi {a}, puis d’un chiffre parmi {b}, puis d’une couleur parmi {c}. Combien y a-t-il de codes ?
- expect: number
- answer: {a*b*c}
- wrong: {a + b + c}
- wrong: {a*b + c}
- wrong: {a*b}
- hint: Un code est un triplet (lettre ; chiffre ; couleur).
- solution: On multiplie le nombre de choix de chaque étape :
- solution: ${a} × {b} × {c} = {a*b*c}$

## lo-cou-07

- level: defis
- draw: n = 4..12
- question: Soit $A = \{1 ; 2 ; ⋯ ; {n}\}$. Combien de couples $(x ; y)$ de $A × A$ vérifient $x < y$ ?
- expect: number
- answer: {n*(n - 1)/2}
- wrong: {n*(n - 1)}
- wrong: {n^2}
- wrong: {n*(n + 1)/2}
- hint: Retirez d’abord les couples où $x = y$.
- solution: Il y a ${n} × {n} = {n^2}$ couples. Dans {n} d’entre eux, $x = y$.
- solution: Il en reste ${n^2} - {n} = {n^2 - n}$, autant avec $x < y$ qu’avec $x > y$.
- solution: ${n^2 - n}/2 = {n*(n - 1)/2}$

## lo-cou-08

- level: defis
- draw: s = 5..30
- question: Combien de couples $(x ; y)$ d’entiers naturels vérifient $x + y = {s}$ ?
- expect: number
- answer: {s + 1}
- wrong: {s}
- wrong: {s - 1}
- wrong: {2*s}
- hint: Quand $x$ est choisi, $y$ ne l’est plus. Et $x$ peut valoir 0.
- solution: $y = {s} - x$ : chaque valeur de $x$ donne un seul couple.
- solution: $x$ va de 0 à {s}, car $y$ doit être positif ou nul.
- solution: ${s} - 0 + 1 = {s + 1}$

## lo-cou-09

- level: defis
- draw: b = 3..9 ; d = 1..5
- question: $A$ a {d} éléments de plus que $B$, et $Card(A × B) = {b*(b + d)}$. Calculez $Card(B)$.
- expect: number
- answer: {b}
- wrong: {b + d}
- wrong: {b*(b + d) - d}
- wrong: {b + 1}
- hint: Cherchez deux entiers dont le produit est {b*(b + d)}, et la différence {d}.
- solution: On note $n = Card(B)$. Alors $Card(A) = n + {d}$, et $n(n + {d}) = {b*(b + d)}$.
- solution: On cherche deux entiers positifs qui ont {d} d’écart et pour produit {b*(b + d)} :
- solution: ${b} × {b + d} = {b*(b + d)}$
- solution: Si $n$ augmente, $n(n + {d})$ aussi : il n’y a pas d’autre solution. $Card(B) = {b}$.
