---
id: sd-pro-4
level: methodes
skill: sd-pro
sheet: signe
draw: r = 2..5 ; d = 2..5
let: s = r + 2*d ; m = r + d ; k = 10*d^2 ; b = 20*m ; c = -10*r*s
---

# Le bénéfice de la boulangerie

Une boulangerie fabrique chaque jour $x$ dizaines de tartes, avec $0 ≤ x ≤ {s+3}$. Son bénéfice quotidien, en euros, est $B(x) = -10x^2 + {b}x - {-c}$.

## Question

- question: Résolvez l’équation $B(x) = 0$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {m}
- wrong: 0 ; {s}
- hint: Divisez d’abord les deux membres par $-10$.
- solution: On divise les deux membres par $-10$ :
- solution: $-10x^2 + {b}x - {-c} = 0$
- solution: $x^2 - {2*m}x + {r*s} = 0$
- solution: On calcule le discriminant :
- solution: $Δ = b^2 - 4ac = (-{2*m})^2 - 4 × 1 × {r*s} = {4*m^2} - {4*r*s} = {4*d^2}$
- solution: $√Δ = √{4*d^2} = {2*d}$
- solution: $x_1 = ({2*m} - {2*d})/2 = {2*r}/2 = {r}$
- solution: $x_2 = ({2*m} + {2*d})/2 = {2*s}/2 = {s}$

## Question

- question: Pour quelles valeurs de $x$ la boulangerie fait-elle un bénéfice strictement positif ?
- expect: interval
- answer: ]{r} ; {s}[
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [0 ; {s}[
- wrong: [{r} ; {s}]
- hint: $a = -10$ est négatif.
- solution: Les racines de $B$ sont ${r}$ et ${s}$.
- solution: $a = -10$ est négatif : $B(x)$ est strictement positif entre les racines.
- solution: $S = ]{r} ; {s}[$
- solution: La boulangerie gagne de l’argent entre ${10*r}$ et ${10*s}$ tartes.

## Question

- question: Donnez la forme canonique de $B(x)$.
- expect: canonical
- answer: -10(x - {m})^2 + {k}
- wrong: -10(x + {m})^2 + {k}
- wrong: 10(x - {m})^2 + {k}
- wrong: -10(x - {m})^2 + {-k}
- hint: $α$ est la moyenne des racines, et $β = B(α)$.
- solution: $α$ est la moyenne des racines :
- solution: $α = ({r} + {s})/2 = {m}$
- solution: $β$ est l’image de $α$ :
- solution: $β = B({m}) = -10 × {m}^2 + {b} × {m} - {-c} = {-10*m^2} + {b*m} - {-c} = {k}$
- solution: $B(x) = a(x - α)^2 + β = -10(x - {m})^2 + {k}$

## Question

- question: Combien de *tartes* faut-il fabriquer pour avoir le bénéfice maximal ?
- expect: number
- answer: {10*m}
- wrong: {m}
- wrong: {k}
- wrong: {10*s}
- hint: $x$ est un nombre de dizaines.
- solution: $a = -10$ est négatif : le bénéfice est maximal en $α = {m}$.
- solution: $x$ est un nombre de dizaines de tartes :
- solution: ${m} × 10 = {10*m}$
- solution: Il faut fabriquer ${10*m}$ tartes. Le bénéfice est alors de ${k}$ euros.
