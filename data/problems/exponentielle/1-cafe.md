---
id: ex-prb-1
level: bases
skill: ex-prb
sheet: exp-modeliser
draw: a = 15 | 18 | 20 | 22 ; d = 50 | 60 | 65 | 70 ; k = 5 | 10 | 20
---

# Le café qui refroidit

On pose une tasse de café dans une pièce. Sa température, en °C, après $x$ minutes est $f(x) = {d}e^(-{dec: k/100}x) + {a}$.

## Question

- sheet: exp-regles
- question: Quelle est la température du café au départ, en °C ?
- expect: number
- answer: {d + a}
- wrong: {d}
- wrong: {a}
- wrong: {d - a}
- hint: Au départ, $x = 0$.
- solution: Au départ, $x = 0$, et $e^0 = 1$ :
- solution: $f(0) = {d} × 1 + {a} = {d + a}$

## Question

- sheet: exp-deriver
- question: Donnez $f'(x)$.
- expect: function
- answer: {dec: -d*k/100}e^(-{dec: k/100}x)
- wrong: {d}e^(-{dec: k/100}x)
- wrong: {dec: d*k/100}e^(-{dec: k/100}x)
- wrong: {dec: -d*k/100}e^(-{dec: k/100}x) + {a}
- hint: La dérivée de $e^(ax)$ est $ae^(ax)$.
- solution: La dérivée de $e^(-{dec: k/100}x)$ est $-{dec: k/100}e^(-{dec: k/100}x)$, et la constante disparaît :
- solution: $f'(x) = {d} × (-{dec: k/100})e^(-{dec: k/100}x) = {dec: -d*k/100}e^(-{dec: k/100}x)$

## Question

- sheet: exp-signe
- question: Une exponentielle est toujours positive. Que peut-on en déduire sur la température ?
- expect: choice
- answer: elle baisse, et reste au-dessus de {a} °C
- wrong: elle baisse, et finit par passer sous {a} °C
- wrong: elle baisse, puis elle remonte
- wrong: elle baisse jusqu’à 0 °C
- hint: Regardez le signe de $f'(x)$, puis celui de $f(x) - {a}$.
- solution: $f'(x)$ est toujours négatif : la température baisse.
- solution: $f(x) - {a} = {d}e^(-{dec: k/100}x)$ est toujours positif : $f(x) > {a}$.
- solution: La température se rapproche de {a} °C, celle de la pièce.

## Question

- question: On donne $e^(-1) ≈ 0,37$. Quelle est la température, environ, après {100/k} minutes ? Donnez le résultat du calcul avec 0,37.
- expect: number
- answer: {dec: d*37/100 + a}
- wrong: {dec: d*37/100}
- wrong: {dec: (d + a)*37/100}
- wrong: {dec: d - 37/100 + a}
- hint: Calculez l’exposant.
- solution: L’exposant vaut $-{dec: k/100} × {100/k} = -1$.
- solution: $f({100/k}) = {d}e^(-1) + {a}$
- solution: ${d} × 0,37 + {a} = {dec: d*37/100 + a}$
