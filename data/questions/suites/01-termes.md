---
skill: su-ter
sheet: termes
---

# Calculer des termes

## su-ter-01

- level: bases
- draw: a = -5..6 ; b = -9..9 ; k = 4..12
- where: abs(a) > 1 ; b ≠ 0
- question: Soit $u_n = {a}n + {b}$. Calculez $u_{k}$.
- expect: number
- answer: {a*k + b}
- wrong: {a*(k+1) + b}
- wrong: {a + k + b}
- wrong: {a*k - b}
- hint: Dans la formule, remplacez $n$ par {k}.
- solution: On remplace $n$ par {k} :
- solution: $u_{k} = {a} × {k} + ({b}) = {a*k} + ({b}) = {a*k + b}$

## su-ter-02

- level: bases
- draw: a = 2 | 3 | -2 ; b = -5..5 ; k = -2..4
- where: b ≠ 0 ; k ≠ 0
- let: c = a*k + b ; d = a*c + b
- question: Soit $u_0 = {k}$ et $u_(n+1) = {a}u_n + {b}$. Calculez $u_2$.
- expect: number
- answer: {d}
- wrong: {c}
- wrong: {a*d + b}
- wrong: {2*a + b}
- hint: Calculez d’abord $u_1$.
- solution: On calcule les termes un par un :
- solution: $u_1 = {a}u_0 + {b} = {a} × ({k}) + ({b}) = {c}$
- solution: $u_2 = {a}u_1 + {b} = {a} × ({c}) + ({b}) = {d}$

## su-ter-03

- level: bases
- draw: a = 2..6 ; b = 1..9 ; k = 20..60
- question: Quelle suite permet de calculer $u_{k}$ directement, sans les termes d’avant ?
- expect: choice
- answer: $u_n = {a}n + {b}$
- wrong: $u_0 = {b}$ et $u_(n+1) = u_n + {a}$
- wrong: $u_0 = {b}$ et $u_(n+1) = {a}u_n$
- hint: Cherchez une formule où il suffit de remplacer $n$.
- solution: $u_n = {a}n + {b}$ est une formule explicite : on remplace $n$ par {k}.
- solution: Les deux autres sont des relations de récurrence : il faut connaître le terme précédent.

## su-ter-04

- level: bases
- draw: a = 2..6 ; b = -9..9 ; k = 3..8
- where: b ≠ 0
- question: Soit $u_n = n^2 - {a}n + {b}$. Calculez $u_{k}$.
- expect: number
- answer: {k^2 - a*k + b}
- wrong: {k^2 + a*k + b}
- wrong: {2*k - a*k + b}
- wrong: {k^2 - a + b}
- solution: On remplace $n$ par {k}, partout :
- solution: $u_{k} = {k}^2 - {a} × {k} + ({b}) = {k^2} - {a*k} + ({b}) = {k^2 - a*k + b}$

## su-ter-05

- level: methodes
- draw: a = -5..7 ; b = -9..9
- where: abs(a) > 1 ; b ≠ 0 ; a + b ≠ 0
- question: Soit $u_n = {a}n + {b}$. Exprimez $u_(n+1)$ en fonction de $n$, sous forme réduite.
- expect: sequence
- answer: {a}n + {a+b}
- wrong: {a}n + {b+1}
- wrong: {a+1}n + {b}
- wrong: {a+b}n
- hint: On remplace $n$ par $n + 1$, avec des parenthèses.
- solution: On remplace $n$ par $n + 1$, puis on développe :
- solution: $u_(n+1) = {a}(n + 1) + {b} = {a}n + {a} + {b} = {a}n + {a+b}$

## su-ter-06

- level: methodes
- draw: a = 1..9 ; b = 2..5
- let: d = a + b ; f = d + 2*b
- question: Soit $u_0 = {a}$ et $u_(n+1) = u_n + {b}n$. Calculez $u_3$.
- expect: number
- answer: {f}
- wrong: {a + 3*b + b + 2*b}
- wrong: {d}
- wrong: {a + 9*b}
- hint: Pour calculer $u_1$, on prend $n = 0$.
- solution: On prend $n = 0$, puis $n = 1$, puis $n = 2$ :
- solution: $u_1 = u_0 + {b} × 0 = {a}$
- solution: $u_2 = u_1 + {b} × 1 = {a} + {b} = {d}$
- solution: $u_3 = u_2 + {b} × 2 = {d} + {2*b} = {f}$

## su-ter-07

- level: methodes
- draw: a = 3..9 ; b = -9..9 ; k = 8..40
- where: b ≠ 0
- question: Soit $u_n = {a}n + {b}$. Pour quel rang $n$ a-t-on $u_n = {a*k + b}$ ?
- expect: number
- answer: {k}
- wrong: {a*(a*k + b) + b}
- wrong: {k + 1}
- wrong: {a*k}
- hint: C’est une équation, où l’inconnue est $n$.
- solution: On résout l’équation :
- solution: ${a}n + {b} = {a*k + b}$
- solution: ${a}n = {a*k + b} - ({b}) = {a*k}$
- solution: $n = {a*k}/{a} = {k}$
- solution: C’est un entier positif : le terme cherché est $u_{k}$.

## su-ter-08

- level: methodes
- draw: a = 1..5 ; b = 1..6 ; t = 3 | 4
- let: c = 2*a + b ; d = 2*c + b ; k = 2*d + b
- question: Une suite commence à $u_1 = {a}$, et $u_(n+1) = 2u_n + {b}$. Calculez son {t}e terme.
- expect: number
- answer: {if: t = 3 | {d} | {k}}
- wrong: {if: t = 3 | {c} | {d}}
- wrong: {if: t = 3 | {k} | {2*k + b}}
- hint: Le premier terme est $u_1$. Quel est le rang du {t}e ?
- solution: Le premier terme est $u_1$, donc le {t}e terme est $u_{t}$.
- solution: $u_2 = 2 × {a} + {b} = {c}$
- solution: $u_3 = 2 × {c} + {b} = {d}$
- solution: {if: t = 3 | Le 3e terme est ${d}$. | $u_4 = 2 × {d} + {b} = {k}$}

## su-ter-09

- level: defis
- draw: a = 1..4 ; b = 1..4
- let: c = b/(1+a) ; d = b/(1+c)
- question: Soit $u_0 = {a}$ et $u_(n+1) = {b}/(1 + u_n)$. Calculez $u_2$, sous forme de fraction si besoin.
- expect: number
- answer: {d}
- wrong: {c}
- wrong: {b/(1+d)}
- wrong: {b + c}
- hint: Calculez $u_1$, puis réduisez $1 + u_1$ au même dénominateur.
- solution: $u_1 = {b}/(1 + {a}) = {c}$
- solution: On calcule $1 + u_1$ :
- solution: $1 + {c} = {1+c}$
- solution: Diviser par un nombre, c’est multiplier par son inverse :
- solution: $u_2 = {b}/(1 + u_1) = {b} × {1/(1+c)} = {d}$

## su-ter-10

- level: defis
- draw: a = 1..5 ; b = 1..5
- where: a ≠ b
- let: c = a+b ; d = b+c ; k = c+d
- question: Soit $u_0 = {a}$, $u_1 = {b}$ et $u_(n+2) = u_(n+1) + u_n$. Calculez $u_5$.
- expect: number
- answer: {d+k}
- wrong: {k}
- wrong: {a + 4*b}
- wrong: {d + 2*k}
- hint: Chaque terme est la somme des deux précédents.
- solution: Chaque terme est la somme des deux précédents :
- solution: $u_2 = {b} + {a} = {c}$
- solution: $u_3 = {c} + {b} = {d}$
- solution: $u_4 = {d} + {c} = {k}$
- solution: $u_5 = {k} + {d} = {d+k}$

## su-ter-11

- level: defis
- draw: a = -6..6
- where: a ≠ 0 ; a ≠ -2 ; a ≠ -1
- question: Soit $u_n = n^2 + {a}n$. Exprimez $u_(n+1)$ en fonction de $n$, sous forme développée et réduite.
- expect: sequence
- answer: n^2 + {a+2}n + {a+1}
- wrong: n^2 + {a}n + {a+1}
- wrong: n^2 + {a}n + 1
- wrong: n^2 + {a+2}n + {a}
- hint: $(n + 1)^2 = n^2 + 2n + 1$.
- solution: On remplace $n$ par $n + 1$ partout :
- solution: $u_(n+1) = (n + 1)^2 + {a}(n + 1)$
- solution: $u_(n+1) = n^2 + 2n + 1 + {a}n + {a} = n^2 + {a+2}n + {a+1}$
