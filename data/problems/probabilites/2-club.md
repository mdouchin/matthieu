---
id: pb-prb-2
level: bases
skill: pb-prb
sheet: tableau-croise
draw: a = 12 | 18 | 24 | 30 ; b = 10..28 ; c = 14..32 ; d = 11..30
where: a ≠ c ; n ≤ 120 ; a ≠ b ; a*n ≠ (a+b)*(a+c)
let: n = a + b + c + d
figure: 'grid: ; Compétition ; Loisir ; Total | Moins de 18 ans ; {a} ; ; {a+b} | Adultes ; ; {d} ; | Total ; {a+c} ; ; {n}'
---

# Le club d’escalade

Un club d’escalade compte {n} membres. On choisit un membre au hasard. $J$ : « il a moins de 18 ans » ; $C$ : « il fait de la compétition ».

## Question

- question: Combien d’adultes font de la compétition ?
- expect: number
- answer: {c}
- wrong: {d}
- wrong: {b}
- wrong: {a + c + d}
- solution: On lit la colonne « Compétition » : ${a+c} - {a} = {c}$.

## Question

- question: Calculez $P(J ∩ C)$.
- expect: number
- answer: {a/n}
- wrong: {a/(a+b)}
- wrong: {a/(a+c)}
- wrong: {(a+b)/n}
- solution: {a} membres ont moins de 18 ans et font de la compétition, sur {n} :
- solution: $P(J ∩ C) = {a}/{n}{if: gcd(a;n) > 1 | = {a/n} | }$

## Question

- question: Calculez $P_J(C)$.
- expect: number
- answer: {a/(a+b)}
- wrong: {a/n}
- wrong: {a/(a+c)}
- wrong: {b/(a+b)}
- hint: On sait que le membre a moins de 18 ans.
- solution: On regarde la ligne « Moins de 18 ans » : {a+b} membres, dont {a} en compétition.
- solution: $P_J(C) = {a}/{a+b}{if: gcd(a;a+b) > 1 | = {a/(a+b)} | }$

## Question

- question: Un membre fait de la compétition. Quelle est la probabilité qu’il ait moins de 18 ans ?
- expect: number
- answer: {a/(a+c)}
- wrong: {a/(a+b)}
- wrong: {a/n}
- wrong: {c/(a+c)}
- hint: On cherche $P_C(J)$.
- solution: On regarde la colonne « Compétition » : {a+c} membres, dont {a} de moins de 18 ans.
- solution: $P_C(J) = {a}/{a+c}{if: gcd(a;a+c) > 1 | = {a/(a+c)} | }$

## Question

- question: Comparez $P_J(C)$ et $P(C)$. $J$ et $C$ sont-ils indépendants ?
- expect: choice
- answer: non
- wrong: oui
- wrong: on ne peut pas savoir
- hint: Ils sont indépendants si ces deux nombres sont égaux.
- solution: $P_J(C) = {a}/{a+b}$, soit environ {dec: round(a/(a+b);3)}.
- solution: $P(C) = {a+c}/{n}$, soit environ {dec: round((a+c)/n;3)}.
- solution: Ces deux nombres sont différents : $J$ et $C$ ne sont pas indépendants.
