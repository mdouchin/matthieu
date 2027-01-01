---
id: de-prb-3
level: methodes
skill: de-prb
sheet: approximation
draw: k = 2 | 3 ; b = 5..20 ; c = 50..200 ; q = 10 | 20 | 30 | 40
let: m = 2*k*q + b
---

# Le coût marginal

Un artisan fabrique $x$ vélos par mois. Le coût total, en euros, est $C(x) = {k}x^2 + {b}x + {c}$. Le *coût marginal* est ce que coûte un vélo de plus.

## Question

- question: Donnez $C'(x)$.
- expect: function
- answer: {2*k}x + {b}
- wrong: {k}x + {b}
- wrong: {2*k}x + {b + c}
- wrong: {2*k}x^2 + {b}x
- solution: On dérive terme par terme. ${c}$ est une constante :
- solution: $C'(x) = {k} × 2x + {b} = {2*k}x + {b}$

## Question

- question: Calculez $C'({q})$.
- expect: number
- answer: {m}
- wrong: {k*q^2 + b*q + c}
- wrong: {k*q + b}
- wrong: {2*k*q}
- solution: $C'({q}) = {2*k} × {q} + {b} = {2*k*q} + {b} = {m}$

## Question

- question: L’artisan fabrique déjà ${q}$ vélos. Calculez $C({q + 1}) - C({q})$, le coût exact du vélo suivant, en euros.
- expect: number
- answer: {m + k}
- wrong: {m - k}
- wrong: {k*(q+1)^2 + b*(q+1) + c}
- wrong: {m + 2*k}
- hint: Calculez $C({q + 1})$ et $C({q})$ séparément.
- solution: On calcule les deux coûts :
- solution: $C({q}) = {k} × {q}^2 + {b} × {q} + {c} = {k*q^2 + b*q + c}$
- solution: $C({q+1}) = {k} × {q+1}^2 + {b} × {q+1} + {c} = {k*(q+1)^2 + b*(q+1) + c}$
- solution: On soustrait :
- solution: ${k*(q+1)^2 + b*(q+1) + c} - {k*q^2 + b*q + c} = {m + k}$

## Question

- question: Pourquoi les économistes prennent-ils $C'({q})$ comme coût marginal ?
- expect: choice
- answer: $C({q} + 1) - C({q})$ est proche de $C'({q}) × 1$.
- wrong: $C({q} + 1) - C({q})$ est toujours égal à $C'({q})$.
- wrong: $C({q})$ est proche de $C'({q})$.
- wrong: $C'({q})$ est le coût moyen d’un vélo.
- solution: L’approximation affine donne $C({q} + h) ≈ C({q}) + C'({q})h$.
- solution: Avec $h = 1$, on obtient $C({q} + 1) - C({q}) ≈ C'({q})$.
- solution: Ici, on compare ${m}$ euros à ${m + k}$ euros : l’écart est petit, et le calcul plus rapide.
