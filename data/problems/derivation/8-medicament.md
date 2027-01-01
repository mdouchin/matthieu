---
id: de-prb-8
level: defis
skill: de-prb
sheet: quotient-derivee
draw: a = 1..4 ; n = 1..5
let: k = 2*a*n ; c = a^2
---

# La concentration d’un médicament

Après une prise, la concentration d’un médicament dans le sang, en mg/L, au bout de $x$ heures est $f(x) = ({k}x)/(x^2 + {c})$.

## Question

- question: Quelle est la concentration au bout de ${a}$ h, en mg/L ?
- expect: number
- answer: {n}
- wrong: {2*n}
- wrong: {k*a}
- wrong: {n/2}
- solution: On remplace $x$ par ${a}$ :
- solution: $f({a}) = ({k} × {a})/({a}^2 + {c}) = {k*a}/{2*c} = {n}$

## Question

- question: Donnez $f'(x)$.
- expect: function
- answer: ({k*c} - {k}x^2)/(x^2 + {c})^2
- wrong: ({k}x^2 - {k*c})/(x^2 + {c})^2
- wrong: ({k*c} + {3*k}x^2)/(x^2 + {c})^2
- wrong: {k}/(2x)
- hint: $(u/v)' = (u'v - uv')/v^2$.
- solution: On pose $u(x) = {k}x$ et $v(x) = x^2 + {c}$.
- solution: Donc $u'(x) = {k}$ et $v'(x) = 2x$.
- solution: On applique la formule, puis on réduit le numérateur :
- solution: $f'(x) = ({k}(x^2 + {c}) - {k}x × 2x)/(x^2 + {c})^2 = ({k*c} - {k}x^2)/(x^2 + {c})^2$

## Question

- question: Que vaut $f'(0)$, la vitesse à laquelle la concentration augmente au début ?
- expect: number
- answer: {k/c}
- wrong: 0
- wrong: {k}
- wrong: {k*c}
- solution: On remplace $x$ par 0 :
- solution: $f'(0) = ({k*c} - 0)/{c}^2 = {k*c}/{c^2} = {k/c}$
- solution: Au début, la concentration augmente de ${k/c}$ mg/L par heure.

## Question

- question: La tangente est horizontale quand $f'(x) = 0$. Au bout de combien d’heures est-ce le cas ?
- expect: number
- answer: {a}
- wrong: {c + 1}
- wrong: {2*a}
- wrong: 0
- hint: Une fraction est nulle quand son numérateur est nul.
- solution: On résout $f'(x) = 0$. Une fraction est nulle quand son numérateur est nul :
- solution: ${k*c} - {k}x^2 = 0$
- solution: $x^2 = {c}$
- solution: $x = {a}$ ou $x = {-a}$
- solution: Une durée est positive : c’est au bout de ${a}$ h.
