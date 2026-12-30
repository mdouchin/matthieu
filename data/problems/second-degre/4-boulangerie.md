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
- solution: En divisant par $-10$, on obtient $x^2 - {2*m}x + {r*s} = 0$. $Δ = {4*d^2}$, et les solutions sont ${r}$ et ${s}$.

## Question

- question: Pour quelles valeurs de $x$ la boulangerie fait-elle un bénéfice strictement positif ?
- expect: interval
- answer: ]{r} ; {s}[
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [0 ; {s}[
- wrong: [{r} ; {s}]
- hint: $a = -10$ est négatif.
- solution: Comme $a < 0$, $B(x)$ est strictement positif entre ses racines : entre ${10*r}$ et ${10*s}$ tartes.

## Question

- question: Donnez la forme canonique de $B(x)$.
- expect: canonical
- answer: -10(x - {m})^2 + {k}
- wrong: -10(x + {m})^2 + {k}
- wrong: 10(x - {m})^2 + {k}
- wrong: -10(x - {m})^2 + {-k}
- hint: $α$ est la moyenne des racines, et $β = B(α)$.
- solution: $α = ({r} + {s})/2 = {m}$ et $B({m}) = {k}$. Donc $B(x) = -10(x - {m})^2 + {k}$.

## Question

- question: Combien de *tartes* faut-il fabriquer pour avoir le bénéfice maximal ?
- expect: number
- answer: {10*m}
- wrong: {m}
- wrong: {k}
- wrong: {10*s}
- hint: $x$ est un nombre de dizaines.
- solution: Le maximum est atteint pour $x = {m}$ dizaines, soit ${10*m}$ tartes. Le bénéfice est alors de ${k}$ euros.
