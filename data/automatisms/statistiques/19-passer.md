---
skill: au-pas
method: Dans un diagramme circulaire, les angles sont proportionnels aux effectifs. Le tour complet, 360°, correspond à 100 %.
---

# Des données au diagramme

## au-pas-01

- draw: t = 5 | 10 | 20 | 25 | 30 | 40 | 50 | 60 | 75
- question: Dans un diagramme circulaire, quel angle, en degrés, représente {t} % ?
- expect: number
- answer: {36*t/10}
- wrong: {t}
- wrong: {18*t/10}
- wrong: {10*t}
- solution: 100 % correspond à 360°, donc 10 % à 36°.
- solution: $36/10 × {t} = {36*t/10}$

## au-pas-02

- draw: g = 36 | 72 | 90 | 108 | 144 | 180 | 270
- let: t = g*10/36
- question: Dans un diagramme circulaire, un secteur a un angle de {g}°. Quel pourcentage représente-t-il ?
- expect: percent
- answer: {t} %
- wrong: {g} %
- wrong: {2*t} %
- wrong: {round(g/2)} %
- solution: Le tour complet mesure 360° :
- solution: ${g}/360 = {dec: g/360}$
- solution: Cela fait ${t} %$.

## au-pas-03

- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a ≠ b ; b ≠ c ; a ≠ c
- figure: grid: Jour ; Lun. ; Mar. ; Mer. | Absents ; {a} ; {b} ; {c}
- question: Quel diagramme correspond à ce tableau ?
- expect: choice
- answer: bars: L {a} ; M {b} ; M {c} | y: 0..7
- wrong: bars: L {b} ; M {a} ; M {c} | y: 0..7
- wrong: bars: L {a} ; M {c} ; M {b} | y: 0..7
- wrong: bars: L {c} ; M {b} ; M {a} | y: 0..7
- solution: On vérifie les hauteurs l’une après l’autre : {a}, puis {b}, puis {c}.

## au-pas-04

- draw: t = 10 | 20 | 25 | 30 | 40 | 50 | 60 | 75
- question: Dans un diagramme semi-circulaire, quel angle, en degrés, représente {t} % ?
- expect: number
- answer: {18*t/10}
- wrong: {36*t/10}
- wrong: {t}
- wrong: {180 - t}
- solution: Le demi-tour complet mesure 180° et correspond à 100 % :
- solution: ${dec: t/100} × 180 = {18*t/10}$
