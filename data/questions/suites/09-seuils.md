---
skill: su-seu
sheet: seuil
---

# Seuils

## su-seu-01

- level: bases
- draw: a = 5..40 ; r = 3..9 ; m = 100 | 150 | 200 | 300 | 500
- let: k = (m - a)/r ; n = round(k + 0.5)
- where: k ≠ round(k)
- question: Soit $u_n = {a} + {r}n$. À partir de quel rang a-t-on $u_n > {m}$ ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {m - a}
- hint: Résolvez l’inéquation ${a} + {r}n > {m}$.
- solution: On résout l’inéquation :
- solution: ${r}n > {m} - {a}$
- solution: ${r}n > {m-a}$
- solution: $n > {m-a}/{r}$, et ${m-a}/{r} ≈ {dec: round(100*k)/100}$.
- solution: Le premier entier qui convient est {n}.

## su-seu-02

- level: bases
- draw: a = 2..9 ; q = 2 | 3 ; n = 4..8 ; m = 100 | 200 | 300 | 500 | 1000
- where: a*q^(n-1) < m ; a*q^n > m
- question: Soit $u_n = {a} × {q}^n$. À partir de quel rang a-t-on $u_n > {m}$ ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {round(m/(a*q))}
- hint: Calculez les termes un par un.
- solution: La suite est croissante. On calcule ses termes un par un, jusqu’à dépasser {m} :
- solution: $u_{n-1} = {a} × {q}^{n-1} = {a*q^(n-1)}$, plus petit que {m}.
- solution: $u_{n} = {a} × {q}^{n} = {a*q^n}$, plus grand que {m}.
- solution: C’est à partir du rang {n}.

## su-seu-03

- level: bases
- draw: a = 60..200 ; r = 3..9
- let: k = a/r ; n = round(k + 0.5)
- where: k ≠ round(k)
- question: Soit $u_n = {a} - {r}n$. À partir de quel rang a-t-on $u_n < 0$ ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {a - r}
- hint: Résolvez ${r}n > {a}$.
- solution: On résout l’inéquation ${a} - {r}n < 0$ :
- solution: ${r}n > {a}$
- solution: $n > {a}/{r}$, et ${a}/{r} ≈ {dec: round(100*k)/100}$.
- solution: Le premier entier qui convient est {n}.

## su-seu-04

- level: methodes
- draw: t = 5 | 8 | 10 | 15 | 20 ; m = 15 | 20 | 25 | 30 ; n = 3..14
- let: q = 1 + t/100 ; b = q^(n-1)*1000 ; c = q^n*1000
- where: b < 100*m ; c > 100*m ; abs(c - 100*m) > 2 ; abs(b - 100*m) > 2
- question: Une ville a 1000 habitants. Sa population augmente de {t} % par an. À la calculatrice, trouvez au bout de combien d’années elle dépasse {100*m} habitants.
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {round((100*m - 1000)/(10*t))}
- hint: Tapez 1000, puis multipliez par {dec: q} et comptez les étapes.
- solution: La population après $n$ années est $u_n = 1000 × {dec: q}^n$. On calcule les termes un par un :
- solution: $u_{n-1} ≈ {round(b)}$, plus petit que {100*m}.
- solution: $u_{n} ≈ {round(c)}$, plus grand que {100*m}.
- solution: La suite est croissante : c’est au bout de {n} ans.

## su-seu-05

- level: methodes
- draw: a = 10..40 ; b = 60..150 ; r = 6..12 ; s = 1..5
- let: k = (b - a)/(r - s) ; n = round(k + 0.5)
- where: k ≠ round(k)
- question: Soit $u_n = {a} + {r}n$ et $v_n = {b} + {s}n$. À partir de quel rang a-t-on $u_n > v_n$ ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {b-a}
- hint: Mettez les $n$ d’un côté, et les nombres de l’autre.
- solution: On résout ${a} + {r}n > {b} + {s}n$ :
- solution: ${r}n - {s}n > {b} - {a}$
- solution: ${r-s}n > {b-a}$
- solution: $n > {b-a}/{r-s}$, et ${b-a}/{r-s} ≈ {dec: round(100*k)/100}$.
- solution: Le premier entier qui convient est {n}.

## su-seu-06

- level: methodes
- draw: a = 5 | 10 | 20 | 50 ; q = 2 | 3 ; n = 3..8
- let: b = a/q^(n-1) ; c = a/q^n
- where: b > 1 ; c < 1 ; abs(b-1) > 0.01
- question: Une balle rebondit. Sa hauteur, en mètres, après $n$ rebonds est $u_n = {a} × (1/{q})^n$. Après combien de rebonds passe-t-elle sous 1 m ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {a}
- hint: Divisez par {q}, et comptez les étapes.
- solution: La suite est décroissante. On calcule ses termes un par un :
- solution: $u_{n-1} = {a}/{q^(n-1)} ≈ {dec: round(100*b)/100}$, plus grand que 1.
- solution: $u_{n} = {a}/{q^n} ≈ {dec: round(100*c)/100}$, plus petit que 1.
- solution: C’est après {n} rebonds.

## su-seu-07

- level: defis
- draw: a = 2..9 ; b = 1..9 ; m = 10 | 100
- question: La suite $u_n = {b} + {a}/n$, définie pour $n ≥ 1$, a pour limite {b}. À partir de quel rang l’écart entre $u_n$ et {b} est-il strictement plus petit que {dec: 1/m} ?
- expect: number
- answer: {a*m + 1}
- wrong: {a*m}
- wrong: {m}
- wrong: {a*m - 1}
- hint: L’écart est ${a}/n$. Résolvez ${a}/n < {dec: 1/m}$.
- solution: L’écart est $u_n - {b} = {a}/n$. On cherche quand il est plus petit que {dec: 1/m} :
- solution: ${a}/n < {dec: 1/m}$
- solution: $n > {a}/{dec: 1/m}$
- solution: $n > {a*m}$
- solution: L’inégalité est stricte : le premier entier qui convient est {a*m + 1}.

## su-seu-08

- level: defis
- draw: m = 100 | 200 | 300 | 500 | 1000 ; n = 13..45
- where: n*(n-1)/2 < m ; n*(n+1)/2 > m
- question: À partir de quel entier $n$ a-t-on $1 + 2 + ⋯ + n > {m}$ ?
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {m/2}
- hint: Il faut $n(n + 1) > {2*m}$. Essayez des entiers proches de $√{2*m}$.
- solution: On veut $n(n + 1)/2 > {m}$, donc $n(n + 1) > {2*m}$. On essaie des entiers proches de $√{2*m}$ :
- solution: ${n-1} × {n} = {n*(n-1)}$, plus petit que {2*m}, ou égal.
- solution: ${n} × {n+1} = {n*(n+1)}$, plus grand que {2*m}.
- solution: C’est à partir de $n = {n}$.

## su-seu-09

- level: defis
- draw: m = 100 | 200 | 500 | 1000 | 2000 | 5000 ; n = 5..12
- where: 2^n - 1 < m ; 2^(n+1) - 1 > m
- question: À partir de quel entier $n$ a-t-on $1 + 2 + 2^2 + ⋯ + 2^n > {m}$ ?
- expect: number
- answer: {n}
- wrong: {n+1}
- wrong: {n-1}
- wrong: {2*n}
- hint: Cette somme est égale à $2^(n+1) - 1$.
- solution: C’est une somme géométrique : elle est égale à $2^(n+1) - 1$. On essaie des entiers :
- solution: Pour $n = {n-1}$ : $2^{n} - 1 = {2^n - 1}$, plus petit que {m}.
- solution: Pour $n = {n}$ : $2^{n+1} - 1 = {2^(n+1) - 1}$, plus grand que {m}.
- solution: C’est à partir de $n = {n}$.
