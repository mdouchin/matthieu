---
skill: ps-log
sheet: ps-regles
---

# Vrai ou faux

## ps-log-01

- level: bases
- sheet: ps-definition
- question: Vrai ou faux ? Le produit scalaire de deux vecteurs est un vecteur.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: $norm(vec(u)) × norm(vec(v)) × cos(θ)$ est un produit de trois nombres : le résultat est un nombre.
- solution: L’affirmation est fausse.

## ps-log-02

- level: bases
- sheet: ps-orthogonalite
- question: Vrai ou faux ? Si $vec(u) • vec(v) = 0$, alors $vec(u) = vec(0)$ ou $vec(v) = vec(0)$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $vec(u)(1 ; 0)$ et $vec(v)(0 ; 1)$. Aucun n’est nul, et $1 × 0 + 0 × 1 = 0$.
- solution: Un produit scalaire est aussi nul quand les vecteurs sont orthogonaux : l’affirmation est fausse.

## ps-log-03

- level: bases
- sheet: ps-regles
- question: Vrai ou faux ? Pour tous vecteurs, $vec(u) • vec(v) = vec(v) • vec(u)$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Les normes et l’angle ne dépendent pas de l’ordre des deux vecteurs.
- solution: L’affirmation est vraie.

## ps-log-04

- level: methodes
- sheet: ps-normes
- draw: a = 2..6 ; b = 2..6
- where: a ≠ b
- question: Vrai ou faux ? Si $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$, alors $norm(vec(u) + vec(v)) = {a + b}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Ce n’est vrai que si les vecteurs ont le même sens. Contre-exemple avec deux vecteurs orthogonaux :
- solution: $norm(vec(u) + vec(v))^2 = {a^2} + {b^2} = {a^2 + b^2}$, alors que ${a + b}^2 = {(a + b)^2}$.
- solution: L’affirmation est fausse.

## ps-log-05

- level: methodes
- sheet: ps-regles
- question: Vrai ou faux ? Si $vec(u) • vec(v) = vec(u) • vec(w)$ et $vec(u) ≠ vec(0)$, alors $vec(v) = vec(w)$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: L’égalité s’écrit $vec(u) • (vec(v) - vec(w)) = 0$ : elle dit seulement que $vec(u)$ et $vec(v) - vec(w)$ sont orthogonaux.
- solution: Contre-exemple : $vec(u)(1 ; 0)$, $vec(v)(2 ; 3)$ et $vec(w)(2 ; 5)$. Les deux produits valent 2. L’affirmation est fausse.

## ps-log-06

- level: methodes
- sheet: ps-projection
- draw: a = 3..9
- question: Vrai ou faux ? $ABC$ est rectangle en $B$, avec $AB = {a}$. Quelle que soit la longueur $BC$, $vec(AB) • vec(AC) = {a^2}$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: L’angle est droit en $B$ : le projeté de $C$ sur $(AB)$ est toujours $B$.
- solution: $vec(AB) • vec(AC) = AB^2 = {a^2}$ : l’affirmation est vraie.

## ps-log-07

- level: defis
- sheet: ps-al-kashi
- draw: a = 3..6 ; b = 7..8 ; t = 0 | 1
- let: c = b + 1 + t*(a - 2)
- question: Vrai ou faux ? Un triangle dont les côtés mesurent {a}, {b} et {c} a un angle obtus.
- expect: choice
- answer: {if: a*a + b*b < c*c | Vrai | Faux}
- wrong: {if: a*a + b*b < c*c | Faux | Vrai}
- hint: Le plus grand angle est opposé au plus grand côté. Quel est le signe de son cosinus ?
- solution: Le plus grand angle est opposé au plus grand côté, {c}. Son cosinus a le signe de ${a}^2 + {b}^2 - {c}^2$.
- solution: ${a*a} + {b*b} - {c*c} = {a*a + b*b - c*c}$ est {if: a*a + b*b < c*c | négatif : l’angle est obtus | positif : tous les angles sont aigus}.
- solution: L’affirmation est {if: a*a + b*b < c*c | vraie | fausse}.

## ps-log-08

- level: defis
- sheet: ps-methodes
- question: Vrai ou faux ? Un parallélogramme dont les diagonales sont perpendiculaires est un losange.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Avec $vec(AC) = vec(AB) + vec(AD)$ et $vec(BD) = vec(AD) - vec(AB)$, calculez $vec(AC) • vec(BD)$.
- solution: $vec(AC) • vec(BD) = (vec(AD) + vec(AB)) • (vec(AD) - vec(AB)) = AD^2 - AB^2$
- solution: Si les diagonales sont perpendiculaires, ce nombre est nul : $AD = AB$.
- solution: Deux côtés qui se suivent ont la même longueur : c’est un losange. L’affirmation est vraie.

## ps-log-09

- level: defis
- sheet: ps-cercle
- draw: r = 2..6
- question: Vrai ou faux ? Si $AB = {2*r}$, il existe un point $M$ tel que $vec(MA) • vec(MB) = {-r^2 - 1}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Écrivez $vec(MA) • vec(MB)$ avec le milieu $I$ de $[AB]$.
- solution: $vec(MA) • vec(MB) = MI^2 - AB^2/4 = MI^2 - {r^2}$
- solution: Il faudrait $MI^2 = {-r^2 - 1} + {r^2} = -1$ : c’est impossible, car un carré n’est jamais négatif.
- solution: L’affirmation est fausse.

## ps-log-10

- level: methodes
- sheet: ps-angle
- question: Vrai ou faux ? Si $vec(AB) • vec(BC)$ est positif, alors l’angle $angle(ABC)$ est aigu.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: $vec(AB)$ et $vec(BC)$ partent-ils du même point ?
- solution: L’angle $angle(ABC)$ est celui de $vec(BA)$ et $vec(BC)$, et $vec(BA) • vec(BC) = -vec(AB) • vec(BC)$ est négatif.
- solution: L’angle $angle(ABC)$ est donc obtus, ou plat : l’affirmation est fausse.
