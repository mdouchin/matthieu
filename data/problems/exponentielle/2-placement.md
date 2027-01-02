---
id: ex-prb-2
level: bases
skill: ex-prb
sheet: exp-modeliser
draw: a = 1000 | 2000 | 3000 | 5000 ; k = 2..6
let: v = round(exp(k/100);4)
---

# Un capital qui grandit en continu

Une banque propose un placement dont la valeur, en euros, après $x$ années est $f(x) = {a}e^({dec: k/100}x)$.

## Question

- question: Quelle somme a été placée au départ, en euros ?
- expect: number
- answer: {a}
- wrong: {a*k/100}
- wrong: 1
- wrong: {a + k}
- hint: Calculez $f(0)$.
- solution: $f(0) = {a} × e^0 = {a}$

## Question

- question: On note $u_n = f(n)$ la valeur après $n$ années. Quelle est la nature de cette suite ?
- expect: choice
- answer: géométrique, de raison $e^({dec: k/100})$
- wrong: géométrique, de raison ${dec: k/100}$
- wrong: arithmétique, de raison ${dec: k/100}$
- wrong: arithmétique, de raison $e^({dec: k/100})$
- hint: Calculez $u_(n+1)$, et faites apparaître $u_n$.
- solution: $u_(n+1) = {a}e^({dec: k/100}(n+1)) = {a}e^({dec: k/100}n) × e^({dec: k/100})$
- solution: $u_(n+1) = u_n × e^({dec: k/100})$ : la suite est géométrique, de raison $e^({dec: k/100})$.

## Question

- question: On donne $e^({dec: k/100}) ≈ {dec: v}$. De quel pourcentage la valeur augmente-t-elle chaque année ?
- expect: percent
- answer: {dec: (v - 1)*100} %
- wrong: {k} %
- wrong: {dec: v*100} %
- wrong: {dec: v} %
- hint: Multiplier par ${dec: v}$, c’est ajouter un pourcentage. Lequel ?
- solution: Chaque année, la valeur est multipliée par ${dec: v}$.
- solution: ${dec: v} - 1 = {dec: v - 1}$, soit une hausse de {dec: (v - 1)*100} %.
- solution: C’est un peu plus que {k} % : les intérêts produisent eux-mêmes des intérêts toute l’année.

## Question

- sheet: exp-equations
- question: Au bout de combien d’années la valeur du placement est-elle égale à ${a}e$ euros ?
- expect: number
- answer: {100/k}
- wrong: {k/100}
- wrong: {k}
- wrong: 1
- hint: Écrivez $e = e^1$, puis comparez les exposants.
- solution: On résout ${a}e^({dec: k/100}x) = {a}e$.
- solution: On divise par {a} : $e^({dec: k/100}x) = e^1$.
- solution: Les exposants sont égaux : ${dec: k/100}x = 1$.
- solution: $x = {100/k}$
