---
skill: au-cta
sheet: tableau-croise
method: Pour $P_A(B)$, on se limite à la ligne ou à la colonne de $A$, et on divise par son total. Pour $P(A ∩ B)$, on divise par le total général.
---

# Probabilité conditionnelle, tableau

## au-cta-01

- draw: k = 1..9 ; t = 20 | 40 | 50 | 60 | 80 ; c = 5 | 10 | 15 | 20
- where: a ≠ c
- let: a = t*k/10
- figure: grid: ; $B$ ; $~B$ ; Total | $A$ ; {a} ; {t - a} ; {t} | $~A$ ; {c} ; {100 - t - c} ; {100 - t} | Total ; {a + c} ; {100 - a - c} ; 100
- question: Ce tableau donne des effectifs. Quelle est la probabilité $P_A(B)$ ?
- expect: number
- answer: {dec: k/10}
- wrong: {dec: a/100}
- wrong: {a/(a + c)}
- wrong: {dec: (a + c)/100}
- solution: On se limite à la ligne de $A$ : ${t}$ cas, dont ${a}$ pour $B$.
- solution: $P_A(B) = {a}/{t} = {dec: k/10}$

## au-cta-02

- draw: k = 1..9 ; t = 20 | 40 | 50 | 60 | 80 ; c = 5 | 10 | 15 | 20
- where: a ≠ c
- let: a = t*k/10
- figure: grid: ; $B$ ; $~B$ ; Total | $A$ ; {a} ; {t - a} ; {t} | $~A$ ; {c} ; {100 - t - c} ; {100 - t} | Total ; {a + c} ; {100 - a - c} ; 100
- question: Ce tableau donne des effectifs. Quelle est la probabilité $P(A ∩ B)$ ?
- expect: number
- answer: {dec: a/100}
- wrong: {dec: k/10}
- wrong: {a/(a + c)}
- wrong: {dec: (t + c)/100}
- solution: Il y a ${a}$ cas à la fois dans $A$ et dans $B$, sur $100$ en tout.
- solution: $P(A ∩ B) = {a}/100 = {dec: a/100}$

## au-cta-03

- draw: k = 1..9 ; t = 20 | 40 | 50 | 60 | 80 ; c = 5 | 10 | 15 | 20
- where: a ≠ c ; a + c ≠ t
- let: a = t*k/10
- figure: grid: ; $B$ ; $~B$ ; Total | $A$ ; {a} ; {t - a} ; {t} | $~A$ ; {c} ; {100 - t - c} ; {100 - t} | Total ; {a + c} ; {100 - a - c} ; 100
- question: Ce tableau donne des effectifs. Quelle est la probabilité $P_B(A)$ ?
- expect: number
- answer: {a/(a + c)}
- wrong: {dec: k/10}
- wrong: {dec: a/100}
- wrong: {c/(a + c)}
- solution: On se limite à la colonne de $B$ : ${a + c}$ cas, dont ${a}$ pour $A$.
- solution: $P_B(A) = {a}/{a + c}{if: gcd(a;a + c) > 1 | = {a/(a + c)} | }$
