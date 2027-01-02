---
id: ps-prb-2
level: bases
skill: ps-prb
sheet: ps-coordonnees
draw: a = 2..5 ; b = 1..4 ; k = 2 | 3
where: a > b
---

# L’angle est-il droit ?

Un charpentier veut vérifier que deux poutres forment un angle droit. Il mesure sur un plan, dans un repère orthonormé : $A(1 ; 1)$, $B({1 + a} ; {1 + b})$ et $C({1 - b*k} ; {1 + a*k})$. Les poutres sont $[AB]$ et $[AC]$.

## Question

- question: Quelles sont les coordonnées du vecteur $vec(AC)$ ?
- expect: choice
- answer: $({-b*k} ; {a*k})$
- wrong: $({b*k} ; {-a*k})$
- wrong: $({2 - b*k} ; {2 + a*k})$
- wrong: $({a*k} ; {-b*k})$
- hint: Arrivée moins départ.
- solution: $({1 - b*k} - 1 ; {1 + a*k} - 1) = ({-b*k} ; {a*k})$

## Question

- question: Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: 0
- wrong: {2*a*b*k}
- wrong: {-2*a*b*k}
- wrong: {k*(a^2 + b^2)}
- hint: $vec(AB)$ a pour coordonnées $({a} ; {b})$.
- solution: $vec(AB)({a} ; {b})$ et $vec(AC)({-b*k} ; {a*k})$.
- solution: ${a} × ({-b*k}) + {b} × {a*k} = {-a*b*k} + {a*b*k} = 0$

## Question

- sheet: ps-orthogonalite
- question: Que peut-il en conclure ?
- expect: choice
- answer: les poutres sont perpendiculaires
- wrong: les poutres ont la même longueur
- wrong: les poutres sont parallèles
- wrong: il ne peut rien conclure
- hint: Le produit scalaire est nul.
- solution: Le produit scalaire est nul : $vec(AB)$ et $vec(AC)$ sont orthogonaux. Les poutres sont perpendiculaires.

## Question

- question: Il ajoute une troisième poutre, $[BC]$. Calculez $BC^2$.
- expect: number
- answer: {(1 + k^2)*(a^2 + b^2)}
- wrong: {(1 + k)*(a^2 + b^2)}
- wrong: {k^2*(a^2 + b^2)}
- wrong: {(1 + k)^2*(a^2 + b^2)}
- hint: Le triangle est rectangle en $A$ : calculez $AB^2$ et $AC^2$.
- solution: $AB^2 = {a^2} + {b^2} = {a^2 + b^2}$ et $AC^2 = {b^2*k^2} + {a^2*k^2} = {k^2*(a^2 + b^2)}$.
- solution: Théorème de Pythagore : $BC^2 = {a^2 + b^2} + {k^2*(a^2 + b^2)} = {(1 + k^2)*(a^2 + b^2)}$
