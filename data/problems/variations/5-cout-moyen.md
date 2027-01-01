---
id: va-prb-5
level: methodes
skill: va-prb
sheet: optimiser
draw: a = 5 | 10 | 15 | 20 | 30 ; b = 2..12
let: c = a^2 ; k = 2*a + b
---

# Le coût moyen

Une imprimerie fabrique $x$ livres par jour. Le coût total, en euros, est $C(x) = x^2 + {b}x + {c}$. Le coût moyen d’un livre est $f(x) = C(x)/x$, pour $x > 0$.

## Question

- question: Simplifiez $f(x)$.
- expect: function
- answer: x + {b} + {c}/x
- wrong: x + {b} + {c}
- wrong: x^2 + {b} + {c}/x
- wrong: x + {b}x + {c}/x
- hint: Divisez chaque terme par $x$.
- solution: On divise chaque terme par $x$ :
- solution: $f(x) = (x^2 + {b}x + {c})/x = x + {b} + {c}/x$

## Question

- question: Donnez $f'(x)$.
- expect: function
- answer: 1 - {c}/x^2
- wrong: 1 + {c}/x^2
- wrong: x - {c}/x^2
- wrong: 1 + {b} - {c}/x^2
- solution: ${b}$ est une constante, sa dérivée est 0 :
- solution: $f'(x) = 1 - {c}/x^2$

## Question

- question: On peut écrire $f'(x) = (x^2 - {c})/x^2$, qui a le signe de son numérateur. Dressez le tableau de variations de $f$ sur $]0 ; +∞[$.
- expect: table
- answer: table: 0 ; {a} ; +∞ | - 0 + | ↘ {k} ↗
- wrong: table: 0 ; {a} ; +∞ | + 0 - | ↗ {k} ↘
- wrong: table: 0 ; {c} ; +∞ | - 0 + | ↘ {k} ↗
- wrong: table: 0 ; {a} ; +∞ | - 0 + | ↘ {a} ↗
- hint: Le numérateur s’annule en ${a}$. La case sous 0 reste vide.
- solution: $f'(x) = (x^2 - {c})/x^2$ a le signe de $x^2 - {c}$, qui s’annule pour $x = {a}$.
- solution: $f({a}) = {a} + {b} + {c}/{a} = {a} + {b} + {a} = {k}$
- solution: table: 0 ; {a} ; +∞ | - 0 + | ↘ {k} ↗

## Question

- question: Combien de livres faut-il fabriquer par jour pour que chacun coûte le moins cher possible ?
- expect: number
- answer: {a}
- wrong: {k}
- wrong: {c}
- wrong: {2*a}
- solution: On lit dans le tableau que $f$ est minimale pour $x = {a}$.
- solution: Il faut fabriquer ${a}$ livres par jour. Chacun coûte alors ${k}$ euros.
