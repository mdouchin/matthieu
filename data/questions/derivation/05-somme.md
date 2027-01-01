---
skill: de-som
sheet: operations
---

# Dérivée d’une somme

## de-som-01

- level: bases
- draw: a = 2..6 ; t = -1 | 1 ; b = -7..7 ; c = -9..9
- where: b ≠ 0 ; c ≠ 0
- let: k = t*a
- question: Soit $f(x) = {k}x^2 + {b}x + {c}$. Donnez $f'(x)$.
- expect: function
- answer: {2*k}x + {b}
- wrong: {2*k}x + {b + c}
- wrong: {k}x + {b}
- wrong: {2*k}x^2 + {b}
- hint: Dérivez terme par terme.
- solution: On dérive chaque terme :
- solution: ${k}x^2$ a pour dérivée ${k} × 2x$, donc ${2*k}x$.
- solution: ${b}x$ a pour dérivée ${b}$.
- solution: ${c}$ est une constante : sa dérivée est 0.
- solution: $f'(x) = {2*k}x + {b}$

## de-som-02

- level: bases
- draw: a = -4..4 ; b = -5..5 ; c = -7..7 ; d = -9..9
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; d ≠ 0
- question: Soit $f(x) = {a}x^3 + {b}x^2 + {c}x + {d}$. Donnez $f'(x)$.
- expect: function
- answer: {3*a}x^2 + {2*b}x + {c}
- wrong: {3*a}x^2 + {2*b}x + {c + d}
- wrong: {a}x^2 + {b}x + {c}
- wrong: {3*a}x^3 + {2*b}x^2 + {c}x
- hint: Les dérivées de $x^3$ et de $x^2$ sont $3x^2$ et $2x$.
- solution: On dérive terme par terme :
- solution: $f'(x) = {a} × 3x^2 + ({b}) × 2x + ({c}) = {3*a}x^2 + {2*b}x + {c}$

## de-som-03

- level: methodes
- draw: a = 1..5 ; b = -7..7
- where: b ≠ 0
- question: Soit $f(x) = {a}x^3 + {b}/x$. Donnez $f'(x)$ pour $x ≠ 0$.
- expect: function
- answer: {3*a}x^2 + ({-b})/x^2
- wrong: {3*a}x^2 + ({b})/x^2
- wrong: {3*a}x^2 + ({-b})/x
- wrong: {3*a}x^2 + {b}
- hint: La dérivée de $1/x$ est $-1/x^2$.
- solution: ${a}x^3$ a pour dérivée ${3*a}x^2$.
- solution: ${b}/x$ est égal à ${b} × (1/x)$. Sa dérivée est ${b} × (-1/x^2)$, donc ${-b}/x^2$.
- solution: $f'(x) = {3*a}x^2 + ({-b})/x^2$

## de-som-04

- level: methodes
- draw: a = 1..6 ; b = -5..5
- where: b ≠ 0
- question: Soit $f(x) = {2*a}√x + {b}x^2$. Donnez $f'(x)$ pour $x > 0$.
- expect: function
- answer: {a}/√x + {2*b}x
- wrong: {4*a}/√x + {2*b}x
- wrong: {a}√x + {2*b}x
- wrong: {2*a}/√x + {2*b}x
- hint: La dérivée de $√x$ est $1/(2√x)$.
- solution: On dérive chaque terme, puis on simplifie la fraction :
- solution: $f'(x) = {2*a} × (1/(2√x)) + ({b}) × 2x = {2*a}/(2√x) + {2*b}x = {a}/√x + {2*b}x$

## de-som-05

- level: methodes
- draw: a = 1 | 2 | -1 ; b = -4..4 ; c = -6..6 ; p = -2 | -1 | 1 | 2 | 3
- where: b ≠ 0 ; c ≠ 0 ; 3*a*p^2 + 2*b*p + c ≠ 0
- let: m = 3*a*p^2 + 2*b*p + c
- question: Soit $f(x) = {a}x^3 + {b}x^2 + {c}x$. Calculez $f'({p})$.
- expect: number
- answer: {m}
- wrong: {a*p^3 + b*p^2 + c*p}
- wrong: {-m}
- wrong: {m - c}
- hint: Dérivez d’abord, puis remplacez $x$.
- solution: On dérive d’abord :
- solution: $f'(x) = {3*a}x^2 + {2*b}x + {c}$
- solution: On remplace ensuite $x$ par ${p}$ :
- solution: $f'({p}) = {3*a} × ({p})^2 + ({2*b}) × ({p}) + ({c}) = {3*a*p^2} + ({2*b*p}) + ({c}) = {m}$

## de-som-06

- level: methodes
- draw: b = -8..8 ; c = 2..7
- where: b ≠ 0 ; abs(b) ≠ c
- question: Soit $f(x) = (x^3 + {b}x)/{c}$. Donnez $f'(x)$.
- expect: function
- answer: (3x^2 + {b})/{c}
- wrong: 3x^2 + {b}
- wrong: (3x^2 + {b})/{c^2}
- wrong: (x^2 + {b})/{c}
- hint: Diviser par ${c}$, c’est multiplier par la constante $1/{c}$.
- solution: ${c}$ est une constante : on la garde.
- solution: $f(x) = 1/{c} × (x^3 + {b}x)$
- solution: $f'(x) = 1/{c} × (3x^2 + {b}) = (3x^2 + {b})/{c}$

## de-som-07

- level: defis
- draw: q = -4..4 ; c = -6..6
- where: q ≠ 0 ; c ≠ 0
- let: p = 2*q ; a = -3*q
- question: Soit $f(x) = x^3 + ax^2 + {c}$. Quelle valeur de $a$ donne $f'({p}) = 0$ ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: {-p}
- wrong: {2*a}
- hint: Dérivez en gardant la lettre $a$, puis remplacez $x$ par ${p}$.
- solution: $a$ est une constante : on la garde en dérivant.
- solution: $f'(x) = 3x^2 + 2ax$
- solution: On remplace $x$ par ${p}$, et on résout :
- solution: $3 × ({p})^2 + 2a × ({p}) = 0$
- solution: ${3*p^2} + ({2*p})a = 0$
- solution: $a = {-3*p^2}/({2*p}) = {a}$

## de-som-08

- level: defis
- draw: a = 1..4 ; b = -5..5 ; n = 4..6
- where: b ≠ 0
- question: Soit $f(x) = {a}x^{n} + {b}/x^2$. Donnez $f'(x)$ pour $x ≠ 0$.
- expect: function
- answer: {a*n}x^{n-1} + ({-2*b})/x^3
- wrong: {a*n}x^{n-1} + ({2*b})/x^3
- wrong: {a*n}x^{n-1} + ({-2*b})/x
- wrong: {a*n}x^{n-1} + ({b})/(2x)
- hint: $1/x^2 = x^(-2)$.
- solution: ${a}x^{n}$ a pour dérivée ${a} × {n}x^{n-1}$, donc ${a*n}x^{n-1}$.
- solution: $1/x^2 = x^(-2)$ a pour dérivée $-2x^(-3)$, donc $-2/x^3$. On la multiplie par ${b}$.
- solution: $f'(x) = {a*n}x^{n-1} + ({-2*b})/x^3$

## de-som-09

- level: defis
- draw: k = -4..5 ; m = -8..8
- where: k ≠ 0 ; m ≠ 0 ; k ≠ m ; 2*k + m ≠ 0 ; 4*k + m ≠ 0 ; 2*k + m ≠ k
- let: p = 2*k + m ; q = 4*k + m
- question: Soit $f(x) = ax^2 + bx$. On sait que $f'(1) = {p}$ et $f'(2) = {q}$. Que vaut $a$ ?
- expect: number
- answer: {k}
- wrong: {2*k}
- wrong: {m}
- wrong: {p}
- hint: Écrivez $f'(x)$ avec les lettres $a$ et $b$, puis soustrayez les deux égalités.
- solution: On dérive : $f'(x) = 2ax + b$. Les deux égalités s’écrivent :
- solution: $2a + b = {p}$
- solution: $4a + b = {q}$
- solution: On soustrait : $b$ s’élimine.
- solution: $2a = {q} - ({p}) = {2*k}$
- solution: $a = {k}$
