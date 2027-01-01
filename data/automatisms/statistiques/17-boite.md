---
skill: au-box
method: De gauche à droite : minimum, premier quartile, médiane, troisième quartile, maximum. Chaque partie contient environ un quart des valeurs.
---

# Diagramme en boite

## au-box-01

- draw: a = 1..4 ; p = 2..4 ; q = 1..4 ; r = 1..4 ; s = 2..4
- let: b = a + p ; m = b + q ; c = m + r ; d = c + s
- figure: box: {a} ; {b} ; {m} ; {c} ; {d} | x: 0..20
- question: Quelle est la médiane de cette série ?
- expect: number
- answer: {m}
- wrong: {b}
- wrong: {c}
- wrong: {dec: (a + d)/2}
- solution: La médiane est le trait à l’intérieur de la boite : ${m}$.

## au-box-02

- draw: a = 1..4 ; p = 2..4 ; q = 1..4 ; r = 1..4 ; s = 2..4
- let: b = a + p ; m = b + q ; c = m + r ; d = c + s
- figure: box: {a} ; {b} ; {m} ; {c} ; {d} | x: 0..20
- question: Quel est l’écart interquartile de cette série ?
- expect: number
- answer: {c - b}
- wrong: {d - a}
- wrong: {m - b}
- wrong: {b + c}
- solution: C’est la largeur de la boite, du premier au troisième quartile :
- solution: ${c} - {b} = {c - b}$

## au-box-03

- draw: a = 1..4 ; p = 2..4 ; q = 1..4 ; r = 1..4 ; s = 2..4 ; w = 1..3
- let: b = a + p ; m = b + q ; c = m + r ; d = c + s
- figure: box: {a} ; {b} ; {m} ; {c} ; {d} | x: 0..20
- question: Environ quel pourcentage des valeurs est compris entre {if: w = 1 | {b} et {m} | {if: w = 2 | {b} et {c} | {b} et {d}}} ?
- expect: percent
- answer: {25*w} %
- wrong: {if: w = 1 | 50 | 25} %
- wrong: {if: w = 3 | 50 | 75} %
- wrong: 100 %
- solution: Chaque partie du diagramme contient environ 25 % des valeurs.
- solution: Ici, il y a {w} {if: w = 1 | partie | parties} : environ {25*w} %.

## au-box-04

- draw: a = 1..4 ; p = 2..4 ; q = 1..4 ; r = 1..4 ; s = 2..4 ; n = 20 | 24 | 28 | 32 | 36 | 40 | 60
- let: b = a + p ; m = b + q ; c = m + r ; d = c + s
- figure: box: {a} ; {b} ; {m} ; {c} ; {d} | x: 0..20
- question: Voici les notes des {n} élèves d’une classe. Environ combien d’élèves ont au plus {c} ?
- expect: number
- answer: {3*n/4}
- wrong: {n/4}
- wrong: {n/2}
- wrong: {n - c}
- solution: {c} est le troisième quartile : environ les trois quarts des notes sont inférieures ou égales à {c}.
- solution: $3/4 × {n} = {3*n/4}$

## au-box-05

- draw: u = 1..5 ; v = 1..5
- where: abs(u - v) > 1
- figure: box: {6 - u} ; {8 - u} ; 8 ; {8 + u} ; {11 + u} & {7 - v} ; {9 - v} ; 9 ; {9 + v} ; {10 + v} | x: 0..20
- question: Voici les notes de la classe A, en haut, et de la classe B, en bas. Dans quelle classe les notes du milieu sont-elles les plus dispersées ?
- expect: choice
- answer: {if: u > v | Classe A | Classe B}
- wrong: {if: u > v | Classe B | Classe A}
- wrong: Autant dans les deux classes
- wrong: On ne peut pas le savoir
- solution: On compare les écarts interquartiles, c’est-à-dire les largeurs des boites.
- solution: Classe A : ${8 + u} - {8 - u} = {2*u}$. Classe B : ${9 + v} - {9 - v} = {2*v}$.
