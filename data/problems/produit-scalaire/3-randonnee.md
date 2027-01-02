---
id: ps-prb-3
level: methodes
skill: ps-prb
sheet: ps-al-kashi
draw: k = 1..3 ; i = 0 | 1
let: a = k*(3 + 2*i) ; b = 8*k ; c = 7*k ; m = k*(5 - 2*i)
---

# Le lac à contourner

Depuis un refuge $A$, deux sentiers partent vers les points $B$ et $C$, de part et d’autre d’un lac. On a mesuré $AB = {a}$ km et $AC = {b}$ km, et l’angle $angle(BAC) = 60°$.

## Question

- sheet: ps-definition
- question: Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a*b/2}
- wrong: {a*b}
- wrong: {-a*b/2}
- wrong: {a + b}
- hint: $cos(60°) = 1/2$.
- solution: ${a} × {b} × 1/2 = {a*b/2}$

## Question

- question: Une barque traverse le lac en ligne droite de $B$ à $C$. Quelle distance parcourt-elle, en km ?
- expect: number
- answer: {c}
- wrong: {c^2}
- wrong: {a + b}
- wrong: {b - a}
- hint: Formule d’Al-Kashi : calculez d’abord $BC^2$.
- solution: $BC^2 = {a^2} + {b^2} - 2 × {a} × {b} × 1/2 = {c^2}$
- solution: $BC = √{c^2} = {c}$

## Question

- question: Calculez la valeur exacte du cosinus de l’angle $angle(ABC)$.
- expect: number
- answer: {(a^2 + c^2 - b^2)/(2*a*c)}
- wrong: {(b^2 - a^2 - c^2)/(2*a*c)}
- wrong: {(a^2 + c^2 - b^2)/(a*c)}
- wrong: 1/2
- hint: Écrivez la formule d’Al-Kashi pour $AC^2$.
- solution: $cos(angle(ABC)) = (BA^2 + BC^2 - AC^2)/(2 × BA × BC)$
- solution: $({a^2} + {c^2} - {b^2})/(2 × {a} × {c}) = {(a^2 + c^2 - b^2)/(2*a*c)}$

## Question

- sheet: ps-angle
- question: Que peut-on dire de l’angle $angle(ABC)$ ?
- expect: choice
- answer: {if: i = 0 | il est obtus | il est aigu}
- wrong: {if: i = 0 | il est aigu | il est obtus}
- wrong: il est droit
- hint: Regardez le signe du cosinus.
- solution: Le cosinus est {if: i = 0 | négatif : l’angle est obtus | positif : l’angle est aigu}.

## Question

- sheet: ps-projection
- question: $H$ est le point du sentier $[AC]$ le plus proche de $B$ : c’est le projeté de $B$ sur $(AC)$. À quelle distance de $A$ se trouve-t-il, en km ?
- expect: number
- answer: {a/2}
- wrong: {b/2}
- wrong: {a}
- wrong: {a*b/2}
- hint: $vec(AB) • vec(AC) = AC × AH$.
- solution: $AC × AH = {a*b/2}$, donc $AH = {a*b/2}/{b} = {a/2}$.
