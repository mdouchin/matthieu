---
skill: ps-reg
sheet: ps-regles
---

# Règles de calcul

## ps-reg-01

- level: bases
- draw: p = -9..9 ; k = 2..6
- where: p ≠ 0
- question: On sait que $vec(u) • vec(v) = {p}$. Calculez $({k}vec(u)) • vec(v)$.
- expect: number
- answer: {k*p}
- wrong: {p}
- wrong: {p + k}
- wrong: {k^2*p}
- hint: On peut sortir le nombre {k}.
- solution: $({k}vec(u)) • vec(v) = {k} × (vec(u) • vec(v)) = {k} × ({p}) = {k*p}$

## ps-reg-02

- level: bases
- draw: p = -9..9 ; k = 1..5
- where: p ≠ 0
- question: On sait que $vec(u) • vec(v) = {p}$. Calculez $vec(v) • (-{k}vec(u))$.
- expect: number
- answer: {-k*p}
- wrong: {k*p}
- wrong: {if: k = 1 | 0 | {p}}
- wrong: {p - k}
- hint: L’ordre des vecteurs ne compte pas, et le nombre se sort.
- solution: On sort le nombre, puis on change l’ordre :
- solution: $vec(v) • (-{k}vec(u)) = -{k} × (vec(u) • vec(v)) = -{k} × ({p}) = {-k*p}$

## ps-reg-03

- level: bases
- draw: p = -9..9 ; q = -9..9 ; t = -1 | 1
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q ; p + t*q ≠ 0
- question: On sait que $vec(u) • vec(v) = {p}$ et $vec(u) • vec(w) = {q}$. Calculez $vec(u) • (vec(v) {if: t > 0 | + | -} vec(w))$.
- expect: number
- answer: {p + t*q}
- wrong: {p - t*q}
- wrong: {p*q}
- wrong: {t*q - p}
- hint: On développe comme un produit de nombres.
- solution: $vec(u) • (vec(v) {if: t > 0 | + | -} vec(w)) = vec(u) • vec(v) {if: t > 0 | + | -} vec(u) • vec(w)$
- solution: ${p} {if: t > 0 | + | -} ({q}) = {p + t*q}$

## ps-reg-04

- level: methodes
- draw: p = -6..6 ; q = -6..6 ; a = 2..5 ; b = -5..5
- where: p ≠ 0 ; q ≠ 0 ; b ≠ 0 ; b ≠ 1 ; a*p + b*q ≠ 0
- question: On sait que $vec(u) • vec(v) = {p}$ et $vec(u) • vec(w) = {q}$. Calculez $vec(u) • ({a}vec(v) + {b}vec(w))$.
- expect: number
- answer: {a*p + b*q}
- wrong: {a*q + b*p}
- wrong: {a*p - b*q}
- wrong: {(a + b)*(p + q)}
- hint: On développe, puis on sort les nombres.
- solution: $vec(u) • ({a}vec(v) + {b}vec(w)) = {a} vec(u) • vec(v) + {b} vec(u) • vec(w)$
- solution: ${a} × ({p}) + ({b}) × ({q}) = {a*p + b*q}$

## ps-reg-05

- level: methodes
- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- question: On donne $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$. Calculez $(vec(u) + vec(v)) • (vec(u) - vec(v))$.
- expect: number
- answer: {a^2 - b^2}
- wrong: {b^2 - a^2}
- wrong: {a - b}
- wrong: {a^2 + b^2}
- hint: C’est une identité remarquable.
- solution: Identité remarquable : $(vec(u) + vec(v)) • (vec(u) - vec(v)) = norm(vec(u))^2 - norm(vec(v))^2$
- solution: ${a}^2 - {b}^2 = {a^2} - {b^2} = {a^2 - b^2}$

## ps-reg-06

- level: methodes
- draw: t = 0 | 1 | 2
- question: Simplifiez ${if: t = 0 | vec(AB) • vec(AC) + vec(AB) • vec(CD) | {if: t = 1 | vec(AB) • vec(AC) - vec(AB) • vec(AD) | vec(AB) • vec(CD) + vec(BA) • vec(CE)}}$.
- expect: choice
- answer: ${if: t = 0 | vec(AB) • vec(AD) | {if: t = 1 | vec(AB) • vec(DC) | vec(AB) • vec(ED)}}$
- wrong: ${if: t = 0 | vec(AB) • vec(DA) | {if: t = 1 | vec(AB) • vec(CD) | vec(AB) • vec(DE)}}$
- wrong: ${if: t = 0 | 2vec(AB) • vec(AD) | {if: t = 1 | vec(AB) • vec(BC) | vec(AB) • vec(CD)}}$
- wrong: 0
- hint: {if: t = 2 | $vec(BA) = -vec(AB)$. Mettez ensuite $vec(AB)$ en facteur. | Mettez $vec(AB)$ en facteur, puis utilisez la relation de Chasles.}
- solution: {if: t = 2 | $vec(BA) = -vec(AB)$. On met $vec(AB)$ en facteur : | On met $vec(AB)$ en facteur :}
- solution: ${if: t = 0 | vec(AB) • (vec(AC) + vec(CD)) | {if: t = 1 | vec(AB) • (vec(AC) - vec(AD)) | vec(AB) • (vec(CD) - vec(CE))}}$
- solution: {if: t = 0 | Relation de Chasles : $vec(AC) + vec(CD) = vec(AD)$. Le résultat est $vec(AB) • vec(AD)$. | {if: t = 1 | $vec(AC) - vec(AD) = vec(DA) + vec(AC) = vec(DC)$. Le résultat est $vec(AB) • vec(DC)$. | $vec(CD) - vec(CE) = vec(EC) + vec(CD) = vec(ED)$. Le résultat est $vec(AB) • vec(ED)$.}}

## ps-reg-07

- level: defis
- draw: n = 2..4 ; m = 2..4 ; p = -5..5 ; a = 2..4 ; b = 1..3
- where: p ≠ 0 ; abs(p) < n*m ; a ≠ b
- let: r = a*n^2 + (a*b - 1)*p - b*m^2
- question: On donne $norm(vec(u)) = {n}$, $norm(vec(v)) = {m}$ et $vec(u) • vec(v) = {p}$. Calculez $(vec(u) + {b}vec(v)) • ({a}vec(u) - vec(v))$.
- expect: number
- answer: {r}
- wrong: {a*n^2 - b*m^2}
- wrong: {a*n^2 + (a*b + 1)*p - b*m^2}
- wrong: {a*n + (a*b - 1)*p - b*m}
- hint: Développez les quatre produits, avec $vec(u) • vec(u) = norm(vec(u))^2$.
- solution: On développe :
- solution: ${a}norm(vec(u))^2 - vec(u) • vec(v) + {a*b} vec(v) • vec(u) - {b}norm(vec(v))^2$
- solution: $= {a}norm(vec(u))^2 + {a*b - 1} vec(u) • vec(v) - {b}norm(vec(v))^2$
- solution: $= {a} × {n^2} + {a*b - 1} × ({p}) - {b} × {m^2} = {r}$

## ps-reg-08

- level: defis
- draw: p = -9..9 ; q = -9..9
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q ; p + q ≠ 0
- question: On sait que $vec(AB) • vec(AC) = {p}$ et $vec(AB) • vec(AD) = {q}$. Calculez $vec(AB) • vec(CD)$.
- expect: number
- answer: {q - p}
- wrong: {p - q}
- wrong: {p + q}
- wrong: {p*q}
- hint: Coupez $vec(CD)$ en passant par $A$.
- solution: Relation de Chasles : $vec(CD) = vec(CA) + vec(AD) = vec(AD) - vec(AC)$.
- solution: $vec(AB) • vec(CD) = vec(AB) • vec(AD) - vec(AB) • vec(AC)$
- solution: ${q} - ({p}) = {q - p}$

## ps-reg-09

- level: defis
- draw: m = 2..5 ; p = -12..12
- where: p ≠ 0
- question: On donne $norm(vec(v)) = {m}$ et $vec(u) • vec(v) = {p}$. Pour quel nombre $k$ a-t-on $(vec(u) + k vec(v)) • vec(v) = 0$ ?
- expect: number
- answer: {-p/m^2}
- wrong: {p/m^2}
- wrong: {-p/m}
- wrong: {-p}
- hint: Développez, puis résolvez l’équation d’inconnue $k$.
- solution: $vec(u) • vec(v) + k × norm(vec(v))^2 = 0$
- solution: ${p} + {m^2}k = 0$
- solution: $k = {-p/m^2}$
