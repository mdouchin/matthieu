---
id: ps-prb-6
level: defis
skill: ps-prb
sheet: ps-methodes
draw: a = 4..9 ; b = 2..6
where: b < a ; a ≠ 2*b
---

# Un rectangle et un point mobile

$ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. Un point $M$ se déplace sur le côté $[AB]$, et on note $AM = x$. On se place dans le repère orthonormé d’origine $A$, avec les axes sur $[AB]$ et $[AD]$ : $M(x ; 0)$, $C({a} ; {b})$ et $D(0 ; {b})$.

## Question

- sheet: ps-coordonnees
- question: Exprimez $vec(MC) • vec(MD)$ en fonction de $x$, sous forme développée.
- expect: expanded
- answer: x^2 - {a}x + {b^2}
- wrong: x^2 + {a}x + {b^2}
- wrong: -x^2 + {a}x + {b^2}
- wrong: x^2 - {a}x
- hint: $vec(MC)({a} - x ; {b})$ et $vec(MD)(-x ; {b})$.
- solution: $vec(MC)({a} - x ; {b})$ et $vec(MD)(-x ; {b})$.
- solution: $({a} - x)(-x) + {b} × {b} = x^2 - {a}x + {b^2}$

## Question

- question: Pour quelle valeur de $x$ ce produit scalaire est-il minimal ?
- expect: number
- answer: {a/2}
- wrong: {a}
- wrong: {-a/2}
- wrong: {b}
- hint: C’est une fonction du second degré : $α = -b/(2a)$.
- solution: Le coefficient de $x^2$ est positif : le minimum est atteint en $α = {a}/2$, au milieu de $[AB]$.

## Question

- question: Calculez la valeur de ce minimum.
- expect: number
- answer: {b^2 - a^2/4}
- wrong: {b^2 + a^2/4}
- wrong: {a^2/4}
- wrong: {b^2 - a^2/2}
- hint: Remplacez $x$ par ${a/2}$.
- solution: $({a/2})^2 - {a} × {a/2} + {b^2} = {a^2/4} - {a^2/2} + {b^2} = {b^2 - a^2/4}$

## Question

- sheet: ps-orthogonalite
- question: Combien y a-t-il de positions de $M$ sur $[AB]$ pour lesquelles l’angle $angle(CMD)$ est droit ?
- expect: number
- answer: {if: a > 2*b | 2 | 0}
- wrong: 1
- wrong: {if: a > 2*b | 0 | 2}
- wrong: 4
- hint: L’angle est droit quand le produit scalaire est nul. Quel est le signe du minimum ?
- solution: L’angle est droit quand $x^2 - {a}x + {b^2} = 0$.
- solution: $Δ = {a}^2 - 4 × {b^2} = {a^2 - 4*b^2}$ est {if: a > 2*b | positif : il y a deux solutions. Elles sont entre 0 et {a}, car le produit scalaire vaut {b^2} aux deux bouts, et le minimum est au milieu | négatif : il n’y en a aucune}.
