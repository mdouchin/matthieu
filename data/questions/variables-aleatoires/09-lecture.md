---
skill: al-lec
sheet: al-loi
---

# Lire une loi

## al-lec-01

- level: bases
- draw: a = 1..5 ; b = 1..5 ; c = 1..5 ; d = 1..5 ; t = 0 | 1
- where: a + b + c + d = 10 ; a ≠ d ; b ≠ c
- figure: law: 0 {dec: a/10} ; 1 {dec: b/10} ; 2 {dec: c/10} ; 3 {dec: d/10}
- question: Lisez cette loi, et calculez ${if: t = 0 | P(X < 2) | P(X > 1)}$.
- expect: number
- answer: {if: t = 0 | {dec: (a + b)/10} | {dec: (c + d)/10}}
- wrong: {if: t = 0 | {dec: (a + b + c)/10} | {dec: (b + c + d)/10}}
- wrong: {if: t = 0 | {dec: b/10} | {dec: c/10}}
- wrong: {if: t = 0 | {dec: c/10} | {dec: b/10}}
- hint: La valeur {if: t = 0 | 2 | 1} ne compte pas.
- solution: Les valeurs {if: t = 0 | plus petites que 2 sont 0 et 1 | plus grandes que 1 sont 2 et 3}.
- solution: {if: t = 0 | $P(X < 2) = {dec: a/10} + {dec: b/10} = {dec: (a + b)/10}$ | $P(X > 1) = {dec: c/10} + {dec: d/10} = {dec: (c + d)/10}$}

## al-lec-02

- level: bases
- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a + b + c = 10 ; a ≠ c ; a ≠ b ; b ≠ c
- figure: law: 1 {dec: a/10} ; 2 {dec: b/10} ; 5 {dec: c/10}
- question: Quelle est la valeur la plus probable de $X$ ?
- expect: number
- answer: {if: max(a;b;c) = a | 1 | {if: max(a;b;c) = b | 2 | 5}}
- wrong: {if: max(a;b;c) = c | 2 | 5}
- wrong: {if: max(a;b;c) = a | 2 | 1}
- wrong: {dec: max(a;b;c)/10}
- hint: Cherchez la barre la plus haute.
- solution: La barre la plus haute a la probabilité {dec: max(a;b;c)/10}.
- solution: Elle est au-dessus de la valeur {if: max(a;b;c) = a | 1 | {if: max(a;b;c) = b | 2 | 5}} : c’est la réponse, et non la probabilité elle-même.

## al-lec-03

- level: bases
- sheet: al-esperance
- draw: m = 2..7 ; d = 1..4 ; p = 1..4
- where: m ≠ d
- figure: law: {m - d} {dec: p/10} ; {m} {dec: 1 - p/5} ; {m + d} {dec: p/10}
- question: Cette loi est symétrique. Que vaut $E(X)$ ?
- expect: number
- answer: {m}
- wrong: {dec: 1 - p/5}
- wrong: {m + d}
- wrong: 0
- hint: L’espérance est le point d’équilibre.
- solution: La loi est symétrique autour de {m} : elle tient en équilibre sur ce point.
- solution: $E(X) = {m}$

## al-lec-04

- level: methodes
- sheet: al-esperance
- draw: x = -3..0 ; y = 1..3 ; z = 4..7 ; a = 1..8 ; b = 1..8
- where: a + b < 10 ; x*a + y*b + z*(10 - a - b) ≠ 0 ; x ≠ 0
- let: c = 10 - a - b
- figure: law: {x} {dec: a/10} ; {y} {dec: b/10} ; {z} {dec: c/10}
- question: Lisez cette loi, et calculez $E(X)$.
- expect: number
- answer: {dec: (x*a + y*b + z*c)/10}
- wrong: {(x + y + z)/3}
- wrong: {dec: (abs(x)*a + y*b + z*c)/10}
- wrong: {y}
- hint: Chaque valeur est multipliée par la hauteur de sa barre.
- solution: $E(X) = {x} × {dec: a/10} + {y} × {dec: b/10} + {z} × {dec: c/10} = {dec: (x*a + y*b + z*c)/10}$

## al-lec-05

- level: methodes
- sheet: al-variance
- draw: m = 3..6 ; d = 1..3 ; p = 1..4
- figure: law: {m - d} {dec: p/10} ; {m} {dec: 1 - p/5} ; {m + d} {dec: p/10} | mean
- question: Lisez cette loi, et calculez $V(X)$.
- expect: number
- answer: {dec: p*d^2/5}
- wrong: {dec: p*d^2/10}
- wrong: {d^2}
- wrong: {m}
- hint: Le pivot montre l’espérance. Calculez les carrés des écarts.
- solution: Le pivot est en {m} : $E(X) = {m}$.
- solution: $V(X) = ({-d})^2 × {dec: p/10} + 0^2 × {dec: 1 - p/5} + {d}^2 × {dec: p/10} = {dec: p*d^2/5}$

## al-lec-06

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; c = 1..6
- where: a + b + c = 10 ; a ≠ c ; a ≠ b
- figure: law: 0 {dec: a/10} ; 1 {dec: b/10} ; 2 {dec: c/10}
- question: Sachant que $X ≤ 1$, quelle est la probabilité que $X = 0$ ? Donnez la valeur exacte.
- expect: number
- answer: {a/(a + b)}
- wrong: {dec: a/10}
- wrong: {b/(a + b)}
- wrong: {dec: (a + b)/10}
- hint: Divisez $P(X = 0)$ par $P(X ≤ 1)$.
- solution: $P(X ≤ 1) = {dec: a/10} + {dec: b/10} = {dec: (a + b)/10}$
- solution: On divise $P(X = 0)$ par $P(X ≤ 1)$ : ${dec: a/10}/{dec: (a + b)/10} = {a/(a + b)}$.

## al-lec-07

- level: defis
- sheet: al-esperance
- draw: p = 2..5 ; x = 1..3 ; y = 4..8
- let: e = p*x + (10 - p)*y
- figure: law: 0 {dec: p/10} ; {y} {dec: 1 - p/10} | x: 0..{y}
- question: On remplace la valeur 0 par un nombre $a$, sans changer les probabilités. L’espérance devient {dec: e/10}. Que vaut $a$ ?
- expect: number
- answer: {x}
- wrong: {dec: p*x/10}
- wrong: {dec: e/10}
- wrong: {y - x}
- hint: Écrivez la nouvelle espérance en fonction de $a$.
- solution: La nouvelle espérance est ${dec: p/10}a + {y} × {dec: 1 - p/10} = {dec: p/10}a + {dec: (10 - p)*y/10}$.
- solution: ${dec: p/10}a = {dec: e/10} - {dec: (10 - p)*y/10} = {dec: p*x/10}$
- solution: $a = {dec: p*x/10}/{dec: p/10} = {x}$

## al-lec-08

- level: defis
- sheet: al-variance
- draw: d = 1..3 ; k = 2..3
- figure: law: {6 - d} 1/2 ; {6 + d} 1/2 | mean | spread | x: 0..12
- question: $X$ a la loi dessinée, et $Y = {k}X$. Quel est l’écart type de $Y$ ?
- expect: number
- answer: {k*d}
- wrong: {d}
- wrong: {k^2*d}
- wrong: {6*k}
- hint: Lisez $σ(X)$ : ici, c’est la distance entre le pivot et chaque barre.
- solution: $E(X) = 6$, et les deux écarts valent {d} : $V(X) = {d^2} × 1/2 + {d^2} × 1/2 = {d^2}$ et $σ(X) = {d}$.
- solution: Multiplier par {k} multiplie l’écart type par {k} : $σ(Y) = {k} × {d} = {k*d}$.

## al-lec-09

- level: defis
- draw: a = 1..4 ; b = 1..4 ; c = 1..4
- where: a + b + c < 10 ; a + b + c > 5 ; a ≠ c
- let: d = 10 - a - b - c
- figure: law: 0 {dec: a/10} ; 1 {dec: b/10} ; 2 {dec: c/10} ; 3 {dec: d/10}
- question: On répète l’expérience deux fois, de façon indépendante. Quelle est la probabilité que $X$ vaille 0 les deux fois, ou 3 les deux fois ?
- expect: number
- answer: {dec: (a^2 + d^2)/100}
- wrong: {dec: (a + d)/10}
- wrong: {dec: (a + d)^2/100}
- wrong: {dec: a*d/100}
- hint: Multipliez pour « les deux fois », puis ajoutez les deux cas.
- solution: 0 les deux fois : ${dec: a/10} × {dec: a/10} = {dec: a^2/100}$.
- solution: 3 les deux fois : ${dec: d/10} × {dec: d/10} = {dec: d^2/100}$.
- solution: On ajoute : ${dec: a^2/100} + {dec: d^2/100} = {dec: (a^2 + d^2)/100}$.
