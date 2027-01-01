---
skill: au-cnv
method: $1$ h vaut $60$ min, et $1$ m² vaut $10000$ cm². Des km/h aux m/s, on divise par $3,6$.
---

# Convertir des unités

## au-cnv-01

- draw: v = 18 | 36 | 54 | 72 | 90 | 108 | 126 | 144
- question: Combien de mètres par seconde font {v} km/h ?
- expect: number
- answer: {v*10/36}
- wrong: {dec: v*36/10}
- wrong: {dec: v/6}
- wrong: {dec: v/10}
- solution: ${v}$ km en $1$ h, c’est ${1000*v}$ m en $3600$ s.
- solution: ${v}/3,6 = {v*10/36}$

## au-cnv-02

- draw: h = 2 | 3 | 5 | 6 | 7 | 8 | 12 | 13 | 15 | 17 | 22 | 25
- question: Combien de minutes font ${dec: h/10}$ h ?
- expect: number
- answer: {6*h}
- wrong: {10*h}
- wrong: {h}
- wrong: {60 + h}
- solution: ${dec: h/10} × 60 = {6*h}$

## au-cnv-03

- draw: a = 2..9
- question: Combien de centimètres carrés font {a} m² ?
- expect: number
- answer: {10000*a}
- wrong: {100*a}
- wrong: {1000*a}
- wrong: {10*a}
- solution: Un carré de $1$ m de côté mesure $100$ cm sur $100$ cm :
- solution: ${a} × 100 × 100 = {10000*a}$

## au-cnv-04

- draw: a = 2..9 ; b = 0 | 5
- let: v = a + b/10
- question: Combien de centimètres cubes font ${dec: v}$ L ?
- expect: number
- answer: {1000*v}
- wrong: {100*v}
- wrong: {10*v}
- wrong: {1000000*v}
- solution: Un litre vaut un décimètre cube, soit $10 × 10 × 10 = 1000$ cm³.
- solution: ${dec: v} × 1000 = {1000*v}$

## au-cnv-05

- draw: v = 60 | 80 | 90 | 100 | 120 ; m = 12 | 15 | 24 | 30 | 36 | 45
- where: d = round(d)
- let: d = v*m/60
- question: Un véhicule roule à {v} km/h. Quelle distance, en kilomètres, parcourt-il en {m} min ?
- expect: number
- answer: {d}
- wrong: {dec: v*m/100}
- wrong: {v - m}
- wrong: {v*m}
- solution: {m} min, c’est ${m}/60 = {dec: m/60}$ h.
- solution: ${v} × {dec: m/60} = {d}$

## au-cnv-06

- draw: v = 5 | 10 | 15 | 20 | 25 | 30 | 50
- question: Combien de kilomètres par heure font {v} m/s ?
- expect: number
- answer: {v*36/10}
- wrong: {dec: round(v*1000/36)/100}
- wrong: {60*v}
- wrong: {dec: v*6/10}
- solution: En $1$ h, soit $3600$ s, on parcourt ${v} × 3600 = {3600*v}$ m, soit ${v*36/10}$ km.
- solution: On multiplie donc par $3,6$.

## au-cnv-07

- draw: m = 6 | 12 | 15 | 18 | 24 | 30 | 36 | 42 | 45 | 54 | 75 | 90
- question: Écrivez {m} min en heures, avec un nombre décimal.
- expect: number
- answer: {dec: m/60}
- wrong: {dec: m/100}
- wrong: {dec: m/10}
- wrong: {dec: m/60 + 1/10}
- solution: ${m}/60 = {dec: m/60}$
